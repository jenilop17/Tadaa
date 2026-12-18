import fs from "node:fs";
import path from "node:path";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const out=path.join(root,"docs");
fs.mkdirSync(out,{recursive:true});fs.mkdirSync(path.join(out,"assets"),{recursive:true});
let html=read("web/index.html").replace('href="/"','href="./"').replace('href="/styles.css"','href="styles.css"').replaceAll('src="/assets/','src="assets/').replace('src="/auth-config.js"','src="auth-config.js"').replace('src="/auth.js"','src="auth.js"').replace('src="/cloud-orders.js"','src="cloud-orders.js"').replace('src="/tracking.js"','src="tracking.js"').replace('src="/hero-motion.js"','src="hero-motion.js"').replace('<script src="/app.js" defer></script>','<script src="demo-api.js" defer></script><script src="app.js" defer></script>').replace("Demo marketplace · Sample menus and simulated orders. No real deliveries or charges.","Public demo · Sample menus and test orders. No real deliveries or charges.");
for(const f of ["photo-credits.html","partner-demo.html","partner-demo.css","partner-demo.js","partner-apply.html","partner-apply.css","partner-apply.js","admin-partners.html","admin-partners.css","admin-partners.js"])fs.copyFileSync(path.join(root,"web",f),path.join(out,f));
fs.writeFileSync(path.join(out,"styles.css"),read("web/styles.css"));
for(const f of ["auth-config.js","auth.js","cloud-orders.js","tracking.js","hero-motion.js"])fs.writeFileSync(path.join(out,f),read("web/"+f));
let app=read("web/app.js").replace('const response=await fetch("/api"+path','if(window.tadaaDemoApi)return window.tadaaDemoApi(path,options);\n  const response=await fetch("/api"+path').replaceAll('/assets/','assets/');
fs.writeFileSync(path.join(out,"app.js"),app);
const menu=read("web/menu.json");
fs.writeFileSync(path.join(out,"demo-api.js"),'const DEMO_RESTAURANTS='+read('web/restaurants.json').trim()+';\nconst DEMO_MENU='+menu.trim()+';\n'+read("web/demo-api.js"));
for(const file of fs.readdirSync(path.join(root,"assets")))if(/\.(jpg|webp)$/.test(file))fs.copyFileSync(path.join(root,"assets",file),path.join(out,"assets",file));
for(const file of ["styles.css","auth-config.js","auth.js","cloud-orders.js","tracking.js","hero-motion.js","demo-api.js","app.js"]){
 const source=fs.readFileSync(path.join(out,file));
 const ext=path.extname(file),base=path.basename(file,ext);
 const hash=createHash("sha256").update(source).digest("hex").slice(0,12);
 const versioned=base+"."+hash+ext;
 fs.writeFileSync(path.join(out,versioned),source);
 html=html.replace('"'+file+'"','"'+versioned+'"');
}
fs.writeFileSync(path.join(out,"index.html"),html);
fs.writeFileSync(path.join(out,".nojekyll"),"");
console.log("Built browser-only GitHub Pages demo in docs");
