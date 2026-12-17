"use strict";
(() => {
  const config = window.TADAA_AUTH_CONFIG;
  function available() {
    return !!(config?.cloudOrders && window.tadaaAccount?.accessToken);
  }
  async function call(path, opts = {}) {
    const token = window.tadaaAccount?.accessToken;
    if (!available() || !token) throw new Error("Sign in to access account orders.");
    let res;
    try {
      res = await fetch(config.url + "/rest/v1/" + path, {
        ...opts, credentials:"omit", cache:"no-store",
        headers:{apikey:config.publishableKey,Authorization:"Bearer "+token,"Content-Type":"application/json"}
      });
    } catch { throw new Error("Unable to reach account orders. Your basket is still here."); }
    if (res.status === 401) {
      window.tadaaAccount.clearSession();
      throw new Error("Your session expired. Sign in and try again.");
    }
    if (!res.ok) throw new Error("Could not save or retrieve account orders. Please try again.");
    return res.json();
  }
  window.tadaaCloudOrders = Object.freeze({
    available,
    async list() {
      return {orders:await call("tadaa_demo_orders?select=id,city,fulfillment,lines,subtotal,delivery_fee,total,status,created_at&order=created_at.desc&limit=100"),demo:true};
    },
    async place(body) {
      const b=JSON.parse(body);
      return {order:await call("rpc/tadaa_place_demo_order",{
        method:"POST",
        body:JSON.stringify({p_request_id:b.request_id,p_city:b.city,p_fulfillment:b.fulfillment,p_items:b.items})
      }),demo:true};
    }
  });
})();
