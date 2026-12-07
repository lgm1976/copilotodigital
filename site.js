(function(){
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
  function initHero() {
    var root = document.querySelector(".hero-carrusel");
    if (!root || root.getAttribute("data-init")) return;
    root.setAttribute("data-init", "1");
    var tabs = [].slice.call(root.querySelectorAll(".hc-tab"));
    var slides = [].slice.call(root.querySelectorAll(".hc-slide"));
    var pausa = root.querySelector(".hc-pausa");
    var cur = 0, timer = null, parado = false;
    function ir(i, foco) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.classList.toggle("is-active", k === cur);
        if (k === cur) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
        s.querySelectorAll("a,button").forEach(function (el) { if (k === cur) el.removeAttribute("tabindex"); else el.setAttribute("tabindex", "-1"); });
      });
      tabs.forEach(function (t, k) {
        t.setAttribute("aria-selected", String(k === cur));
        if (k === cur) t.removeAttribute("tabindex"); else t.setAttribute("tabindex", "-1");
      });
      if (foco) tabs[cur].focus();
    }
    function parar() { clearInterval(timer); timer = null; }
    function seguir() { if (!parado && !timer && slides.length > 1) timer = setInterval(function () { ir(cur + 1); }, 8000); }
    function fijarPausa(p) { parado = p; if (p) parar(); else seguir(); pausa.textContent = p ? "▶" : "❚❚"; pausa.setAttribute("aria-label", p ? "Reanudar el carrusel" : "Pausar el carrusel"); }
    tabs.forEach(function (t, k) { t.addEventListener("click", function () { ir(k); fijarPausa(true); }); });
    root.querySelector(".hc-pistas").addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); ir(cur + (e.key === "ArrowRight" ? 1 : -1), true); fijarPausa(true); }
    });
    pausa.addEventListener("click", function () { fijarPausa(!parado); });
    root.addEventListener("mouseenter", parar);
    root.addEventListener("mouseleave", seguir);
    root.addEventListener("focusin", parar);
    root.addEventListener("focusout", function (e) { if (!root.contains(e.relatedTarget)) seguir(); });
    ir(0);
    var reducir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (slides.length > 1) { pausa.hidden = false; if (reducir) fijarPausa(true); else seguir(); }
  }
initHero();
})();
