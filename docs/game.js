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

function elapsed(a){return a.elapsed+(a.started===null?0:Math.max(0,Date.now()-a.started));}
function problem(message,status=400){
  throw Object.assign(Error(message),{status});
}

function update(data,path,b){
  const {profiles,puzzles,attempts}=data;
  const all=originals.concat(puzzles);
  if(path==="state") return {profiles,puzzles:all.map(publicPuzzle),attempts};
  if(path==="profiles"){
    const name=textField(b.name,35);
    if(!name) problem("Indiquez un prénom ou un pseudo.");
    if(profiles.some(p=>p.name.toLowerCase()===name.toLowerCase())) problem("Ce profil existe déjà.");
    const player={id:uuid(),name};
    profiles.push(player);
    return player;
  }
  if(path==="puzzles"){
    if(puzzles.length>=75) problem("Le carnet contient déjà 80 grilles.");
    const p=parsePuzzle(b),photo=b.get("photo");
    if(photo?.size){
      if(!["image/jpeg","image/png","image/webp"].includes(photo.type)||photo.size>4000000)
        problem("Photo JPG, PNG ou WEBP, 4 Mo maximum.");
      p.photo=photo;
    }
    puzzles.push(p);
    return publicPuzzle(p);
  }
  if(path==="attempts"){
    const existing=attempts.find(a=>a.player===b.player&&a.puzzle===b.puzzle&&!a.finished);
    if(existing) return existing;
    const p=all.find(p=>p.id===b.puzzle);
    const a={id:uuid(),player:b.player,puzzle:p.id,cells:Array(p.people.length**2).fill(0),
      elapsed:0,started:Date.now(),finished:null,helped:0,revision:0};
    attempts.unshift(a);
    return a;
  }
  const a=attempts.find(a=>path==="attempts/"+a.id);
  if(!a||a.finished||a.revision!==b.revision) problem("Partie modifiée. Rouvrez l’enquête.",409);
  const p=all.find(p=>p.id===a.puzzle),n=p.people.length;
      const cells=b.cells;
      if(!Array.isArray(cells)||cells.length!==n*n||cells.some(v=>![0,1,2].includes(v))) return problem("Grille invalide.");
      if(!["save","pause","resume","check","hint"].includes(b.action)) return problem("Action inconnue.");
      if(a.started===null&&!["resume","pause","save"].includes(b.action)) return problem("Reprenez le chronomètre d’abord.",409);
      const solved=b.action==="check"&&p.answer.every((c,r)=>cells[r*n+c]===1&&cells.slice(r*n,(r+1)*n).filter(v=>v===1).length===1);
      const now=Date.now();
      const stop=solved||b.action==="pause";
      const nextStarted=stop?null:b.action==="resume"&&a.started===null?now:a.started;
  Object.assign(a,{cells,elapsed:stop?elapsed(a):a.elapsed,started:nextStarted,
    helped:Number(Boolean(a.helped||b.action==="hint")),finished:solved?now:null,revision:a.revision+1});
      let message="";
      if(b.action==="check") message=solved?"Enquête résolue ! Votre chrono est enregistré.":"La grille reste à résoudre.";
      if(b.action==="hint"){
        const fixed=p.answer.findIndex((c,r)=>cells[r*n+c]!==1||cells.slice(r*n,(r+1)*n).filter(v=>v===1).length!==1);
        message=fixed<0?"Toutes les associations sont en place. Vérifiez la grille.":explain(p,fixed);
      }
  return {attempt:a,message};
}

const database=new Promise((resolve,reject)=>{
  const req=indexedDB.open("Murdoku-carnet",1);
  req.onupgradeneeded=()=>req.result.createObjectStore("game");
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error);
});

export async function api(path,method="GET",body){
  const db=await database;
  return new Promise((resolve,reject)=>{
    const tx=db.transaction("game",method==="GET"?"readonly":"readwrite");
    const store=tx.objectStore("game"),read=store.get("state");
    let result;
    read.onsuccess=()=>{
      try{
        const data=read.result??{profiles:[],attempts:[],puzzles:[]};
        result=update(data,path,body);
        if(method!=="GET") store.put(data,"state");
      }catch(error){reject(error);tx.abort();}
    };
    tx.oncomplete=()=>resolve(result);
    tx.onabort=()=>reject(Error("Sauvegarde impossible. Vérifiez l’espace disponible."));
  });
}
