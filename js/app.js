/* DigiCompass · Dalia Alotibi */
const $=id=>document.getElementById(id);
const DIMS=[
{k:"lead",en:["Strategy & Leadership","Clear digital vision, sponsorship and funded roadmap."],ar:["الاستراتيجية والقيادة","رؤية رقمية واضحة ورعاية قيادية وخارطة طريق ممولة."],
 rec:{en:"Publish a 12-month digital roadmap with an executive sponsor and 3 measurable goals.",ar:"انشر خارطة طريق رقمية لـ١٢ شهراً مع راعٍ تنفيذي و٣ أهداف قابلة للقياس."}},
{k:"proc",en:["Processes & Services","Services digitised end-to-end, with no paper loops."],ar:["العمليات والخدمات","الخدمات مرقمنة بالكامل بدون دورات ورقية."],
 rec:{en:"Map the top 5 manual processes (BPMN) and automate the highest-volume one first.",ar:"ارسم أهم ٥ عمليات يدوية (BPMN) وأتمت الأعلى حجماً أولاً."}},
{k:"data",en:["Data & Analytics","Trusted data, dashboards and data-driven decisions."],ar:["البيانات والتحليلات","بيانات موثوقة ولوحات مؤشرات وقرارات مبنية على البيانات."],
 rec:{en:"Define 10 KPIs, assign data owners and launch one Power BI dashboard for leadership.",ar:"عرّف ١٠ مؤشرات أداء، وحدد ملاك البيانات، وأطلق لوحة Power BI للقيادة."}},
{k:"tech",en:["Technology & Platforms","Integrated cloud platforms, LMS/CRM, APIs."],ar:["التقنية والمنصات","منصات سحابية متكاملة وأنظمة LMS/CRM وواجهات API."],
 rec:{en:"Integrate core systems (e.g., LMS ↔ CRM) via APIs to remove double data entry.",ar:"اربط الأنظمة الأساسية (مثل LMS ↔ CRM) عبر API لإلغاء الإدخال المزدوج."}},
{k:"sec",en:["Cybersecurity & Risk","Controls aligned to NCA ECC, with tested incident response."],ar:["الأمن السيبراني والمخاطر","ضوابط متوافقة مع الضوابط الأساسية للهيئة الوطنية للأمن السيبراني واستجابة حوادث مُختبرة."],
 rec:{en:"Run an NCA ECC gap assessment, enforce MFA everywhere and test backups quarterly.",ar:"نفّذ تقييم فجوات مقابل ضوابط ECC، وفعّل MFA للجميع، واختبر النسخ الاحتياطي كل ربع سنة."}},
{k:"ppl",en:["People & Culture","Digital skills, AI literacy and a culture of experimentation."],ar:["الأفراد والثقافة","مهارات رقمية ووعي بالذكاء الاصطناعي وثقافة تجريب."],
 rec:{en:"Launch a practical AI & digital-skills program with monthly show-and-tell sessions.",ar:"أطلق برنامجاً عملياً للذكاء الاصطناعي والمهارات الرقمية مع جلسات عرض شهرية."}}];
let V=(()=>{try{return JSON.parse(localStorage.getItem("dmc"))||DIMS.map(()=>2)}catch(e){return DIMS.map(()=>2)}})();
function dims(){$("dims").innerHTML=DIMS.map((d,i)=>`<div class="dim"><h4>${d[LANG][0]}<span>${V[i]}/5</span></h4><p>${d[LANG][1]}</p><div class="lvls">${[1,2,3,4,5].map(n=>`<button class="${V[i]===n?"on":""}" data-i="${i}" data-n="${n}">${n} · ${t("st"+n)}</button>`).join("")}</div></div>`).join("");
 $("dims").querySelectorAll("button").forEach(b=>b.onclick=()=>{V[+b.dataset.i]=+b.dataset.n;try{localStorage.setItem("dmc",JSON.stringify(V))}catch(e){}render()});}
function radar(){const N=DIMS.length,R=110,pt=(i,r)=>{const a=-Math.PI/2+i*2*Math.PI/N;return[Math.cos(a)*r,Math.sin(a)*r]};let s=`<defs><linearGradient id="rf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d0c1" stop-opacity=".55"/><stop offset="1" stop-color="#c98a74" stop-opacity=".35"/></linearGradient></defs>`;
 for(let l=1;l<=5;l++)s+=`<polygon points="${DIMS.map((_,i)=>pt(i,R*l/5).join(",")).join(" ")}" fill="none" stroke="rgba(243,208,193,${l===5?.35:.14})"/>`;
 DIMS.forEach((d,i)=>{const[x,y]=pt(i,R);s+=`<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="rgba(243,208,193,.14)"/>`;const[lx,ly]=pt(i,R+24);s+=`<text x="${lx}" y="${ly}" fill="#c9b5d3" font-size="10.5" text-anchor="middle" dominant-baseline="middle" font-family="IBM Plex Sans Arabic">${d[LANG][0].split(" ")[0]}</text>`});
 const P=V.map((v,i)=>pt(i,R*v/5).join(",")).join(" ");
 s+=`<polygon points="${P}" fill="url(#rf)" stroke="#f3d0c1" stroke-width="2"><animate attributeName="opacity" from=".4" to="1" dur=".4s"/></polygon>`;
 V.forEach((v,i)=>{const[x,y]=pt(i,R*v/5);s+=`<circle cx="${x}" cy="${y}" r="4.5" fill="#f3d0c1"/>`});$("radar").innerHTML=s;}
function render(){dims();radar();const avg=V.reduce((a,b)=>a+b)/V.length;$("score").textContent=avg.toFixed(1);$("stage").textContent=t("st"+Math.min(5,Math.max(1,Math.round(avg))));
 const order=V.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]).slice(0,3);
 $("road").innerHTML=order.map(([v,i])=>`<li><b>${DIMS[i][LANG][0]} (${v}/5):</b> ${DIMS[i].rec[LANG]}</li>`).join("");}
$("print").onclick=()=>print();$("reset").onclick=()=>{V=DIMS.map(()=>2);render()};
function onLang(){render()}render();

applyLang();
