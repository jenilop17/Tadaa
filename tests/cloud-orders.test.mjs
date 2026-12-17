import {test} from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const script=readFileSync(new URL("../web/cloud-orders.js", import.meta.url),"utf8");
function runtime({signedIn=true,responseStatus=200}={}){
 let calls=[],cleared=false;
 const window={TADAA_AUTH_CONFIG:{cloudOrders:true,url:"https://example.invalid",publishableKey:"public-key"},tadaaAccount:{accessToken:signedIn?"test-token":null,clearSession(){cleared=true}}};
 vm.runInNewContext(script,{window,fetch:async(url,opts)=>{calls.push({url,opts});return {status:responseStatus,ok:responseStatus===200,json:async()=>[]}}});
 return {api:window.tadaaCloudOrders,calls,get cleared(){return cleared}};
}
test("guest users cannot invoke account orders",async()=>{const r=runtime({signedIn:false});assert.equal(r.api.available(),false);await assert.rejects(r.api.list(),/Sign in/);assert.equal(r.calls.length,0)});
test("authenticated orders pass only request identifiers and basket lines",async()=>{const r=runtime();await r.api.place(JSON.stringify({request_id:"id",city:"Anand",fulfillment:"pickup",items:[{id:"margherita",qty:1}],total:1,owner_id:"other"}));const c=r.calls[0];assert.equal(c.url,"https://example.invalid/rest/v1/rpc/tadaa_place_demo_order");assert.equal(c.opts.headers.Authorization,"Bearer test-token");assert.deepEqual(JSON.parse(c.opts.body),{p_request_id:"id",p_city:"Anand",p_fulfillment:"pickup",p_items:[{id:"margherita",qty:1}]})});
test("expired authentication clears session and fails safely",async()=>{const r=runtime({responseStatus:401});await assert.rejects(r.api.list(),/session expired/);assert.equal(r.cleared,true)});
