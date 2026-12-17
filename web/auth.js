"use strict";
(() => {
  const config = window.TADAA_AUTH_CONFIG;
  const byId = id => document.getElementById(id);
  const dialog = byId("account-dialog");
  const form = byId("account-form");
  const submit = byId("email-submit");
  const emailInput = byId("account-email");
  const storageKey = "tadaa-auth-session-v1";
  let mode = "signup", token = null, user = null, busy = false;
  const available = Boolean(config?.enabled && config.url?.startsWith("https://") && config.publishableKey);
  const note = byId("auth-provider-note");
  note.textContent = !available ? "Email registration is being set up. It is not accepting sign-ups yet." :
    config.publicEmailDelivery ? "We only use your email for account access." :
    "Early access: email links currently work only for authorised project test accounts.";
  function feedback(message, error = false) {
    byId("auth-feedback").textContent = message;
    byId("auth-feedback").classList.toggle("error", error);
  }
  function setMode(next) {
    mode = next;
    byId("signup-tab").classList.toggle("active", mode === "signup");
    byId("signin-tab").classList.toggle("active", mode === "signin");
    byId("signup-tab").setAttribute("aria-pressed", String(mode === "signup"));
    byId("signin-tab").setAttribute("aria-pressed", String(mode === "signin"));
    byId("account-role-group").hidden = mode === "signin";
    byId("account-title").textContent = mode === "signup" ? "Join Tadaa!" : "Welcome back";
    byId("account-intro").textContent = mode === "signup" ? "Create a free account using your email address." : "Sign in to your Tadaa! account using your email address.";
    submit.textContent = mode === "signup" ? "Send sign-up link" : "Send sign-in link";
    feedback("");
  }
  function render() {
    byId("account-signed-out").hidden = !!user;
    byId("account-signed-in").hidden = !user;
    byId("account-button").textContent = user ? "My account" : "Sign up";
    byId("signed-in-email").textContent = user?.email || "";
    submit.disabled = !available || busy;
    emailInput.disabled = !available || busy;
    if (user) byId("account-title").textContent = "Your account";
    else setMode(mode);
  }
  function openAccount(role) {
    if (!user) {
      setMode("signup");
      if (role) form.querySelector('input[name="account-role"][value="' + role + '"]').checked = true;
    }
    if (!dialog.open) dialog.showModal();
  }
  function saveToken(value) {
    token = value;
    try {
      if (value) sessionStorage.setItem(storageKey, value);
      else sessionStorage.removeItem(storageKey);
    } catch {}
  }
  async function authRequest(path, options = {}, sessionToken = null) {
    return fetch(config.url + "/auth/v1" + path, {
      ...options, cache:"no-store", credentials:"omit",
      headers: { apikey: config.publishableKey, "Content-Type": "application/json",
        ...(sessionToken ? { Authorization: "Bearer " + sessionToken } : {}) }
    });
  }
  async function verify(candidate) {
    try {
      const response = await authRequest("/user", {}, candidate);
      if (!response.ok) throw new Error("Session invalid.");
      const verified = await response.json();
      if (!verified?.id || !verified?.email || !verified?.email_confirmed_at) throw new Error("Unconfirmed account.");
      user = verified;
      saveToken(candidate);
      render();
      window.dispatchEvent(new Event("tadaa:authchange"));
      return true;
    } catch { clearSession(); return false; }
  }
  function clearSession() {
    user = null;
    saveToken(null);
    render();
    window.dispatchEvent(new Event("tadaa:authchange"));
  }
  // Orders use the validated short-lived token; it is never put in the URL,
  // localStorage, DOM, or logs. No secret or administrative key is shipped.
  window.tadaaAccount = Object.freeze({
    get currentUser() { return user ? { id: user.id, email: user.email } : null; },
    get accessToken() { return user ? token : null; },
    clearSession
  });
  byId("account-button").onclick = () => openAccount();
  byId("earn-signup").onclick = () => openAccount("restaurant");
  byId("diner-signup").onclick = () => openAccount("diner");
  byId("close-account").onclick = () => dialog.close();
  byId("signup-tab").onclick = () => { if (!busy) setMode("signup"); };
  byId("signin-tab").onclick = () => { if (!busy) setMode("signin"); };
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!available || busy || !form.reportValidity()) return;
    const email = emailInput.value.trim();
    const signup = mode === "signup";
    const data = signup ? { account_intent: form.elements["account-role"].value } : undefined;
    busy = true; submit.disabled = true; emailInput.disabled = true;
    feedback("Requesting your link…");
    try {
      const response = await authRequest("/otp?redirect_to=" + encodeURIComponent(config.redirectUrl), {
        method:"POST", body:JSON.stringify({ email, create_user:signup, ...(data ? { data } : {}) })
      });
      if (!response.ok) {
        if (response.status === 429) feedback("Please wait a minute before requesting another link.", true);
        else feedback("We could not request a link. Check your email or try again later.", true);
      } else {
        feedback("If your address is eligible, check your inbox for a secure link. It works once.");
        emailInput.value = "";
      }
    } catch { feedback("Could not connect. Please try again later.", true); }
    finally { busy = false; submit.disabled = !available; emailInput.disabled = !available; }
  });
  byId("sign-out").onclick = async () => {
    const oldToken = token;
    clearSession();
    if (oldToken) try { await authRequest("/logout",{method:"POST"},oldToken); } catch {}
  };
  render();
  (async () => {
    const fragment = new URLSearchParams(location.hash.slice(1));
    const callbackToken = fragment.get("access_token");
    const isCallback = callbackToken || fragment.has("error") || fragment.has("refresh_token");
    if (isCallback) history.replaceState(null, "", location.pathname + location.search);
    if (!available) { saveToken(null); return; }
    let stored = null;
    try { stored = sessionStorage.getItem(storageKey); } catch {}
    if (callbackToken) {
      const ok = await verify(callbackToken);
      openAccount();
      if (!ok) feedback("This link is invalid or expired. Please request a fresh one.", true);
    } else if (fragment.has("error")) {
      openAccount(); feedback("This link has expired or could not be verified. Please request a fresh one.", true);
    } else if (stored) await verify(stored);
  })();
})();
