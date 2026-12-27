const repo="matthieudriat/Murdoku";
const prefix="Murdoku v1";
export function publish(a){
  const title=prefix+" "+a.puzzle+" "+(a.helped?"avec":"sans")+" aide "+a.elapsed+" ms";
  const body="Temps déclaré pour le classement public de Murdoku. Fermer cette issue retire le score du classement.";
  return "https://github.com/"+repo+"/issues/new?"+new URLSearchParams({title,body});
}

export function bestScores(issues,puzzle,aid){
  const best=new Map();
  for(const issue of issues){
    if(issue.pull_request||issue.state!=="open"||issue.user?.type!=="User")continue;
    const m=/^Murdoku v1 (dossier-[1-5]) (avec|sans) aide ([1-9]\d{0,11}) ms$/.exec(issue.title);
    if(!m||m[1]!==puzzle||Number(m[2]==="avec")!==aid)continue;
    const {id,login}=issue.user;
    const elapsed=Number(m[3]);
    if(!best.has(id)||elapsed<best.get(id).elapsed)best.set(id,{login,elapsed});
  }
  return [...best.values()].sort((a,b)=>a.elapsed-b.elapsed);
}

let cache,expires=0,pending;
export function loadScores(){
  if(Date.now()<expires)return Promise.resolve(cache);
  if(!pending)pending=readPages().finally(()=>{pending=null;});
  return pending;
}
async function readPages(){
  const issues=[];
  for(let page=1;page<=20;page++){
    const response=await fetch("https://api.github.com/repos/"+repo+"/issues?state=open&per_page=100&page="+page,{credentials:"omit",signal:AbortSignal.timeout(10000)});
    if(!response.ok)throw Error("GitHub indisponible");
    issues.push(...await response.json());
    if(!response.headers.get("link")?.includes('rel="next"')){
      cache=issues;
      expires=Date.now()+60000;
      return cache;
    }
  }
  throw Error("Trop de résultats");
}
