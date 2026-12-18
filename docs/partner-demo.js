"use strict";
(() => {
  const orders = [
    {id:"T-1042",items:"2 × Paneer Tikka Wrap · 1 × Masala Fries",amount:548,status:"New"},
    {id:"T-1041",items:"1 × Classic Margherita · 1 × Cold Coffee",amount:458,status:"Preparing"},
    {id:"T-1040",items:"2 × Gujarati Mini Thali",amount:638,status:"Ready"}
  ];
  const dishes = [
    {name:"Paneer Tikka Wrap",category:"Snacks",price:189,available:true},
    {name:"Classic Margherita",category:"Pizza",price:289,available:true},
    {name:"Gujarati Mini Thali",category:"Meals",price:319,available:true},
    {name:"Masala Fries",category:"Sides",price:169,available:true},
    {name:"Cold Coffee",category:"Beverages",price:269,available:true},
    {name:"Veg Hakka Noodles",category:"Asian",price:249,available:true},
    {name:"Chocolate Brownie",category:"Desserts",price:179,available:true},
    {name:"Mango Lassi",category:"Beverages",price:129,available:true}
  ];
  const next = {New:"Accept sample order",Accepted:"Start preparation",Preparing:"Mark ready",Ready:"Complete sample order",Completed:"Completed"};
  const nextStatus = {New:"Accepted",Accepted:"Preparing",Preparing:"Ready",Ready:"Completed"};
  const ordersEl = document.getElementById("orders");
  const menuEl = document.getElementById("menu");
  const liveCount = document.getElementById("live-count");
  function renderOrders() {
    ordersEl.innerHTML = orders.map((order,index) => {
      const action = next[order.status] || "Completed";
      return '<article class="order-card"><div><div class="order-top"><span class="order-id">'+order.id+'</span><span class="order-status">'+order.status+'</span></div><p>'+order.items+'</p></div><strong class="amount">₹'+order.amount+'</strong><div class="order-action"><button class="action-btn" data-order="'+index+'" '+(order.status==="Completed"?"disabled":"")+'>'+action+'</button></div></article>';
    }).join("");
  }
  function renderMenu() {
    const count = dishes.filter(d=>d.available).length;
    liveCount.textContent = count+" / "+dishes.length;
    menuEl.innerHTML = dishes.map((dish,index) => '<div class="menu-item"><div><div class="dish-name">'+dish.name+'</div><div class="dish-meta">'+dish.category+'</div><div class="dish-price">₹'+dish.price+'</div></div><button class="availability '+(dish.available?"":"off")+'" type="button" data-dish="'+index+'" aria-pressed="'+dish.available+'">'+(dish.available?"Available":"Paused")+'</button></div>').join("");
  }
  ordersEl.addEventListener("click",event => {
    const button = event.target.closest("[data-order]");
    if (!button) return;
    const order = orders[Number(button.dataset.order)];
    if (!order || !nextStatus[order.status]) return;
    order.status = nextStatus[order.status];
    renderOrders();
  });
  menuEl.addEventListener("click",event => {
    const button = event.target.closest("[data-dish]");
    if (!button) return;
    const dish = dishes[Number(button.dataset.dish)];
    if (!dish) return;
    dish.available = !dish.available;
    renderMenu();
  });
  renderOrders();
  renderMenu();
})();