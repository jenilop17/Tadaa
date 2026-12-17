const DEMO_MENU=[
  {"id":"butter-chicken","name":"Butter Chicken & Naan","restaurant":"Tandoor Table","category":"North Indian","price":329,"veg":false,"description":"Creamy tomato curry, warm garlic naan and fragrant rice.","image":"dish-0.jpg","time":"25–35 min"},
  {"id":"paneer-wrap","name":"Paneer Tikka Wrap","restaurant":"Tandoor Table","category":"Wraps","price":189,"veg":true,"description":"Charred paneer, crunchy greens and mint chutney.","image":"dish-1.jpg","time":"25–35 min"},
  {"id":"margherita","name":"Classic Margherita","restaurant":"Crust & Co.","category":"Pizza","price":289,"veg":true,"description":"Wood-fired crust, mozzarella, tomato and fresh basil.","image":"dish-2.jpg","time":"30–40 min"},
  {"id":"veggie-burger","name":"Crispy Veggie Burger","restaurant":"Crust & Co.","category":"Burgers","price":219,"veg":true,"description":"Golden veggie patty, house sauce and crisp fries.","image":"dish-3.jpg","time":"30–40 min"},
  {"id":"masala-dosa","name":"Golden Masala Dosa","restaurant":"South Street","category":"South Indian","price":159,"veg":true,"description":"Crisp dosa, spiced potato filling and coconut chutney.","image":"dish-4.jpg","time":"20–30 min"},
  {"id":"steamed-momos","name":"Steamed Veg Momos","restaurant":"South Street","category":"Momos","price":149,"veg":true,"description":"Soft vegetable dumplings served with fiery chilli dip.","image":"dish-5.jpg","time":"20–30 min"}
];
/* Public Pages fallback for evaluation only: no backend, no real orders. */
(function(){
"use strict";
const key="tadaa-demo-orders-v1",cities=["Ahmedabad","Anand","Vadodara"];
const transitions={placed:["accepted","cancelled"],accepted:["preparing","cancelled"],preparing:["ready"],ready:["completed"],completed:[],cancelled:[]};
function read(){try{const data=JSON.parse(localStorage.getItem(key)||"[]");return Array.isArray(data)?data:[]}catch{return []}}
function write(orders){try{localStorage.setItem(key,JSON.stringify(orders));}catch{throw new Error("Local storage is unavailable. Enable it to save demo orders.")}}
window.tadaaDemoApi=async function(path,opts={}){
 if(path==="/menu")return {menu:DEMO_MENU,cities,demo:true};
 const rows=read();
 if(path==="/orders"&&opts.method!=="POST")return {orders:rows,demo:true};
 const b=JSON.parse(opts.body||"{}");
 if(path==="/orders"&&opts.method==="POST"){
   const prior=rows.find(o=>o.request_id===b.request_id);if(prior)return {order:prior,demo:true};
   if(!cities.includes(b.city)||!["delivery","pickup"].includes(b.fulfillment)||!Array.isArray(b.items)||!b.items.length||b.items.length>DEMO_MENU.length)throw new Error("Invalid basket.");
   const used=new Set(),lines=b.items.map(x=>{const dish=DEMO_MENU.find(d=>d.id===x.id);if(!dish||used.has(x.id)||!Number.isInteger(x.qty)||x.qty<1||x.qty>10)throw new Error("Invalid item.");used.add(x.id);return {id:dish.id,name:dish.name,restaurant:dish.restaurant,price:dish.price,qty:x.qty}});
   const subtotal=lines.reduce((a,x)=>a+x.price*x.qty,0),fee=b.fulfillment==="delivery"?35:0,now=new Date().toISOString();
   const o={id:crypto.randomUUID(),request_id:b.request_id,city:b.city,fulfillment:b.fulfillment,lines,subtotal,delivery_fee:fee,total:subtotal+fee,status:"placed",created_at:now,updated_at:now};
   write([o,...rows].slice(0,100));return {order:o,demo:true};
 }
 if(path==="/orders/status"&&opts.method==="POST"){const o=rows.find(x=>x.id===b.id);if(!o||!transitions[o.status]?.includes(b.status))throw new Error("Invalid status change.");o.status=b.status;o.updated_at=new Date().toISOString();write(rows);return {order:o,demo:true}}
 throw new Error("Demo route not found.");
};
})();
