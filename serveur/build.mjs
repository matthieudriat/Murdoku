import {readFileSync as read, writeFileSync as write, mkdirSync as mkdir} from "node:fs";
const text=p=>read(p,"utf8");
mkdir("dist/server",{recursive:true});
const worker=text("worker.mjs").replace('if(path==="/")', 'if(path==="/app.js") return new Response(client,{headers:{"Content-Type":"text/javascript; charset=utf-8","Cache-Control":"no-store"}});\n  if(path==="/style.css") return new Response(css,{headers:{"Content-Type":"text/css; charset=utf-8","Cache-Control":"no-store"}});\n  if(path==="/")');
write("dist/server/index.js","const page="+JSON.stringify(text("index.html"))+";\nconst css="+JSON.stringify(text("style.css"))+";\nconst client="+JSON.stringify(text("app.js"))+";\n"+worker);
