import {DatabaseSync} from "node:sqlite";
import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
import {test} from "node:test";
import worker,{originals,solutions} from "./dist/server/index.js";

const sql=new DatabaseSync(":memory:");
sql.exec(readFileSync("schema.sql","utf8"));
const db={
  prepare(source){
    const statement=sql.prepare(source);
    function wrap(values){
      return {
        all:async()=>({results:statement.all(...values)}),
        first:async()=>statement.get(...values),
        run:async()=>statement.run(...values)
      };
    }
    return {...wrap([]),bind:(...v)=>wrap(v)};
  },
  batch:(list)=>Promise.all(list.map(s=>s.all()))
};
const items=new Map();
const bucket={
  async put(id,stream,meta){items.set(id,{body:await new Response(stream).arrayBuffer(),httpMetadata:meta.httpMetadata});},
  async get(id){return items.get(id);},
  async delete(id){items.delete(id);}
};
const origin="https://carnet.example";
async function request(path,method="GET",body,auth=true,from=origin){
  const headers={Origin:from};
  if(auth)headers["oai-authenticated-user-id"]="owner";
  if(body&&!(body instanceof FormData)){headers["Content-Type"]="application/json";body=JSON.stringify(body);}
  return worker.fetch(new Request(origin+path,{method,headers,body}),{DB:db,BUCKET:bucket});
}
test("five original grids each have one solution",()=>{
  assert.equal(originals.length,5);
  for(const p of originals)assert.deepEqual(solutions(p),[p.answer]);
});
test("authenticated workflow, version conflict, timer, help, results and photo",async()=>{
  assert.equal((await request("/")).status,200);
  assert.equal((await request("/app.js")).status,200);
  assert.equal((await request("/api/state","GET",undefined,false)).status,401);
  assert.equal((await request("/api/profiles","POST",{name:"Invité"},true,"https://other.example")).status,403);
  const player=await (await request("/api/profiles","POST",{name:"Matthieu"})).json();
  assert.equal((await request("/api/profiles","POST",{name:"matthieu"})).status,409);
  const p=originals[0],start={player:player.id,puzzle:p.id};
  let a=await (await request("/api/attempts","POST",start)).json();
  assert.equal((await (await request("/api/attempts","POST",start)).json()).id,a.id);
  const path="/api/attempts/"+a.id;
  async function patch(action,cells=a.cells){
    const reply=await request(path,"PATCH",{revision:a.revision,cells,action});
    assert.equal(reply.status,200);
    const data=await reply.json();
    a=data.attempt;return data;
  }
  await patch("pause");
  assert.equal(a.started,null);
  assert.equal((await request(path,"PATCH",{revision:0,cells:a.cells,action:"save"})).status,409);
  const paused=a.elapsed;
  await patch("resume");
  assert.equal(a.elapsed,paused);
  assert.match((await patch("hint")).message,/On en déduit/);
  assert.equal(a.helped,1);
  assert.match((await patch("check")).message,/reste/);
  const cells=a.cells.map((_,i)=>Number(i%4===p.answer[Math.floor(i/4)]));
  await patch("check",cells);
  assert.ok(a.finished);assert.equal(a.started,null);
  const form=new FormData();
  for(const [k,v] of Object.entries({title:"Grille personnelle",people:"A\nB\nC",places:"X\nY\nZ",rules:"1=1"}))form.set(k,v);
  assert.equal((await request("/api/puzzles","POST",form)).status,400);
  form.set("rules","1=1\n2=2");
  form.set("photo",new Blob([Uint8Array.of(255,216,255,217)],{type:"image/jpeg"}),"essai.jpg");
  const reply=await request("/api/puzzles","POST",form);
  assert.equal(reply.status,201);
  const created=await reply.json();
  assert.equal(created.answer,undefined);
  assert.equal((await request("/api/photos/"+created.id)).headers.get("Content-Type"),"image/jpeg");
  const state=await (await request("/api/state")).json();
  assert.equal(state.puzzles.length,6);assert.equal(state.attempts[0].id,a.id);
  const other=path=>worker.fetch(new Request(origin+path,{headers:{"oai-authenticated-user-id":"other"}}),{DB:db,BUCKET:bucket});
  const shared=await (await other("/api/state")).json();
  assert.equal(shared.scores[0].name,"Matthieu");
  assert.equal(shared.scores[0].elapsed,a.elapsed);
  assert.equal(shared.attempts.length,0);
  assert.equal(shared.profiles.length,0);
  assert.equal(shared.puzzles.length,5);
  assert.equal((await other("/api/photos/"+created.id)).status,404);
});
