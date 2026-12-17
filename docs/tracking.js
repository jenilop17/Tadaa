"use strict";
(() => {
  const deliveryStages = [
    [0,"placed"],[7,"accepted"],[16,"preparing"],[35,"ready"],[42,"picked_up"],[49,"delivering"],[80,"completed"]
  ];
  const pickupStages = [[0,"placed"],[7,"accepted"],[16,"preparing"],[35,"ready"],[55,"completed"]];
  const stageLabels = {
    placed:"Order received",accepted:"Kitchen accepted",preparing:"Preparing your food",ready:"Food ready",
    picked_up:"Scooter picking up your order",delivering:"On the way to you",completed:"Demo order complete",cancelled:"Cancelled"
  };
  const details = {
    placed:"Your sample order is waiting for the kitchen.",
    accepted:"The kitchen accepted your test order automatically.",
    preparing:"Your sample meal is being prepared.",
    ready:"Your sample food is ready. The scooter is arriving at the kitchen.",
    picked_up:"The simulated courier is collecting your meal.",
    delivering:"The scooter is following the demo route to your destination.",
    completed:"This accelerated delivery simulation has finished.",
    cancelled:"This test order has been cancelled."
  };
  const pickupDetails = {
    ready:"Your sample food is ready for collection.",
    completed:"The accelerated pickup simulation has finished."
  };
  const clamp = n => Math.max(0, Math.min(1,n));
  const segments = [[9,76],[25,76],[25,27],[47,27],[64,27],[64,72],[89,72]];
  function along(points,f) {
    const distances=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
    let remaining=clamp(f)*distances.reduce((a,b)=>a+b,0);
    for(let i=0;i<distances.length;i++){
      if(remaining<=distances[i]||i===distances.length-1){
        const fraction=clamp(remaining/distances[i]);
        return {x:points[i][0]+(points[i+1][0]-points[i][0])*fraction,y:points[i][1]+(points[i+1][1]-points[i][1])*fraction,
          flip:points[i+1][0]<points[i][0]};
      }
      remaining-=distances[i];
    }
    return {x:points[points.length-1][0],y:points[points.length-1][1],flip:false};
  }
  function progress(order, now = Date.now()) {
    const created=Date.parse(order.created_at);
    const seconds=Number.isFinite(created)?Math.max(0,(now-created)/1000):0;
    const pickup=order.fulfillment==="pickup";
    const phases=pickup?pickupStages:deliveryStages;
    const duration=phases[phases.length-1][0];
    let i=0;
    for(let j=1;j<phases.length;j++)if(seconds>=phases[j][0])i=j;
    const previous=phases.findIndex(s=>s[1]===order.status);
    if(previous>i)i=previous;
    const cancelled=order.status==="cancelled";
    const status=cancelled?"cancelled":phases[i][1];
    const elapsed= status==="completed"?duration:seconds;
    let point=elapsed<35?along(segments.slice(0,4),elapsed/35):elapsed<49?{x:47,y:27,flip:false}:along(segments.slice(3),(elapsed-49)/31);
    if(cancelled)point={x:9,y:76,flip:false};
    return {status,label:stageLabels[status],detail:(pickup&&pickupDetails[status])||details[status],seconds:Math.ceil(Math.max(0,duration-elapsed)),phases:phases.map(x=>({id:x[1],label:stageLabels[x[1]]})),index:cancelled?-1:i,point,percent:Math.round(clamp(elapsed/duration)*100),pickup,cancelled};
  }
  window.tadaaProgress = Object.freeze({progress});
  // The rider route is deliberately schematic. Device location stays in memory
  // and is never sent to a network service or treated as courier GPS.
  let watchId=null, locationState="off";
  function displayLocation(text) {
    document.querySelectorAll(".location-feedback").forEach(el=>{el.textContent=text});
    document.querySelectorAll(".location-opt").forEach(el=>{el.textContent=locationState==="watching"?"Stop using my location":"Use my current location"});
  }
  function stopLocation(notify=true) {
    if(watchId!==null&&navigator.geolocation)navigator.geolocation.clearWatch(watchId);
    watchId=null;locationState="off";
    if(notify)displayLocation("Location is optional and is not shared with a courier.");
  }
  function refreshLocationDisplay(){
    if(locationState==="watching")displayLocation(lastLocationMessage);
  }
  let lastLocationMessage="";
  function toggleLocation(){
    if(watchId!==null){stopLocation();return;}
    if(!navigator.geolocation){displayLocation("This browser does not support location access.");return;}
    locationState="watching";
    lastLocationMessage="Waiting for this device’s location permission…";
    displayLocation(lastLocationMessage);
    watchId=navigator.geolocation.watchPosition(position=>{
      lastLocationMessage="Current location available on this device (accuracy about "+Math.max(1,Math.round(position.coords.accuracy))+" m). No actual courier receives it.";
      displayLocation(lastLocationMessage);
    }, () => {
      stopLocation(false);displayLocation("Location is unavailable or permission was denied. The demo route still works.");
    },{enableHighAccuracy:false,maximumAge:10000,timeout:20000});
  }
  window.tadaaTracker = Object.freeze({stopLocation,refreshLocationDisplay,toggleLocation});
  window.addEventListener("pagehide",()=>stopLocation(false));
})();
