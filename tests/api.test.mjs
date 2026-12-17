import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.js";
import {makeDb} from "./local-db.mjs";
const DB=makeDb(),env={DB};
async function call(path,{owner="test-user",method="GET",data,origin}={}){
 const headers={};if(owner)headers["oai-authenticated-user-id"]=owner;if(data)headers["content-type"]="application/json";if(origin)headers.origin=origin;
 const res=await worker.fetch(new Request("https://tadaa.example"+path,{method,headers,body:data?JSON.stringify(data):undefined}),env);
 let d;if(res.headers.get("content-type")?.includes("application/json"))d=await res.json();return {status:res.status,data:d,response:res};
}
test("menu and food image are served",async()=>{
 const a=await call("/api/menu",{owner:null});assert.equal(a.status,200);assert.equal(a.data.menu.length,6);
 const image=await call("/assets/dish-0.jpg",{owner:null});assert.equal(image.status,200);assert.equal(image.response.headers.get("content-type"),"image/jpeg");
 const page=await call("/",{owner:null});assert.match(await page.response.text(),/Good food/);
});
test("end-to-end order flow validates prices, protects ownership, and preserves status",async()=>{
 const unauth=await call("/api/orders",{owner:null});assert.equal(unauth.status,401);
 const payload={request_id:crypto.randomUUID(),city:"Ahmedabad",fulfillment:"delivery",items:[{id:"paneer-wrap",qty:2,price:1}]};
 const cross=await call("/api/orders",{method:"POST",data:payload,origin:"https://malicious.example"});assert.equal(cross.status,403);
 const created=await call("/api/orders",{method:"POST",data:payload});assert.equal(created.status,201);const o=created.data.order;assert.equal(o.total,413);assert.equal(o.status,"placed");
 const duplicate=await call("/api/orders",{method:"POST",data:payload});assert.equal(duplicate.data.order.id,o.id);
 const other=await call("/api/orders",{owner:"other-user"});assert.equal(other.data.orders.length,0);
 const forbidden=await call("/api/orders/status",{owner:"other-user",method:"POST",data:{id:o.id,status:"accepted"}});assert.equal(forbidden.status,404);
 let jump=await call("/api/orders/status",{method:"POST",data:{id:o.id,status:"completed"}});assert.equal(jump.status,409);
 for(const status of ["accepted","preparing","ready","completed"]){const u=await call("/api/orders/status",{method:"POST",data:{id:o.id,status}});assert.equal(u.status,200);assert.equal(u.data.order.status,status)}
 const history=await call("/api/orders");assert.equal(history.data.orders.length,1);assert.equal(history.data.orders[0].status,"completed");
});
test("reject invalid items and handle pickup",async()=>{
 const invalid=await call("/api/orders",{method:"POST",data:{request_id:crypto.randomUUID(),city:"Ahmedabad",fulfillment:"pickup",items:[{id:"fake",qty:1}]}});assert.equal(invalid.status,400);
 const a=await call("/api/orders",{method:"POST",data:{request_id:crypto.randomUUID(),city:"Anand",fulfillment:"pickup",items:[{id:"masala-dosa",qty:1}]}});assert.equal(a.status,201);assert.equal(a.data.order.total,159);
 const cancelled=await call("/api/orders/status",{method:"POST",data:{id:a.data.order.id,status:"cancelled"}});assert.equal(cancelled.data.order.status,"cancelled")
});
