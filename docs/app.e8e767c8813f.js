"use strict";
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const states=["placed","accepted","preparing","ready","picked_up","delivering","completed"];
const labels={placed:"Order placed",accepted:"Accepted",preparing:"Preparing",ready:"Ready",completed:"Completed",cancelled:"Cancelled"};
let menu=[],restaurants=[],craving="",directoryMode="all",dishLimit=8,fulfillmentMode="delivery",pendingReorder=null,savedRestaurants=new Set(),category="All",menuCategory="All",activeRestaurant=null,pendingItem=null,basket={},view="menu",toastTimer,requestKey=null,ordersLoad=0;
try{const b=JSON.parse(localStorage.getItem("tadaa-basket-v1")||"{}");if(b&&typeof b==="object"&&!Array.isArray(b))basket=b;const city=localStorage.getItem("tadaa-city");if([...$("#city").options].some(o=>o.value===city))$("#city").value=city}catch{}
try{const ids=JSON.parse(localStorage.getItem("tadaa-favourites-v1")||"[]");if(Array.isArray(ids))savedRestaurants=new Set(ids.filter(x=>typeof x==="string"));}catch{}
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
function totals(method=fulfillmentMode){const r=rows();const subtotal=r.reduce((a,b)=>a+b.price*b.qty,0),count=r.reduce((a,b)=>a+b.qty,0),fee=count&&method==="delivery"?35:0;return {subtotal,count,fee,total:subtotal+fee}}
function qty(item,amount){return '<div class="qty"><button data-delta="-1" data-id="'+esc(item.id)+'" aria-label="Remove one '+esc(item.name)+'">−</button><span>'+amount+'</span><button data-delta="1" data-id="'+esc(item.id)+'" aria-label="Add one '+esc(item.name)+'">+</button></div>'}
function summary(t){return '<div class="summary-row"><span>Subtotal</span><strong>'+money(t.subtotal)+'</strong></div><div class="summary-row"><span>Demo delivery fee</span><strong>'+money(t.fee)+'</strong></div><div class="summary-row total"><span>Total</span><span>'+money(t.total)+'</span></div>'}
const filters=["All","Premium dining","Heritage dining","Artisan dining","Ahmedabad classics","Veg restaurants","Menu available in Tadaa","Saved restaurants"];
function renderCategories(){
 $("#category-strip").innerHTML=filters.map(c=>'<button class="filter-pill '+(c===category?"active":"")+'" data-category="'+esc(c)+'" aria-pressed="'+String(c===category)+'">'+esc(c==="All"?"All restaurants":c)+'</button>').join("");
}
function photoStyle(index,cols,rows){
 const i=Number.isInteger(index)&&index>=0&&index<cols*rows?index:0;
 return '--photo-x:'+((i%cols)*100/(cols-1))+'%;--photo-y:'+(Math.floor(i/cols)*100/(rows-1))+'%;--photo-size:'+(cols*100)+'% '+(rows*100)+'%';
}
function restaurantPhoto(x){return '<span class="restaurant-photo" aria-hidden="true" style="'+photoStyle(x.photoIndex,4,4)+'"></span>'}
function menuThumb(x){return '<span class="menu-thumb" aria-hidden="true" style="'+photoStyle(x.photoIndex,8,9)+'"></span>'}
// Search reference menu names, categories and descriptive dish aliases.
function dishMatch(m,word){
 const q=word.toLowerCase(),value=[m.name,m.category,m.photoKind].join(" ").toLowerCase();
 if(value.includes(q))return true;
 if(q==="pizza")return /pizze|pizza/.test(value);
 if(q==="asian")return /asian|noodles|sushi|dumpling|ramen|friedrice|chillipaneer/.test(value);
 if(q==="desserts")return /dessert|dolce|tiramisu|cheesecake|brownie|icecream|pannacotta|indian_sweet/.test(value);
 if(q==="coffee")return /coffee|espresso|latte|cappuccino|cortado|mocha|frappe/.test(value);
 if(q==="chaat")return /chaat|panipuri|samosa|vadapav|dhokla|pavbhaji/.test(value);
 return false;
}
function foodMatch(r,word){
 const q=word.toLowerCase(),cuisine=r.cuisine.toLowerCase();
 return menu.some(m=>m.restaurantId===r.id&&dishMatch(m,q))||
 ((q==="pizza"||q==="pasta")&&/italian|pizza|pasta/.test(cuisine))||
 (q==="thali"&&/thali/.test(cuisine))||(q==="dosa"&&/south indian/.test(cuisine))||
 (q==="asian"&&/asian/.test(cuisine))||(q==="coffee"&&/café|coffee/.test(cuisine))||
 (q==="chaat"&&/street food/.test(cuisine));
}
function minPrice(items){return items.length?Math.min(...items.map(m=>m.price)):Infinity;}
function renderAreaFilter(){
 const select=$("#area-filter");
 select.innerHTML='<option value="">All areas</option>'+[...new Set(restaurants.map(r=>r.area))].sort().map(a=>'<option value="'+esc(a)+'">'+esc(a)+'</option>').join("");
}
function resetFilters(){
 craving="";category="All";dishLimit=8;$("#search").value="";$("#hero-search-input").value="";$("#area-filter").value="";$("#price-filter").value="";$("#sort-filter").value="featured";renderCategories();renderDirectory();
}
function setDirectoryMode(mode){
 directoryMode=mode;resetFilters();if(view!=="menu")setView("menu");backToDirectory();renderDirectory();
}
function renderDishDiscovery(dishes,word){
 const section=$("#dish-search-results");
 section.hidden=!word||!dishes.length;
 if(section.hidden)return;
 $("#dish-search-count").textContent=dishes.length+" published dish"+(dishes.length===1?"":"es")+" matching "+word;
 $("#dish-search-grid").innerHTML=dishes.slice(0,dishLimit).map(m=>'<article class="dish-discovery-card">'+menuThumb(m)+'<div><h4>'+esc(m.name)+'</h4><p>'+esc(m.restaurant)+'</p><strong>'+money(m.price)+'</strong></div><button type="button" class="dish-open" data-open-dish="'+esc(m.id)+'" aria-label="View '+esc(m.name)+' at '+esc(m.restaurant)+'">View →</button></article>').join("");
 $("#more-dish-results").hidden=dishes.length<=dishLimit;
}
function favouriteButton(r,extra=""){
 const saved=savedRestaurants.has(r.id);
 return '<button type="button" class="favourite-btn '+(saved?"is-saved ":"")+extra+'" data-favourite="'+esc(r.id)+'" aria-pressed="'+saved+'" aria-label="'+(saved?"Remove from favourites: ":"Save restaurant: ")+esc(r.name)+'"><span aria-hidden="true">'+(saved?"♥":"♡")+'</span></button>';
}
function renderDirectory(){
 const q=$("#search").value.trim().toLowerCase(),area=$("#area-filter").value,budget=Number($("#price-filter").value)||Infinity,sort=$("#sort-filter").value;
 const catalog=new Map(restaurants.map(r=>[r.id,menu.filter(m=>m.restaurantId===r.id)]));
 const matches=restaurants.filter(x=>{
  const items=catalog.get(x.id);
  const modeOK=directoryMode==="order"?items.length>0:directoryMode==="saved"?savedRestaurants.has(x.id):true;
  const catOK=category==="All"||(category==="Saved restaurants"?savedRestaurants.has(x.id):category==="Veg restaurants"?x.veg===true:category==="Menu available in Tadaa"?items.length>0:x.kind===category||(category==="Premium dining"&&["Experiential dining","Destination dining"].includes(x.kind)));
  return modeOK&&catOK&&(!area||area===x.area)&&(budget===Infinity||items.some(m=>m.price<budget))&&(!craving||foodMatch(x,craving))&&(!q||[x.name,x.area,x.cuisine,x.kind,x.id].join(" ").toLowerCase().includes(q)||items.some(m=>dishMatch(m,q)));
 });
 if(sort==="price")matches.sort((a,b)=>minPrice(catalog.get(a.id))-minPrice(catalog.get(b.id)));
 if(sort==="menu")matches.sort((a,b)=>catalog.get(b.id).length-catalog.get(a.id).length);
 if(sort==="name")matches.sort((a,b)=>a.name.localeCompare(b.name)||a.area.localeCompare(b.area));
 $$(".directory-tab").forEach(b=>{const active=b.dataset.directoryMode===directoryMode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
 if(view==="menu"){$("[data-nav-saved]").classList.toggle("active",directoryMode==="saved");$(".nav-btn[data-view=menu]").classList.toggle("active",directoryMode!=="saved")}
 $("#directory-title").textContent=directoryMode==="order"?"Explore order previews":directoryMode==="dine"?"Dining out in Ahmedabad":directoryMode==="saved"?"Your saved restaurants":"Ahmedabad’s finest tables";
 $("#result-count").textContent=matches.length+" restaurant"+(matches.length===1?"":"s")+" · Ahmedabad";
 $("#clear-search").hidden=!q;$("#active-craving").hidden=!craving;$("#active-craving-label").textContent=craving?"Exploring "+craving:"";
 const word=q||craving,matchingIds=new Set(matches.map(r=>r.id));
 renderDishDiscovery(word?menu.filter(m=>matchingIds.has(m.restaurantId)&&m.price<budget&&dishMatch(m,word)):[],word);
 $("#restaurant-grid").innerHTML=matches.length?matches.map(x=>{
  const dishes=catalog.get(x.id),lowest=minPrice(dishes);
  return '<article class="restaurant-tile"><button class="restaurant-card" data-restaurant="'+esc(x.id)+'"><div class="restaurant-art '+esc(x.color)+'" aria-hidden="true">'+restaurantPhoto(x)+'<span class="art-type">'+esc(x.kind)+'</span><span class="photo-indicator">Illustrative photo</span></div><div class="restaurant-info"><div class="restaurant-title-row"><h3>'+esc(x.name)+'</h3>'+(x.veg===true?'<span class="venue-veg" aria-label="Vegetarian restaurant">◉ Veg</span>':"")+'</div><p>'+esc(x.cuisine)+'</p><div class="restaurant-meta"><span>⌖ '+esc(x.area)+'</span><span>'+esc(dishes.length?"Items from "+money(lowest):"View published menu")+'</span></div><div class="restaurant-bottom"><span>'+esc(dishes.length?dishes.length+" priced items":"Source menu")+'</span><strong>'+(directoryMode==="dine"?"Venue & menu":"View menu")+' →</strong></div></div></button>'+favouriteButton(x)+'</article>';
 }).join(""):'<div class="no-results">'+(directoryMode==="saved"||category==="Saved restaurants"?"No matching saved restaurants. Tap a heart on any restaurant to save it.":"No matching restaurants. Try a different name or reset your filters.")+'</div>';
}
function toggleFavourite(id){
 const r=restaurants.find(x=>x.id===id);if(!r)return;
 const saved=savedRestaurants.has(id);
 if(saved)savedRestaurants.delete(id);else savedRestaurants.add(id);
 try{localStorage.setItem("tadaa-favourites-v1",JSON.stringify([...savedRestaurants]))}catch{}
 renderDirectory();if(activeRestaurant)renderMenu();
 const restored=(activeRestaurant?$("#restaurant-header"):$("#restaurant-grid")).querySelector('[data-favourite="'+id+'"]');
 restored?.focus();toast(saved?"Removed from favourites":"Saved to favourites");
}
function chooseCraving(word){
 directoryMode="all";resetFilters();craving=word;renderCategories();backToDirectory();
}
function restaurantUrl(id){const url=new URL(location.href);url.hash="";url.searchParams.delete("restaurant");if(id)url.searchParams.set("restaurant",id);return url;}
function updateRestaurantUrl(id,replace=false){const url=restaurantUrl(id);if(location.href!==url.href)history[replace?"replaceState":"pushState"](null,"",url);}
function showShare(id){
 const venue=restaurants.find(r=>r.id===id);
 $("#share-title").textContent=venue?"Share "+venue.name:"Share Tadaa!";
 $("#share-url").value=restaurantUrl(venue?.id).href;
 $("#share-feedback").textContent="";$("#share-dialog").showModal();
}
function renderMenu(){
 if(!activeRestaurant)return;
 const r=restaurants.find(x=>x.id===activeRestaurant);if(!r)return;
 const items=menu.filter(m=>m.restaurantId===r.id),cats=["All",...new Set(items.map(x=>x.category))];
 $("#restaurant-header").innerHTML='<div class="restaurant-detail"><div class="venue-header-photo">'+restaurantPhoto(r)+'<span class="photo-indicator">Illustrative photo</span></div><p class="venue-type">'+esc(r.kind)+'</p><h2>'+esc(r.name)+'</h2><p>'+esc(r.area)+' · '+esc(r.cuisine)+'</p><p class="source-note">'+esc(r.menuNote)+' Photos are illustrative. No live restaurant orders. Source reviewed '+esc(r.checked)+'.</p><a class="menu-source-link" href="'+esc(r.menuUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(r.sourceType)+' ↗</a>'+(r.officialMenuUrl?'<a class="menu-source-link venue-gallery" href="'+esc(r.officialMenuUrl)+'" target="_blank" rel="noopener noreferrer">Official venue ↗</a>':"")+(r.galleryUrl?'<a class="menu-source-link venue-gallery" href="'+esc(r.galleryUrl)+'" target="_blank" rel="noopener noreferrer">See venue photos ↗</a>':"")+'<div class="venue-actions">'+favouriteButton(r,"venue-favourite")+'<button class="menu-source-link share-venue" type="button" data-share="'+esc(r.id)+'">↗ Share menu</button></div></div>';
 $("#menu-controls").hidden=!items.length;
 $("#menu-categories").innerHTML=cats.map(x=>'<button class="filter-pill '+(x===menuCategory?"active":"")+'" data-menu-category="'+esc(x)+'" aria-pressed="'+String(x===menuCategory)+'">'+esc(x==="All"?"Full preview":x)+'</button>').join("");
 const q=$("#menu-search").value.trim().toLowerCase(),budget=Number($("#menu-price").value)||Infinity,sort=$("#menu-sort").value,matched=items.filter(x=>(menuCategory==="All"||x.category===menuCategory)&&(!q||dishMatch(x,q))&&x.price<budget);
 $("#menu-result-count").textContent=matched.length+" of "+items.length+" items";
 if(sort==="price-asc")matched.sort((a,b)=>a.price-b.price);if(sort==="price-desc")matched.sort((a,b)=>b.price-a.price);
 if(!items.length){$("#dish-grid").innerHTML='<div class="no-results"><strong>See the restaurant’s menu</strong><p>The published source is linked above. We’re waiting for confirmed menu data before enabling demo basket items here.</p></div>';return}
 $("#dish-grid").innerHTML=matched.length?(sort==="original"?[...new Set(matched.map(x=>x.category))]:["Sorted dishes"]).map(c=>'<section class="menu-group"><h3>'+esc(c)+'</h3>'+matched.filter(x=>sort!=="original"||x.category===c).map(x=>'<div class="menu-row"><div class="menu-item-info">'+menuThumb(x)+'<div class="menu-item-copy"><h4>'+esc(x.name)+'</h4>'+(x.veg===true?'<span class="dish-veg" aria-label="Published vegetarian item">◉ Veg</span>':"")+'<span class="price">'+money(x.price)+'</span></div></div>'+(basket[x.id]>0?qty(x,basket[x.id]):'<button class="add" data-delta="1" data-id="'+esc(x.id)+'" aria-label="Add '+esc(x.name)+'">Add +</button>')+'</div>').join("")+'</section>').join(""):'<div class="no-results">No matching dishes. Try another search.</div>';
}
function selectRestaurant(id,updateUrl=true){
 if(!restaurants.some(x=>x.id===id))return;
 activeRestaurant=id;menuCategory="All";const word=craving||$("#search").value.trim();$("#menu-search").value=word&&menu.some(m=>m.restaurantId===id&&dishMatch(m,word))?word:"";$("#menu-price").value="";$("#menu-sort").value="original";if(updateUrl)updateRestaurantUrl(id);
 $("#restaurant-directory").hidden=true;$("#restaurant-menu").hidden=false;$("#restaurant-content").classList.remove("directory-mode","basket-open");$("#basket").classList.remove("open");
 $(".hero").hidden=true;$(".earn-panel").hidden=true;$("#cravings").hidden=true;renderMenu();
 window.scrollTo({top:0,behavior:"instant"});
}
function backToDirectory(scroll=true,updateUrl=true){
 if(updateUrl)updateRestaurantUrl(null);activeRestaurant=null;$("#restaurant-content").classList.add("directory-mode");$("#restaurant-content").classList.remove("basket-open");$("#basket").classList.remove("open");$("#restaurant-directory").hidden=false;$("#restaurant-menu").hidden=true;$(".hero").hidden=false;$(".earn-panel").hidden=false;$("#cravings").hidden=false;renderDirectory();
 if(scroll)$("#restaurant-content").scrollIntoView({behavior:"instant",block:"start"});
}
function renderBasket(){
 const r=rows(),t=totals();
 $("#basket-items").innerHTML=r.length?r.map(x=>'<div class="cart-item">'+menuThumb(x)+'<div class="cart-info"><strong>'+esc(x.name)+'</strong><small>'+money(x.price*x.qty)+'</small></div>'+qty(x,x.qty)+'</div>').join(""):'<div class="empty"><span class="empty-symbol">◌</span><strong>Nothing in your basket yet</strong><span>Good food is just a tap away.</span></div>';
 $("#clear-basket").hidden=!r.length;$("#basket-totals").innerHTML=r.length?'<div class="summary">'+summary(t)+'</div>':"";
 $("#basket-sub").textContent=t.count?r[0].restaurant+" · "+t.count+" item"+(t.count===1?"":"s"):"Choose a restaurant to begin.";
 $("#nav-count").textContent=t.count;
 $("#checkout").disabled=!t.count;
 $("#checkout").textContent=t.count?"Checkout · "+money(t.total):"Checkout";
 $("#mobile-cart").hidden=!t.count||view!=="menu";
 $("#mobile-cart-count").textContent=t.count+" item"+(t.count===1?"":"s")+" · View basket";
 $("#mobile-cart-total").textContent=money(t.total);
 $$("[data-fulfillment-mode]").forEach(b=>{const active=b.dataset.fulfillmentMode===fulfillmentMode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});
 $("#order-form").elements.fulfillment.value=fulfillmentMode;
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
 if(v!=="orders")window.tadaaTracker?.stopLocation();if(v!=="menu")updateRestaurantUrl(null,true);view=v;if(v==="menu")backToDirectory(false);ordersLoad++;for(const k of ["menu","orders","kitchen"]){$("#"+k+"-view").hidden=k!==v;const btn=$('[data-view="'+k+'"]');btn.classList.toggle("active",k===v);btn.setAttribute("aria-current",k===v?"page":"false")}
 $("#basket").classList.remove("open");$("#restaurant-content").classList.remove("basket-open");if(v!=="menu")$("[data-nav-saved]").classList.remove("active");else renderDirectory();renderBasket();if(v!=="menu")loadOrders(v);window.scrollTo({top:0,behavior:"instant"});
}
function openBasket(){if(view!=="menu")setView("menu");$("#basket").classList.add("open");$("#restaurant-content").classList.add("basket-open");if(innerWidth>760)$("#basket").scrollIntoView({block:"nearest",behavior:"smooth"});}
function currentMethod(){return $("#order-form").elements.fulfillment.value}
function refreshSummary(){$("#checkout-summary").innerHTML=summary(totals(currentMethod()))}
function openCheckout(){if(!rows().length)return;$("#order-form").elements.fulfillment.value=fulfillmentMode;$("#checkout-info").textContent=window.tadaaCloudOrders?.available()?"This saves a test order to your account only. No order is sent to the restaurant, and no payment or actual delivery occurs.":"This is a test order only. No order is sent to the restaurant, and no payment or actual delivery occurs.";$("#checkout-error").textContent="";refreshSummary();$("#checkout-dialog").showModal();}
let displayedOrders=[];
function riderMap(){
 return '<div class="track-map" aria-label="Illustrated delivery route, not live GPS"><div class="map-block block-a"></div><div class="map-block block-b"></div><div class="map-block block-c"></div><div class="map-block block-d"></div><div class="road road-a"></div><div class="road road-b"></div><div class="road road-c"></div><div class="road road-d"></div><div class="road road-e"></div><div class="road road-f"></div><div class="route-pin rider-origin"><span>↗</span><small>Start</small></div><div class="route-pin kitchen-pin"><span>🍽</span><small>Kitchen</small></div><div class="route-pin customer-pin"><span>⌂</span><small>You</small></div><div class="scooter" aria-hidden="true"><div class="rider-helmet"></div><div class="rider-body"></div><span>🛵</span></div><div class="map-legend">Illustrated route · Not live GPS</div></div>';
}
function orderCard(o,kitchen){
 const tracking=window.tadaaProgress.progress(o);
 const date=new Date(o.created_at);const when=Number.isNaN(date.getTime())?"":date.toLocaleString();
 const map=!kitchen&&!tracking.pickup&&!tracking.cancelled?riderMap():"";
 return '<article class="order-card tracked-order" data-track-id="'+esc(o.id)+'"><div class="order-head"><h3>Order #'+esc(o.id.slice(0,8).toUpperCase())+'</h3><span class="order-status '+esc(tracking.status)+'" data-track-status>'+esc(tracking.label)+'</span></div><p class="order-meta">'+esc(o.city)+' · '+esc(o.fulfillment==="delivery"?"Demo delivery":"Demo pickup")+' · '+esc(when)+'</p><div class="track-status"><div><strong data-track-label>'+esc(tracking.label)+'</strong><p data-track-detail>'+esc(tracking.detail)+'</p></div><div class="track-countdown" data-track-countdown>'+esc(tracking.seconds)+"s"+'</div></div>'+map+'<div class="track-bar" aria-hidden="true"><div data-track-bar style="width:'+tracking.percent+'%"></div></div><div class="track-steps">'+tracking.phases.map((p,i)=>'<span class="'+(i<=tracking.index?'done':'')+'" data-track-step="'+i+'">'+esc(p.label)+'</span>').join("")+'</div>'+(!kitchen&&map?'<div class="track-location"><button class="secondary location-opt" type="button">Use my current location</button><p class="location-feedback">Location is optional and is not shared with a courier.</p></div>':'')+'<details class="order-details"><summary>Order details · '+money(o.total)+'</summary>'+o.lines.map(x=>'<div class="order-line"><span>'+esc(x.qty)+' × '+esc(x.name)+' <small>('+esc(x.restaurant)+')</small></span><strong>'+money(x.price*x.qty)+'</strong></div>').join("")+'<div class="order-line"><span>Demo delivery fee</span><span>'+money(o.delivery_fee)+'</span></div><div class="order-total"><span>Total</span><span>'+money(o.total)+'</span></div></details>'+(!kitchen?'<button class="secondary reorder-btn" type="button" data-reorder="'+esc(o.id)+'">Order again</button>':'')+'</article>';
}
function reorder(order){
 const lines=order.lines.map(x=>({item:menu.find(m=>m.id===x.id),qty:x.qty})).filter(x=>x.item&&Number.isInteger(x.qty)&&x.qty>0);
 if(!lines.length){toast("These items are no longer in the catalogue.");return}
 const id=lines[0].item.restaurantId;
 const valid=lines.filter(x=>x.item.restaurantId===id).slice(0,20);
 basket=Object.fromEntries(valid.map(x=>[x.item.id,Math.min(10,x.qty)]));fulfillmentMode=order.fulfillment==="pickup"?"pickup":"delivery";
 requestKey=null;save();setView("menu");selectRestaurant(id);$("#menu-search").value="";renderMenu();renderBasket();openBasket();
 toast(valid.length===order.lines.length?"Review your basket before reordering":"Available items added. Review your basket.");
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
 if(b.dataset.fulfillmentMode){fulfillmentMode=b.dataset.fulfillmentMode;requestKey=null;renderBasket();return}
 if(b.dataset.reorder){const order=displayedOrders.find(x=>x.id===b.dataset.reorder);if(order){if(rows().length){pendingReorder=order;$("#reorder-dialog").showModal()}else reorder(order)}return}
 if(b.dataset.directoryMode){setDirectoryMode(b.dataset.directoryMode);return}
 if(b.dataset.navSaved){setDirectoryMode("saved");return}
 if(b.dataset.openDish){const m=menu.find(m=>m.id===b.dataset.openDish);if(m){selectRestaurant(m.restaurantId);$("#menu-search").value=m.name;renderMenu()}return}
 if(b.dataset.favourite){toggleFavourite(b.dataset.favourite);return}
 if(b.dataset.share){showShare(b.dataset.share==="site"?null:b.dataset.share);return}
 if(b.dataset.craving){chooseCraving(b.dataset.craving);return}
 if(b.dataset.delta){change(b.dataset.id,Number(b.dataset.delta));return}
 if(b.dataset.view){if(b.dataset.view==="menu"){directoryMode="all";resetFilters()}setView(b.dataset.view);return}
 if(b.dataset.category){category=b.dataset.category;renderCategories();renderDirectory();return}
 if(b.dataset.restaurant){selectRestaurant(b.dataset.restaurant);return}
 if(b.dataset.menuCategory){menuCategory=b.dataset.menuCategory;renderMenu();return}
 if(b.dataset.order){b.disabled=true;try{await api("/orders/status",{method:"POST",body:JSON.stringify({id:b.dataset.order,status:b.dataset.status})});toast("Demo order updated");await loadOrders("kitchen")}catch(e){toast(e.message);b.disabled=false}}
});
$("#clear-craving").onclick=()=>{craving="";dishLimit=8;renderDirectory()};
$("#hero-search-form").addEventListener("submit",e=>{e.preventDefault();const query=$("#hero-search-input").value.trim();directoryMode="all";resetFilters();$("#hero-search-input").value=query;$("#search").value=query;backToDirectory();});
$("#reset-filters").onclick=()=>resetFilters();
for(const id of ["area-filter","price-filter","sort-filter"])$("#"+id).addEventListener("change",()=>{dishLimit=8;renderDirectory()});
for(const id of ["menu-price","menu-sort"])$("#"+id).addEventListener("change",renderMenu);
$("#more-dish-results").onclick=()=>{dishLimit+=12;renderDirectory()};
$("#clear-basket").onclick=()=>$("#clear-basket-dialog").showModal();
$("#cancel-reorder").onclick=()=>{pendingReorder=null;$("#reorder-dialog").close()};$("#confirm-reorder").onclick=()=>{const o=pendingReorder;pendingReorder=null;$("#reorder-dialog").close();if(o)reorder(o)};
$("#keep-basket").onclick=()=>$("#clear-basket-dialog").close();
$("#confirm-clear").onclick=()=>{basket={};save();requestKey=null;$("#clear-basket-dialog").close();renderMenu();renderBasket();toast("Basket cleared")};
$("#close-share").onclick=()=>$("#share-dialog").close();
$("#copy-share").onclick=async()=>{const el=$("#share-url");el.select();try{await navigator.clipboard.writeText(el.value);$("#share-feedback").textContent="Link copied."}catch{$("#share-feedback").textContent="Select and copy the link above."}};
window.addEventListener("popstate",()=>{const id=new URL(location.href).searchParams.get("restaurant");if(view!=="menu"){view="menu";$("#menu-view").hidden=false;$("#orders-view").hidden=true;$("#kitchen-view").hidden=true;$$(".nav-btn").forEach(b=>{const active=b.dataset.view==="menu";b.classList.toggle("active",active);b.setAttribute("aria-current",active?"page":"false")});window.tadaaTracker?.stopLocation();ordersLoad++;renderBasket()}if(id&&restaurants.some(r=>r.id===id))selectRestaurant(id,false);else backToDirectory(false,false)});
$("#search").addEventListener("input",()=>{dishLimit=8;renderDirectory()});$("#menu-search").addEventListener("input",renderMenu);
$("#clear-search").onclick=()=>{$("#search").value="";dishLimit=8;renderDirectory();$("#search").focus()};
$("#city").onchange=()=>{try{localStorage.setItem("tadaa-city",$("#city").value)}catch{};requestKey=null;toast("Ahmedabad preview")};
$("#cart-top").onclick=openBasket;$("#mobile-cart").onclick=openBasket;$("#close-basket").onclick=()=>{$("#basket").classList.remove("open");$("#restaurant-content").classList.remove("basket-open")};
$("#browse").onclick=()=>backToDirectory();$("#back-restaurants").onclick=()=>backToDirectory();$("#cancel-switch").onclick=()=>{pendingItem=null;$("#switch-dialog").close()};$("#confirm-switch").onclick=()=>{const id=pendingItem;pendingItem=null;basket={};save();$("#switch-dialog").close();if(id)change(id,1)};$("#checkout").onclick=openCheckout;$("#close-checkout").onclick=()=>$("#checkout-dialog").close();
$("#order-form").addEventListener("change",()=>{requestKey=null;fulfillmentMode=currentMethod();renderBasket();refreshSummary()});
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
(async()=>{try{const d=await api("/menu");menu=d.menu;restaurants=d.restaurants;renderAreaFilter();$("#restaurant-content").classList.add("directory-mode");for(const k of Object.keys(basket))if(!menu.some(x=>x.id===k)||!Number.isInteger(basket[k])||basket[k]<1||basket[k]>10)delete basket[k];const first=rows()[0]?.restaurantId;for(const k of Object.keys(basket))if(menu.find(x=>x.id===k)?.restaurantId!==first)delete basket[k];save();renderCategories();renderDirectory();renderBasket();const direct=new URL(location.href).searchParams.get("restaurant");if(direct&&restaurants.some(r=>r.id===direct))selectRestaurant(direct,false)}catch(e){$("#restaurant-grid").innerHTML='<p class="error">'+esc(e.message)+'</p>';$("#result-count").textContent="Restaurant directory unavailable"}})();
