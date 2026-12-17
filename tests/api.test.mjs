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
 const a=await call("/api/menu",{owner:null});assert.equal(a.status,200);assert.ok(a.data.menu.length>350);assert.ok(a.data.restaurants.length>=15);
 const image=await call("/assets/dish-0.jpg",{owner:null});assert.equal(image.status,200);assert.equal(image.response.headers.get("content-type"),"image/jpeg");
 const page=await call("/",{owner:null});assert.match(await page.response.text(),/Ahmedabad’s finest tables/);
});
test("end-to-end order flow validates prices, protects ownership, and preserves status",async()=>{
 const unauth=await call("/api/orders",{owner:null});assert.equal(unauth.status,401);
 const payload={request_id:crypto.randomUUID(),city:"Ahmedabad",fulfillment:"delivery",items:[{id:"toroni-antipasti-arancini",qty:2,price:1}]};
 const cross=await call("/api/orders",{method:"POST",data:payload,origin:"https://malicious.example"});assert.equal(cross.status,403);
 const created=await call("/api/orders",{method:"POST",data:payload});assert.equal(created.status,201);const o=created.data.order;assert.equal(o.total,893);assert.equal(o.status,"placed");
 const duplicate=await call("/api/orders",{method:"POST",data:payload});assert.equal(duplicate.data.order.id,o.id);
 const other=await call("/api/orders",{owner:"other-user"});assert.equal(other.data.orders.length,0);
 const forbidden=await call("/api/orders/status",{owner:"other-user",method:"POST",data:{id:o.id,status:"accepted"}});assert.equal(forbidden.status,404);
 let jump=await call("/api/orders/status",{method:"POST",data:{id:o.id,status:"completed"}});assert.equal(jump.status,409);
 for(const status of ["accepted","preparing","ready","completed"]){const u=await call("/api/orders/status",{method:"POST",data:{id:o.id,status}});assert.equal(u.status,200);assert.equal(u.data.order.status,status)}
 const history=await call("/api/orders");assert.equal(history.data.orders.length,1);assert.equal(history.data.orders[0].status,"completed");
});
test("reject invalid items and handle pickup",async()=>{
 const invalid=await call("/api/orders",{method:"POST",data:{request_id:crypto.randomUUID(),city:"Ahmedabad",fulfillment:"pickup",items:[{id:"fake",qty:1}]}});assert.equal(invalid.status,400);
 const a=await call("/api/orders",{method:"POST",data:{request_id:crypto.randomUUID(),city:"Ahmedabad",fulfillment:"pickup",items:[{id:"toroni-antipasti-arancini",qty:1}]}});assert.equal(a.status,201);assert.equal(a.data.order.total,429);
 const cancelled=await call("/api/orders/status",{method:"POST",data:{id:a.data.order.id,status:"cancelled"}});assert.equal(cancelled.data.order.status,"cancelled")
});

test("reject mixed-restaurant baskets and unsupported launch cities",async()=>{
 const menu=(await call("/api/menu",{owner:null})).data.menu;
 const first=menu[0],second=menu.find(x=>x.restaurantId!==first.restaurantId);
 const base={request_id:crypto.randomUUID(),city:"Ahmedabad",fulfillment:"pickup"};
 const mixed=await call("/api/orders",{method:"POST",data:{...base,items:[{id:first.id,qty:1},{id:second.id,qty:1}]}});
 assert.equal(mixed.status,400);
 const otherCity=await call("/api/orders",{method:"POST",data:{...base,city:"Anand",items:[{id:first.id,qty:1}]}});
 assert.equal(otherCity.status,400);
});

test("all reference menu items and restaurants have photographic tiles",async()=>{
 const {data}=await call("/api/menu",{owner:null});
 assert.ok(data.menu.every(m=>Number.isInteger(m.photoIndex)&&m.photoIndex>=0&&m.photoIndex<72));
 assert.ok(data.restaurants.every(r=>Number.isInteger(r.photoIndex)&&r.photoIndex>=0&&r.photoIndex<16));
 for(const file of ["restaurant-photography","menu-photography","home-food-slides"]){
  const {status,response}=await call("/assets/"+file+".webp",{owner:null});
  assert.equal(status,200);
  assert.equal(response.headers.get("content-type"),"image/webp");
 }
 const {response}=await call("/",{owner:null});
 const page=await response.text();
 for(const dish of ["Margherita","Italian pasta","Indian thali","dosa"]) assert.ok(page.toLowerCase().includes(dish.toLowerCase()),dish);
 const credits=await call("/photo-credits.html",{owner:null});
 assert.equal(credits.status,200);
 assert.match(await credits.response.text(),/Pexels/);
});

test("every listed restaurant has a searchable priced menu and can place a demo item",async()=>{
 const {data}=await call("/api/menu",{owner:null});
 assert.equal(data.restaurants.length,16);
 assert.ok(data.menu.length>=1800);
 assert.equal(new Set(data.menu.map(m=>m.id)).size,data.menu.length);
 for(const r of data.restaurants){
  const items=data.menu.filter(m=>m.restaurantId===r.id);
  assert.ok(items.length>0,r.name);
  assert.ok(items.every(m=>Number.isInteger(m.price)&&m.price>0&&m.name&&m.category),r.name);
  assert.match(r.menuUrl,/^https:\/\//);
  const dish=items[0];
  const res=await call("/api/orders",{owner:"catalog-test-"+r.id,method:"POST",data:{request_id:crypto.randomUUID(),city:"Ahmedabad",fulfillment:"pickup",items:[{id:dish.id,qty:1}]}});
  assert.equal(res.status,201,r.name);
  assert.equal(res.data.order.total,dish.price,r.name);
 }
});
