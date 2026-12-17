/* Tiny bilingual (AR/EN) i18n core · Dalia Alotibi */
/* ---------- tiny i18n core (shared) ---------- */
const T={_name:["Dalia Alotibi","داليا العتيبي"],_site:["Website","الموقع"],
h1:["DigiCompass","البوصلة الرقمية"],
lead:["Rate your organisation from 1 (ad-hoc) to 5 (optimised) on six dimensions of digital transformation. The radar updates live and the compass recommends your next three moves, weakest dimensions first.","قيّم جهتك من ١ (عشوائي) إلى ٥ (محسّن) في ستة أبعاد للتحول الرقمي. يتحدث الرسم الراداري مباشرة، وتقترح البوصلة أهم ثلاث خطوات تالية تبدأ بالأبعاد الأضعف."],
ov:["overall maturity / 5","النضج العام / ٥"],road:["Your next 3 moves","خطواتك الثلاث القادمة"],print:["Print report","طباعة التقرير"],reset:["Reset","إعادة"],
st1:["Initial","مبتدئ"],st2:["Developing","نامٍ"],st3:["Defined","معرَّف"],st4:["Managed","مُدار"],st5:["Optimised","محسَّن"],
};
let LANG=(()=>{try{return localStorage.getItem("da-lang")||"ar"}catch(e){return "ar"}})();
const t=k=>(T[k]||[k,k])[LANG==="ar"?1:0];
function applyLang(){document.documentElement.lang=LANG;document.documentElement.dir=LANG==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));
document.getElementById("langBtn").textContent=LANG==="ar"?"EN":"عربي";
try{localStorage.setItem("da-lang",LANG)}catch(e){}
if(typeof onLang==="function")onLang();}
document.getElementById("langBtn").onclick=()=>{LANG=LANG==="ar"?"en":"ar";applyLang()};
document.getElementById("yr").textContent=new Date().getFullYear();
