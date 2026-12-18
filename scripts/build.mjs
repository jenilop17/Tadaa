import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const assets={};
for(const [route,p,type] of [["/","web/index.html","text/html; charset=utf-8"],["/photo-credits.html","web/photo-credits.html","text/html; charset=utf-8"],["/partner-demo.html","web/partner-demo.html","text/html; charset=utf-8"],["/partner-demo.css","web/partner-demo.css","text/css; charset=utf-8"],["/partner-demo.js","web/partner-demo.js","text/javascript; charset=utf-8"],["/partner-apply.html","web/partner-apply.html","text/html; charset=utf-8"],["/partner-apply.css","web/partner-apply.css","text/css; charset=utf-8"],["/partner-apply.js","web/partner-apply.js","text/javascript; charset=utf-8"],["/admin-partners.html","web/admin-partners.html","text/html; charset=utf-8"],["/admin-partners.css","web/admin-partners.css","text/css; charset=utf-8"],["/admin-partners.js","web/admin-partners.js","text/javascript; charset=utf-8"],["/styles.css","web/styles.css","text/css; charset=utf-8"],["/app.js","web/app.js","text/javascript; charset=utf-8"],["/auth-config.js","web/auth-config.js","text/javascript; charset=utf-8"],["/auth.js","web/auth.js","text/javascript; charset=utf-8"],["/cloud-orders.js","web/cloud-orders.js","text/javascript; charset=utf-8"],["/tracking.js","web/tracking.js","text/javascript; charset=utf-8"],["/hero-motion.js","web/hero-motion.js","text/javascript; charset=utf-8"]]){
 assets[route]={type,content:read(p),encoding:"text"};
}
for(const file of fs.readdirSync(path.join(root,"assets"))){
 if(!/\.(jpg|webp)$/.test(file))continue;assets["/assets/"+file]={type:file.endsWith(".webp")?"image/webp":"image/jpeg",encoding:"base64",content:fs.readFileSync(path.join(root,"assets",file)).toString("base64")};
}
fs.writeFileSync(path.join(root,"worker/index.js"),"const RESTAURANTS="+read("web/restaurants.json").trim()+";\nconst MENU="+read("web/menu.json").trim()+";\nconst ASSETS="+JSON.stringify(assets)+";\n"+read("worker/api.js"));
