"use strict";
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const states=["placed","accepted","preparing","ready","picked_up","delivering","completed"];
const labels={placed:"Order placed",accepted:"Accepted",preparing:"Preparing",ready:"Ready",completed:"Completed",cancelled:"Cancelled"};
let menu=[],restaurants=[],category="All",menuCategory="All",activeRestaurant=null,pendingItem=null,basket={},view="menu",toastTimer,requestKey=null,ordersLoad=0;
try{const b=JSON.parse(localStorage.getItem("tadaa-basket-v1")||"{}");if(b&&typeof b==="object"&&!Array.isArray(b))basket=b;const city=localStorage.getItem("tadaa-city");if([...$("#city").options].some(o=>o.value===city))$("#city").value=city}catch{}
function save(){try{localStorage.setItem("tadaa-basket-v1",JSON.stringify(basket))}catch{}}
function toast(s){$("#toast").textContent=s;$("#toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),2500)}
async function api(path,options={}){
  if(window.tadaaCloudOrders?.available() && path==="/orders"){return options.method==="POST"?window.tadaaCloudOrders.place(options.body):window.tadaaCloudOrders.list();}
  if(window.tadaaDemoApi)return window.tadaaDemoApi(path,options);
  const response=await fetch("/api"+path,{credentials:"same-origin",...options,headers:{"Content-Type":"application/json",...(options.headers||{})}});
  let data;try{data=await response.json()}catch{throw new Error("Unable to reach the demo ordering service. Please refresh.")}
  if(!response.ok)throw new Error(data.error||"Something went wrong. Try again.");return data;
}
function rows(){return menu.flatMap(item=>Number.isInteger(basket[item.id])&&basket[item.id]>0?[{...item,qty:Math.min(basket[item.id],10)}]:[])}
function totals(method="delivery"){const r=rows();const subtotal=r.reduce((a,b)=>a+b.price*b.qty,0),count=r.reduce((a,b)=>a+b.qty,0),fee=count&&method==="delivery"?35:0;return {subtotal,count,fee,total:subtotal+fee}}
function qty(item,amount){return '<div class="qty"><button data-delta="-1" data-id="'+esc(item.id)+'" aria-label="Remove one '+esc(item.name)+'">−</button><span>'+amount+'</span><button data-delta="1" data-id="'+esc(item.id)+'" aria-label="Add one '+esc(item.name)+'">+</button></div>'}
function summary(t){return '<div class="summary-row"><span>Subtotal</span><strong>'+money(t.subtotal)+'</strong></div><div class="summary-row"><span>Demo delivery fee</span><strong>'+money(t.fee)+'</strong></div><div class="summary-row total"><span>Total</span><span>'+money(t.total)+'</span></div>'}
const filters=["All","Premium dining","Heritage dining","Artisan dining","Ahmedabad classics","Veg restaurants","Menu available in Tadaa"];
function renderCategories(){
 $("#category-strip").innerHTML=filters.map(c=>'<button class="filter-pill '+(c===category?"active":"")+'" data-category="'+esc(c)+'" aria-pressed="'+String(c===category)+'">'+esc(c==="All"?"All restaurants":c)+'</button>').join("");
}
function photoStyle(index,cols,rows){
 const i=Number.isInteger(index)&&index>=0&&index<cols*rows?index:0;
 return '--photo-x:'+((i%cols)*100/(cols-1))+'%;--photo-y:'+(Math.floor(i/cols)*100/(rows-1))+'%;--photo-size:'+(cols*100)+'% '+(rows*100)+'%';
}
function restaurantPhoto(x){return '<span class="restaurant-photo" aria-hidden="true" style="'+photoStyle(x.photoIndex,4,4)+'"></span>'}
function menuThumb(x){return '<span class="menu-thumb" aria-hidden="true" style="'+photoStyle(x.photoIndex,8,9)+'"></span>'}
function renderDirectory(){
 const q=$("#search").value.trim().toLowerCase();
 const matches=restaurants.filter(x=>(category==="All"||(category==="Veg restaurants"?x.veg===true:category==="Menu available in Tadaa"?menu.some(m=>m.restaurantId===x.id):x.kind===category||(category==="Premium dining"&&["Experiential dining","Destination dining"].includes(x.kind))))&&(!q||[x.name,x.area,x.cuisine,x.kind,x.id].join(" ").toLowerCase().includes(q)));
 $("#result-count").textContent=matches.length+" restaurant"+(matches.length===1?"":"s")+" · Ahmedabad";
 $("#clear-search").hidden=!q;
 $("#restaurant-grid").innerHTML=matches.length?matches.map(x=>{
  const dishes=menu.filter(m=>m.restaurantId===x.id);
  return '<button class="restaurant-card" data-restaurant="'+esc(x.id)+'"><div class="restaurant-art '+esc(x.color)+'" aria-hidden="true">'+restaurantPhoto(x)+'<span class="art-type">'+esc(x.kind)+'</span><span class="photo-indicator">Illustrative photo</span></div><div class="restaurant-info"><h3>'+esc(x.name)+'</h3><p>'+esc(x.cuisine)+'</p><div class="restaurant-meta">'+esc(x.area)+(x.veg===true?' · Vegetarian':'')+'</div><div class="restaurant-bottom"><span>'+esc(dishes.length?dishes.length+" priced items":"Source menu")+'</span><strong>View menu →</strong></div></div></button>';
 }).join(""):'<div class="no-results">No matching restaurants. Try a different name or filter.</div>';
}
function renderMenu(){
 if(!activeRestaurant)return;
 const r=restaurants.find(x=>x.id===activeRestaurant);if(!r)return;
 const items=menu.filter(m=>m.restaurantId===r.id),cats=["All",...new Set(items.map(x=>x.category))];
 $("#restaurant-header").innerHTML='<div class="restaurant-detail"><div class="venue-header-photo">'+restaurantPhoto(r)+'<span class="photo-indicator">Illustrative photo</span></div><p class="venue-type">'+esc(r.kind)+'</p><h2>'+esc(r.name)+'</h2><p>'+esc(r.area)+' · '+esc(r.cuisine)+'</p><p class="source-note">'+esc(r.menuNote)+' No live restaurant orders. Source reviewed '+esc(r.checked)+'.</p><a class="menu-source-link" href="'+esc(r.menuUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(r.sourceType)+' ↗</a>'+(r.galleryUrl?'<a class="menu-source-link venue-gallery" href="'+esc(r.galleryUrl)+'" target="_blank" rel="noopener noreferrer">See venue photos ↗</a>':"")+'</div>';
 $("#menu-controls").hidden=!items.length;
 $("#menu-categories").innerHTML=cats.map(x=>'<button class="filter-pill '+(x===menuCategory?"active":"")+'" data-menu-category="'+esc(x)+'" aria-pressed="'+String(x===menuCategory)+'">'+esc(x==="All"?"Full preview":x)+'</button>').join("");
 const q=$("#menu-search").value.trim().toLowerCase(),matched=items.filter(x=>(menuCategory==="All"||x.category===menuCategory)&&(!q||[x.name,x.category].join(" ").toLowerCase().includes(q)));
 if(!items.length){$("#dish-grid").innerHTML='<div class="no-results"><strong>See the restaurant’s menu</strong><p>The published source is linked above. We’re waiting for confirmed menu data before enabling demo basket items here.</p></div>';return}
 $("#dish-grid").innerHTML=matched.length?[...new Set(matched.map(x=>x.category))].map(c=>'<section class="menu-group"><h3>'+esc(c)+'</h3>'+matched.filter(x=>x.category===c).map(x=>'<div class="menu-row"><div class="menu-item-info">'+menuThumb(x)+'<div class="menu-item-copy"><h4>'+esc(x.name)+'</h4><span class="price">'+money(x.price)+'</span></div></div>'+(basket[x.id]>0?qty(x,basket[x.id]):'<button class="add" data-delta="1" data-id="'+esc(x.id)+'" aria-label="Add '+esc(x.name)+'">Add +</button>')+'</div>').join("")+'</section>').join(""):'<div class="no-results">No matching dishes. Try another search.</div>';
}
function selectRestaurant(id){
 if(!restaurants.some(x=>x.id===id))return;
 activeRestaurant=id;menuCategory="All";$("#menu-search").value="";
 $("#restaurant-directory").hidden=true;$("#restaurant-menu").hidden=false;
 $(".hero").hidden=true;$(".earn-panel").hidden=true;renderMenu();
 window.scrollTo({top:0,behavior:"instant"});
}
function backToDirectory(scroll=true){
 activeRestaurant=null;$("#restaurant-directory").hidden=false;$("#restaurant-menu").hidden=true;$(".hero").hidden=false;$(".earn-panel").hidden=false;renderDirectory();
 if(scroll)$("#restaurant-content").scrollIntoView({behavior:"instant",block:"start"});
}
function renderBasket(){
 const r=rows(),t=totals();
 $("#basket-items").innerHTML=r.length?r.map(x=>'<div class="cart-item">'+menuThumb(x)+'<div class="cart-info"><strong>'+esc(x.name)+'</strong><small>'+money(x.price*x.qty)+'</small></div>'+qty(x,x.qty)+'</div>').join(""):'<div class="empty"><span class="empty-symbol">◌</span><strong>Nothing in your basket yet</strong><span>Good food is just a tap away.</span></div>';
 $("#basket-totals").innerHTML=r.length?'<div class="summary">'+summary(t)+'</div>':"";
 $("#basket-sub").textContent=t.count?r[0].restaurant+" · "+t.count+" item"+(t.count===1?"":"s"):"Choose a restaurant to begin.";
 $("#nav-count").textContent=t.count;
 $("#checkout").disabled=!t.count;
 $("#checkout").textContent=t.count?"Checkout · "+money(t.total):"Checkout";
 $("#mobile-cart").hidden=!t.count||view!=="menu";
 $("#mobile-cart-count").textContent=t.count+" item"+(t.count===1?"":"s")+" · View basket";
 $("#mobile-cart-total").textContent=money(t.total);
}
function change(id,delta){
 const item=menu.find(x=>x.id===id);if(!item)return;
 const existing=rows();if(delta>0&&existing.length&&existing[0].restaurantId!==item.restaurantId){pendingItem=id;$("#switch-dialog").showModal();return}
 if(delta>0&&!basket[id]&&existing.length>=20){toast("A demo basket can contain up to 20 different items.");return}
 let old=Number(basket[id])||0,n=Math.max(0,Math.min(10,old+delta));if(n===old)return;
 if(n)basket[id]=n;else delete basket[id];
 requestKey=null;save();renderMenu();renderBasket();
 if(old===0&&n>0)toast("Added to your basket");
}
function setView(v){
 if(v!=="orders")window.tadaaTracker?.stopLocation();view=v;if(v==="menu")backToDirectory(false);ordersLoad++;for(const k of ["menu","orders","kitchen"]){$("#"+k+"-view").hidden=k!==v;const btn=$('[data-view="'+k+'"]');btn.classList.toggle("active",k===v);btn.setAttribute("aria-current",k===v?"page":"false")}
 $("#basket").classList.remove("open");renderBasket();if(v!=="menu")loadOrders(v);window.scrollTo({top:0,behavior:"instant"});
}
function openBasket(){if(view!=="menu")setView("menu");$("#basket").classList.add("open");if(innerWidth>760)$("#basket").scrollIntoView({block:"nearest",behavior:"smooth"});}
function currentMethod(){return $("#order-form").elements.fulfillment.value}
function refreshSummary(){$("#checkout-summary").innerHTML=summary(totals(currentMethod()))}
function openCheckout(){if(!rows().length)return;$("#checkout-info").textContent=window.tadaaCloudOrders?.available()?"This saves a test order to your account only. No order is sent to the restaurant, and no payment or actual delivery occurs.":"This is a test order only. No order is sent to the restaurant, and no payment or actual delivery occurs.";$("#checkout-error").textContent="";refreshSummary();$("#checkout-dialog").showModal();}
let displayedOrders=[];
function riderMap(){
 return '<div class="track-map" aria-label="Illustrated delivery route, not live GPS"><div class="map-block block-a"></div><div class="map-block block-b"></div><div class="map-block block-c"></div><div class="map-block block-d"></div><div class="road road-a"></div><div class="road road-b"></div><div class="road road-c"></div><div class="road road-d"></div><div class="road road-e"></div><div class="road road-f"></div><div class="route-pin rider-origin"><span>↗</span><small>Start</small></div><div class="route-pin kitchen-pin"><span>🍽</span><small>Kitchen</small></div><div class="route-pin customer-pin"><span>⌂</span><small>You</small></div><div class="scooter" aria-hidden="true"><div class="rider-helmet"></div><div class="rider-body"></div><span>🛵</span></div><div class="map-legend">Illustrated route · Not live GPS</div></div>';
}
function orderCard(o,kitchen){
 const tracking=window.tadaaProgress.progress(o);
 const date=new Date(o.created_at);const when=Number.isNaN(date.getTime())?"":date.toLocaleString();
 const map=!kitchen&&!tracking.pickup&&!tracking.cancelled?riderMap():"";
 return '<article class="order-card tracked-order" data-track-id="'+esc(o.id)+'"><div class="order-head"><h3>Order #'+esc(o.id.slice(0,8).toUpperCase())+'</h3><span class="order-status '+esc(tracking.status)+'" data-track-status>'+esc(tracking.label)+'</span></div><p class="order-meta">'+esc(o.city)+' · '+esc(o.fulfillment==="delivery"?"Demo delivery":"Demo pickup")+' · '+esc(when)+'</p><div class="track-status"><div><strong data-track-label>'+esc(tracking.label)+'</strong><p data-track-detail>'+esc(tracking.detail)+'</p></div><div class="track-countdown" data-track-countdown>'+esc(tracking.seconds)+"s"+'</div></div>'+map+'<div class="track-bar" aria-hidden="true"><div data-track-bar style="width:'+tracking.percent+'%"></div></div><div class="track-steps">'+tracking.phases.map((p,i)=>'<span class="'+(i<=tracking.index?'done':'')+'" data-track-step="'+i+'">'+esc(p.label)+'</span>').join("")+'</div>'+(!kitchen&&map?'<div class="track-location"><button class="secondary location-opt" type="button">Use my current location</button><p class="location-feedback">Location is optional and is not shared with a courier.</p></div>':'')+'<details class="order-details"><summary>Order details · '+money(o.total)+'</summary>'+o.lines.map(x=>'<div class="order-line"><span>'+esc(x.qty)+' × '+esc(x.name)+' <small>('+esc(x.restaurant)+')</small></span><strong>'+money(x.price*x.qty)+'</strong></div>').join("")+'<div class="order-line"><span>Demo delivery fee</span><span>'+money(o.delivery_fee)+'</span></div><div class="order-total"><span>Total</span><span>'+money(o.total)+'</span></div></details></article>';
}
function updateTracking(){
 if(view==="menu")return;
 const byId=new Map(displayedOrders.map(o=>[o.id,o]));
 document.querySelectorAll(".tracked-order").forEach(el=>{
  const o=byId.get(el.dataset.trackId);if(!o)return;
  const p=window.tadaaProgress.progress(o);
  const status=el.querySelector("[data-track-status]");status.textContent=p.label;status.className="order-status "+p.status;
  el.querySelector("[data-track-label]").textContent=p.label;
  el.querySelector("[data-track-detail]").textContent=p.detail;
  el.querySelector("[data-track-countdown]").textContent=p.cancelled?"Cancelled":p.seconds?p.seconds+"s":"Done";
  el.querySelector("[data-track-bar]").style.width=p.percent+"%";
  el.querySelectorAll("[data-track-step]").forEach((step,i)=>step.classList.toggle("done",i<=p.index));
  const rider=el.querySelector(".scooter");
  if(rider){rider.style.left=p.point.x+"%";rider.style.top=p.point.y+"%";}
 });
}
setInterval(updateTracking,350);
async function loadOrders(v){
 const loadId=++ordersLoad;
 if(v==="orders")$("#orders-description").textContent=window.tadaaCloudOrders?.available()?"Your account’s test orders. Status and scooter movement are simulated.":"Your device’s sample orders. Status and scooter movement are simulated.";
 const el=$("#"+v+"-list");el.innerHTML='<div class="no-results">Loading saved orders…</div>';
 try{const d=await api("/orders");if(view!==v||loadId!==ordersLoad)return;const items=d.orders||[];displayedOrders=items;el.innerHTML=items.length?items.map(o=>orderCard(o,v==="kitchen")).join(""):'<div class="no-results"><strong>No demo orders yet.</strong><p>Choose something delicious, then place your first test order.</p><button class="secondary" data-view="menu" style="margin-top:12px">Explore the menu</button></div>';updateTracking();window.tadaaTracker?.refreshLocationDisplay()}
 catch(e){if(view!==v||loadId!==ordersLoad)return;el.innerHTML='<p class="error">'+esc(e.message)+'</p>'}
}
document.addEventListener("click",async ev=>{
 const b=ev.target.closest("button");if(!b)return;
 if(b.classList.contains("location-opt")){window.tadaaTracker?.toggleLocation();return}
 if(b.dataset.delta){change(b.dataset.id,Number(b.dataset.delta));return}
 if(b.dataset.view){setView(b.dataset.view);return}
 if(b.dataset.category){category=b.dataset.category;renderCategories();renderDirectory();return}
 if(b.dataset.restaurant){selectRestaurant(b.dataset.restaurant);return}
 if(b.dataset.menuCategory){menuCategory=b.dataset.menuCategory;renderMenu();return}
 if(b.dataset.order){b.disabled=true;try{await api("/orders/status",{method:"POST",body:JSON.stringify({id:b.dataset.order,status:b.dataset.status})});toast("Demo order updated");await loadOrders("kitchen")}catch(e){toast(e.message);b.disabled=false}}
});
$("#search").addEventListener("input",renderDirectory);$("#menu-search").addEventListener("input",renderMenu);
$("#clear-search").onclick=()=>{$("#search").value="";renderDirectory();$("#search").focus()};
$("#city").onchange=()=>{try{localStorage.setItem("tadaa-city",$("#city").value)}catch{};requestKey=null;toast("Ahmedabad preview")};
$("#cart-top").onclick=openBasket;$("#mobile-cart").onclick=openBasket;$("#close-basket").onclick=()=>$("#basket").classList.remove("open");
$("#browse").onclick=()=>backToDirectory();$("#back-restaurants").onclick=()=>backToDirectory();$("#cancel-switch").onclick=()=>{pendingItem=null;$("#switch-dialog").close()};$("#confirm-switch").onclick=()=>{const id=pendingItem;pendingItem=null;basket={};save();$("#switch-dialog").close();if(id)change(id,1)};$("#checkout").onclick=openCheckout;$("#close-checkout").onclick=()=>$("#checkout-dialog").close();
$("#order-form").addEventListener("change",()=>{requestKey=null;refreshSummary()});
window.addEventListener("tadaa:authchange",()=>{requestKey=null;window.tadaaTracker?.stopLocation();if(view!=="menu")loadOrders(view);});
$("#refresh-orders").onclick=()=>loadOrders("orders");$("#refresh-kitchen").onclick=()=>loadOrders("kitchen");
$("#order-form").addEventListener("submit",async ev=>{
 ev.preventDefault();if(!rows().length)return;const b=$("#place-order");b.disabled=true;b.textContent="Placing demo order…";$("#checkout-error").textContent="";
 try{
  requestKey=requestKey||crypto.randomUUID();
  await api("/orders",{method:"POST",body:JSON.stringify({request_id:requestKey,city:$("#city").value,fulfillment:currentMethod(),items:rows().map(x=>({id:x.id,qty:x.qty}))})});
  basket={};requestKey=null;save();renderMenu();renderBasket();$("#checkout-dialog").close();setView("orders");toast("Tadaa! Your demo order is placed.");
 }catch(e){$("#checkout-error").textContent=e.message}finally{b.disabled=false;b.textContent="Place demo order"}
});
(async()=>{try{const d=await api("/menu");menu=d.menu;restaurants=d.restaurants;for(const k of Object.keys(basket))if(!menu.some(x=>x.id===k)||!Number.isInteger(basket[k])||basket[k]<1||basket[k]>10)delete basket[k];const first=rows()[0]?.restaurantId;for(const k of Object.keys(basket))if(menu.find(x=>x.id===k)?.restaurantId!==first)delete basket[k];save();renderCategories();renderDirectory();renderBasket()}catch(e){$("#restaurant-grid").innerHTML='<p class="error">'+esc(e.message)+'</p>';$("#result-count").textContent="Restaurant directory unavailable"}})();
