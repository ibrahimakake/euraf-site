/* Euraf Consult - script partagé.
   Numéro WhatsApp et email : à changer ici seulement. */
const WA = "212696561451";
const MAIL = "contact@eurafconsult.com";

/* Chaque page définit son dictionnaire anglais dans window.EN avant ce script.
   Le français est relevé directement dans la page, il n'est écrit qu'une fois. */
const EN = window.EN || {};
const FR = { need:"Indiquez votre nom et ce qu'il vous faut." };
EN.need ??= "Please fill in your name and what you need.";

document.querySelectorAll("[data-i18n]").forEach(el=>{ FR[el.dataset.i18n] ??= el.innerHTML });
document.querySelectorAll("[data-i18n-ph]").forEach(el=>{ FR[el.dataset.i18nPh] = el.placeholder });

let lang = "fr";

function waText(el){
  /* data-wa = texte français, data-wa-en = texte anglais. Sinon, message général. */
  if(el.dataset.wa) return lang==="en" ? (el.dataset.waEn || el.dataset.wa) : el.dataset.wa;
  return lang==="en" ? "Hello Euraf Consult, I would like a quote."
                     : "Bonjour Euraf Consult, je souhaite un devis.";
}
function setWa(){
  document.querySelectorAll(".js-wa").forEach(a=>{
    a.href = `https://wa.me/${WA}?text=${encodeURIComponent(waText(a))}`;
  });
}
function setLang(l){
  lang = l;
  const d = l==="en" ? EN : FR;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-i18n]").forEach(el=>{ const v=d[el.dataset.i18n]; if(v!=null) el.innerHTML=v });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{ const v=d[el.dataset.i18nPh]; if(v!=null) el.placeholder=v });
  document.querySelectorAll("[data-i18n-alt]").forEach(el=>{ const v=d[el.dataset.i18nAlt]; if(v!=null) el.alt=v });
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed", String(b.dataset.lang===l)));
  setWa();
  try{ localStorage.setItem("euraf-lang", l) }catch(e){}
}
document.querySelectorAll(".lang button").forEach(b=>b.addEventListener("click",()=>setLang(b.dataset.lang)));

let saved=null; try{ saved=localStorage.getItem("euraf-lang") }catch(e){}
setLang(saved || ((navigator.language||"fr").startsWith("fr") ? "fr" : "en"));

/* menu mobile */
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");
if(burger && nav){
  burger.addEventListener("click", ()=>{
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("open"); burger.setAttribute("aria-expanded","false");
  }));
}

/* emplacement photo : si le fichier n'existe pas, le bloc reste à la bonne taille */
document.querySelectorAll(".ph img").forEach(img=>{
  const miss = () => { const p = img.closest(".ph"); if(p){ p.classList.add("ph-empty"); } img.remove(); };
  img.addEventListener("error", miss);
  if(img.complete && img.naturalWidth === 0) miss();
});

const yr = document.getElementById("yr");
if(yr) yr.textContent = new Date().getFullYear();
