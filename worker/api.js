const cities=new Set(["Ahmedabad"]);
const transitions={placed:["accepted","cancelled"],accepted:["preparing","cancelled"],preparing:["ready"],ready:["completed"],completed:[],cancelled:[]};
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const headers={"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"};
const js=(value,status=200)=>new Response(JSON.stringify(value),{status,headers});
const fail=(error,status=400)=>js({error},status);
function orderView(row){
 if(!row)return null;
 return {id:row.id,city:row.city,fulfillment:row.fulfillment,lines:JSON.parse(row.lines_json),subtotal:row.subtotal,delivery_fee:row.delivery_fee,total:row.total,status:row.status,created_at:row.created_at,updated_at:row.updated_at};
}
async function body(request){
 if(!request.headers.get("content-type")?.includes("application/json"))throw new Error("Expected JSON.");
 const text=await request.text();if(text.length>8192)throw new Error("Request too large.");
 const value=JSON.parse(text);if(!value||typeof value!=="object"||Array.isArray(value))throw new Error("Invalid request.");return value;
}
function sameOrigin(request){const origin=request.headers.get("origin");return !origin||origin===new URL(request.url).origin}
async function handle(request,env) {
 const url=new URL(request.url),path=url.pathname;
 if(request.method==="GET"&&path==="/api/menu")return js({restaurants:RESTAURANTS,menu:MENU,cities:[...cities],demo:true});
 if(path==="/api/health"&&request.method==="GET")return js({ok:true,demo:true});
 if(!path.startsWith("/api/")){
   if(request.method!=="GET"&&request.method!=="HEAD")return new Response("Method not allowed",{status:405});
   const asset=ASSETS[path];if(!asset)return new Response("Not found",{status:404});
   return new Response(request.method==="HEAD"?null:asset.encoding==="base64"?Uint8Array.from(atob(asset.content),c=>c.charCodeAt(0)):asset.content,{headers:{"Content-Type":asset.type,"X-Content-Type-Options":"nosniff","Cache-Control":path==="/"?"no-store":"public, max-age=3600","Content-Security-Policy":"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self' https://egikayuzvzsunzxccqgw.supabase.co; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com; base-uri 'none'; form-action 'self'"}});
 }
 const owner=request.headers.get("oai-authenticated-user-id");
 if(!owner)return fail("Sign in to save your demo orders.",401);
 if(!env.DB)return fail("The order database is not ready yet.",503);
 if(request.method==="POST"&&!sameOrigin(request))return fail("Cross-site requests are not allowed.",403);
 try{
  if(path==="/api/orders"&&request.method==="GET"){
   const {results}=await env.DB.prepare("SELECT * FROM orders WHERE owner_id=? ORDER BY created_at DESC LIMIT 100").bind(owner).all();
   return js({orders:results.map(orderView),demo:true});
  }
  if(path==="/api/orders"&&request.method==="POST"){
   let b;try{b=await body(request)}catch{return fail("Invalid order request.")}
   if(!uuid.test(b.request_id||"")||!cities.has(b.city)||!["delivery","pickup"].includes(b.fulfillment)||!Array.isArray(b.items)||b.items.length<1||b.items.length>20)return fail("Please check your basket and city.");
   const prior=await env.DB.prepare("SELECT * FROM orders WHERE owner_id=? AND request_id=?").bind(owner,b.request_id).first();
   if(prior)return js({order:orderView(prior),demo:true});
   const lines=[],seen=new Set();let restaurantId;
   for(const item of b.items){
    if(!item||typeof item.id!=="string"||!Number.isInteger(item.qty)||item.qty<1||item.qty>10||seen.has(item.id))return fail("Invalid basket quantity.");
    const dish=MENU.find(d=>d.id===item.id);if(!dish)return fail("Dish not found.");if(restaurantId&&restaurantId!==dish.restaurantId)return fail("Choose one restaurant per basket.");restaurantId=dish.restaurantId;seen.add(item.id);
    lines.push({id:dish.id,name:dish.name,restaurant:dish.restaurant,price:dish.price,qty:item.qty});
   }
   const subtotal=lines.reduce((a,x)=>a+x.price*x.qty,0),fee=b.fulfillment==="delivery"?35:0,total=subtotal+fee;
   const id=crypto.randomUUID(),now=new Date().toISOString();
   await env.DB.prepare("INSERT OR IGNORE INTO orders (id,owner_id,request_id,city,fulfillment,lines_json,subtotal,delivery_fee,total,status,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,'placed',?,?)").bind(id,owner,b.request_id,b.city,b.fulfillment,JSON.stringify(lines),subtotal,fee,total,now,now).run();
   const order=await env.DB.prepare("SELECT * FROM orders WHERE owner_id=? AND request_id=?").bind(owner,b.request_id).first();
   return js({order:orderView(order),demo:true},201);
  }
  if(path==="/api/orders/status"&&request.method==="POST"){
   let b;try{b=await body(request)}catch{return fail("Invalid status request.")}
   if(!uuid.test(b.id||"")||typeof b.status!=="string")return fail("Invalid order.");
   const row=await env.DB.prepare("SELECT * FROM orders WHERE owner_id=? AND id=?").bind(owner,b.id).first();
   if(!row)return fail("Order not found.",404);
   if(!transitions[row.status]?.includes(b.status))return fail("This status change isn't allowed.",409);
   const result=await env.DB.prepare("UPDATE orders SET status=?,updated_at=? WHERE owner_id=? AND id=? AND status=?").bind(b.status,new Date().toISOString(),owner,b.id,row.status).run();
   if(result.meta?.changes===0)return fail("Order has changed; refresh and try again.",409);
   const updated=await env.DB.prepare("SELECT * FROM orders WHERE owner_id=? AND id=?").bind(owner,b.id).first();
   return js({order:orderView(updated),demo:true});
  }
  return fail("Not found.",404);
 }catch(error){console.error("Tadaa order operation failed",error?.message);return fail("The ordering service is temporarily unavailable. Refresh and try again.",503)}
}
export default {fetch:handle};
