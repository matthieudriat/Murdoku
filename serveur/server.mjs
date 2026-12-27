import {createServer} from "node:http";
import {DatabaseSync} from "node:sqlite";
import {readFileSync,mkdirSync} from "node:fs";
import worker from "./dist/server/index.js";
const dir=process.env.DATA_DIR||"data";
mkdirSync(dir,{recursive:true});
const sql=new DatabaseSync(dir+"/carnet.sqlite");
sql.exec(readFileSync("schema.sql","utf8"));
sql.exec("CREATE TABLE IF NOT EXISTS photos(id TEXT PRIMARY KEY, body BLOB, type TEXT)");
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
const bucket={
 async put(id,stream,meta){
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
  sql.prepare("INSERT INTO photos VALUES (?,?,?)").run(id,bytes,meta.httpMetadata.contentType);
 },
 get(id){
  const row=sql.prepare("SELECT * FROM photos WHERE id=?").get(id);
  return row&&{body:row.body,httpMetadata:{contentType:row.type}};
 },
 delete(id){sql.prepare("DELETE FROM photos WHERE id=?").run(id);}
};
const port=Number(process.env.PORT||8790);
const origin=new URL(process.env.PUBLIC_URL||"http://127.0.0.1:"+port).origin;
const secure=origin.startsWith("https:");
const key=secure?"__Host-murdoku":"murdoku";
createServer(async(req,res)=>{
 try{
  const cookies=new Map((req.headers.cookie||"").split(/; */).map(x=>x.split("=")));
  let session=cookies.get(key);
  if(!/^[a-f0-9-]{36}$/.test(session||"")){
   session=crypto.randomUUID();
   res.setHeader("Set-Cookie",key+"="+session+"; Path=/; HttpOnly; SameSite=Lax; Max-Age=31536000"+(secure?"; Secure":""));
  }
  const headers=new Headers(req.headers);
  headers.set("oai-authenticated-user-id",session);
  const chunks=[];
  let size=0;
  for await(const chunk of req){
   size+=chunk.length;
   if(size>4200000){res.writeHead(413);res.end('{"error":"Fichier trop volumineux."}');return;}
   chunks.push(chunk);
  }
  const request=new Request(origin+req.url,{headers,method:req.method,body:size?Buffer.concat(chunks):undefined});
  const response=await worker.fetch(request,{DB:db,BUCKET:bucket});
  res.writeHead(response.status,Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
 }catch{res.writeHead(500);res.end('{"error":"Erreur du serveur."}');}
}).listen(port,secure?"0.0.0.0":"127.0.0.1");
