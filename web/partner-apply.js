"use strict";
(() => {
  const endpoint = "https://egikayuzvzsunzxccqgw.supabase.co/functions/v1/tadaa-partner-apply";
  const status = document.getElementById("availability");
  const panel = document.getElementById("application-panel");
  const form = document.getElementById("partner-form");
  const submit = document.getElementById("submit-button");
  const message = document.getElementById("form-message");
  let widgetId = null;
  let token = "";

  function showMessage(text, error = false) {
    message.textContent = text;
    message.classList.toggle("error", error);
  }

  function loadTurnstile(siteKey) {
    if (window.turnstile) {
      widgetId = window.turnstile.render("#turnstile", {
        sitekey: siteKey,
        callback: value => { token = value; submit.disabled = false; },
        "expired-callback": () => { token = ""; submit.disabled = true; },
        "error-callback": () => { token = ""; submit.disabled = true; showMessage("Security check failed. Please reload and try again.", true); }
      });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = () => loadTurnstile(siteKey);
    script.onerror = () => showMessage("Could not load the security check. Please try again later.", true);
    document.head.appendChild(script);
  }

  async function init() {
    try {
      const response = await fetch(endpoint, { method: "GET", headers: { "Accept": "application/json" } });
      const data = await response.json();
      if (!response.ok || !data.available || !data.siteKey) {
        status.textContent = "Partner applications are not open just yet. Please check back soon.";
        return;
      }
      status.textContent = "Applications are open for the Ahmedabad pilot.";
      status.classList.add("ready");
      panel.hidden = false;
      loadTurnstile(data.siteKey);
    } catch {
      status.textContent = "We couldn’t check application availability. Please try again later.";
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!token || submit.disabled) return;
    submit.disabled = true;
    showMessage("Submitting your application…");
    const values = Object.fromEntries(new FormData(form).entries());
    values.turnstileToken = token;
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(values)
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || "Submission failed.");
      form.reset();
      token = "";
      if (window.turnstile && widgetId !== null) window.turnstile.reset(widgetId);
      showMessage("Thanks. Your application has been received. Our team will review it.");
    } catch (error) {
      showMessage(error.message || "We couldn’t submit your application. Please try again.", true);
      if (window.turnstile && widgetId !== null) window.turnstile.reset(widgetId);
      token = "";
    }
    submit.disabled = true;
  });

  init();
})();