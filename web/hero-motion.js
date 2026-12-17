"use strict";
(() => {
  const stage = document.querySelector("#food-stage");
  const tilt = document.querySelector("#food-tilt");
  const button = document.querySelector("#food-motion");
  const label = document.querySelector("#food-motion-label");
  const icon = document.querySelector("#food-motion-icon");
  if (!stage || !tilt || !button || !label || !icon) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let paused = reduced.matches;
  let offscreen = false;
  let manuallySet = false;

  function resetTilt() {
    tilt.style.setProperty("--food-x", "0deg");
    tilt.style.setProperty("--food-y", "0deg");
  }

  function refreshMotion() {
    stage.classList.toggle("motion-paused", paused || offscreen || document.hidden);
    stage.classList.toggle("motion-opt-in", manuallySet && !paused);
    button.setAttribute("aria-pressed", String(paused));
    button.setAttribute("aria-label", paused ? "Play food animation" : "Pause food animation");
    label.textContent = paused ? "Play" : "Pause";
    icon.textContent = paused ? "▶" : "Ⅱ";
    if (paused || offscreen || document.hidden) resetTilt();
  }

  button.addEventListener("click", () => {
    manuallySet = true;
    paused = !paused;
    refreshMotion();
  });
  stage.addEventListener("pointermove", event => {
    if (paused || offscreen || document.hidden || event.pointerType !== "mouse") return;
    const box = stage.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const x = Math.max(-1, Math.min(1, 2 * (event.clientX - box.left) / box.width - 1));
    const y = Math.max(-1, Math.min(1, 2 * (event.clientY - box.top) / box.height - 1));
    tilt.style.setProperty("--food-x", (-y * 6).toFixed(1) + "deg");
    tilt.style.setProperty("--food-y", (x * 10).toFixed(1) + "deg");
  }, {passive:true});
  stage.addEventListener("pointerleave", resetTilt);
  document.addEventListener("visibilitychange", refreshMotion);
  reduced.addEventListener?.("change", event => {
    manuallySet = false;
    paused = event.matches;
    refreshMotion();
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      offscreen = !entries[0].isIntersecting;
      refreshMotion();
    }, {threshold:0.01});
    observer.observe(stage);
  }
  refreshMotion();
})();
