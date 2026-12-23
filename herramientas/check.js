// Rutas por variables de entorno (OUT, JSDOM_PATH)
const fs=require('fs'),path=require('path');const {JSDOM}=require(process.env.JSDOM_PATH||'jsdom');
const R=(process.env.OUT||path.join(__dirname,'..','_site')).replace(/\/?$/,'/');let bad=0,n=0,repo=0;
// Páginas estáticas sin canonical por diseño (gracias es noindex); se avisan como informativo, no como fallo
const SIN_CANONICAL_OK=['gracias/index.html','legal/index.html','revista/index.html'];
// Assets que viven en el repositorio de GitHub y se conservan al subir por encima (no se generan en el build)
const REPO_ASSETS=new Set(['/revista/portada-n1.jpg','/revista/portada-n2.jpg','/revista/portada-pack.jpg','/img/luis-retrato.png','/favicon.ico','/apple-touch-icon.png']);
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+e.name+'/'):[d+e.name])}
const files=walk(R);
// Dominio antiguo: ningún archivo publicado puede apuntar a copiloto-guias.pages.dev
const viejo=files.filter(f=>/\.(html|xml|txt|js|css)$/.test(f)&&fs.readFileSync(f,'utf8').includes('pages.dev'));
if(viejo.length){console.log('DOMINIO ANTIGUO (pages.dev) en:',viejo);process.exitCode=1}
for(const f of files.filter(f=>f.endsWith('.html'))){const h=fs.readFileSync(f,'utf8');
 for(const m of h.matchAll(/(?:href|src)="([^"]+)"/g)){let u=m[1];if(/^(https?:|mailto:|data:)/.test(u))continue;
  if(u.startsWith('#')){ // ancla interna (p. ej. xlink:href del icono de Brevo): solo es fallo si el id no existe en la misma página
   if(u.length>1&&h.includes('id="'+u.slice(1)+'"'))continue;
   bad++;console.log('HASH',f,u);continue}
  u=u.split('?')[0].split('#')[0];
  if(REPO_ASSETS.has(u)){repo++;continue}
  let p=R+u.slice(1);if(p.endsWith('/'))p+='index.html';n++;
  if(!fs.existsSync(p)){bad++;console.log('MISSING',f,u)}}
 if(!/<title>/.test(h)||!/rel="canonical"/.test(h)){const rel=path.relative(R,f).split(path.sep).join('/');console.log(SIN_CANONICAL_OK.includes(rel)?'info (sin canonical, esperado)':'nometa',f)}}
// Estructura que ninguna tarea automática debe romper (retrato, suscripción, revista, pie legal, menú móvil, analítica)
{const rd=f=>fs.readFileSync(R+f,'utf8');let est=0;const must=(c,m)=>{if(!c){est++;console.log('ESTRUCTURA FALLA:',m)}};
 const home=rd('index.html');
 must(home.includes('class="hero-foto"')&&home.includes('/img/luis-retrato.png'),'portada sin el retrato');
 {const ns=(home.match(/class="hero hero-nuevo hc-slide/g)||[]).length;must(ns===6,'carrusel de portada con '+ns+' diapositivas (deben ser 6: portada, novedades, guías, prompts, actualidad y revista; revisa hero.js)')}
 must(rd('site.js').includes('function initHero'),'site.js sin el comportamiento del carrusel');
 must(home.includes('Novedades y prompts nuevos por correo')&&home.includes('/suscribirse/'),'portada sin la tarjeta de suscripción');
 must(home.includes('class="rev-grid"')&&home.includes('/revista/portada-n2.jpg'),'portada sin la sección de la revista');
 must(home.includes('Últimas guías'),'portada sin la sección Últimas guías');
 for(const f of ['index.html','prompts/index.html','guias/index.html','novedades/index.html','sobre/index.html'])must(['/legal/#aviso','/legal/#condiciones','/legal/#privacidad'].every(x=>rd(f).includes(x)),'pie sin enlaces legales en '+f);
 for(const f of files.filter(f=>f.endsWith('.html'))){const h=fs.readFileSync(f,'utf8'),rel=path.relative(R,f);
  must(h.includes('class="nav-toggle"'),'sin botón de menú móvil en '+rel);
  must(h.includes('<!-- analitica:head -->')&&h.includes('G-9B4WMWT45J'),'sin analítica en '+rel);
  must(h.includes('href="/suscribirse/"'),'menú sin Suscríbete en '+rel)}
 const css=rd('styles.css');for(const k of ['.hero-nuevo','.hero-foto','.rev-grid','.nav-toggle','.hero-carrusel','.hc-slide'])must(css.includes(k),'styles.css sin '+k);
 const sm=rd('sitemap.xml');for(const k of ['/suscribirse/','/revista/','/legal/','/guias/'])must(sm.includes(k),'sitemap sin '+k);
 console.log(est?'ESTRUCTURA: '+est+' fallos':'estructura ok');if(est)process.exitCode=1}
console.log('links',n,'bad',bad,'repo_assets_omitidos',repo);
// Comportamiento: se carga prompts/index.html con site.js inline (sin red ni rutas absolutas)
(async()=>{
 let html=fs.readFileSync(R+'prompts/index.html','utf8');
 const js=fs.readFileSync(R+'site.js','utf8');
 html=html.replace(/<script src="\/site\.js"[^>]*><\/script>/,'<script>'+js+'</script>');
 if(!html.includes(js))throw new Error('no se pudo inyectar site.js');
 const d=new JSDOM(html,{runScripts:'dangerously',url:'https://copilotodigital.es/prompts/?app=Excel'});
 await new Promise(r=>setTimeout(r,300));const w=d.window;
 const visibles=[...w.document.querySelectorAll('#plist .card')].filter(c=>!c.hidden).length;
 console.log('visible tras ?app=Excel:',visibles,'|',w.document.getElementById('count').textContent);
 const q=w.document.getElementById('q');q.value='zzzz';q.dispatchEvent(new w.Event('input',{bubbles:true}));
 console.log('none visible:',!w.document.getElementById('none').hidden);
 w.close();
})().catch(e=>{console.log('ERROR comportamiento',e.message);process.exitCode=1});
