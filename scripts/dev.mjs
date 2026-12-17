import http from "node:http";
import worker from "../worker/index.js";
import {makeDb} from "../tests/local-db.mjs";
const env={DB:makeDb()};
const PORT=Number(process.env.PORT||process.env.SITES_PORT||3000);
http.createServer(async(req,res)=>{
 try{
 const chunks=[];for await(const chunk of req)chunks.push(chunk);
 const headers=new Headers();for(const [k,v] of Object.entries(req.headers))if(v)headers.set(k,Array.isArray(v)?v.join(","):v);
 headers.set("oai-authenticated-user-id","local-preview-user");
 const request=new Request("http://"+(req.headers.host||"localhost:"+PORT)+req.url,{method:req.method,headers,body:["GET","HEAD"].includes(req.method)?undefined:Buffer.concat(chunks)});
 const response=await worker.fetch(request,env);res.writeHead(response.status,Object.fromEntries(response.headers.entries()));res.end(Buffer.from(await response.arrayBuffer()));
 }catch(e){console.error(e);res.writeHead(500);res.end("Preview error")}
}).listen(PORT,"0.0.0.0",()=>console.log("Local demo preview on "+PORT));
