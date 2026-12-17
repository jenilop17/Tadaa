"use strict";
(()=>{
  const stage=document.getElementById("food-stage"), slides=[...document.querySelectorAll(".food-slide")],
    pause=document.getElementById("food-motion"), names=["Margherita pizza","Italian pasta","Indian thali","South Indian dosa"],
    descriptions=["Wood-fired Italian classics","Handcrafted Italian flavours","A spread of regional favourites","Crispy comfort food"];
  if(!stage||slides.length!==names.length||!pause)return;
  const bar=document.getElementById("slide-progress-bar"),dots=[...stage.querySelectorAll("[data-slide-go]")],reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let index=0,paused=reduced.matches,offscreen=false,timer=null,explicit=false;
  function show(i){
    index=(i+slides.length)%slides.length;
    slides.forEach((s,j)=>{s.classList.toggle("active",j===index);s.setAttribute("aria-hidden",String(j!==index));});
    dots.forEach((d,j)=>{d.classList.toggle("active",j===index);d.setAttribute("aria-pressed",String(j===index));});
    document.getElementById("slide-name").textContent=names[index];
    document.getElementById("slide-description").textContent=descriptions[index];
  }
  function refresh(){
    clearTimeout(timer);timer=null;
    const stopped=paused||offscreen||document.hidden;
    stage.classList.toggle("motion-paused",stopped);
    pause.setAttribute("aria-pressed",String(paused));pause.setAttribute("aria-label",paused?"Play food slideshow":"Pause food slideshow");
    document.getElementById("food-motion-icon").textContent=paused?"▶":"Ⅱ";
    document.getElementById("food-motion-label").textContent=paused?"Play":"Pause";
    if(bar){bar.style.animation="none";if(!stopped){void bar.offsetWidth;bar.style.animation="food-progress 5.5s linear forwards";}}
    if(!stopped)timer=setTimeout(()=>{show(index+1);refresh()},5500);
  }
  function manual(i){show(i);refresh()}
  pause.addEventListener("click",()=>{explicit=true;paused=!paused;refresh()});
  document.getElementById("slide-prev").addEventListener("click",()=>manual(index-1));
  document.getElementById("slide-next").addEventListener("click",()=>manual(index+1));
  dots.forEach((d,j)=>d.addEventListener("click",()=>manual(j)));
  let touch=null;
  stage.addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse"&&!e.target.closest("button"))touch={x:e.clientX,y:e.clientY,id:e.pointerId};});
  stage.addEventListener("pointerup",e=>{if(!touch||touch.id!==e.pointerId)return;const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4)manual(index+(dx<0?1:-1))});
  stage.addEventListener("pointercancel",()=>{touch=null});
  stage.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();manual(index+(e.key==="ArrowRight"?1:-1))}});
  reduced.addEventListener?.("change",e=>{if(!explicit)paused=e.matches;refresh()});
  document.addEventListener("visibilitychange",refresh);
  if("IntersectionObserver" in window)new IntersectionObserver(entries=>{offscreen=!entries[0].isIntersecting;refresh()},{threshold:.04}).observe(stage);
  show(0);refresh();
})();
