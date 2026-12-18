"use strict";
(() => {
  const projectUrl = "https://egikayuzvzsunzxccqgw.supabase.co";
  const publishableKey = "sb_publishable_b181b5JnmTBsdFU9P0E7DQ_bRsm0q01";
  const adminApi = projectUrl + "/functions/v1/tadaa-admin-partners";
  const tokenKey = "tadaa-admin-session";
  const $ = id => document.getElementById(id);
  let token = null;
  const notice = (text, type = "") => { $("notice").textContent = text; $("notice").className = "notice " + type; };
  const auth = (path, body) => fetch(projectUrl + "/auth/v1" + path, {
    method: body ? "POST" : "GET", cache:"no-store",
    headers:{apikey:publishableKey,"Content-Type":"application/json"},
    ...(body ? {body:JSON.stringify(body)} : {})
  });
  async function checkSession(candidate) {
    const response = await fetch(projectUrl + "/auth/v1/user", {
      headers:{apikey:publishableKey,Authorization:"Bearer "+candidate},cache:"no-store"
    });
    if (!response.ok) throw new Error("Your sign-in link is invalid or expired.");
    const user = await response.json();
    if (!user.id || !user.email_confirmed_at) throw new Error("Please use a confirmed administrator account.");
    token = candidate;
    sessionStorage.setItem(tokenKey,candidate);
    return user;
  }
  async function adminRequest(method = "GET", data = null) {
    const response = await fetch(adminApi,{
      method,cache:"no-store",
      headers:{Authorization:"Bearer "+token,apikey:publishableKey,"Content-Type":"application/json"},
      ...(data ? {body:JSON.stringify(data)} : {})
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Admin request failed.");
    return result;
  }
  function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  function render(apps) {
    $("count").textContent = apps.length + (apps.length === 1 ? " application" : " applications");
    if (!apps.length) { $("applications").innerHTML='<div class="empty">No restaurant applications yet.</div>'; return; }
    $("applications").innerHTML = apps.map(a => {
      const status = safe(a.status);
      const created = a.created_at ? new Date(a.created_at).toLocaleString() : "";
      return '<article class="application"><div class="app-head"><div><h3>'+safe(a.business_name)+'</h3><p class="meta">'+safe(a.area)+' · Submitted '+safe(created)+'</p></div><span class="status '+status+'">'+status+'</span></div><div class="details"><div class="detail"><strong>Contact</strong>'+safe(a.contact_name)+'</div><div class="detail"><strong>Email</strong><a href="mailto:'+safe(a.email)+'">'+safe(a.email)+'</a></div><div class="detail"><strong>Phone</strong>'+safe(a.phone)+'</div><div class="detail"><strong>Website</strong>'+(a.website&&(a.website.startsWith("https://")||a.website.startsWith("http://"))?'<a href="'+safe(a.website)+'" target="_blank" rel="noopener noreferrer">'+safe(a.website)+'</a>':(a.website?safe(a.website):'Not provided'))+'</div></div>'+(a.message?'<div class="message">'+safe(a.message)+'</div>':'')+'<div class="actions"><button data-id="'+safe(a.id)+'" data-status="reviewing">Mark reviewing</button><button data-id="'+safe(a.id)+'" data-status="approved">Approve</button><button class="reject" data-id="'+safe(a.id)+'" data-status="rejected">Reject</button></div></article>';
    }).join("");
  }
  async function load() {
    $("refresh").disabled = true;
    try { const result = await adminRequest(); render(result.applications || []); notice("Signed in. Applicant information is visible only to this authorised admin session.","ok"); }
    catch (error) { notice(error.message,"error"); if (/sign in|authorised|expired/i.test(error.message)) signOut(false); }
    finally { $("refresh").disabled = false; }
  }
  function signOut(show = true) {
    token = null; sessionStorage.removeItem(tokenKey);
    $("workspace").hidden = true; $("login").hidden = false;
    if (show) notice("Signed out.");
  }
  $("login-form").addEventListener("submit",async e=>{
    e.preventDefault(); const button=$("login-button"); button.disabled=true;
    try {
      const email=$("admin-email").value.trim();
      const redirect=location.origin+location.pathname;
      const response=await auth("/otp?redirect_to="+encodeURIComponent(redirect),{email,create_user:false});
      if(!response.ok) throw new Error("Could not send a sign-in link. Check that this email is an existing authorised account.");
      notice("If the address is eligible, a secure one-time sign-in link has been sent.");
    } catch(error){notice(error.message,"error");}
    finally{button.disabled=false;}
  });
  $("refresh").onclick=load;
  $("logout").onclick=()=>signOut();
  $("applications").addEventListener("click",async e=>{
    const button=e.target.closest("button[data-id]"); if(!button)return;
    button.disabled=true;
    try{await adminRequest("POST",{id:button.dataset.id,status:button.dataset.status});await load();}
    catch(error){notice(error.message,"error");button.disabled=false;}
  });
  (async()=>{
    const hash=new URLSearchParams(location.hash.slice(1));
    const incoming=hash.get("access_token");
    if(incoming||hash.has("error")) history.replaceState(null,"",location.pathname+location.search);
    try{
      const candidate=incoming||sessionStorage.getItem(tokenKey);
      if(!candidate){$("login").hidden=false;notice("Sign in with the authorised administrator account.");return;}
      await checkSession(candidate);
      const result=await adminRequest();
      $("login").hidden=true;$("workspace").hidden=false;
      render(result.applications||[]);
      notice("Signed in. Applicant information is visible only to this authorised admin session.","ok");
    }catch(error){signOut(false);notice(error.message,"error");}
  })();
})();