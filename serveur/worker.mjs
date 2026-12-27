const cases = [
  ["La lanterne du sémaphore","Littoral","Une lanterne a disparu avant la relève. Reconstituez le tour des veilleurs, de 18 h à 21 h.",["Adèle","Basile","Célia","Dorian"],["18 h","19 h","20 h","21 h"],[[2,0],[0,2],[3,1,"after"],[1,2,"next"]]],
  ["Le carnet de l’herboriste","Serre","Un carnet d’observations a changé de main. Retrouvez l’étagère visitée par chaque témoin.",["Éloi","Farah","Gaël","Hana"],["Étage 1","Étage 2","Étage 3","Étage 4"],[[3,0],[0,1,"next"],[1,3,"after"],[2,2,"not"],[0,3,"not"]]],
  ["Le concert des ombres","Théâtre","Cinq personnes ont emprunté le couloir des loges. Rétablissez l’ordre de leur passage.",["Inès","Jules","Kenza","Léon","Mina"],["1er","2e","3e","4e","5e"],[[2,1,"next"],[3,4,"after"],[4,0,"next"],[0,2,"after"],[3,4]]],
  ["Les clefs de l’observatoire","Montagne","Une clef manque au trousseau. Identifiez à quel poste se trouvait chaque membre de l’équipe.",["Nora","Oscar","Pia","Rami","Sofia"],["Poste 1","Poste 2","Poste 3","Poste 4","Poste 5"],[[3,1,"next"],[1,4,"next"],[4,0,"after"],[2,2,"not"],[0,0,"not"],[2,3,"not"]]],
  ["Le dernier wagon","Gare","Le dernier billet a été retrouvé. Associez chaque voyageur à son wagon.",["Tess","Ulysse","Véra","Wassim","Xenia","Yann"],["Wagon 1","Wagon 2","Wagon 3","Wagon 4","Wagon 5","Wagon 6"],[[5,2,"next"],[1,3,"next"],[4,0,"next"],[3,5,"after"],[0,1,"after"],[2,0],[3,4,"not"]]]
].map(([title,theme,intro,people,places,rules],i)=>({id:"dossier-"+(i+1),title,theme,intro,people,places,rules}));

function clue([a,b,op],p) {
  const who=p.people[a];
  if(op==="after") return who+" est après "+p.people[b]+".";
  if(op==="next") return who+" est juste après "+p.people[b]+".";
  return who+(op==="not"?" ne correspond pas à ":" correspond à ")+p.places[b]+".";
}

export function solutions(p, limit=2) {
  const found=[], order=[];
  function walk(mask) {
    if(found.length>=limit) return;
    if(order.length===p.people.length){found.push(order.slice());return;}
    for(let i=0;i<p.people.length;i++){
      if(mask&(1<<i)) continue;
      order.push(i);
      if(p.rules.every(([a,b,op])=>{
        if(order[a]===undefined) return true;
        if(op==="not") return order[a]!==b;
        if(op==="after") return order[b]===undefined||order[a]>order[b];
        if(op==="next") return order[b]===undefined||order[a]===order[b]+1;
        return order[a]===b;
      })) walk(mask|(1<<i));
      order.pop();
    }
  }
  walk(0);
  return found;
}

function prepare(p){
  const found=solutions(p);
  if(found.length!==1) throw Error(found.length ? "Plusieurs solutions. Ajoutez un indice." : "Les indices se contredisent.");
  return {...p,answer:found[0],clues:p.rules.map(rule=>clue(rule,p))};
}
export const originals=cases.map(prepare);
const publicPuzzle=({answer,rules,...p})=>p;
const json=(value,status=200)=>Response.json(value,{status,headers:{"Cache-Control":"no-store"}});
const problem=(message,status=400)=>json({error:message},status);
const textField=(v,n)=>typeof v==="string"?v.trim().slice(0,n):"";
const uuid=()=>crypto.randomUUID();

function parsePuzzle(form) {
  const split=(key)=>String(form.get(key)||"").split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const title=textField(form.get("title"),100), people=split("people"), places=split("places");
  if(!title||people.length<3||people.length>7||people.length!==places.length||
     [people,places].some(values=>new Set(values).size!==values.length||values.some(v=>v.length>42))) {
    throw Error("Indiquez un titre et de 3 à 7 noms et choix distincts, en nombre égal.");
  }
  const lines=split("rules");
  if(lines.length>45) throw Error("La grille accepte jusqu’à 45 indices.");
  const rules=lines.map(line=>{
    const m=/^(\d+)\s*(=|!=|>|\+)\s*(\d+)$/.exec(line);
    if(!m) throw Error("Format d’indice invalide : "+line);
    const a=Number(m[1])-1,b=Number(m[3])-1;
    if(a<0||b<0||a>=people.length||b>=places.length) throw Error("Numéro hors grille : "+line);
    return [a,b,{"=":"is","!=":"not",">":"after","+":"next"}[m[2]]];
  });
  return prepare({id:uuid(),title,people,places,rules,intro:textField(form.get("intro"),800),theme:"Enquête personnelle"});
}

function explain(p,row) {
  const essential=p.rules.slice();
  for(let i=essential.length-1;i>=0;i--){
    const trial=essential.filter((_,index)=>index!==i);
    if(solutions({...p,rules:trial},5040).every(answer=>answer[row]===p.answer[row])) essential.splice(i,1);
  }
  return "En combinant ces indices avec la règle d’une association par ligne et colonne : "+essential.map(rule=>clue(rule,p)).join(" ")+" On en déduit que "+p.people[row]+" correspond à "+p.places[p.answer[row]]+".";
}

const publicAttempt=(a)=>({...a,cells:JSON.parse(a.cells)});
function elapsed(a){return a.elapsed+(a.started===null?0:Math.max(0,Date.now()-a.started));}

export default {async fetch(req,env){
  const url=new URL(req.url);
  const path=url.pathname;
  if(path==="/") return new Response(page,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
  if(!path.startsWith("/api/")) return new Response("Introuvable",{status:404});
  if(!req.headers.get("oai-authenticated-user-id")) return problem("Connectez-vous à ChatGPT.",401);
  if(req.method!=="GET"&&req.headers.get("Origin")!==url.origin) return problem("Origine non autorisée.",403);
  const db=env.DB,session=req.headers.get("oai-authenticated-user-id");
  try {
    async function puzzle(id){
      const built=originals.find(p=>p.id===id);
      if(built) return built;
      const row=await db.prepare("SELECT data FROM puzzles WHERE id=? AND session=?").bind(id,session).first();
      return row?JSON.parse(row.data):null;
    }
    if(path==="/api/state"&&req.method==="GET"){
      const [profiles,puzzles,attempts,scores]=await db.batch([
        db.prepare("SELECT id,name FROM profiles WHERE session=? ORDER BY name").bind(session),
        db.prepare("SELECT data FROM puzzles WHERE session=? ORDER BY rowid").bind(session),
        db.prepare("SELECT * FROM attempts WHERE player IN (SELECT id FROM profiles WHERE session=?) ORDER BY finished DESC, rowid DESC").bind(session),
        db.prepare(`SELECT player,name,puzzle,helped,MIN(elapsed) elapsed,1 finished
          FROM attempts JOIN profiles ON profiles.id=player WHERE finished IS NOT NULL
          AND (puzzle LIKE 'dossier-%' OR session=?) GROUP BY player,puzzle,helped`).bind(session)
      ]);
      return json({scores:scores.results,profiles:profiles.results,puzzles:[...originals,...puzzles.results.map(r=>JSON.parse(r.data))].map(publicPuzzle),attempts:attempts.results.map(publicAttempt)});
    }
    if(path==="/api/profiles"&&req.method==="POST"){
      const name=textField((await req.json()).name,35);
      if(!name) return problem("Indiquez un prénom ou un pseudo.");
      const row=await db.prepare("INSERT INTO profiles VALUES (?,?,?) ON CONFLICT(name) DO NOTHING RETURNING id,name").bind(uuid(),session,name).first();
      return row?json(row,201):problem("Ce profil existe déjà.",409);
    }
    if(path==="/api/puzzles"&&req.method==="POST"){
      if(Number(req.headers.get("Content-Length"))>4200000) return problem("Photo trop volumineuse.",413);
      const form=await req.formData();
      let p;
      try{p=parsePuzzle(form);}catch(e){return problem(e.message);}
      const photo=form.get("photo");
      if(photo&&typeof photo==="object"&&photo.size){
        if(!["image/jpeg","image/png","image/webp"].includes(photo.type)||photo.size>4000000) return problem("Photo JPG, PNG ou WEBP, 4 Mo maximum.");
        await env.BUCKET.put(p.id,photo.stream(),{httpMetadata:{contentType:photo.type}});
        p.photo=true;
      }
      const result=await db.prepare("INSERT INTO puzzles SELECT ?,?,? WHERE (SELECT COUNT(*) FROM puzzles WHERE session=?)<75 RETURNING id").bind(p.id,session,JSON.stringify(p),session).first();
      if(!result&&p.photo) await env.BUCKET.delete(p.id);
      return result?json(publicPuzzle(p),201):problem("Le carnet contient déjà 80 grilles.",409);
    }
    const photoMatch=/^\/api\/photos\/([a-f0-9-]{36})$/.exec(path);
    if(photoMatch&&req.method==="GET"){
      if(!await puzzle(photoMatch[1])) return problem("Photo introuvable.",404);
      const photo=await env.BUCKET.get(photoMatch[1]);
      return photo?new Response(photo.body,{headers:{"Content-Type":photo.httpMetadata.contentType,"X-Content-Type-Options":"nosniff","Cache-Control":"private, max-age=3600"}}):problem("Photo introuvable.",404);
    }
    if(path==="/api/attempts"&&req.method==="POST"){
      const b=await req.json();
      const p=await puzzle(b.puzzle);
      if(!p||!await db.prepare("SELECT id FROM profiles WHERE id=? AND session=?").bind(b.player,session).first()) return problem("Profil ou enquête introuvable.",404);
      const id=uuid(),cells=Array(p.people.length**2).fill(0);
      await db.prepare("INSERT OR IGNORE INTO attempts(id,player,puzzle,cells,started) VALUES(?,?,?,?,?)").bind(id,b.player,p.id,JSON.stringify(cells),Date.now()).run();
      return json(publicAttempt(await db.prepare("SELECT * FROM attempts WHERE player=? AND puzzle=? AND finished IS NULL").bind(b.player,p.id).first()));
    }
    const match=/^\/api\/attempts\/([a-f0-9-]{36})$/.exec(path);
    if(match&&req.method==="PATCH"){
      const b=await req.json(),a=await db.prepare("SELECT * FROM attempts WHERE id=? AND player IN (SELECT id FROM profiles WHERE session=?)").bind(match[1],session).first();
      if(!a) return problem("Partie introuvable.",404);
      if(a.finished!==null||b.revision!==a.revision) return problem("Cette partie a changé sur un autre appareil. Rouvrez l’enquête.",409);
      const p=await puzzle(a.puzzle),n=p.people.length;
      const cells=b.cells;
      if(!Array.isArray(cells)||cells.length!==n*n||cells.some(v=>![0,1,2].includes(v))) return problem("Grille invalide.");
      if(!["save","pause","resume","check","hint"].includes(b.action)) return problem("Action inconnue.");
      if(a.started===null&&!["resume","pause","save"].includes(b.action)) return problem("Reprenez le chronomètre d’abord.",409);
      const solved=b.action==="check"&&p.answer.every((c,r)=>cells[r*n+c]===1&&cells.slice(r*n,(r+1)*n).filter(v=>v===1).length===1);
      const now=Date.now();
      const stop=solved||b.action==="pause";
      const nextStarted=stop?null:b.action==="resume"&&a.started===null?now:a.started;
      const row=await db.prepare("UPDATE attempts SET cells=?,elapsed=?,started=?,helped=?,finished=?,revision=revision+1 WHERE id=? AND revision=? RETURNING *").bind(JSON.stringify(cells),stop?elapsed(a):a.elapsed,nextStarted,Number(Boolean(a.helped||b.action==="hint")),solved?now:null,a.id,a.revision).first();
      if(!row) return problem("Cette partie a changé sur un autre appareil. Rouvrez l’enquête.",409);
      let message="";
      if(b.action==="check") message=solved?"Enquête résolue ! Votre chrono est enregistré.":"La grille reste à résoudre.";
      if(b.action==="hint"){
        const fixed=p.answer.findIndex((c,r)=>cells[r*n+c]!==1||cells.slice(r*n,(r+1)*n).filter(v=>v===1).length!==1);
        message=fixed<0?"Toutes les associations sont en place. Vérifiez la grille.":explain(p,fixed);
      }
      return json({attempt:publicAttempt(row),message});
    }
    return problem("Introuvable.",404);
  }catch(e){console.error("Carnet",e.message);return problem("Une erreur empêche la synchronisation. Réessayez.",500);}
}};

