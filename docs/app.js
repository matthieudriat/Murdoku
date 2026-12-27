import {publish,bestScores,loadScores} from "./scores.js";
"use strict";
import {api} from "./game.js";
const view=document.querySelector("#view"),profile=document.querySelector("#profile"),notice=document.querySelector("#notice");
const e=(s)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let state,player=sessionStorage.getItem("carnet-player"),tab="list",active=null,tool=1,selectedRank="",working=false,pendingAction=false,queue=Promise.resolve(),invalid=false;
function fmt(ms){const secs=Math.floor(ms/1000);return String(Math.floor(secs/60)).padStart(2,"0")+":"+String(secs%60).padStart(2,"0");}
function error(err){notice.textContent=err.message;}
async function refresh(){state=await api("state");if(!state.profiles.some(p=>p.id===player)) player=state.profiles[0]?.id||"";}
function frame(title,description=""){return '<div class="headline"><h1>'+e(title)+'</h1>'+(description?'<p class="dim">'+e(description)+'</p>':'')+'</div>';}
function render(){
  document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-current",b.dataset.nav===tab?"page":"false"));
  profile.innerHTML=state.profiles.map(p=>'<option value="'+e(p.id)+'">'+e(p.name)+'</option>').join("")||'<option value="">Aucun joueur</option>';
  profile.value=player;
  view.setAttribute("aria-busy","false");
  if(tab==="play"){renderPlay();return;}
  if(tab==="admin"){renderAdmin();return;}
  if(tab==="history"){renderHistory();return;}
  if(tab==="ranks"){renderRanks();return;}
  view.innerHTML=frame("Enquêtes","Associez chaque personne à un seul choix en croisant les indices.")+
   (!player?'<div class="panel row spread"><span>Créez un profil pour garder vos parties et vos chronos.</span><button class="primary" data-nav="admin">Créer un joueur</button></div><br>':'')+
   '<div class="cards">'+state.puzzles.map((p,i)=>{
    const entries=state.attempts.filter(a=>a.player===player&&a.puzzle===p.id);
    const pending=entries.find(a=>!a.finished), solved=entries.some(a=>a.finished);
    return '<article class="card"><p class="caption accent">Dossier '+String(i+1).padStart(2,"0")+' · '+e(p.theme)+'</p><h2>'+e(p.title)+'</h2><p class="dim">'+p.people.length+' × '+p.places.length+' · '+(pending?'En cours':solved?'Résolue':'À résoudre')+'</p><button data-play="'+e(p.id)+'">'+(pending?'Reprendre':solved?'Rejouer':'Ouvrir l’enquête')+'</button></article>';
   }).join("")+'</div>';
}
function renderPlay(){
  const {p,a}=active,n=p.people.length;
  view.innerHTML=frame(p.title,p.intro)+
    '<div class="row spread headline"><div class="row"><span id="timer" class="timer"></span><span id="aid" class="caption"></span></div><button id="pause">'+(a.started===null?'Reprendre le chrono':'Mettre en pause')+'</button></div>'+
    '<div class="layout"><section class="panel gridpanel"><h2>Grille de déduction</h2><div class="row controls" aria-label="Marque">'+[[1,"✓ Placer"],[2,"× Exclure"],[0,"Effacer"]].map(([m,label])=>'<button data-tool="'+m+'" aria-pressed="'+(tool===m)+'">'+label+'</button>').join("")+'</div>'+
    '<div class="scroll"><table class="grid"><thead><tr><th scope="col">Personne</th>'+p.places.map(s=>'<th scope="col">'+e(s)+'</th>').join("")+'</tr></thead><tbody>'+
    p.people.map((person,r)=>'<tr><th scope="row">'+e(person)+'</th>'+p.places.map((_,c)=>'<td><button data-cell="'+(r*n+c)+'"></button></td>').join("")+'</tr>').join("")+'</tbody></table></div>'+
    '<div class="row controls"><button class="primary" data-action="check">Vérifier</button><button data-action="hint">Aide logique</button></div><p class="status" id="game-status" aria-live="polite"></p></section>'+
    '<aside class="panel clues"><h2>Indices</h2><ol>'+p.clues.map(c=>'<li>'+e(c)+'</li>').join("")+'</ol>'+
    (p.photo?'<details class="photo-box"><summary>Photo de l’enquête</summary><img class="photo" alt="Photo de référence de l’enquête" src="'+URL.createObjectURL(p.photo)+'"></details>':'')+'</aside></div>';
  paintPlay();tick();
}
function paintPlay(){
  if(!active||tab!=="play")return;
  const {p,a}=active,n=p.people.length,disabled=invalid||working||pendingAction||a.started===null||a.finished!==null;
  view.querySelectorAll("[data-cell]").forEach(b=>{
    const i=Number(b.dataset.cell),mark=a.cells[i];
    b.dataset.mark=mark;b.disabled=disabled;b.textContent=["·","✓","×"][mark];
    b.setAttribute("aria-label",p.people[Math.floor(i/n)]+" / "+p.places[i%n]+" : "+["vide","placé","exclu"][mark]);
  });
  view.querySelectorAll("[data-tool],[data-action]").forEach(b=>{b.disabled=disabled;if(b.dataset.tool!==undefined)b.setAttribute("aria-pressed",Number(b.dataset.tool)===tool);});
  const pause=view.querySelector("#pause");pause.disabled=invalid||working||pendingAction||a.finished!==null;pause.textContent=a.started===null?"Reprendre le chrono":"Mettre en pause";
  view.querySelector("#aid").textContent=a.finished!==null?"Résolue":a.helped?"Avec aide":"Sans aide";
  view.querySelector("#game-status").textContent=active.message||"";
}
function tick(){
  const timer=document.querySelector("#timer");
  if(timer&&active){const a=active.a;timer.textContent=fmt(a.elapsed+(a.started===null?0:Math.max(0,Date.now()-a.started)));}
}
setInterval(tick,250);
function persist(action){
  const session=active,cells=session.a.cells.slice();
  if(action!=="save"){pendingAction=true;paintPlay();}
  queue=queue.then(async()=>{
    if(invalid||active!==session){if(action!=="save")pendingAction=false;return;}

    try {
      const data=await api("attempts/"+session.a.id,"PATCH",{revision:session.a.revision,cells,action});
      const latest=session.a.cells;
      session.a=data.attempt;
      if(action==="save") session.a.cells=latest;
      if(data.message||action!=="save") session.message=data.message;
      notice.textContent="";
    }catch(err){
      invalid=true;error(err);
    }finally{if(action!=="save")pendingAction=false;paintPlay();tick();}
  });
  return queue;
}
const names=(id)=>state.profiles.find(p=>p.id===id)?.name||"—";
const titles=(id)=>state.puzzles.find(p=>p.id===id)?.title||"—";
function resultTable(rows,ranking){
  if(!rows.length)return '<p class="dim">Aucun temps enregistré.</p>';
  return '<div class="scroll"><table class="data"><thead><tr><th scope="col">Joueur</th>'+(ranking?'':'<th scope="col">Enquête</th>')+'<th scope="col">Temps</th>'+(ranking?'':'<th scope="col">Aide</th><th scope="col">Date</th>')+'</tr></thead><tbody>'+
  rows.map(a=>'<tr><th scope="row">'+e(names(a.player))+'</th>'+(ranking?'':'<td>'+e(titles(a.puzzle))+'</td>')+'<td>'+fmt(a.elapsed)+'</td>'+(ranking?'':'<td>'+(a.helped?'Avec':'Sans')+'</td><td>'+new Date(a.finished).toLocaleDateString("fr-FR")+'</td>')+'</tr>').join("")+'</tbody></table></div>';
}
function renderHistory(){
  view.innerHTML=frame("Historique",player?"Parties terminées de "+names(player)+".":"Choisissez un profil.")+
   '<div class="panel">'+resultTable(state.attempts.filter(a=>a.finished&&a.player===player),false)+'</div>';
}
function renderRanks(){
  selectedRank||=state.puzzles[0]?.id;
  const pool=state.attempts.filter(a=>a.finished&&a.puzzle===selectedRank);
  view.innerHTML=frame("Classements","Meilleur temps de chaque joueur pour cette enquête et chaque catégorie.")+
    '<label class="row headline">Enquête <select id="rank-puzzle">'+state.puzzles.map(p=>'<option value="'+e(p.id)+'" '+(p.id===selectedRank?'selected':'')+'>'+e(p.title)+'</option>').join("")+'</select></label><div class="cards">'+
    [0,1].map(aid=>{
      const best=new Map();
      for(const a of pool.filter(x=>x.helped===aid).sort((a,b)=>a.elapsed-b.elapsed||a.finished-b.finished)){if(!best.has(a.player))best.set(a.player,a);}
      return '<section class="panel"><h2>'+(aid?'Avec aide':'Sans aide')+'</h2>'+resultTable([...best.values()],true)+'</section>';
    }).join("")+'</div>';
  if(/^dossier-[1-5]$/.test(selectedRank)) sharedRanks(pool,selectedRank);
}
function renderAdmin(){
  view.innerHTML=frame("Administration",state.puzzles.length+" grilles sur 80.")+
   '<form id="new-profile" class="panel headline"><h2>Ajouter un joueur</h2><label>Prénom ou pseudo<input name="name" maxlength="35" required></label><button class="primary">Créer le profil</button></form>'+
   '<form id="new-puzzle" class="panel"><h2>Ajouter une enquête personnelle</h2><p class="dim">Photographiez une grille de votre création, puis saisissez ses lignes, colonnes et indices pour la rendre jouable.</p><label>Photo de référence (facultative)<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label><label>Titre<input name="title" maxlength="100" required></label>'+
   '<label>Contexte (facultatif)<input name="intro" maxlength="800"></label><div class="fields"><label>Personnes, une par ligne<textarea name="people" required></textarea></label><label>Choix dans l’ordre, un par ligne<textarea name="places" required></textarea></label></div>'+
   '<p class="caption">Numérotez les personnes et choix à partir de 1. Saisissez un indice par ligne. <strong>1=3</strong> associe la personne 1 au choix 3. <strong>1!=3</strong> l’exclut. <strong>1&gt;3</strong> place la personne 1 après la personne 3. <strong>1+3</strong> la place juste après.</p>'+
   '<label>Indices<textarea name="rules" required placeholder="1=3"></textarea></label><button class="primary">Vérifier et ajouter</button></form>';
}
async function navigate(action){
  if(working)return;
  working=true;
  notice.textContent="";
  try{await queue;await action();}
  catch(err){error(err);}
  finally{working=false;paintPlay();}
}
document.addEventListener("click",event=>{
  const b=event.target.closest("button");if(!b)return;
  if(b.dataset.nav){
    navigate(async()=>{await refresh();active=null;invalid=false;tab=b.dataset.nav;render();});return;
  }
  if(b.dataset.play){
    if(!player){navigate(async()=>{tab="admin";render();document.querySelector('[name="name"]').focus();});return;}
    navigate(async()=>{
      const p=state.puzzles.find(x=>x.id===b.dataset.play);
      const a=await api("attempts","POST",{player,puzzle:p.id});
      active={p,a};invalid=false;tool=1;tab="play";render();
    });return;
  }
  if(!active||invalid||working||pendingAction)return;
  if(b.dataset.tool!==undefined){tool=Number(b.dataset.tool);paintPlay();return;}
  if(b.dataset.cell!==undefined){
    const i=Number(b.dataset.cell);
    active.a.cells[i]=active.a.cells[i]===tool?0:tool;
    active.message="";
    paintPlay();persist("save");return;
  }
  if(b.id==="pause")persist(active.a.started===null?"resume":"pause");
  if(b.dataset.action)persist(b.dataset.action);
});
profile.addEventListener("change",()=>{
  const desired=profile.value;
  navigate(async()=>{player=desired;sessionStorage.setItem("carnet-player",player);await refresh();active=null;invalid=false;if(tab==="play")tab="list";render();});
});
view.addEventListener("change",event=>{if(event.target.id==="rank-puzzle"){selectedRank=event.target.value;renderRanks();}});
view.addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.target,data=new FormData(form),button=form.querySelector("button");
  navigate(async()=>{
    button.disabled=true;
    try{
      if(form.id==="new-profile"){
        const p=await api("profiles","POST",{name:data.get("name")});
        player=p.id;sessionStorage.setItem("carnet-player",player);
      }else await api("puzzles","POST",data);
      await refresh();render();notice.textContent=form.id==="new-profile"?"Profil créé.":"Enquête ajoutée.";
    }finally{button.disabled=false;}
  });
});
refresh().then(render).catch(err=>{
  view.setAttribute("aria-busy","false");view.innerHTML=frame("Carnet indisponible");error(err);
});


async function sharedRanks(pool,puzzle){
  const panel=document.createElement("section");
  panel.className="panel";
  panel.innerHTML='<h2>Classement public GitHub</h2><p>Temps déclarés, sans vérification. Pour participer, confirmez la création d’une issue sur GitHub. Votre identifiant GitHub, le dossier, le temps et la catégorie seront publics. Fermer l’issue retire le score du classement, mais elle reste publique.</p>';
  for(const aid of [0,1]){
    const best=pool.filter(a=>a.player===player&&a.helped===aid&&a.elapsed>0).sort((a,b)=>a.elapsed-b.elapsed)[0];
    if(!best)continue;
    const link=document.createElement("a");
    link.href=publish(best);
    link.target="_blank";
    link.rel="noopener noreferrer";
    link.className="accent";
    link.textContent="Publier mon meilleur temps "+(aid?"avec":"sans")+" aide · "+fmt(best.elapsed);
    panel.append(link,document.createElement("br"));
  }
  const results=document.createElement("div");
  results.textContent="Chargement des scores…";
  panel.append(results);
  view.append(panel);
  try{
    const issues=await loadScores();
    results.innerHTML=[0,1].map(aid=>{
      const rows=bestScores(issues,puzzle,aid);
      return "<h3>"+(aid?"Avec":"Sans")+" aide</h3>"+(rows.length?"<ol>"+rows.map(r=>"<li>"+e(r.login)+" · "+fmt(r.elapsed)+"</li>").join("")+"</ol>":"Aucun score publié.");
    }).join("")+'<p class="dim">Rouvrez Classements après une minute pour actualiser.</p>';
  }catch{
    results.textContent="Classement public indisponible. Réessayez plus tard. Vos résultats locaux restent accessibles.";
  }
}
