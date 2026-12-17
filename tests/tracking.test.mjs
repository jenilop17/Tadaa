import {test} from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import {readFileSync} from "node:fs";
const window={addEventListener(){}};
vm.runInNewContext(readFileSync(new URL("../web/tracking.js", import.meta.url),"utf8"),{window,document:{querySelectorAll:()=>[]},navigator:{},Date});
const progress=window.tadaaProgress.progress;
const date=Date.parse("2026-12-17T12:00:00Z"),order={created_at:new Date(date).toISOString(),fulfillment:"delivery",status:"placed"};
const at=s=>progress(order,date+s*1000);
test("automatic kitchen and courier phases follow an accelerated timeline",()=>{
 for(const [seconds,status] of [[0,"placed"],[7,"accepted"],[16,"preparing"],[35,"ready"],[42,"picked_up"],[49,"delivering"],[80,"completed"]])assert.equal(at(seconds).status,status);
});
test("rider reaches kitchen before heading to the customer",()=>{
 assert.equal(at(0).point.x,9);
 assert.equal(at(35).point.x,47);
 assert.equal(at(35).point.y,27);
 assert.equal(at(49).point.x,47);
 assert.ok(at(65).point.x>47);
 assert.equal(at(80).point.x,89);
 assert.equal(at(80).point.y,72);
});
test("pickup has no courier phases and is complete after 55 seconds",()=>{
 const pickup={...order,fulfillment:"pickup"};
 assert.equal(progress(pickup,date+35000).status,"ready");
 assert.equal(progress(pickup,date+55000).status,"completed");
 assert.equal(progress(pickup,date+55000).pickup,true);
});
test("cancelled orders never automatically resume",()=>{assert.equal(progress({...order,status:"cancelled"},date+100000).status,"cancelled")});
