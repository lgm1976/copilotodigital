// Rutas por variables de entorno (por defecto, las del repositorio: fuente/ y _site/; jsdom de herramientas/node_modules)
const {JSDOM}=require(process.env.JSDOM_PATH||'jsdom');const fs=require('fs');const path=require('path');
const SRC=(process.env.SRC||path.join(__dirname,'..','fuente')).replace(/\/?$/,'/');const OUT=(process.env.OUT||path.join(__dirname,'..','_site')).replace(/\/?$/,'/');
const BASE=(process.env.BASE||'https://copilotodigital.es').replace(/\/$/,'');
const tpl=fs.readFileSync(SRC+'index.html','utf8');
let app=fs.readFileSync(SRC+'app.js','utf8');
app=app.replace(/window\.addEventListener\("hashchange", route\);\s*route\(\);/,'window.__p={home,promptsPage,guidesPage,guidePage,appsPage,newsPage,aboutPage,notFound,promptCard,appName};');
if(!app.includes('__p'))throw new Error('hook fail');
// El comportamiento del carrusel de la portada se copia de app.js a site.js (una sola fuente)
const heroInit=(app.match(/  function initHero\(\) \{[\s\S]*?\n  \}\n/)||[])[0];if(!heroInit)throw new Error('initHero no encontrado en app.js');
const dom=new JSDOM('<main id="view"></main><div id="toast"></div>',{runScripts:'outside-only',url:BASE+'/'});
const w=dom.window;w.scrollTo=()=>{};
for(const f of ['content.js','content2.js','content3.js','hero.js','art.js']){if(f==='hero.js'&&!fs.existsSync(SRC+f)){console.log('AVISO CARRUSEL: falta hero.js en la carpeta de trabajo; la portada anuncia lo último publicado con textos por defecto');continue}w.eval(fs.readFileSync(SRC+f,'utf8'))}
w.eval(app);const P=w.__p;
// Carrusel: avisa si un anuncio de hero.js no apunta a lo último publicado (no detiene el build: app.js anuncia entonces lo último con un texto por defecto)
if(w.HERO){const H=w.HERO,G=w.GUIDES,PR=w.PROMPTS;
 if(!H.guias||H.guias.slug!==G[G.length-1].slug)console.log('AVISO CARRUSEL: guias.slug no es la última guía ('+G[G.length-1].slug+')');
 if(!H.prompts||!(H.prompts.ids||[]).every(id=>PR.some(p=>p.id===id)))console.log('AVISO CARRUSEL: prompts.ids con algún id inexistente');
 else if(H.prompts.ids.indexOf(PR[PR.length-1].id)<0)console.log('AVISO CARRUSEL: prompts.ids no incluye el último prompt ('+PR[PR.length-1].id+')');
 if(!H.novedades)console.log('AVISO CARRUSEL: falta el bloque novedades');
 if(!H.revista||!H.revista.portada)console.log('AVISO CARRUSEL: falta el bloque revista');}
const fix=h=>h
 .replace(/href="#guia-([^"]+)"/g,'href="/guias/$1/"')
 .replace(/href="#inicio"/g,'href="/"')
 .replace(/href="#(prompts|guias|aplicaciones|novedades|sobre)"/g,'href="/$1/"');
function appsStatic(h){return h.replace(/<button class="app-card" type="button" data-app="([^"]+)">([\s\S]*?)<\/button>/g,'<a class="app-card" href="/prompts/?app=$1">$2</a>');}
function promptsStatic(){
 const apps=['Todos'].concat(w.APPS.map(a=>a.id));
 const cards=w.PROMPTS.map(p=>P.promptCard(p).replace('<article class="card">','<article class="card" data-app="'+p.app+'" data-search="'+(p.title+' '+p.goal+' '+p.text+' '+p.tip+' '+P.appName(p.app)).toLowerCase().replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')+'">')).join('');
 return '<div class="section-head"><div><h1 style="font-family:var(--display);font-size:clamp(2rem,4.5vw,2.8rem)">Biblioteca de prompts</h1><p>Sustituye lo que va entre corchetes por tus datos. Todos funcionan en español.</p></div></div><div class="toolbar"><label for="q" style="position:absolute;left:-9999px">Buscar prompts</label><input id="q" class="search" type="search" placeholder="Buscar por tema, por ejemplo reunión, ventas, correo"><div class="filters" role="group" aria-label="Filtrar por aplicación">'+apps.map(f=>'<button class="filter" type="button" data-filter="'+f+'" aria-pressed="'+(f==='Todos')+'">'+(f==='Todos'?'Todos':P.appName(f))+'</button>').join('')+'</div><div class="count" id="count" aria-live="polite">'+w.PROMPTS.length+' prompts</div></div><div class="grid-2" id="plist">'+cards+'</div><div class="empty" id="none" hidden style="margin-top:16px">Ningún prompt coincide con esa búsqueda. Prueba con otra palabra o quita el filtro.</div>';
}
const nav=[['inicio','/','Inicio'],['prompts','/prompts/','Prompts'],['guias','/guias/','Guías'],['aplicaciones','/aplicaciones/','Aplicaciones'],['novedades','/novedades/','Novedades'],['revista','/revista/','Revista'],['suscribirse','/suscribirse/','Suscríbete'],['sobre','/sobre/','Sobre el sitio']];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const urls=[];
const today=process.env.TODAY||new Date().toISOString().slice(0,10);
// Fechas reales de modificación (lastmod del sitemap y dateModified de los datos estructurados).
// lastmod.json guarda, por ruta, una huella del contenido y la fecha en que cambió por última vez.
// Si la huella no cambia, se mantiene la fecha; si cambia o la ruta es nueva, se pone la fecha de hoy.
// Tras el build, build.js reescribe SRC/lastmod.json: en el repositorio lo guarda el flujo de publicación tras publicar.
const crypto=require('crypto');
const LM_FILE=SRC+'lastmod.json';
const LM_OLD=fs.existsSync(LM_FILE)?JSON.parse(fs.readFileSync(LM_FILE,'utf8')):null;
if(!LM_OLD)console.log('AVISO LASTMOD: falta lastmod.json en la carpeta de trabajo; todas las páginas llevan la fecha de hoy en el sitemap');
const LM_NEW={};
function lastmod(p,contenido){const h=crypto.createHash('sha1').update(contenido).digest('hex').slice(0,16);const o=LM_OLD&&LM_OLD[p];const d=(o&&o.hash===h)?o.date:today;LM_NEW[p]={hash:h,date:d};return d;}
function page(p,key,title,desc,body,extra){
 let h=tpl.replace(/<script src="[^"]+"><\/script>\n?/g,'');
 const full=title==='Copiloto Digital'?'Copiloto Digital: guías y prompts en español para Microsoft Copilot':title+' | Copiloto Digital';
 const url=BASE+p;
 const lm=(extra&&extra.noindex)?today:lastmod(p,(extra&&extra.lmsrc)||full+'\n'+desc+'\n'+body);
 const ldv=extra&&(typeof extra.ld==='function'?extra.ld(lm):extra.ld);
 h=h.replace(/<title>[\s\S]*?<\/title>/,'<title>'+esc(full)+'</title>')
  .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+esc(desc)+'">\n<meta name="google-site-verification" content="K4vd_CdY03RDvyj5xCxnXXyH6lYWUaRRch3T_AT6Q-0" />\n<link rel="canonical" href="'+url+'">\n<meta property="og:title" content="'+esc(full)+'">\n<meta property="og:description" content="'+esc(desc)+'">\n<meta property="og:type" content="'+(extra&&extra.article?'article':'website')+'">\n<meta property="og:url" content="'+url+'">\n<meta property="og:locale" content="es_ES">\n<meta name="twitter:card" content="summary">'+(ldv?'\n<script type="application/ld+json">'+JSON.stringify(ldv)+'</script>':''))
  .replace('href="styles.css"','href="/styles.css"')
  .replace('</head>','<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n</head>');
 h=h.replace(/<nav class="nav"[\s\S]*?<\/nav>/,'<nav class="nav" id="nav" aria-label="Principal">'+nav.map(n=>'<a href="'+n[1]+'" data-route="'+n[0]+'"'+(n[0]===key?' aria-current="page"':'')+'>'+n[2]+'</a>').join('')+'</nav>');
 h=h.replace('<a class="brand" href="#inicio"','<a class="brand" href="/"');
 h=h.replace('<main class="wrap" id="view" tabindex="-1"></main>','<main class="wrap" id="view" tabindex="-1">'+body+'</main>');
 h=h.replace('</body>','<script src="/site.js" defer></script>\n</body>');
 const f=OUT+(p==='/'?'':p.slice(1))+(p.endsWith('/')?'index.html':'');
 fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,h);
 if(!extra||!extra.noindex)urls.push([url,lm]);
}
fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT,{recursive:true});
const ORG={'@type':'Organization','@id':BASE+'/#organizacion',name:'Copiloto Digital',url:BASE+'/',logo:BASE+'/favicon.svg'};
const SITE={'@type':'WebSite','@id':BASE+'/#sitio',name:'Copiloto Digital',url:BASE+'/',inLanguage:'es',description:'Guías y prompts en español para usar Microsoft Copilot en el trabajo.',publisher:{'@id':BASE+'/#organizacion'}};
const migas=items=>({'@type':'BreadcrumbList',itemListElement:items.map((x,i)=>({'@type':'ListItem',position:i+1,name:x[0],item:BASE+x[1]}))});
page('/','inicio','Copiloto Digital','Guías y prompts en español para sacarle partido a Microsoft Copilot en el trabajo: Outlook, Teams, Excel, Word, PowerPoint y agentes.',fix(P.home()),{ld:{'@context':'https://schema.org','@graph':[ORG,SITE]}});
page('/prompts/','prompts','Biblioteca de prompts para Copilot',w.PROMPTS.length+' prompts en español para Copilot, listos para copiar, con huecos para rellenar: correo, reuniones, Excel, Word, PowerPoint y agentes.',fix(promptsStatic()),{ld:lm=>({'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:'Biblioteca de prompts para Copilot',url:BASE+'/prompts/',inLanguage:'es',dateModified:lm,isPartOf:{'@id':BASE+'/#sitio'},about:'Prompts en español para Microsoft Copilot',mainEntity:{'@type':'ItemList',numberOfItems:w.PROMPTS.length,itemListElement:w.PROMPTS.slice(0,50).map((x,i)=>({'@type':'ListItem',position:i+1,name:x.title}))}},migas([['Inicio','/'],['Prompts','/prompts/']])]})});
page('/guias/','guias','Guías de Microsoft Copilot en español','Guías prácticas para entender Copilot: escribir buenos prompts, Outlook, Teams, Excel, agentes, cuadernos y más.',fix(P.guidesPage()),{ld:{'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:'Guías de Microsoft Copilot en español',url:BASE+'/guias/',inLanguage:'es',isPartOf:{'@id':BASE+'/#sitio'},mainEntity:{'@type':'ItemList',itemListElement:w.GUIDES.map((g,i)=>({'@type':'ListItem',position:i+1,url:BASE+'/guias/'+g.slug+'/',name:g.title}))}},migas([['Inicio','/'],['Guías','/guias/']])]}});
page('/aplicaciones/','aplicaciones','Copilot por aplicación','Prompts de Copilot organizados por aplicación: chat, Outlook, Teams, Excel, Word, PowerPoint y agentes.',fix(appsStatic(P.appsPage())));
page('/novedades/','novedades','Novedades de Copilot','Novedades de Microsoft Copilot mes a mes, con su estado de disponibilidad.',fix(P.newsPage()));
page('/sobre/','sobre','Sobre el sitio','Qué es Copiloto Digital, cómo se escribe su contenido y qué límites tiene.',fix(P.aboutPage()));
w.GUIDES.forEach(g=>{
 const u='/guias/'+g.slug+'/';
 page(u,'guias',g.title,g.summary,fix(P.guidePage(g.slug)),{article:true,lmsrc:g.title+'\n'+g.summary+'\n'+g.body,ld:lm=>({'@context':'https://schema.org','@graph':[{'@type':'Article',headline:g.title,description:g.summary,inLanguage:'es',url:BASE+u,mainEntityOfPage:BASE+u,dateModified:lm,isPartOf:{'@id':BASE+'/#sitio'},publisher:ORG},migas([['Inicio','/'],['Guías','/guias/'],[g.title,u]])]})});
});
// 404
{const b=fix(P.notFound().replace('#inicio','/'));page('/404.html','','Página no encontrada','Esta página no existe.',b,{noindex:true});}
// Páginas estáticas: revista, legal, gracias y suscríbete (fuentes HTML completas en el proyecto)
// En la carpeta de trabajo deben estar como revista.html, legal.html, gracias.html y suscribirse.html
for(const s of ['revista','legal','suscribirse']){fs.mkdirSync(OUT+s,{recursive:true});fs.copyFileSync(SRC+s+'.html',OUT+s+'/index.html');urls.push([BASE+'/'+s+'/',lastmod('/'+s+'/',fs.readFileSync(SRC+s+'.html','utf8'))]);}
// Página de descarga del extracto gratuito (formulario de Brevo) y su confirmación: fuera del sitemap, como gracias.
fs.mkdirSync(OUT+'descarga',{recursive:true});fs.copyFileSync(SRC+'descarga.html',OUT+'descarga/index.html');fs.copyFileSync(SRC+'descarga-confirmacion.html',OUT+'descarga/confirmacion.html');
fs.mkdirSync(OUT+'prompts-gratis',{recursive:true});fs.copyFileSync(SRC+'prompts-gratis.html',OUT+'prompts-gratis/index.html');urls.push([BASE+'/prompts-gratis/',lastmod('/prompts-gratis/',fs.readFileSync(SRC+'prompts-gratis.html','utf8'))]);
fs.mkdirSync(OUT+'gracias',{recursive:true});
fs.copyFileSync(SRC+'gracias.html',OUT+'gracias/index.html');
// Redirección corta al canal de WhatsApp Mundo LuisGM: fuera del sitemap, como gracias.
fs.mkdirSync(OUT+'canal',{recursive:true});
fs.copyFileSync(SRC+'canal.html',OUT+'canal/index.html');
fs.mkdirSync(OUT+'facturacion-autonomos',{recursive:true});fs.copyFileSync(SRC+'facturacion-autonomos.html',OUT+'facturacion-autonomos/index.html');urls.push([BASE+'/facturacion-autonomos/',lastmod('/facturacion-autonomos/',fs.readFileSync(SRC+'facturacion-autonomos.html','utf8'))]);
// Página de producto del Kit de investigación con Copilot (Payhip).
fs.mkdirSync(OUT+'kit-investigacion-copilot',{recursive:true});fs.copyFileSync(SRC+'kit-investigacion-copilot.html',OUT+'kit-investigacion-copilot/index.html');urls.push([BASE+'/kit-investigacion-copilot/',lastmod('/kit-investigacion-copilot/',fs.readFileSync(SRC+'kit-investigacion-copilot.html','utf8'))]);
// Página de lanzamiento del libro Excel en acción.
fs.mkdirSync(OUT+'excel-en-accion',{recursive:true});fs.copyFileSync(SRC+'excel-en-accion.html',OUT+'excel-en-accion/index.html');urls.push([BASE+'/excel-en-accion/',lastmod('/excel-en-accion/',fs.readFileSync(SRC+'excel-en-accion.html','utf8'))]);
fs.writeFileSync(OUT+'robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+BASE+'/sitemap.xml\n');
fs.writeFileSync(OUT+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u[0]+'</loc><lastmod>'+(u[1]||today)+'</lastmod></url>').join('\n')+'\n</urlset>\n');
for(const f of ['styles.css','favicon.svg'])fs.copyFileSync(SRC+f,OUT+f);
fs.writeFileSync(OUT+'site.js',`(function(){
var toastEl=document.getElementById("toast");
function toast(m){toastEl.textContent=m;toastEl.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(function(){toastEl.classList.remove("show")},1800)}
function copy(t){function fb(){var a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand("copy")}catch(e){}document.body.removeChild(a);toast(ok?"Prompt copiado":"No se pudo copiar. Selecciona el texto a mano.")}
try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){toast("Prompt copiado")},fb)}else fb()}catch(e){fb()}}
var app="Todos",q="";
function apply(){var cards=document.querySelectorAll("#plist .card");if(!cards.length)return;var n=0,s=q.trim().toLowerCase();
cards.forEach(function(c){var ok=(app==="Todos"||c.getAttribute("data-app")===app)&&(!s||c.getAttribute("data-search").indexOf(s)!==-1);c.hidden=!ok;if(ok)n++});
var ct=document.getElementById("count");if(ct)ct.textContent=n+(n===1?" prompt":" prompts");var no=document.getElementById("none");if(no)no.hidden=n>0;
document.querySelectorAll("[data-filter]").forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-filter")===app))})}
document.addEventListener("click",function(e){var c=e.target.closest("[data-copy]");if(c){var box=c.closest(".card").querySelector(".prompt-box");if(box)copy(box.textContent);return}
var f=e.target.closest("[data-filter]");if(f){app=f.getAttribute("data-filter");apply()}});
document.addEventListener("input",function(e){if(e.target&&e.target.id==="q"){q=e.target.value;apply()}});
var m=/[?&]app=([^&]+)/.exec(location.search);if(m){app=decodeURIComponent(m[1]);apply()}
`+heroInit+`initHero();
})();
`);
fs.writeFileSync(OUT+'_headers','/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/styles.css\n  Cache-Control: public, max-age=3600\n');
// Anti-caché: la hoja de estilos lleva una versión por build, para que los navegadores no mezclen HTML nuevo con CSS antiguo
{const v=new Date().toISOString().replace(/[-:T]/g,'').slice(0,12);
 (function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const f=d+e.name;if(e.isDirectory())walk(f+'/');else if(f.endsWith('.html')){const h=fs.readFileSync(f,'utf8');const n=h.replace(/href="\/styles\.css(\?v=\d+)?"/g,'href="/styles.css?v='+v+'"');if(n!==h)fs.writeFileSync(f,n)}}})(OUT);}
fs.writeFileSync(LM_FILE,JSON.stringify(LM_NEW,null,1)+'\n');
{const cambiadas=Object.keys(LM_NEW).filter(k=>LM_NEW[k].date===today);console.log('lastmod: '+cambiadas.length+' páginas con fecha de hoy'+(cambiadas.length&&cambiadas.length<=10?' ('+cambiadas.join(', ')+')':'')+'. Actualizado '+LM_FILE);}
console.log('pages',urls.length);
