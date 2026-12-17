"use strict";
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const states=["placed","accepted","preparing","ready","completed"];
const labels={placed:"Order placed",accepted:"Accepted",preparing:"Preparing",ready:"Ready",completed:"Completed",cancelled:"Cancelled"};
let menu=[],category="All",basket={},view="menu",toastTimer,requestKey=null,ordersLoad=0;
try{const b=JSON.parse(localStorage.getItem("tadaa-basket-v1")||"{}");if(b&&typeof b==="object"&&!Array.isArray(b))basket=b;const city=localStorage.getItem("tadaa-city");if([...$("#city").options].some(o=>o.value===city))$("#city").value=city}catch{}
function save(){try{localStorage.setItem("tadaa-basket-v1",JSON.stringify(basket))}catch{}}
function toast(s){$("#toast").textContent=s;$("#toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),2500)}
async function api(path,options={}){
  if(window.tadaaCloudOrders?.available() && view!=="kitchen" && path==="/orders"){return options.method==="POST"?window.tadaaCloudOrders.place(options.body):window.tadaaCloudOrders.list();}
  if(window.tadaaDemoApi)return window.tadaaDemoApi(path,options);
  const response=await fetch("/api"+path,{credentials:"same-origin",...options,headers:{"Content-Type":"application/json",...(options.headers||{})}});
  let data;try{data=await response.json()}catch{throw new Error("Unable to reach the demo ordering service. Please refresh.")}
  if(!response.ok)throw new Error(data.error||"Something went wrong. Try again.");return data;
}
function rows(){return menu.flatMap(item=>Number.isInteger(basket[item.id])&&basket[item.id]>0?[{...item,qty:Math.min(basket[item.id],10)}]:[])}
function totals(method="delivery"){const r=rows();const subtotal=r.reduce((a,b)=>a+b.price*b.qty,0),count=r.reduce((a,b)=>a+b.qty,0),fee=count&&method==="delivery"?35:0;return {subtotal,count,fee,total:subtotal+fee}}
function qty(item,amount){return '<div class="qty"><button data-delta="-1" data-id="'+esc(item.id)+'" aria-label="Remove one '+esc(item.name)+'">−</button><span>'+amount+'</span><button data-delta="1" data-id="'+esc(item.id)+'" aria-label="Add one '+esc(item.name)+'">+</button></div>'}
function summary(t){return '<div class="summary-row"><span>Subtotal</span><strong>'+money(t.subtotal)+'</strong></div><div class="summary-row"><span>Demo delivery fee</span><strong>'+money(t.fee)+'</strong></div><div class="summary-row total"><span>Total</span><span>'+money(t.total)+'</span></div>'}
function renderCategories(){
 const cats=["All",...new Set(menu.map(x=>x.category))];
 $("#category-strip").innerHTML=cats.map(c=>'<button class="category-card '+(c===category?"active":"")+'" data-category="'+esc(c)+'" aria-pressed="'+String(c===category)+'">'+(c==="All"?'<span class="all-icon">✳</span>':'<img src="assets/'+esc(menu.find(x=>x.category===c).image)+'" alt="">')+'<span>'+esc(c==="All"?"All food":c)+'</span></button>').join("");
}
function renderMenu(){
 const q=$("#search").value.trim().toLowerCase(),veg=$("#veg-only").checked;
 const matches=menu.filter(x=>(category==="All"||x.category===category)&&(!veg||x.veg)&&(!q||[x.name,x.restaurant,x.category,x.description].join(" ").toLowerCase().includes(q)));
 $("#result-count").textContent=matches.length+" dish"+(matches.length===1?"":"es")+" · 3 sample kitchens";
 $("#clear-search").hidden=!q;
 $("#dish-grid").innerHTML=matches.length?matches.map(x=>'<article class="dish-card"><div class="dish-photo"><img src="assets/'+esc(x.image)+'" alt="'+esc(x.name)+'" loading="lazy"><span class="time">'+esc(x.time)+'</span></div><div class="dish-info"><div class="restaurant"><span class="veg-dot '+(x.veg?"":"nonveg")+'" role="img" aria-label="'+(x.veg?"Vegetarian":"Nonvegetarian")+'"></span>'+esc(x.restaurant)+'</div><h3>'+esc(x.name)+'</h3><p>'+esc(x.description)+'</p><div class="dish-bottom"><span class="price">'+money(x.price)+'</span>'+(basket[x.id]>0?qty(x,basket[x.id]):'<button class="add" data-delta="1" data-id="'+esc(x.id)+'" aria-label="Add '+esc(x.name)+'">Add +</button>')+'</div></div></article>').join(""):'<div class="no-results">No matching dishes. Try another search or category.</div>';
}
function renderBasket(){
 const r=rows(),t=totals();
 $("#basket-items").innerHTML=r.length?r.map(x=>'<div class="cart-item"><img src="assets/'+esc(x.image)+'" alt=""><div class="cart-info"><strong>'+esc(x.name)+'</strong><small>'+money(x.price*x.qty)+'</small></div>'+qty(x,x.qty)+'</div>').join(""):'<div class="empty"><span class="empty-symbol">◌</span><strong>Nothing in your basket yet</strong><span>Good food is just a tap away.</span></div>';
 $("#basket-totals").innerHTML=r.length?'<div class="summary">'+summary(t)+'</div>':"";
 $("#basket-sub").textContent=t.count?t.count+" item"+(t.count===1?"":"s")+" selected":"Make it a good meal.";
 $("#nav-count").textContent=t.count;
 $("#checkout").disabled=!t.count;
 $("#checkout").textContent=t.count?"Checkout · "+money(t.total):"Checkout";
 $("#mobile-cart").hidden=!t.count||view!=="menu";
 $("#mobile-cart-count").textContent=t.count+" item"+(t.count===1?"":"s")+" · View basket";
 $("#mobile-cart-total").textContent=money(t.total);
}
function change(id,delta){
 if(!menu.some(x=>x.id===id))return;
 let old=Number(basket[id])||0,n=Math.max(0,Math.min(10,old+delta));if(n===old)return;
 if(n)basket[id]=n;else delete basket[id];
 requestKey=null;save();renderMenu();renderBasket();
 if(old===0&&n>0)toast("Added to your basket");
}
function setView(v){
 view=v;ordersLoad++;for(const k of ["menu","orders","kitchen"]){$("#"+k+"-view").hidden=k!==v;const btn=$('[data-view="'+k+'"]');btn.classList.toggle("active",k===v);btn.setAttribute("aria-current",k===v?"page":"false")}
 $("#basket").classList.remove("open");renderBasket();if(v!=="menu")loadOrders(v);window.scrollTo({top:0,behavior:"instant"});
}
function openBasket(){if(view!=="menu")setView("menu");$("#basket").classList.add("open");if(innerWidth>760)$("#basket").scrollIntoView({block:"nearest",behavior:"smooth"});}
function currentMethod(){return $("#order-form").elements.fulfillment.value}
function refreshSummary(){$("#checkout-summary").innerHTML=summary(totals(currentMethod()))}
function openCheckout(){if(!rows().length)return;$("#checkout-info").textContent=window.tadaaCloudOrders?.available()?"This saves a test order to your account. No payment, personal address, or actual delivery required.":"This places a test order only. No payment, personal address, or actual delivery required.";$("#checkout-error").textContent="";refreshSummary();$("#checkout-dialog").showModal();}
function orderCard(o,kitchen){
 const active=states.indexOf(o.status);
 const next=active>=0&&active<states.length-1?states[active+1]:null;
 const date=new Date(o.created_at);const when=Number.isNaN(date.getTime())?"":date.toLocaleString();
 return '<article class="order-card"><div class="order-head"><h3>Order #'+esc(o.id.slice(0,8).toUpperCase())+'</h3><span class="order-status '+esc(o.status)+'">'+esc(labels[o.status]||o.status)+'</span></div><p class="order-meta">'+esc(o.city)+' · '+esc(o.fulfillment==="delivery"?"Demo delivery":"Demo pickup")+' · '+esc(when)+'</p>'+o.lines.map(x=>'<div class="order-line"><span>'+esc(x.qty)+' × '+esc(x.name)+' <small>('+esc(x.restaurant)+')</small></span><strong>'+money(x.price*x.qty)+'</strong></div>').join("")+'<div class="order-line"><span>Demo delivery fee</span><span>'+money(o.delivery_fee)+'</span></div><div class="order-total"><span>Total</span><span>'+money(o.total)+'</span></div>'+(o.status==="cancelled"?'':'<div class="timeline" aria-label="Order progress: '+esc(labels[o.status])+'">'+states.map((_,i)=>'<span class="'+(i<=active?"done":"")+'"></span>').join("")+'</div>')+(kitchen&&next?'<div class="order-actions"><button class="primary" data-order="'+esc(o.id)+'" data-status="'+esc(next)+'">'+esc({accepted:"Accept order",preparing:"Start preparing",ready:"Mark ready",completed:"Complete order"}[next])+'</button>'+(['placed','accepted'].includes(o.status)?'<button class="secondary" data-order="'+esc(o.id)+'" data-status="cancelled">Cancel demo order</button>':'')+'</div>':'')+'</article>';
}
async function loadOrders(v){
 const loadId=++ordersLoad;
 if(v==="orders")$("#orders-description").textContent=window.tadaaCloudOrders?.available()?"Your account’s saved test orders. No live deliveries or charges.":"Your sample orders saved on this device.";
 const el=$("#"+v+"-list");el.innerHTML='<div class="no-results">Loading saved orders…</div>';
 try{const d=await api("/orders");if(view!==v||loadId!==ordersLoad)return;const items=d.orders||[];el.innerHTML=items.length?items.map(o=>orderCard(o,v==="kitchen")).join(""):'<div class="no-results"><strong>No demo orders yet.</strong><p>Choose something delicious, then place your first test order.</p><button class="secondary" data-view="menu" style="margin-top:12px">Explore the menu</button></div>'}
 catch(e){if(view!==v||loadId!==ordersLoad)return;el.innerHTML='<p class="error">'+esc(e.message)+'</p>'}
}
document.addEventListener("click",async ev=>{
 const b=ev.target.closest("button");if(!b)return;
 if(b.dataset.delta){change(b.dataset.id,Number(b.dataset.delta));return}
 if(b.dataset.view){setView(b.dataset.view);return}
 if(b.dataset.category){category=b.dataset.category;renderCategories();renderMenu();return}
 if(b.dataset.order){b.disabled=true;try{await api("/orders/status",{method:"POST",body:JSON.stringify({id:b.dataset.order,status:b.dataset.status})});toast("Demo order updated");await loadOrders("kitchen")}catch(e){toast(e.message);b.disabled=false}}
});
$("#search").addEventListener("input",renderMenu);$("#veg-only").addEventListener("change",renderMenu);
$("#clear-search").onclick=()=>{$("#search").value="";renderMenu();$("#search").focus()};
$("#city").onchange=()=>{try{localStorage.setItem("tadaa-city",$("#city").value)}catch{};requestKey=null;toast("Sample city changed")};
$("#cart-top").onclick=openBasket;$("#mobile-cart").onclick=openBasket;$("#close-basket").onclick=()=>$("#basket").classList.remove("open");
$("#browse").onclick=()=>$(".categories").scrollIntoView({behavior:"smooth"});$("#checkout").onclick=openCheckout;$("#close-checkout").onclick=()=>$("#checkout-dialog").close();
$("#order-form").addEventListener("change",()=>{requestKey=null;refreshSummary()});
window.addEventListener("tadaa:authchange",()=>{requestKey=null;if(view==="orders")loadOrders("orders");});
$("#refresh-orders").onclick=()=>loadOrders("orders");$("#refresh-kitchen").onclick=()=>loadOrders("kitchen");
$("#order-form").addEventListener("submit",async ev=>{
 ev.preventDefault();if(!rows().length)return;const b=$("#place-order");b.disabled=true;b.textContent="Placing demo order…";$("#checkout-error").textContent="";
 try{
  requestKey=requestKey||crypto.randomUUID();
  await api("/orders",{method:"POST",body:JSON.stringify({request_id:requestKey,city:$("#city").value,fulfillment:currentMethod(),items:rows().map(x=>({id:x.id,qty:x.qty}))})});
  basket={};requestKey=null;save();renderMenu();renderBasket();$("#checkout-dialog").close();setView("orders");toast("Tadaa! Your demo order is placed.");
 }catch(e){$("#checkout-error").textContent=e.message}finally{b.disabled=false;b.textContent="Place demo order"}
});
(async()=>{try{const d=await api("/menu");menu=d.menu;for(const k of Object.keys(basket))if(!menu.some(x=>x.id===k)||!Number.isInteger(basket[k])||basket[k]<1||basket[k]>10)delete basket[k];save();renderCategories();renderMenu();renderBasket()}catch(e){$("#dish-grid").innerHTML='<p class="error">'+esc(e.message)+'</p>';$("#result-count").textContent="Menu unavailable"}})();
