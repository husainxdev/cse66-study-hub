/* CSE-66 Semester 5 Study Hub — application logic.
   All progress is stored in this browser's localStorage (keys sem5hub_v1_*).
   No network calls, no backend, no analytics. */
"use strict";
if("scrollRestoration"in history)history.scrollRestoration="manual";
window.scrollTo(0,0);
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const K={ts:"sem5hub_v1_topicStatus",logs:"sem5hub_v1_logs",mist:"sem5hub_v1_mistakes",plan:"sem5hub_v1_planner",rout:"sem5hub_v1_routine",targ:"sem5hub_v1_targets",last:"sem5hub_v1_lastTopic",res:"sem5hub_v1_results",assess:"sem5hub_v1_assessChecks",hw:"sem5hub_v1_homework",cr:"sem5hub_v1_classRoutine",notes:"sem5hub_v1_topicNotes",bm:"sem5hub_v1_bookmarks",marks:"sem5hub_v1_marks",fc:"sem5hub_v1_flashcards"};
const load=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??f}catch(e){return f}};
const save=(k,v)=>{localStorage.setItem(k,JSON.stringify(v));if(window.FailtushSync)window.FailtushSync.schedulePush()};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const THEME_KEY="sem5hub_v1_theme";
if(document.fonts&&document.fonts.load){["400","600","700"].forEach(function(w){try{document.fonts.load(w+' 16px "Hind Siliguri"');document.fonts.load(w+' 16px "JetBrains Mono"')}catch(e){}})}
function applyTheme(t){document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem(THEME_KEY,t)}catch(e){}const b=document.getElementById("themeToggle");if(b){b.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");const ic=t==="dark"?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';b.innerHTML=ic+'<span class="ph-theme-lbl">'+(t==="dark"?"Light Mode":"Dark Mode")+'</span>';}}
applyTheme(localStorage.getItem(THEME_KEY)==="dark"?"dark":"light");
function dhakaDate(d=new Date()){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(d)}
function dhakaPlus(days){const base=new Date(dhakaDate()+"T12:00:00");base.setDate(base.getDate()+days);return dhakaDate(base)}
function daysUntil(iso){const a=new Date(dhakaDate()+"T12:00:00"),b=new Date(iso+"T12:00:00");return Math.round((b-a)/86400000)}
const courseById=id=>DATA.courses.find(c=>c.id===id);
const topicsOf=id=>DATA.topics.filter(t=>t.course===id);
const qsOf=(id,phase)=>DATA.questions.filter(q=>q.course===id&&(!phase||q.phase===phase));
const topicStatus=()=>load(K.ts,{});
const bookmarks=()=>load(K.bm,{});
let _authTimedOut=false;
function isAuthReady(){if(_authTimedOut)return true;try{if(!window.FailtushSync)return false;if(typeof window.FailtushSync.isAuthReady==="function")return window.FailtushSync.isAuthReady();return true;}catch(e){return true;}}
setTimeout(()=>{if(!isAuthReady()){_authTimedOut=true;if(["blogpost","topic","analytics","bookmarks"].includes(state.view))render();}},3200);
function isUserLoggedIn(){try{return !!(window.FailtushSync&&window.FailtushSync.isLoggedIn&&window.FailtushSync.isLoggedIn());}catch(e){return false;}}
function isUserAdmin(){try{return !!(window.FailtushSync&&window.FailtushSync.isAdmin&&window.FailtushSync.isAdmin());}catch(e){return false;}}
function hasContentAccess(){try{return !!(window.FailtushSync&&((window.FailtushSync.hasAccess&&window.FailtushSync.hasAccess())||(window.FailtushSync.isAdmin&&window.FailtushSync.isAdmin())));}catch(e){return false;}}
function closeLoginGate(){const m=$("#phLoginGateModal");if(m)m.classList.add("hide");}
function _ensureGateModal(){
 let m=$("#phLoginGateModal");
 if(!m){
  m=document.createElement("div");
  m.id="phLoginGateModal";
  m.className="ph-lg-modal";
  m.setAttribute("role","dialog");
  m.setAttribute("aria-modal","true");
  m.addEventListener("click",e=>{if(e.target===m)closeLoginGate();});
  document.body.appendChild(m);
 }
 return m;
}
function showLoginGate(featureName){
 const m=_ensureGateModal();
 const isBlog=featureName==="blog";
 const title=isBlog?"Login First":`Login to ${featureName||"save your progress"}`;
 const desc=isBlog?"Proti subject-er 1st blog sobai free porte parbe. Baki blog gulo dekhte age login koro.":"Progress, bookmarks, PDF download ar homework sync rakhte ekbar login kore nao.";
 m.innerHTML=`<div class="ph-lg-card">
  <button type="button" class="ph-lg-x" aria-label="Close" onclick="closeLoginGate()">×</button>
  <div class="ph-lg-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
  <h3>${esc(title)}</h3>
  <p>${esc(desc)}</p>
  <div class="ph-lg-acts">
   <button type="button" class="ph-btn-primary" onclick="closeLoginGate();if(window.FailtushSync&&window.FailtushSync.signIn)window.FailtushSync.signIn();else navigate('auth','login')">Login</button>
   <button type="button" class="ph-btn-outline" onclick="closeLoginGate();if(window.FailtushSync&&window.FailtushSync.signUp)window.FailtushSync.signUp();else navigate('auth','register')">Create Account</button>
  </div>
  <button type="button" class="ph-lg-skip" onclick="closeLoginGate()">Continue as guest</button>
 </div>`;
 m.classList.remove("hide");
}
function showAdminLockModal(itemTitle){
 const m=_ensureGateModal();
 const logged=isUserLoggedIn();
 const msg=logged?"This content is locked. Only approved emails can view it.":"This content is locked. Login with an approved email to unlock.";
 m.innerHTML=`<div class="ph-lg-card">
  <button type="button" class="ph-lg-x" aria-label="Close" onclick="closeLoginGate()">×</button>
  <div class="ph-lg-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
  <h3>🔒 ${esc(itemTitle||"Locked")}</h3>
  <p>${msg}</p>
  <div class="ph-lg-acts">
   ${logged?``:`<button type="button" class="ph-btn-primary" onclick="closeLoginGate();if(window.FailtushSync&&window.FailtushSync.signIn)window.FailtushSync.signIn();else navigate('auth','login')">Login</button>`}
   <button type="button" class="${logged?'ph-btn-primary':'ph-btn-outline'}" onclick="closeLoginGate()">Close</button>
  </div>
 </div>`;
 m.classList.remove("hide");
}
function isFreeSampleTopic(tid){const t=DATA.topics.find(x=>x.id===tid);if(!t)return false;const list=topicsOf(t.course);const idx=list.findIndex(x=>x.id===tid);return idx>=0&&idx<3;}
function requireLogin(featureName){if(isUserLoggedIn())return true;showLoginGate(featureName);return false;}
function downloadResByIdx(idx){const item=_resRegistry[idx];if(!item)return;if(!requireLogin("download PDFs & slides"))return;const a=document.createElement("a");a.href=item.href;if(isPdfRes(item)||isPptxRes(item))a.download=item.name||"";a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();}
function toggleBookmark(tid){if(!requireLogin("save bookmarks"))return;const m=bookmarks();if(m[tid])delete m[tid];else m[tid]=true;save(K.bm,m);render()}
const topicNotes=()=>load(K.notes,{});
function saveTopicNote(tid,text){if(!requireLogin("save personal notes"))return;const m=topicNotes();if(text&&text.trim())m[tid]=text;else delete m[tid];save(K.notes,m)}
function setTopicStatus(tid,patch){const m=topicStatus();m[tid]={...(m[tid]||{}),...patch};save(K.ts,m)}
function courseProgress(id){const ts=topicsOf(id);if(!ts.length)return 0;const m=topicStatus();const done=ts.filter(t=>["Practiced","Revised"].includes((m[t.id]||{}).status)).length;return Math.round(done/ts.length*100)}
function luGradeFromTotal(t){if(t>=80)return{g:"A+",gpa:"4.00"};if(t>=75)return{g:"A",gpa:"3.75"};if(t>=70)return{g:"A-",gpa:"3.50"};if(t>=65)return{g:"B+",gpa:"3.25"};if(t>=60)return{g:"B",gpa:"3.00"};if(t>=55)return{g:"B-",gpa:"2.75"};if(t>=50)return{g:"C+",gpa:"2.50"};if(t>=45)return{g:"C",gpa:"2.25"};if(t>=40)return{g:"D",gpa:"2.00"};return{g:"F",gpa:"0.00"};}
function toast(msg){const box=$("#toastBox");if(!box)return;const d=document.createElement("div");d.className="toast";d.textContent=msg;box.appendChild(d);setTimeout(()=>{d.style.opacity="0";d.style.transition="opacity .25s";setTimeout(()=>d.remove(),260)},3000)}
function jumpMarksCalc(){navigate("home")}
function resetScrollTop(){try{window.scrollTo({top:0,left:0,behavior:"instant"});}catch(e){window.scrollTo(0,0);}document.documentElement.scrollTop=0;document.body.scrollTop=0;requestAnimationFrame(()=>{try{window.scrollTo({top:0,left:0,behavior:"instant"});}catch(e){window.scrollTo(0,0);}document.documentElement.scrollTop=0;document.body.scrollTop=0;});}
function navigate(view,arg,skipHash){if(typeof closeHeadSearch==="function")closeHeadSearch();state.view=view;state.arg=arg||null;if(!skipHash&&view!=="session"&&view!=="results"){const h="#"+view+(arg?"/"+encodeURIComponent(arg):"");if(location.hash!==h)try{history.pushState(null,"",h)}catch(e){location.hash=h}}if(window.FailtushSync&&window.FailtushSync.trackActivity&&view!=="admin"&&view!=="auth"){const lbl=arg?`${view}: ${arg}`:view;window.FailtushSync.trackActivity("Page Visit",lbl);}render();resetScrollTop()}
function applyHash(){const raw=(location.hash||"").replace(/^#\/?/,"").replace(/\/+$/,"");if(!raw)return false;const parts=raw.split("/");const v=parts[0];const a=parts.slice(1).join("/")?decodeURIComponent(parts.slice(1).join("/")):null;const valid=["home","course","topic","resources","coverpage","practice","flashcards","mistakes","mocks","routineTools","classroutine","routine","homework","sessions","sessioncourse","blog","blogpost","auth","admin","analytics","bookmarks"];if(valid.includes(v)){state.view=v;state.arg=a;render();resetScrollTop();return true}return false}
function _onRouteSync(){if(typeof closeHeadSearch==="function")closeHeadSearch();if(!applyHash()){state.view="home";state.arg=null;render();resetScrollTop();}}
window.addEventListener("hashchange",_onRouteSync);
window.addEventListener("popstate",_onRouteSync);
const state={view:"home",arg:null,session:null,timer:{run:false,sec:0,id:null},courseTab:"reading",phase:"",search:"",hwCourse:"",bookmarkedOnly:false,fcCourse:"",fcPhase:"",fcUnmastered:false,fcImpOnly:false,fcIdx:0,fcFlip:false,mistCourse:"",mistHideDone:true,resCourse:"",resType:"",resSearch:"",qbCourse:"",qbExam:"",qbSem:"",qbSearch:"",marksCourse:"oop",anCourse:"",anMonth:"",anRange:7,bmSearch:"",bmCourse:""};

// ---------- shared renders ----------
function statusBadge(tid){const s=(topicStatus()[tid]||{}).status;if(!s||s==="Not Started")return `<span class="badge">Not Started</span>`;
 const cls=s==="Revised"?"b-done":s==="Practiced"?"b-prac":"b-learn";return `<span class="badge ${cls}">${esc(s)}</span>`}
function flagsHTML(){return DATA.meta.flags.map(f=>`<div class="flag">${esc(f)}</div>`).join("")}
function tagFor(q){const l=q.label||"";const cls=l.startsWith("Past")?"tag-past":l.startsWith("Adapted")?"tag-ad":"tag-orig";return `<span class="tag ${cls}">${esc(l)}</span>`}

// ---------- COURSE COVER SYSTEM (Phitron Neon Cyber Style) ----------
const COVER_MESH_BG=`<svg class="cd-cover-mesh" viewBox="0 0 320 180" preserveAspectRatio="none" aria-hidden="true">
 <g stroke="rgba(165,243,252,0.16)" stroke-width="0.8" fill="none">
  <polyline points="0,34 48,14 96,42 152,18 214,38 274,12 320,30"/>
  <polyline points="24,0 48,14 74,0 96,42 132,0"/>
  <polyline points="152,18 190,0 214,38 248,6 274,12 310,0"/>
  <line x1="214" y1="38" x2="262" y2="74"/><line x1="274" y1="12" x2="312" y2="62"/><line x1="96" y1="42" x2="140" y2="68"/>
 </g>
 <g fill="rgba(186,230,253,0.45)">
  <circle cx="48" cy="14" r="1.6"/><circle cx="96" cy="42" r="1.5"/><circle cx="152" cy="18" r="1.7"/>
  <circle cx="214" cy="38" r="1.8"/><circle cx="274" cy="12" r="1.6"/><circle cx="262" cy="74" r="1.4"/>
  <circle cx="312" cy="62" r="1.5"/><circle cx="140" cy="68" r="1.2"/>
 </g>
</svg>`;
const COURSE_COVER_META={
 oop:{theme:"purple",title:"Object-Oriented Programming",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="80" rx="44" ry="10" fill="rgba(34,211,238,0.14)" stroke="#22d3ee" stroke-width="1.4" stroke-dasharray="6 4"/>
  <ellipse cx="66" cy="80" rx="28" ry="6" fill="rgba(232,121,249,0.18)" stroke="#e879f9" stroke-width="1.2"/>
  <rect x="22" y="18" width="58" height="40" rx="5" fill="rgba(15,23,42,0.72)" stroke="#38bdf8" stroke-width="1.6"/>
  <line x1="22" y1="27" x2="80" y2="27" stroke="rgba(56,189,248,0.45)" stroke-width="1"/>
  <circle cx="28" cy="22.5" r="1.6" fill="#f43f5e"/><circle cx="34" cy="22.5" r="1.6" fill="#facc15"/><circle cx="40" cy="22.5" r="1.6" fill="#4ade80"/>
  <line x1="29" y1="35" x2="54" y2="35" stroke="#38bdf8" stroke-width="2"/><line x1="29" y1="42" x2="66" y2="42" stroke="#e879f9" stroke-width="2"/><line x1="29" y1="49" x2="48" y2="49" stroke="#facc15" stroke-width="2"/>
  <path d="M74 36v20a11 11 0 0 0 11 11h6a11 11 0 0 0 11-11V36H74z" fill="rgba(109,40,217,0.78)" stroke="#67e8f9" stroke-width="1.6"/>
  <path d="M102 41h6a5.5 5.5 0 0 1 0 11h-6" fill="none" stroke="#67e8f9" stroke-width="1.6"/>
  <path d="M84 30c0-4 4-4 4-8M92 30c0-4 4-4 4-8" fill="none" stroke="#facc15" stroke-width="1.5"/>
  <polyline points="46 66 39 72 46 78" fill="none" stroke="#f472b6" stroke-width="1.8"/><polyline points="56 66 63 72 56 78" fill="none" stroke="#22d3ee" stroke-width="1.8"/>
 </svg>`},
 cad:{theme:"blue",title:"Computer Architecture",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="80" rx="46" ry="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="6 4"/>
  <polyline points="12 28 30 28 38 36 46 36" fill="none" stroke="#22d3ee" stroke-width="1.6"/><circle cx="12" cy="28" r="2.5" fill="#22d3ee"/>
  <line x1="16" y1="48" x2="46" y2="48" stroke="#f472b6" stroke-width="1.6"/><circle cx="16" cy="48" r="2.5" fill="#f472b6"/>
  <polyline points="12 68 30 68 38 60 46 60" fill="none" stroke="#facc15" stroke-width="1.6"/><circle cx="12" cy="68" r="2.5" fill="#facc15"/>
  <polyline points="118 32 100 32 92 40 86 40" fill="none" stroke="#38bdf8" stroke-width="1.6"/><circle cx="118" cy="32" r="2.5" fill="#38bdf8"/>
  <polyline points="116 62 98 62 92 56 86 56" fill="none" stroke="#a78bfa" stroke-width="1.6"/><circle cx="116" cy="62" r="2.5" fill="#a78bfa"/>
  <rect x="46" y="24" width="40" height="44" rx="6" fill="rgba(15,23,42,0.82)" stroke="#38bdf8" stroke-width="1.8"/>
  <rect x="54" y="32" width="24" height="28" rx="3" fill="rgba(37,99,235,0.45)" stroke="#67e8f9" stroke-width="1.4"/>
  <text x="66" y="50" text-anchor="middle" fill="#ffffff" font-family="Oswald,sans-serif" font-size="11" font-weight="700" letter-spacing="1">CPU</text>
  <line x1="56" y1="16" x2="56" y2="24" stroke="#67e8f9" stroke-width="1.8"/><line x1="66" y1="14" x2="66" y2="24" stroke="#f472b6" stroke-width="1.8"/><line x1="76" y1="16" x2="76" y2="24" stroke="#67e8f9" stroke-width="1.8"/>
  <line x1="56" y1="68" x2="56" y2="76" stroke="#67e8f9" stroke-width="1.8"/><line x1="66" y1="68" x2="66" y2="78" stroke="#facc15" stroke-width="1.8"/><line x1="76" y1="68" x2="76" y2="76" stroke="#67e8f9" stroke-width="1.8"/>
 </svg>`},
 eee:{theme:"teal",title:"Electronic Circuit",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="81" rx="46" ry="9" fill="rgba(45,212,191,0.14)" stroke="#2dd4bf" stroke-width="1.4" stroke-dasharray="6 4"/>
  <rect x="14" y="14" width="60" height="36" rx="5" fill="rgba(6,24,33,0.82)" stroke="#2dd4bf" stroke-width="1.6"/>
  <path d="M20 32c5-12 10-12 15 0s10 12 15 0 10-12 15 0" fill="none" stroke="#facc15" stroke-width="2"/>
  <polyline points="14 66 26 66 30 58 36 74 42 58 48 74 52 66 66 66" fill="none" stroke="#67e8f9" stroke-width="1.8"/>
  <circle cx="96" cy="34" r="15" fill="rgba(15,118,110,0.42)" stroke="#5eead4" stroke-width="1.6"/>
  <line x1="76" y1="34" x2="90" y2="34" stroke="#5eead4" stroke-width="1.8"/><line x1="90" y1="24" x2="90" y2="44" stroke="#facc15" stroke-width="2"/>
  <line x1="90" y1="29" x2="104" y2="21" stroke="#5eead4" stroke-width="1.8"/><line x1="90" y1="39" x2="104" y2="47" stroke="#f472b6" stroke-width="1.8"/>
  <line x1="74" y1="66" x2="114" y2="66" stroke="#2dd4bf" stroke-width="1.6"/>
  <polygon points="88 58 88 74 101 66" fill="rgba(250,204,21,0.35)" stroke="#facc15" stroke-width="1.6"/>
  <line x1="101" y1="58" x2="101" y2="74" stroke="#facc15" stroke-width="2"/>
 </svg>`},
 stat:{theme:"maroon",title:"Statistics",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="81" rx="46" ry="9" fill="rgba(244,114,182,0.14)" stroke="#f472b6" stroke-width="1.4" stroke-dasharray="6 4"/>
  <rect x="14" y="48" width="9" height="22" rx="2" fill="#38bdf8" fill-opacity="0.85"/>
  <rect x="27" y="36" width="9" height="34" rx="2" fill="#a78bfa" fill-opacity="0.9"/>
  <rect x="40" y="24" width="9" height="46" rx="2" fill="#f472b6" fill-opacity="0.92"/>
  <rect x="53" y="40" width="9" height="30" rx="2" fill="#facc15" fill-opacity="0.88"/>
  <line x1="10" y1="70" x2="66" y2="70" stroke="rgba(255,255,255,0.65)" stroke-width="1.4"/>
  <path d="M68 70c10 0 15-44 25-44s15 44 25 44" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2"/>
  <line x1="93" y1="24" x2="93" y2="70" stroke="#facc15" stroke-width="1.5" stroke-dasharray="3 3"/>
  <circle cx="93" cy="26" r="3" fill="#facc15"/>
  <line x1="66" y1="70" x2="120" y2="70" stroke="rgba(255,255,255,0.65)" stroke-width="1.4"/>
 </svg>`},
 dbms:{theme:"indigo",title:"Database Systems",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="68" cy="81" rx="46" ry="10" fill="rgba(34,211,238,0.15)" stroke="#22d3ee" stroke-width="1.4" stroke-dasharray="6 4"/>
  <ellipse cx="68" cy="81" rx="30" ry="6" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" stroke-width="1.3"/>
  <rect x="52" y="16" width="62" height="42" rx="5" fill="rgba(15,23,42,0.84)" stroke="#38bdf8" stroke-width="1.7"/>
  <line x1="52" y1="26" x2="114" y2="26" stroke="rgba(56,189,248,0.45)" stroke-width="1"/>
  <rect x="58" y="31" width="16" height="8" rx="1.5" fill="#a855f7"/><rect x="78" y="31" width="30" height="8" rx="1.5" fill="rgba(56,189,248,0.35)"/>
  <rect x="58" y="43" width="24" height="8" rx="1.5" fill="rgba(244,114,182,0.45)"/><rect x="86" y="43" width="22" height="8" rx="1.5" fill="rgba(250,204,21,0.45)"/>
  <ellipse cx="36" cy="30" rx="18" ry="6" fill="rgba(99,102,241,0.75)" stroke="#67e8f9" stroke-width="1.5"/>
  <path d="M18 30v32c0 3.5 8 6 18 6s18-2.5 18-6V30" fill="rgba(49,46,129,0.82)" stroke="#67e8f9" stroke-width="1.5"/>
  <path d="M18 41c0 3.5 8 6 18 6s18-2.5 18-6M18 52c0 3.5 8 6 18 6s18-2.5 18-6" fill="none" stroke="#c084fc" stroke-width="1.4"/>
 </svg>`},
 oopLab:{theme:"violet",title:"Object-Oriented Programming Lab",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="80" rx="45" ry="9" fill="rgba(192,132,252,0.16)" stroke="#c084fc" stroke-width="1.4" stroke-dasharray="6 4"/>
  <rect x="18" y="16" width="92" height="54" rx="7" fill="rgba(15,23,42,0.84)" stroke="#38bdf8" stroke-width="1.8"/>
  <line x1="18" y1="28" x2="110" y2="28" stroke="rgba(148,163,184,0.35)" stroke-width="1.2"/>
  <circle cx="28" cy="22" r="2" fill="#f43f5e"/><circle cx="36" cy="22" r="2" fill="#facc15"/><circle cx="44" cy="22" r="2" fill="#4ade80"/>
  <polyline points="32 42 42 49 32 56" fill="none" stroke="#22d3ee" stroke-width="2.2"/>
  <line x1="48" y1="56" x2="72" y2="56" stroke="#facc15" stroke-width="2.2"/>
  <polyline points="84 40 94 49 84 58" fill="none" stroke="#f472b6" stroke-width="2.2"/>
  <line x1="48" y1="43" x2="76" y2="43" stroke="#c084fc" stroke-width="2"/>
 </svg>`},
 eeeLab:{theme:"emerald",title:"Circuit Lab",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="80" rx="45" ry="9" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="1.4" stroke-dasharray="6 4"/>
  <rect x="16" y="16" width="96" height="54" rx="7" fill="rgba(5,27,24,0.86)" stroke="#34d399" stroke-width="1.8"/>
  <line x1="24" y1="43" x2="104" y2="43" stroke="rgba(52,211,153,0.3)" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M24 43c7-18 14-18 21 0s14 18 21 0 14-18 21 0 10 14 16 0" fill="none" stroke="#facc15" stroke-width="2.2"/>
  <path d="M24 43c7 14 14 14 21 0s14-14 21 0 14 14 21 0" fill="none" stroke="#22d3ee" stroke-width="1.6" opacity="0.8"/>
  <circle cx="100" cy="25" r="3" fill="#4ade80"/>
 </svg>`},
 dbmsLab:{theme:"plum",title:"DBMS Lab",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="80" rx="45" ry="9" fill="rgba(232,121,249,0.16)" stroke="#e879f9" stroke-width="1.4" stroke-dasharray="6 4"/>
  <ellipse cx="42" cy="26" rx="20" ry="6.5" fill="rgba(168,85,247,0.75)" stroke="#67e8f9" stroke-width="1.6"/>
  <path d="M22 26v34c0 3.6 9 6.5 20 6.5s20-2.9 20-6.5V26" fill="rgba(74,4,78,0.82)" stroke="#67e8f9" stroke-width="1.6"/>
  <path d="M22 38c0 3.6 9 6.5 20 6.5s20-2.9 20-6.5M22 50c0 3.6 9 6.5 20 6.5s20-2.9 20-6.5" fill="none" stroke="#f472b6" stroke-width="1.4"/>
  <rect x="68" y="24" width="46" height="40" rx="5" fill="rgba(15,23,42,0.82)" stroke="#e879f9" stroke-width="1.6"/>
  <polyline points="76 38 84 44 76 50" fill="none" stroke="#22d3ee" stroke-width="2"/>
  <line x1="88" y1="50" x2="106" y2="50" stroke="#facc15" stroke-width="2"/>
  <line x1="88" y1="39" x2="104" y2="39" stroke="#f472b6" stroke-width="1.8"/>
 </svg>`},
 extra:{theme:"indigo",title:"Mixed & Extra",icon:`<svg viewBox="0 0 130 96" aria-hidden="true">
  <ellipse cx="66" cy="80" rx="44" ry="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="6 4"/>
  <path d="M22 24h28l8 8h48v38H22z" fill="rgba(30,27,75,0.85)" stroke="#38bdf8" stroke-width="1.8"/>
  <line x1="36" y1="45" x2="92" y2="45" stroke="#c084fc" stroke-width="2"/>
  <line x1="36" y1="55" x2="74" y2="55" stroke="#facc15" stroke-width="2"/>
 </svg>`}
};
function renderCourseCover(c,opts){
 const o=opts||{};
 const meta=COURSE_COVER_META[c.id]||{theme:"blue",title:c.name,icon:COURSE_COVER_META.cad.icon};
 const isLab=c.type==="lab";
 const isFileCard=!!o.topTag;
 const pillTxt=isFileCard?(o.badgeTxt||o.topTag):"Semester 5";
 const batchHTML=isFileCard?`<span>${esc(o.topTag)}</span> <b>FILE</b>`:`<span>BATCH</span> <b>66</b>`;
 const coverTitle=o.coverTitle||meta.title;
 const typeTag=o.bottomTag||(isLab?"Lab Course Track":"Theory Course Track");
 const metaLine=o.metaText||(isLab?"Lab Course · Leading University":"Theory Course · Leading University");
 return `<div class="cd-cover cd-cover--${meta.theme}" onclick="${o.onclick||""}">
  ${COVER_MESH_BG}
  <div class="cd-cover-main">
   <div class="cd-cover-text">
    <div class="cd-cover-code">${esc(c.code||"CSE-66")}</div>
    <span class="cd-tag-sem">${esc(pillTxt)}</span>
    <div class="cd-cover-meta" title="${esc(metaLine)}">${esc(metaLine)}</div>
    <span class="cd-tag-batch">${batchHTML}</span>
    <div class="cd-cover-title">${esc(coverTitle)}</div>
    <span class="cd-tag-type${isLab&&!o.bottomTag?" is-lab":""}">${esc(typeTag)}</span>
   </div>
   <div class="cd-cover-icon">${meta.icon}</div>
  </div>
 </div>`;
}
// ---------- HOME ----------
const SHOW_HOME_ROUTINE=false;
const SHOW_HOME_EXAM_WEAPONS=false;
function vHome(){
 const last=load(K.last,null); const lastTopic=last?DATA.topics.find(t=>t.id===last):null;
 const mist=load(K.mist,[]); const today=dhakaDate();
 const due=mist.filter(m=>m.retryDate<=today&&!m.done);
 const allLogs=load(K.logs,[]);
 const logs=allLogs.filter(l=>l.date===today); const mins=logs.reduce((a,l)=>a+(+l.minutes||0),0);
 const stMap=topicStatus();
 const contTopic=lastTopic||DATA.topics.find(t=>!["Practiced","Revised"].includes((stMap[t.id]||{}).status))||DATA.topics[0];
 const contCourse=contTopic?courseById(contTopic.course):DATA.courses[0];
 const contPct=contCourse?courseProgress(contCourse.id):0;
 const allDone=DATA.topics.filter(t=>["Practiced","Revised"].includes((stMap[t.id]||{}).status)).length;
 const allPct=DATA.topics.length?Math.round(allDone/DATA.topics.length*100):0;
 const midD=Math.max(0,daysUntil("2027-02-28"));
 const homeTab=state.homeTab||"all";
 const modCid=state.phModCourse||(contCourse?contCourse.id:DATA.courses[0].id);
 const modCourse=courseById(modCid)||DATA.courses[0];
 const modTopics=topicsOf(modCourse.id);
 // Class schedule: today + next 3 upcoming class days (compact for Bento card)
 const cr=getClassRoutine();
 const dayRows=[];
 for(let i=0;i<7;i++){
  const d=dhakaPlus(i); const dt=new Date(d+"T12:00:00");
  const wdFull=new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(dt);
  const wdShort=new Intl.DateTimeFormat("en-US",{weekday:"short"}).format(dt);
  const ents=Array.isArray(cr[wdFull])?cr[wdFull]:[];
  const summary=ents.length?ents.map(e=>`${esc(e.code||courseById(e.c)?.code||e.c||"Class")} ${esc(e.t||"")}`).join(" · "):"Off day — no classes";
  dayRows.push({isToday:i===0,wdShort,wdFull,summary,count:ents.length});
 }
 const todayRow=dayRows[0];
 const nextClassRows=dayRows.slice(1).filter(r=>r.count>0).slice(0,3);
 // Filtered courses for 4-column visual card grid
 const filteredCourses=DATA.courses.filter(c=>{
  if(homeTab==="theory")return c.type!=="lab";
  if(homeTab==="lab")return c.type==="lab";
  if(homeTab==="upcoming")return topicsOf(c.id).some(t=>t.phase==="Final");
  return true;
 });
 const courseCardsHTML=filteredCourses.map(c=>{
  const ts=topicsOf(c.id), res=(DATA.resources[c.id]||[]).filter(r=>r.href&&!isHtmlRes(r));
  const pct=courseProgress(c.id); const isLab=c.type==="lab";
  const isFinalTab=homeTab==="upcoming";
  const badgeCls=isFinalTab?"cd-badge-final":(isLab?"cd-badge-lab":"cd-badge-theory");
  const badgeTxt=isFinalTab?"Final":(isLab?"Lab":"Theory");
  const btnTxt=isFinalTab?"Final Topics":(isLab?"Open Lab Kit":"Continue");
  const clickAction=isFinalTab?`openCoursePhase('${c.id}','reading','Final')`:(isLab?`openCourse('${c.id}','labkit')`:`openCourse('${c.id}')`);
  const resTxt=res.length?`${res.length} files`:(isLab?"Lab Kit":"Reading");
  const metaLine=isFinalTab?`Final · ${ts.filter(t=>t.phase==="Final").length} topics · ${resTxt}`:(isLab?`Lab · ${ts.length} experiments · ${resTxt}`:`Theory · ${ts.length} topics · ${resTxt}`);
  return `<article class="bt-course-card">
   ${renderCourseCover(c,{showBadge:true,badgeCls,badgeTxt,metaText:metaLine,onclick:clickAction})}
   <div class="bt-course-body">
    <h4 onclick="${clickAction}">${esc(c.name)}</h4>
    <div class="bt-mini-prog"><span class="bt-prog-lbl">Progress</span><span class="ph-prog-bar"><i style="width:${pct}%"></i></span><span class="bt-prog-pct">${pct}%</span></div>
    <button type="button" class="ph-btn-primary bt-card-btn" onclick="${clickAction}">${btnTxt}</button>
   </div>
  </article>`;
 }).join("");
 // Notice / Exam Countdown card
 const noticeTitle=due.length?`${due.length} mistake${due.length>1?"s":""} due today`:`Midterm Prep Leave`;
 const noticeBody=due.length?`Practice-e tomar ${due.length} ta due mistake ache. Ajke revise kore clear kore felo.`:`${allDone}/${DATA.topics.length} topics done (${allPct}%).${mins?` Ajke ${mins} min pora hoyeche.`:` Daily target 60–90 min.`}`;
 // Module Finish Track tiles
 const modTilesHTML=modTopics.map((t,i)=>{
  const st=(stMap[t.id]||{}).status||"";
  const cls=["Practiced","Revised"].includes(st)?"is-done":(st==="Learning"?"is-learn":"");
  return `<button type="button" class="ph-mod-tile ${cls}" title="${esc(t.shortTitle)}${st?" ("+esc(st)+")":""}" onclick="openTopic('${t.id}')">${i+1}</button>`;
 }).join("");
 const bmMap=bookmarks(); const bmTopics=DATA.topics.filter(t=>bmMap[t.id]);
 const bmHTML=bmTopics.length?`<section class="ph-an-card ph-bm-card"><div class="ph-an-head"><h3>Bookmarked for Exam (${bmTopics.length})</h3></div><div class="chips">${bmTopics.slice(0,12).map(t=>`<button type="button" onclick="openTopic('${t.id}')">${esc(courseById(t.course)?.code||"")} · ${esc(t.shortTitle)}</button>`).join("")}</div></section>`:``;
 const contTs=topicsOf(contCourse.id), contRes=(DATA.resources[contCourse.id]||[]).filter(r=>r.href&&!isHtmlRes(r));
 const contResTxt=contRes.length?`${contRes.length} files`:(contCourse.type==="lab"?"Lab Kit":"Reading");
 const contMeta=contCourse.type==="lab"?`Lab · ${contTs.length} experiments · ${contResTxt}`:`Theory · ${contTs.length} topics · ${contResTxt}`;
 const html=`<div class="bt-bento-top">
  <section class="ph-hero-card bt-hero-card">
   ${renderCourseCover(contCourse,{showBadge:false,metaText:contMeta,onclick:`openCourse('${contCourse.id}')`})}
   <div class="ph-hero-body">
    <h2 class="ph-hero-title" onclick="openCourse('${contCourse.id}')">${esc(contCourse.name)}</h2>
    <div class="ph-prog-row">
     <span class="ph-prog-bar"><i style="width:${contPct}%"></i></span>
     <span class="ph-prog-pct">${contPct}%</span>
    </div>
    <p class="ph-hero-sub">${contPct>=100?"All lessons completed! Review PYQs or take a Mock Exam.":`Next lesson: <strong>${esc(contTopic?contTopic.shortTitle:"L-1 JVM & Basics")}</strong>`}</p>
    <div class="ph-hero-actions">
     <button type="button" class="ph-btn-primary" onclick="${contTopic?`openTopic('${contTopic.id}')`:`openCourse('${contCourse.id}')`}">Continue course</button>
     <button type="button" class="ph-btn-outline" onclick="openCourse('${contCourse.id}')">Course outline</button>
    </div>
   </div>
  </section>
  <section class="bt-card bt-sched-card">
   <div class="bt-card-head">
    <h3>Class Schedule</h3>
    <button type="button" class="ph-text-link" onclick="navigate('classroutine')">Full →</button>
   </div>
   <div class="ph-sched-today"><strong>Today (${esc(todayRow.wdShort)}):</strong> ${todayRow.summary}</div>
   <div class="bt-sched-next">
    ${nextClassRows.map(r=>`<div class="ph-sched-row"><span class="ph-sched-day">${esc(r.wdShort)}</span><span class="ph-sched-val">${r.summary}</span></div>`).join("")}
   </div>
  </section>
 </div>
 <section class="bt-courses-sec" id="subjectsSection">
  <div class="ph-sec-head">
   <h3>All Courses</h3>
   <div class="ph-filter-pills" role="tablist">${[["all","All"],["theory","Theory"],["lab","Labs"],["upcoming","Final"]].map(([k,l])=>`<button type="button" role="tab" aria-selected="${homeTab===k}" class="ph-fpill ${homeTab===k?"active":""}" onclick="state.homeTab='${k}';render()">${l}</button>`).join("")}</div>
  </div>
  <div class="bt-course-grid">${courseCardsHTML}</div>
 </section>
 <section class="ph-analytics-sec">
  <div class="ph-sec-head"><h3>Module Finish Track</h3><span class="ph-an-pill">${allDone}/${DATA.topics.length} Topics (${allPct}%)</span></div>
  <div class="ph-an-card">
   <div class="ph-an-head">
    <h4>${esc(modCourse.code)} · ${esc(modCourse.name)}</h4>
    <select class="ph-an-select" aria-label="Select course" onchange="state.phModCourse=this.value;render()">${DATA.courses.map(c=>`<option value="${esc(c.id)}"${c.id===modCourse.id?" selected":""}>${esc(c.code)}</option>`).join("")}</select>
   </div>
   <div class="ph-mod-grid">${modTilesHTML||`<span class="small mut">No modules yet</span>`}</div>
  </div>
  ${bmHTML}
 </section>`;
 $("#app").innerHTML=html;
}
function marksCalcHTML(){
 const saved=load(K.marks,{}); const cid=state.marksCourse||"oop"; const m=saved[cid]||{mid:24,ca:25,fin:32};
 const mid=Number(m.mid)||0, ca=Number(m.ca)||0, fin=Number(m.fin)||0;
 const total=mid+ca+fin; const gr=luGradeFromTotal(total);
 const needFor=target=>{const n=Math.ceil(target-(mid+ca)); if(n<=0)return "Already secured"; if(n>40)return "Not possible (>40)"; return n+" / 40 needed";};
 return `<div class="card mt" id="marksCalc"><div class="hw-sec-head"><h3>LU Target Marks &amp; Grade Calculator</h3><span class="badge b-mid">30 Mid + 30 CA + 40 Final</span></div>
 <p class="mc-desc">Leading University marking scale onujayi Mid + CA bosao — Final e koto pele A+, A, A-, B+ ashbe ta auto calculate hobe (browser e save thake).</p>
 <div class="mc-form-grid"><label class="mc-field mc-field-course"><span>Course</span><select id="mcCourse" class="hw-input">${DATA.courses.filter(c=>c.type==="theory").map(c=>`<option value="${c.id}" ${c.id===cid?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("")}</select></label>
 <label class="mc-field"><span>Mid (/30)</span><input type="number" id="mcMid" class="hw-input" min="0" max="30" step="0.5" value="${mid}"></label>
 <label class="mc-field"><span>CA (/30)</span><input type="number" id="mcCa" class="hw-input" min="0" max="30" step="0.5" value="${ca}"></label>
 <label class="mc-field"><span>Est. Final (/40)</span><input type="number" id="mcFin" class="hw-input" min="0" max="40" step="0.5" value="${fin}"></label></div>
 <div class="mc-res-bar" id="mcResult"><div class="mc-total-pill">Projected Total: <strong>${total.toFixed(1)} / 100</strong> <span>(${gr.g} · GPA ${gr.gpa})</span></div>
 <div class="mc-targets"><span class="mc-t-pill"><strong>A+ (80):</strong> ${needFor(80)}</span><span class="mc-t-pill"><strong>A (75):</strong> ${needFor(75)}</span><span class="mc-t-pill"><strong>A- (70):</strong> ${needFor(70)}</span><span class="mc-t-pill"><strong>B+ (65):</strong> ${needFor(65)}</span></div></div></div>`;
}
function bindMarksCalc(){
 const cSel=$("#mcCourse"); if(!cSel)return;
 const saveAndRefresh=()=>{
  const cid=cSel.value; state.marksCourse=cid;
  const m=load(K.marks,{});
  m[cid]={mid:Math.min(30,Math.max(0,+$("#mcMid").value||0)),ca:Math.min(30,Math.max(0,+$("#mcCa").value||0)),fin:Math.min(40,Math.max(0,+$("#mcFin").value||0))};
  save(K.marks,m);
  const box=$("#marksCalc");
  if(box){const tmp=document.createElement("div");tmp.innerHTML=marksCalcHTML();box.replaceWith(tmp.firstElementChild);bindMarksCalc();}
 };
 cSel.onchange=()=>{state.marksCourse=cSel.value;const box=$("#marksCalc");if(box){const tmp=document.createElement("div");tmp.innerHTML=marksCalcHTML();box.replaceWith(tmp.firstElementChild);bindMarksCalc();}};
 ["#mcMid","#mcCa","#mcFin"].forEach(sel=>{const el=$(sel);if(el)el.addEventListener("change",saveAndRefresh)});
}

// ---------- COURSE ----------
function pickDirectTopic(id,phase){
 const ts=topicsOf(id); if(!ts.length)return null;
 if(phase){
  const phTs=ts.filter(t=>t.phase===phase);
  if(phTs.length&&(hasContentAccess()||isFreeSampleTopic(phTs[0].id)))return phTs[0];
 }
 const lastTid=load(K.last,"");
 if(lastTid){
  const lt=ts.find(t=>t.id===lastTid);
  if(lt&&(hasContentAccess()||isFreeSampleTopic(lt.id)))return lt;
 }
 return ts[0];
}
function openCourse(id,tab){
 const tTab=tab||((id==="eeeLab"||id==="oopLab"||id==="dbmsLab")?"labkit":"reading");
 state.courseTab=tTab; state.phase="";
 navigate("course",id);
}
function openCoursePhase(id,tab,phase){
 const tTab=tab||"reading";
 state.courseTab=tTab; state.phase=phase||"";
 navigate("course",id);
}
function renderCourseLectureHub(c){
 const tsList=topicsOf(c.id);
 const allSt=topicStatus();
 const midList=tsList.filter(x=>/mid/i.test(x.phase||""));
 const finalList=tsList.filter(x=>!/mid/i.test(x.phase||""));
 const hasBoth=midList.length>0&&finalList.length>0;
 const lastTid=load(K.last,"");
 const activePhase=hasBoth?(/final/i.test(state.phase||"")?"final":"mid"):"mid";
 const canFull=hasContentAccess();
 const doneCnt=tsList.filter(x=>(allSt[x.id]||{}).status==="Revised").length;
 const pct=tsList.length?Math.round((doneCnt/tsList.length)*100):0;
 const chevR=`<svg class="rn-hub-arrow" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5l5 5-5 5"/></svg>`;
 const renderRows=(list)=>list.map((item,idx)=>{
  const isCur=item.id===lastTid;
  const done=(allSt[item.id]||{}).status==="Revised";
  const locked=!canFull&&!isFreeSampleTopic(item.id);
  const isFree=!canFull&&isFreeSampleTopic(item.id);
  const num=String(idx+1).padStart(2,"0");
  const sKey=(num+" "+item.shortTitle+" "+item.title+" "+item.phase).toLowerCase();
  const subTxt=(item.title&&item.title.trim()!==(item.shortTitle||"").trim())?`<span class="rn-hub-card-sub">${esc(item.title)}</span>`:"";
  const statusPill=done?'<span class="rn-hub-pill is-done">✓ Revised</span>':(locked?'<span class="rn-hub-pill is-lock" title="Login to unlock">🔒 Locked</span>':(isCur?'<span class="rn-hub-pill is-cur">Continue</span>':(isFree?'<span class="rn-hub-free">Free</span>':'')));
  return `<button type="button" class="rn-mod-link rn-lec-row rn-hub-row rn-hub-card${isCur?' is-active':''}${done?' is-done':''}" data-search="${esc(sKey)}" onclick="openTopic('${item.id}')"><div class="rn-hub-card-top"><span class="rn-lec-num">LEC ${num}</span><div class="rn-hub-card-meta">${statusPill}${chevR}</div></div><span class="rn-mod-txt">${esc(item.shortTitle)}</span>${subTxt}</button>`;
 }).join("");
 const bodyHtml=hasBoth?`
  <div class="rn-phase-tabs" role="tablist" aria-label="Mid and Final Lectures">
   <button type="button" class="rn-phase-tab ${activePhase==='mid'?'is-active':''}" data-rn-tab="mid" onclick="rnSwitchPhase('mid')">Mid <span>${midList.length}</span></button>
   <button type="button" class="rn-phase-tab ${activePhase==='final'?'is-active':''}" data-rn-tab="final" onclick="rnSwitchPhase('final')">Final <span>${finalList.length}</span></button>
  </div>
  <div class="rn-phase-panel rn-hub-grid ${activePhase==='mid'?'':'hide'}" data-rn-panel="mid">${renderRows(midList)}</div>
  <div class="rn-phase-panel rn-hub-grid ${activePhase==='final'?'':'hide'}" data-rn-panel="final">${renderRows(finalList)}</div>`
 :`<div class="rn-phase-panel rn-hub-grid" data-rn-panel="mid">${renderRows(tsList)}</div>`;
 const pdfStrip=c.id==="eee"?(()=>{const eIdx=regResItem({name:"FAILTUSH_Chapter_Notes.pdf — EEE Chapter Notes (18 pages)",href:"../03%20-%20EEE%20(EEE-2121)/FAILTUSH_Chapter_Notes.pdf",kind:"PDF",folder:"03 - EEE (EEE-2121)",sub:"EEE-2121"});return `<div class="ph-doc-pdf-strip" style="margin-bottom:14px"><span><strong>FAILTUSH_Chapter_Notes.pdf</strong> · 18-page EEE Chapter Notes</span><button type="button" class="ph-doc-pdf-btn" onclick="openResByIdx(${eIdx})">View PDF ›</button></div>`;})():"";
 $("#app").innerHTML=`<div class="rn-page rn-course-hub-page">
  <div class="rn-book-topbar">
   <div class="rn-book-brand">
    <button type="button" class="rn-back-link" onclick="navigate('home')">← Courses</button>
    <span class="rn-book-course">${esc(c.name)}</span>
   </div>
   <div class="rn-book-search-wrap">
    <svg class="rn-search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    <input type="search" id="rnSideSearch" class="rn-book-search" placeholder="Search ${esc(c.code)} lectures..." oninput="rnFilterSidebar(this.value)" aria-label="Search course lectures">
   </div>
  </div>
  ${pdfStrip}
  <section class="rn-course-card" aria-label="Course Modules and Lectures">
   <div class="rn-course-card-head">
    <div class="rn-course-head-left">
     <span class="rn-course-code-pill">${esc(c.code)}</span>
     <h1 class="rn-course-card-title">Course Modules &amp; Lectures (${tsList.length})</h1>
    </div>
    <div class="rn-course-prog-wrap">
     <span class="rn-course-card-prog">${doneCnt} / ${tsList.length} revised</span>
     <div class="rn-course-prog-bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
    </div>
   </div>
   <div class="rn-course-card-body">${bodyHtml}</div>
  </section>
 </div>`;
}
function vCourse(){
 const c=courseById(state.arg); if(!c){navigate("home");return}
 const labLabels={eeeLab:"EEE Lab Kit",oopLab:"OOP Lab Kit",dbmsLab:"DBMS Lab Kit"};
 const tabs=labLabels[c.id]?[["labkit",labLabels[c.id]],["reading","Experiments"],["practice","Practice"],["flashcards","Flashcards"],["resources","Resources"],["assess","Assessment & Planner"]]:[["reading","Reading"],["practice","Practice"],["flashcards","Flashcards"],["resources","Resources"],["assess","Assessment & Planner"]];
 if(!labLabels[c.id]&&state.courseTab==="labkit")state.courseTab="reading";
 if(state.courseTab==="reading"){renderCourseLectureHub(c);return;}
 let html=`<div class="ph-doc-bar">
  <div class="ph-doc-bar-left">
   ${state.courseTab==="reading"?`<button type="button" id="phDocModToggle" class="ph-doc-mod-toggle" onclick="toggleCourseDrawer()" aria-label="Modules" title="Modules"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>`:`<button type="button" class="ph-doc-back" onclick="navigate('home')" aria-label="All Subjects" title="All Subjects">←</button>`}
   <button type="button" class="ph-doc-back ph-doc-back-desk" onclick="navigate('home')" aria-label="All Subjects" title="All Subjects">←</button>
   <span class="ph-doc-course">${esc(c.name)}</span>
  </div>
  <div class="ph-doc-bar-right">
   ${state.courseTab==="reading"?`<button type="button" id="phDocSearchToggle" class="ph-doc-search-btn" aria-label="Search topics" title="Search topics"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button><div id="phDocSearchWrap" class="ph-doc-search-wrap${state.search?" is-open":""}"><svg class="ph-doc-search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="topicSearch" class="ph-doc-search" placeholder="Search" value="${esc(state.search||"")}" aria-label="Search topics in ${esc(c.name)}"></div>`:""}
  </div>
 </div>`;
 html+=`<div class="ph-doc-tabs" role="tablist">${tabs.map(([k,l])=>`<button type="button" role="tab" aria-selected="${state.courseTab===k}" class="ph-doc-tab ${state.courseTab===k?"is-active":""}" onclick="state.courseTab='${k}';render()">${l}</button>`).join("")}</div>`;
 if(c.id==="eee"&&state.courseTab==="reading"){const eIdx=regResItem({name:"FAILTUSH_Chapter_Notes.pdf — EEE Chapter Notes (18 pages)",href:"../03%20-%20EEE%20(EEE-2121)/FAILTUSH_Chapter_Notes.pdf",kind:"PDF",folder:"03 - EEE (EEE-2121)",sub:"EEE-2121"}); html+=`<div class="ph-doc-pdf-strip"><span><strong>FAILTUSH_Chapter_Notes.pdf</strong> · 18-page EEE Chapter Notes</span><button type="button" class="ph-doc-pdf-btn" onclick="openResByIdx(${eIdx})">View PDF ›</button></div>`;}
 if(state.courseTab!=="assess"&&state.courseTab!=="labkit"&&state.courseTab!=="reading"){
  html+=`<div class="course-filter-bar mt"><label class="cf-label">Phase <select id="phaseSel" onchange="state.phase=this.value;render()"><option value="">All</option><option ${state.phase==="Mid"?"selected":""}>Mid</option><option ${state.phase==="Final"?"selected":""}>Final</option></select></label></div>`;
 }
 html+=`<div id="courseBody"></div>`;
 $("#app").innerHTML=html;
 const body=$("#courseBody");
 const tsEl=$("#topicSearch"); if(tsEl)tsEl.addEventListener("input",e=>{state.search=e.target.value;renderCourseBody(body,c)});
 const stBtn=$("#phDocSearchToggle"); if(stBtn){stBtn.onclick=()=>{const w=$("#phDocSearchWrap");if(!w)return;const op=w.classList.toggle("is-open");if(op&&tsEl)tsEl.focus();};}
 renderCourseBody(body,c);
}
function filteredTopics(c){
 let ts=topicsOf(c.id);
 if(state.phase) ts=ts.filter(t=>t.phase===state.phase);
 if(state.bookmarkedOnly){const bm=bookmarks(); ts=ts.filter(t=>bm[t.id]);}
 const s=(state.search||"").toLowerCase().trim();
 if(s) ts=ts.filter(t=>(t.title+" "+t.shortTitle).toLowerCase().includes(s));
 return ts;
}
function renderCourseBody(body,c){
 if(state.courseTab==="labkit"&&!hasContentAccess()){body.innerHTML=`<section class="ph-lg-inline"><div class="ph-lg-card"><div class="ph-lg-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div><h2>🔒 Locked</h2><p>This content is locked. Only approved emails can view it.</p></div></section>`;return;}
 if(state.courseTab==="labkit"&&c.id==="eeeLab"&&window.eeeLabKitHTML) body.innerHTML=window.eeeLabKitHTML();
 else if(state.courseTab==="labkit"&&c.id==="oopLab"&&window.oopLabKitHTML) body.innerHTML=window.oopLabKitHTML();
 else if(state.courseTab==="labkit"&&c.id==="dbmsLab"&&window.dbmsLabKitHTML) body.innerHTML=window.dbmsLabKitHTML();
 else if(state.courseTab==="reading") body.innerHTML=readingHTML(c);
 else if(state.courseTab==="practice") body.innerHTML=practiceHTML(c);
 else if(state.courseTab==="flashcards") body.innerHTML=flashcardsHTML(c.code);
 else if(state.courseTab==="resources") body.innerHTML=resourcesHTML(c);
 else body.innerHTML=assessHTML(c);
 if(state.courseTab==="labkit"&&c.id==="eeeLab"&&window.bindEeeLabKit) window.bindEeeLabKit();
 if(state.courseTab==="labkit"&&c.id==="oopLab"&&window.bindOopLabKit) window.bindOopLabKit();
 if(state.courseTab==="labkit"&&c.id==="dbmsLab"&&window.bindDbmsLabKit) window.bindDbmsLabKit();
 if(state.courseTab==="practice") bindPracticePanel(c);
 if(state.courseTab==="flashcards") bindFlashcards(c.code);
 if(state.courseTab==="assess") bindAssess(c);
 renderMath(body);
}
// Topic-wise watermark artwork for lecture cards (keyword-matched SVG, course fallback)
const LEC_WM_RULES=[
 [["op-amp","opamp","operational","summing","integrator","differentiator"],"opamp.svg"],
 [["mosfet","jfet","shockley"],"mosfet.svg"],
 [["bjt","transistor","emitter","collector","q-point","small-signal"],"bjt.svg"],
 [["zener"],"zener.svg"],
 [["rectifier","filter","ripple"],"rectifier.svg"],
 [["clipper","clamper"],"clipper.svg"],
 [["hypothesis","z-test","t-test","markov","stochastic","p-value"],"hypothesis.svg"],
 [["normal","z-score"],"normal.svg"],
 [["regress","correlat","pearson","spearman"],"regression.svg"],
 [["bayes","conditional","probability","binomial","poisson","bernoulli","random variable","distribution"],"probability.svg"],
 [["climate","paris","kyoto","greenhouse","carbon","global warming","ekc","kuznets"],"climate.svg"],
 [["renewable","solar","wind","energy"],"energy.svg"],
 [["waste","water","circular","forestry","agriculture","biodiversity","transport","building","construction","breeam","eia","ecosystem"],"nature.svg"],
 [["govern","bangladesh","delta","csr","esg","sdg","poverty","hdi","brundtland","pillars","mdgs"],"sdg.svg"],
 [["cache","cam","associative","coherence"],"cache.svg"],
 [["virtual","paging","page table","page replacement"],"vm.svg"],
 [["pipeline","hazard","vector","multiprocessor"],"pipeline.svg"],
 [["booth","division","multiplication","arithmetic","adder","alu design","complete alu","shift micro","logic micro"],"adder.svg"],
 [["dma","interrupt","i-o","i/o"],"dma.svg"],
 [["exception"],"exception.svg"],
 [["thread","deadlock","executor","synchroniz","concurrenc"],"thread.svg"],
 [["string"],"string.svg"],
 [["file","serial","nio"],"file.svg"],
 [["swing","gui"],"gui.svg"],
 [["lambda","functional interface","design pattern"],"lambda.svg"],
 [["collection","generic","wildcard","jdbc","array","varargs","wrapper","type casting"],"array.svg"],
 [["inherit","poly","override","super keyword"],"inherit.svg"],
 [["class","object","heap","abstract","interface","nested","aggregation","association","equals","clone"],"class.svg"],
 [["encapsul","construct","access","package","static"],"encap.svg"],
 [["diode","semiconductor","p-n","biasing","load line","instrument"],"diode.svg"]
];
const COURSE_WM={oop:"class",cad:"pipeline",eee:"diode",stat:"normal",sd:"sdg",dbms:"class",oopLab:"gui",eeeLab:"diode",dbmsLab:"gui"};
function lecWmSrc(t){const s=(t.shortTitle+" "+t.title).toLowerCase();for(const [kws,file] of LEC_WM_RULES){if(kws.some(k=>s.includes(k)))return "assets/banners/topics-wm/"+file;}return "assets/banners/topics-wm/"+(COURSE_WM[t.course]||"class")+".svg";}
function courseWmSrc(cid){return "assets/banners/topics-wm/"+(COURSE_WM[cid]||"class")+".svg";}
function wmImg(){return "";}
function phaseCls(ph){return ph==="Mid"?"phase-mid":ph==="Final"?"phase-final":"phase-lab";}
function phaseLabel(ph){return ph==="Mid"?"MID TERM":ph==="Final"?"FINAL TERM":ph;}
function toggleCourseDrawer(force){
 const side=document.querySelector(".ph-doc-side");
 const bg=document.getElementById("phDocDrawerBg");
 if(!side)return;
 const open=typeof force==="boolean"?force:!side.classList.contains("is-open");
 side.classList.toggle("is-open",open);
 if(bg)bg.classList.toggle("is-open",open);
}
window.toggleCourseDrawer=toggleCourseDrawer;
function selectCourseMod(cid,idx){
 toggleCourseDrawer(false);
 state.courseMod=state.courseMod||{};
 state.courseMod[cid]=idx;
 state.search="";
 const tsEl=$("#topicSearch"); if(tsEl)tsEl.value="";
 const body=$("#courseBody"); const c=courseById(cid);
 if(body&&c) renderCourseBody(body,c);
}
function readingHTML(c){
 const allTs=topicsOf(c.id);
 const stM=topicStatus();
 if(!allTs.length) return `<p class="mut" style="padding:24px 0">Ei course e kono topic nai.</p>`;
 const modules=rnCourseModules(c.id,allTs);
 state.courseMod=state.courseMod||{};
 let modIdx=typeof state.courseMod[c.id]==="number"?state.courseMod[c.id]:0;
 if(modIdx<0||modIdx>=modules.length)modIdx=0;
 const q=(state.search||"").toLowerCase().trim();
 const chevR=`<svg class="ph-doc-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 6l4 4-4 4"/></svg>`;
 const chevD=`<svg class="ph-doc-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 8l4 4 4-4"/></svg>`;
 const sideHtml=modules.map((m,i)=>{
  const isOpen=i===modIdx;
  return `<div class="ph-doc-mod ${isOpen?"is-open":""}">
   <button type="button" class="ph-doc-mod-btn" onclick="selectCourseMod('${c.id}',${i})"><span>${esc(m.title)}</span>${isOpen?chevD:chevR}</button>
   ${isOpen?`<div class="ph-doc-children">${m.items.map(item=>{
    const done=(stM[item.id]||{}).status==="Revised";
    return `<button type="button" class="ph-doc-child" onclick="openTopic('${item.id}')"><span>${esc(item.shortTitle)}</span>${done?'<span class="ph-doc-ck" title="Revised">✓</span>':''}</button>`;
   }).join("")}</div>`:""}
  </div>`;
 }).join("");
 const activeMod=modules[modIdx];
 const displayItems=q?allTs.filter(t=>(t.title+" "+t.shortTitle+" "+t.phase).toLowerCase().includes(q)):activeMod.items;
 const heading=q?`Search Results`:activeMod.title;
 const nextItem=displayItems[0]||null;
 const mobModsHtml=`<div class="ph-doc-mob-mods" aria-label="Course Modules">
  <div class="ph-doc-mob-lbl">Modules (${modules.length}) · tap to switch</div>
  <div class="ph-doc-mob-list">${modules.map((m,i)=>{
   const isSel=i===modIdx;
   return `<button type="button" class="ph-doc-mob-item${isSel?" is-active":""}" onclick="selectCourseMod('${c.id}',${i})"><span class="ph-doc-mob-t">${esc(m.title)}</span><span class="ph-doc-mob-cnt">${m.items.length}</span></button>`;
  }).join("")}</div>
 </div>`;
 return `${mobModsHtml}
 <div id="phDocDrawerBg" class="ph-doc-drawer-bg" onclick="toggleCourseDrawer(false)"></div>
 <div class="ph-doc-shell">
  <aside class="ph-doc-side" aria-label="Course Modules">
   <div class="ph-doc-side-head">
    <button type="button" class="ph-doc-side-all" onclick="toggleCourseDrawer(false);navigate('home')">← All Courses</button>
    <button type="button" class="ph-doc-side-close" onclick="toggleCourseDrawer(false)" aria-label="Close modules">✕</button>
   </div>
   ${sideHtml}
  </aside>
  <section class="ph-doc-main">
   <h1 class="ph-doc-h1">${esc(heading)}</h1>
   <div class="ph-doc-sub">Page List (${displayItems.length})</div>
   ${displayItems.length?`<div class="ph-doc-grid">${displayItems.map(item=>{
    const done=(stM[item.id]||{}).status==="Revised";
    const admin=hasContentAccess();
    const canRead=admin||isFreeSampleTopic(item.id);
    const tag=!canRead?' <span class="small mut" style="margin-left:6px" title="Locked">🔒</span>':(!admin?' <span class="small" style="margin-left:6px;color:#16a34a;font-weight:600">Free</span>':'');
    return `<button type="button" class="ph-doc-card" onclick="openTopic('${item.id}')"><span class="ph-doc-card-t">${esc(item.shortTitle)}${done?' <span class="ph-doc-ck" title="Revised">✓</span>':''}${tag}</span>${chevR}</button>`;
   }).join("")}</div>`:`<p class="mut">“${esc(state.search)}” দিয়ে কোনো টপিক পাওয়া যায়নি।</p>`}
   ${nextItem?`<button type="button" class="ph-doc-next" onclick="openTopic('${nextItem.id}')"><span class="ph-doc-next-meta"><span class="ph-doc-next-lbl">Next</span><strong class="ph-doc-next-t">${esc(nextItem.shortTitle)}</strong></span>${chevR}</button>`:""}
  </section>
 </div>`;
}

// ---------- TOPIC ----------
function openTopic(tid){if(!isFreeSampleTopic(tid)&&!hasContentAccess()){const t=DATA.topics.find(x=>x.id===tid);showAdminLockModal(t?t.shortTitle:"Locked");return;}save(K.last,tid);navigate("topic",tid)}
function rnInline(s){
 return esc(String(s||""))
  .replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")
  .replace(/`([^`]+)`/g,"<code class=\"rn-ic\">$1</code>")
  .replace(/\n/g,"<br>");
}
function rnHighlightCode(code,lang){
 const src=String(code||"");
 if(lang==="java"){
  const re=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*")|\b(public|private|protected|class|interface|extends|implements|static|final|void|int|double|float|boolean|char|long|byte|short|new|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|throws|super|this|import|package|abstract|synchronized|true|false|null)\b|\b(String|System|StringBuilder|StringBuffer|Object|Integer|Double|Thread|Runnable|Exception|ArrayList|HashMap|Scanner)\b|(\.)([A-Za-z_][A-Za-z0-9_]*)(?=\s*\()|\b(\d+(?:\.\d+)?)\b|([(),;{}\[\]])/g;
  let out="",last=0,m;
  while((m=re.exec(src))!==null){
   if(m.index>last) out+=esc(src.slice(last,m.index));
   if(m[1]) out+=`<span class="rn-tok-com">${esc(m[1])}</span>`;
   else if(m[2]) out+=`<span class="rn-tok-str">${esc(m[2])}</span>`;
   else if(m[3]) out+=`<span class="rn-tok-kw">${esc(m[3])}</span>`;
   else if(m[4]) out+=`<span class="rn-tok-ty">${esc(m[4])}</span>`;
   else if(m[5]) out+=`${esc(m[5])}<span class="rn-tok-ty">${esc(m[6])}</span>`;
   else if(m[7]) out+=`<span class="rn-tok-num">${esc(m[7])}</span>`;
   else if(m[8]) out+=`<span class="rn-tok-punc">${esc(m[8])}</span>`;
   last=re.lastIndex;
  }
  if(last<src.length) out+=esc(src.slice(last));
  return out;
 }
 if(lang==="sql"){
  const re=/(--[^\n]*)|('(?:''|[^'])*')|\b(CREATE\s+TABLE|ALTER\s+TABLE|DROP\s+TABLE|REFERENCES)(\s+)([A-Za-z_][A-Za-z0-9_]*)|\b(SELECT|FROM|WHERE|JOIN|INNER|LEFT|RIGHT|OUTER|FULL|CROSS|ON|GROUP\s+BY|ORDER\s+BY|HAVING|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|VIEW|ALTER|ADD|MODIFY|CHANGE|DROP|COLUMN|PRIMARY\s+KEY|FOREIGN\s+KEY|FOREIGN|KEY|REFERENCES|NOT\s+NULL|IS\s+NOT\s+NULL|UNIQUE|CHECK|ON\s+DELETE|CASCADE|SET\s+NULL|RESTRICT|UNION\s+ALL|UNION|INTERSECT|MINUS|EXCEPT|AS|AND|OR|IN|DISTINCT|LIMIT|DESC|ASC)\b|\b(VARCHAR|INT|INTEGER|DATE|CHAR|DECIMAL|FLOAT|BOOLEAN|TEXT|COUNT|SUM|AVG|MAX|MIN|UPPER|LOWER|LENGTH|CONCAT|SUBSTRING|ROUND)\b|\b(\d+(?:\.\d+)?)\b|([(),;\[\]])/gi;
  let out="",last=0,m;
  while((m=re.exec(src))!==null){
   if(m.index>last) out+=esc(src.slice(last,m.index));
   if(m[1]) out+=`<span class="rn-tok-com">${esc(m[1])}</span>`;
   else if(m[2]) out+=`<span class="rn-tok-str">${esc(m[2])}</span>`;
   else if(m[3]) out+=`<span class="rn-tok-kw">${esc(m[3])}</span>${esc(m[4])}<span class="rn-tok-ty">${esc(m[5])}</span>`;
   else if(m[6]) out+=`<span class="rn-tok-kw">${esc(m[6])}</span>`;
   else if(m[7]) out+=`<span class="rn-tok-ty">${esc(m[7])}</span>`;
   else if(m[8]) out+=`<span class="rn-tok-num">${esc(m[8])}</span>`;
   else if(m[9]) out+=`<span class="rn-tok-punc">${esc(m[9])}</span>`;
   last=re.lastIndex;
  }
  if(last<src.length) out+=esc(src.slice(last));
  return out;
 }
 const re=/((?:#|\/\/)[^\n]*)|(^\s*(?:Given|Find|Formula|Step\s*\d+|Calculation|Answer|Result|Output|Note|Check|Verify|Circuit|Case\s*\d+|Rule|Law)\s*:)|\b(\d+(?:\.\d+)?(?:%|ms|ns|us|GHz|MHz|kHz|Hz|mA|uA|kΩ|Ω|mV|V|W|KB|MB|GB|bits?|bytes?)?)\b|([(),;\[\]=→])/gi;
 let out="",last=0,m;
 while((m=re.exec(src))!==null){
  if(m.index>last) out+=esc(src.slice(last,m.index));
  if(m[1]) out+=`<span class="rn-tok-com">${esc(m[1])}</span>`;
  else if(m[2]) out+=`<span class="rn-tok-ty">${esc(m[2])}</span>`;
  else if(m[3]) out+=`<span class="rn-tok-num">${esc(m[3])}</span>`;
  else if(m[4]) out+=`<span class="rn-tok-punc">${esc(m[4])}</span>`;
  last=re.lastIndex;
 }
 if(last<src.length) out+=esc(src.slice(last));
 return out;
}
function rnRenderCodeBlock(code,lang){
 const raw=String(code||"").replace(/\r\n/g,"\n").replace(/\n+$/,"");
 const lines=raw.split("\n");
 const rows=lines.map((ln,i)=>`<div class="rn-cl"><span class="rn-ln" aria-hidden="true">${i+1}</span><span class="rn-lt">${rnHighlightCode(ln,lang)||" "}</span></div>`).join("");
 const copyIcon=`<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
 return `<div class="rn-code-wrap" data-raw-code="${esc(raw)}"><button type="button" class="rn-copy-fab" title="Copy code" aria-label="Copy code" onclick="rnCopyCode(this)">${copyIcon}</button><pre class="rn-code"><code>${rows}</code></pre></div>`;
}
function rnCopyCode(btn){
 const wrap=btn&&btn.closest(".rn-code-wrap");
 const txt=wrap?(wrap.getAttribute("data-raw-code")||wrap.querySelector("code").textContent):"";
 if(!txt)return;
 navigator.clipboard&&navigator.clipboard.writeText(txt).then(()=>{
  const old=btn.innerHTML;btn.classList.add("is-copied");btn.innerHTML="✓";
  setTimeout(()=>{btn.classList.remove("is-copied");btn.innerHTML=old;},1400);
 }).catch(()=>{});
}
function rnCourseModules(courseId, tsList){
 const LABELS={
  oop:["মডিউল ১ঃ Java Basics, JVM & Strings","মডিউল ২ঃ Classes, Inheritance & Polymorphism","মডিউল ৩ঃ Packages, Exceptions & File I/O","মডিউল ৪ঃ Collections, Threads & Final Mastery"],
  dbms:["মডিউল ১ঃ DBMS Intro, Architecture & ER Model","মডিউল ২ঃ Keys, Relational Model & Algebra","মডিউল ৩ঃ Views, Normalization & Indexing","মডিউল ৪ঃ Transactions, Concurrency & Recovery"],
  dbmsLab:["মডিউল ১ঃ Setup, DDL, Constraints & DML","মডিউল ২ঃ Functions, GROUP BY, HAVING & Mid Lab","মডিউল ৩ঃ JOINs, Subqueries, Views & Indexing","মডিউল ৪ঃ Transactions, Procedures, Triggers & Final"],
  cad:["মডিউল ১ঃ CPU Basics, ISA & Instruction Cycle","মডিউল ২ঃ ALU, Data Path & Memory Hierarchy","মডিউল ৩ঃ 5-Stage Pipelining & Hazards","মডিউল ৪ঃ Cache, Virtual Memory & I/O Systems"],
  eee:["মডিউল ১ঃ Semiconductors & PN Junction Diodes","মডিউল ২ঃ Rectifiers, Clippers, Zener & BJT Basics","মডিউল ৩ঃ BJT Biasing, Amplifiers & FET/MOSFET","মডিউল ৪ঃ Op-Amps, Feedback & Final Mastery"],
  stat:["মডিউল ১ঃ Descriptive Stats, Central Tendency & Dispersion","মডিউল ২ঃ Probability, Bayes Theorem & Random Variables","মডিউল ৩ঃ Binomial, Poisson & Normal Distributions","মডিউল ৪ঃ Sampling, Estimation & Hypothesis Testing"],
  oopLab:["মডিউল ১ঃ Java Setup, Control Flow & Arrays","মডিউল ২ঃ Classes, Constructors & Inheritance Lab","মডিউল ৩ঃ Polymorphism, Interfaces & Exceptions Lab","মডিউল ৪ঃ File I/O, GUI/Collections & Final Lab"],
  eeeLab:["মডিউল ১ঃ Lab Instruments & Diode Characteristics","মডিউল ২ঃ Rectifier, Zener & Clipper Circuits","মডিউল ৩ঃ BJT Characteristics & CE Amplifier Lab","মডিউল ৪ঃ MOSFET, Op-Amp & Final Lab Viva"]
 };
 const names=LABELS[courseId]||["মডিউল ১ঃ Mid-Term Part 1","মডিউল ২ঃ Mid-Term Part 2","মডিউল ৩ঃ Final-Term Part 1","মডিউল ৪ঃ Final-Term Part 2"];
 const mid=tsList.filter(x=>x.phase==="Mid");
 const fin=tsList.filter(x=>x.phase!=="Mid");
 const groups=[];
 const splitHalf=(arr,phase,n1,n2)=>{
  if(!arr.length)return;
  if(arr.length<=6){groups.push({phase,phaseTotal:arr.length,isPhaseStart:true,title:n1,items:arr});return;}
  const cut=Math.ceil(arr.length/2);
  groups.push({phase,phaseTotal:arr.length,isPhaseStart:true,title:n1,items:arr.slice(0,cut)});
  groups.push({phase,phaseTotal:arr.length,isPhaseStart:false,title:n2,items:arr.slice(cut)});
 };
 splitHalf(mid,"Mid-Term",names[0],names[1]);
 splitHalf(fin,"Final-Term",names[2],names[3]);
 return groups;
}
function rnSwitchPhase(phase){
 const p=phase==="final"?"final":"mid";
 document.querySelectorAll(".rn-phase-tab").forEach(b=>b.classList.toggle("is-active",b.dataset.rnTab===p));
 document.querySelectorAll(".rn-phase-panel").forEach(el=>el.classList.toggle("hide",el.dataset.rnPanel!==p));
}
window.rnSwitchPhase=rnSwitchPhase;
function rnFilterSidebar(q){
 const term=(q||"").trim().toLowerCase();
 if(term&&window.innerWidth<=960){const dr=document.querySelector(".rn-mob-drawer");if(dr)dr.open=true;}
 const activeTabEl=document.querySelector(".rn-phase-tab.is-active");
 const activePhase=activeTabEl?activeTabEl.dataset.rnTab:"mid";
 let totalShown=0;
 document.querySelectorAll(".rn-phase-panel").forEach(panel=>{
  let any=false;
  panel.querySelectorAll(".rn-mod-link").forEach(a=>{
   const match=!term||(a.dataset.search||"").includes(term);
   a.style.display=match?"":"none";
   if(match){any=true;totalShown++;}
  });
  if(term){
   panel.classList.toggle("hide",!any);
  }else{
   panel.classList.toggle("hide",panel.dataset.rnPanel!==activePhase);
  }
 });
 document.querySelectorAll(".rn-sidebar,.rn-mob-drawer-body,.rn-course-card-body").forEach(box=>{
  let emp=box.querySelector(".rn-side-empty");
  if(term&&!totalShown){
   if(!emp){emp=document.createElement("div");emp.className="rn-side-empty";box.appendChild(emp);}
   emp.textContent=`"${q.trim()}" — কোনো লেকচার পাওয়া যায়নি`;
  }else if(emp){emp.remove();}
 });
}
function vTopic(){
 const t=DATA.topics.find(x=>x.id===state.arg); if(!t){navigate("home");return}
 if(!isFreeSampleTopic(t.id)&&!hasContentAccess()){if(!isAuthReady()){renderAuthCheckingView();return;}renderAdminLockedView(t.shortTitle,"home");return;}
 const c=courseById(t.course); const st=topicStatus()[t.id]||{};
 const rn=(window.READING_NOTES_DATA&&window.READING_NOTES_DATA[t.id])||null;
 const diagMap=window.READING_NOTES_DIAGRAMS||{};
 const blogDiags=window.BLOG_DIAGRAM_SVGS||{};
 const isBm=!!bookmarks()[t.id];
 const isDone=st.status==="Revised";
 const myNote=topicNotes()[t.id]||"";
 const starSvg=`<svg class="ic" viewBox="0 0 24 24" fill="${isBm?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
 const tsList=topicsOf(c.id); const curIdx=tsList.findIndex(x=>x.id===t.id);
 const prevT=curIdx>0?tsList[curIdx-1]:null; const nextT=curIdx>=0&&curIdx<tsList.length-1?tsList[curIdx+1]:null;
 const quickOn=!!state.rnQuick;
 const allSt=topicStatus();
 const midList=tsList.filter(x=>/mid/i.test(x.phase||""));
 const finalList=tsList.filter(x=>!/mid/i.test(x.phase||""));
 const activePhase=/mid/i.test(t.phase||"")?"mid":"final";
 const canFull=hasContentAccess();
 const renderPhaseRows=(list)=>list.map((item,idx)=>{
  const active=item.id===t.id;
  const done=(allSt[item.id]||{}).status==="Revised";
  const locked=!canFull&&!isFreeSampleTopic(item.id);
  const num=String(idx+1).padStart(2,"0");
  const sKey=(num+" "+item.shortTitle+" "+item.title+" "+item.phase).toLowerCase();
  return `<button type="button" class="rn-mod-link rn-lec-row ${active?'is-active':''}" data-search="${esc(sKey)}" onclick="openTopic('${item.id}')"><span class="rn-lec-num">${num}</span><span class="rn-mod-txt">${esc(item.shortTitle)}</span>${done?'<span class="rn-mod-done" title="Revised">✓</span>':(locked?'<span class="small mut" title="Login to unlock">🔒</span>':'')}</button>`;
 }).join("");
 const sidebarHtml=`
  <div class="rn-phase-tabs" role="tablist" aria-label="Mid and Final Lectures">
   <button type="button" class="rn-phase-tab ${activePhase==='mid'?'is-active':''}" data-rn-tab="mid" onclick="rnSwitchPhase('mid')">Mid <span>${midList.length}</span></button>
   <button type="button" class="rn-phase-tab ${activePhase==='final'?'is-active':''}" data-rn-tab="final" onclick="rnSwitchPhase('final')">Final <span>${finalList.length}</span></button>
  </div>
  <div class="rn-phase-panel ${activePhase==='mid'?'':'hide'}" data-rn-panel="mid">${renderPhaseRows(midList)}</div>
  <div class="rn-phase-panel ${activePhase==='final'?'':'hide'}" data-rn-panel="final">${renderPhaseRows(finalList)}</div>`;

 const sectionsHtml=[];
 if(rn){
  let secIdx=0;
  const nextSec=()=>String(++secIdx).padStart(2,"0");
  const rnRenderTbl=(tb,capOverride)=>{
   if(!tb||!tb.headers||!tb.rows)return "";
   const cap=capOverride||tb.caption||tb.title||"";
   return `<div class="rn-step-tbl">${cap?`<div class="rn-step-tbl-cap">${rnInline(cap)}</div>`:""}<div class="scrollx"><table class="rn-table"><thead><tr>${tb.headers.map(h=>`<th>${rnInline(h)}</th>`).join("")}</tr></thead><tbody>${tb.rows.map(r=>`<tr>${r.map(cell=>`<td>${rnInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  };
  const rnRenderBullets=(bullets)=>{
   if(!bullets||!bullets.length)return "";
   const rx=/^\*\*([^*]+?)\*\*\s*[:ঃ—–-]\s*(.+)$|^\*\*([^*]+?)(?:[:ঃ])\*\*\s*(.+)$/;
   const hasLabeled=bullets.some(b=>rx.test(String(b||"").trim()));
   if(!hasLabeled)return `<ul class="rn-list">${bullets.map(b=>`<li>${rnInline(b)}</li>`).join("")}</ul>`;
   let html=`<div class="rn-sub-group">`;
   let plainBuf=[];
   const flushPlain=()=>{
    if(!plainBuf.length)return;
    html+=`<ul class="rn-list">${plainBuf.map(p=>`<li>${rnInline(p)}</li>`).join("")}</ul>`;
    plainBuf=[];
   };
   for(const raw of bullets){
    const txt=String(raw||"").trim();
    const m=txt.match(rx);
    if(m){
     flushPlain();
     const hd=(m[1]||m[3]||"").replace(/[:ঃ]+$/,"").trim();
     const body=(m[2]||m[4]||"").trim();
     html+=`<div class="rn-sub-item"><div class="rn-sub-hd">${rnInline(hd)}:</div><ul class="rn-sub-ul"><li>${rnInline(body)}</li></ul></div>`;
    }else{
     plainBuf.push(txt);
    }
   }
   flushPlain();
   return html+`</div>`;
  };
  if(rn.coreBangla||rn.techDef){
   const introDef=rn.coreBangla||rn.techDef;
   sectionsHtml.push(`<section id="rn-overview" class="rn-sec rn-intro-sec">
    <p class="rn-prose-bn rn-intro-def">${rnInline(introDef)}</p>
   </section>`);
  }
  if((rn.detailedSteps&&rn.detailedSteps.length)||(rn.diagrams&&rn.diagrams.length)||(rn.tables&&rn.tables.length)){
   let dHtml=`<section id="rn-steps" class="rn-sec rn-full-only">`;
   if(rn.detailedSteps&&rn.detailedSteps.length){
    dHtml+=rn.detailedSteps.map(s=>`<div class="rn-step-block">
     <h3 class="rn-h3">${rnInline(s.title)}</h3>
     ${(s.body||s.bn)?`<p class="rn-prose-bn">${rnInline(s.body||s.bn)}</p>`:""}
     ${s.bullets&&s.bullets.length?rnRenderBullets(s.bullets):""}
     ${s.example?`<p class="rn-step-ex"><strong>Example:</strong> ${rnInline(s.example)}</p>`:""}
     ${s.table?rnRenderTbl(s.table):""}
     ${s.codeLead?`<p class="rn-code-lead">${rnInline(s.codeLead)}</p>`:""}
     ${s.code?rnRenderCodeBlock(s.code,s.lang||(rn.workedExample&&rn.workedExample.lang)||"sql"):""}
     ${s.outputTable?rnRenderTbl(s.outputTable,"Output"):(s.output?`<div class="rn-output-box"><div class="rn-output-lbl">Output</div><pre class="rn-output-pre">${esc(s.output)}</pre></div>`:"")}
     ${s.afterCode?`<p class="rn-prose-bn">${rnInline(s.afterCode)}</p>`:""}
    </div>`).join("");
   }
   if(rn.tables&&rn.tables.length){
    dHtml+=rn.tables.map(tb=>`<div class="rn-table-block">
     ${tb.title?`<h3 class="rn-h3">${rnInline(tb.title)}</h3>`:""}
     <div class="scrollx"><table class="rn-table"><thead><tr>${tb.headers.map(h=>`<th>${rnInline(h)}</th>`).join("")}</tr></thead>
     <tbody>${tb.rows.map(r=>`<tr>${r.map(cell=>`<td>${rnInline(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    </div>`).join("");
   }
   if(rn.diagrams&&rn.diagrams.length){
    dHtml+=rn.diagrams.map(d=>{
     const svg=d.key?diagMap[d.key]:(d.blogSvgKey?blogDiags[d.blogSvgKey]:"");
     if(!svg)return "";
     return `<figure class="rn-figure"><div class="rn-svg-box">${svg}</div>${d.caption?`<figcaption class="rn-figcap">${rnInline(d.caption)}</figcaption>`:""}</figure>`;
    }).join("");
   }
   const isCodeCourse=["oop","oopLab","dbms","dbmsLab"].includes(c.id);
   const ce=rn.codeExample||(isCodeCourse&&rn.workedExample&&rn.workedExample.code?rn.workedExample:null);
   if(ce&&ce.code){
    const rawLang=(ce.lang||(c.id.startsWith("dbms")?"sql":"java")).toLowerCase();
    const rawTitle=String(ce.title||"Code Example").replace(/^(?:হাতে-কলমে উদাহরণ|Complete Runnable Java Program|Worked Example(?:\s*&\s*Walkthrough)?)\s*[—–:-]\s*/i,"").trim()||"Code Example";
    dHtml+=`<div class="rn-code-block">
     <h3 class="rn-h3">${rnInline(rawTitle)}</h3>
     ${ce.note?`<p class="rn-prose-bn">${rnInline(ce.note)}</p>`:""}
     ${rnRenderCodeBlock(ce.code,rawLang)}
     ${ce.outputTable?rnRenderTbl(ce.outputTable,"Output"):(ce.output?`<div class="rn-output-box"><div class="rn-output-lbl">Output</div><pre class="rn-output-pre">${esc(ce.output)}</pre></div>`:"")}
    </div>`;
   }
   dHtml+=`</section>`;
   sectionsHtml.push(dHtml);
  }
  if(rn.quickSummary&&rn.quickSummary.length){
   sectionsHtml.push(`<section id="rn-summary" class="rn-sec rn-summary-sec">
    <h2 class="rn-h2"><span class="rn-num">${nextSec()}</span> Quick Recap</h2>
    <ul class="rn-summary-list">${rn.quickSummary.map(s=>`<li>${rnInline(s)}</li>`).join("")}</ul>
   </section>`);
  }
  if(rn.activeRecall&&rn.activeRecall.length){
   sectionsHtml.push(`<section id="rn-recall" class="rn-sec">
    <h2 class="rn-h2"><span class="rn-num">${nextSec()}</span> Self-Check</h2>
    <div class="rn-recall-list">${rn.activeRecall.map((r,i)=>`<details class="rn-recall-item">
     <summary><span class="rn-q-idx">Q${i+1}</span><span>${rnInline(r.q)}</span><span class="rn-rev-hint">Reveal</span></summary>
     <div class="rn-recall-ans">${rnInline(r.a)}</div>
    </details>`).join("")}</div>
   </section>`);
  }
  const topicPyqs=(window.getTopicPyqs&&window.getTopicPyqs(t.id))||[];
  if(topicPyqs.length){
   sectionsHtml.push(`<section id="rn-pyqs" class="rn-sec rn-pyq-sec">
    <div class="rn-pyq-head">
     <h2 class="rn-h2" style="margin:0;border:0;padding:0"><span class="rn-num">${nextSec()}</span> Verified Exam PYQs <span class="rn-pyq-cnt">${topicPyqs.length}</span></h2>
     <button type="button" class="ph-btn-outline" onclick="state.qbCourse='${c.id}';navigate('qbank')">Full Question Bank →</button>
    </div>
    <p class="rn-pyq-sub">Leading University-র আসল Mid-Term PYQ PDF থেকে সরাসরি ভেরিফাই করা প্রশ্ন ও উত্তর।</p>
    <div class="rn-pyq-list">${topicPyqs.map(pq=>renderPyqCard(pq,false)).join("")}</div>
   </section>`);
  }
 } else {
  const legacyHtml=t.sections.filter(s=>!s.supplemental&&s.heading!==t.title).map(s=>`<section class="rn-sec"><h2 class="rn-h2">${esc(s.heading)}</h2>${s.blocks.map(b=>b.t==="pre"?`<pre class="rn-code">${b.h}</pre>`:b.t==="li"?`<li>${b.h}</li>`:b.t==="table"?`<div class="scrollx">${b.h}</div>`:`<p class="rn-prose-bn">${b.h}</p>`).join("")}</section>`).join("");
  sectionsHtml.push(legacyHtml);
 }

 const videosCount=(t.videos&&t.videos.length)||0;

 const html=`<div class="rn-page rn-book-mode ${quickOn?'rn-quick-mode':''}">
  <div class="rn-book-topbar">
   <div class="rn-book-brand">
    <button type="button" class="rn-back-link" onclick="openCourse('${c.id}')">← ${esc(c.code)}</button>
    <span class="rn-book-course">${esc(c.name)}</span>
   </div>
   <div class="rn-book-search-wrap">
    <svg class="rn-search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
    <input type="search" id="rnSideSearch" class="rn-book-search" placeholder="Search ${esc(c.code)} topics..." oninput="rnFilterSidebar(this.value)" aria-label="Search course topics">
   </div>
  </div>

  <details class="rn-mob-drawer">
   <summary class="rn-mob-drawer-sum"><span>Course Modules &amp; Lectures (${tsList.length})</span><svg class="rn-chev" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 8l4 4 4-4"/></svg></summary>
   <div class="rn-mob-drawer-body">${sidebarHtml}</div>
  </details>

  <div class="rn-book-shell">
   <aside class="rn-sidebar" aria-label="Course Modules">
    <div class="rn-sidebar-inner">${sidebarHtml}</div>
   </aside>

   <article class="rn-article" aria-label="Lecture Study Notes">
    <header class="rn-doc-head">
     <div class="rn-head-meta">
      <span class="badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(t.phase)}</span>
      <span class="rn-meta-idx">${curIdx+1} / ${tsList.length}</span>
      <span class="rn-meta-sp"></span>
      ${statusBadge(t.id)}
     </div>
     <h1 class="rn-title">${esc(t.title)}</h1>
     <div class="rn-doc-bar-acts">
      <div class="rn-act-primary">
       <button type="button" class="ph-btn-primary" onclick="startTopicPractice('${t.id}')">Practice →</button>
       <button type="button" class="ph-btn-outline" onclick="openBlogPost('${t.id}')">Study Blog</button>
      </div>
      <div class="rn-act-utils">
       <button type="button" id="rnQuickToggle" class="rn-util-chip${quickOn?' is-on':''}" aria-pressed="${quickOn}" onclick="state.rnQuick=!state.rnQuick;render()">${quickOn?'Full Notes':'Quick Revision'}</button>
       <button type="button" class="rn-util-chip${isBm?' is-on':''}" onclick="toggleBookmark('${t.id}')">${starSvg} ${isBm?'Saved':'Bookmark'}</button>
       <button type="button" class="rn-util-chip${isDone?' is-done':''}" onclick="markTopic('${t.id}','status','${isDone?'Learning':'Revised'}')">${isDone?'✓ Revised':'✓ Mark Revised'}</button>
      </div>
     </div>
     ${quickOn?`<div class="rn-quick-banner"><strong>Quick Revision Mode</strong> — Key Definition, Quick Recap &amp; Self-Check দেখাচ্ছে। পুরো নোট দেখতে <em>Full Notes</em>-এ ক্লিক করো।</div>`:""}
    </header>

    ${sectionsHtml.join("")}

    ${videosCount?`<details id="rn-videos" class="rn-videos" open>
     <summary class="rn-videos-sum">
      <span><strong>Related Videos</strong> <span class="small mut">(${videosCount})</span></span>
      <span class="rn-rev-hint">Toggle</span>
     </summary>
     ${renderYtList(t.videos)}
    </details>`:""}

    ${(prevT||nextT)?`<nav class="rn-book-pager" aria-label="Lecture navigation">
     ${prevT?`<button type="button" class="rn-pager-card rn-pager-prev" onclick="openTopic('${prevT.id}')"><span class="rn-pager-arrow">‹</span><span class="rn-pager-meta"><span class="rn-pager-lbl">Previous</span><strong>${esc(prevT.shortTitle)}</strong></span></button>`:"<span></span>"}
     ${nextT?`<button type="button" class="rn-pager-card rn-pager-next" onclick="openTopic('${nextT.id}')"><span class="rn-pager-meta"><span class="rn-pager-lbl">Next</span><strong>${esc(nextT.shortTitle)}</strong></span><span class="rn-pager-arrow">›</span></button>`:"<span></span>"}
    </nav>`:""}
   </article>
  </div>
 </div>`;

 $("#app").innerHTML=html;
 bindBlogQuizAndCopy($("#app"));
 const sideBox=document.querySelector(".rn-sidebar");
 const actSide=sideBox&&sideBox.querySelector(".rn-mod-link.is-active");
 if(sideBox&&actSide&&sideBox.scrollHeight>sideBox.clientHeight+4){sideBox.scrollTop=Math.max(0,actSide.offsetTop-sideBox.offsetTop-sideBox.clientHeight/3);}
 const nEl=$("#topicQuickNote");
 if(nEl)nEl.addEventListener("input",()=>{saveTopicNote(t.id,nEl.value);const sm=$("#noteSavedMsg");if(sm)sm.textContent="Saved";});
 if(window.renderMathInElement){try{window.renderMathInElement($("#app"),{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});}catch(_){}}
}
function markTopic(tid,key,val){if(!requireLogin("track topic progress"))return;const patch={};patch[key]=val;setTopicStatus(tid,patch);render()}
function logTopicQuick(tid){const t=DATA.topics.find(x=>x.id===tid);state.logPrefill={course:t.course,topic:t.shortTitle};navigate("today")}

// ---------- PRACTICE / EXAM / MOCK ----------
function practiceHTML(c){
 const isTheory=c.type==="theory";
 return `<div class="card has-wm">${wmImg(courseWmSrc(c.id))}<h3>Practice set</h3>
 <div class="row"><label>Phase <select id="pqPhase"><option value="Mid">Mid</option><option value="Final">Final</option><option value="">All</option></select></label>
 <label>Kind <select id="pqKind"><option value="">All kinds</option><option>MCQ</option><option>Short</option><option>Recall</option><option>Tracing</option></select></label></div>
 <div class="row mt"><button class="btn-p" id="startPractice">Practice (untimed, hints open)</button>
 <button id="startExam">Exam (timed, answers hidden)</button>
 ${isTheory?`<button id="startMockBtn">${state.phase==="Final"?"Final":"Mid"} mock (${state.phase==="Final"?"40":"30"} marks)</button>`:""}</div>
 
 <div id="mockInfo"></div></div><div id="sessionBox"></div>`;
}
function bindPracticePanel(c){
 const phEl=$("#pqPhase"), kdEl=$("#pqKind"), mb=$("#startMockBtn");
 const ph=()=>phEl?phEl.value:"", kd=()=>kdEl?kdEl.value:"";
 const syncMockLabel=()=>{if(!mb)return;const p=ph()==="Final"?"Final":"Mid";mb.textContent=p+" mock ("+(p==="Final"?"40":"30")+" marks)";};
 if(phEl)phEl.onchange=syncMockLabel;
 syncMockLabel();
 const pool=()=>qsOf(c.id,ph()).filter(q=>!kd()||q.kind===kd());
 $("#startPractice").onclick=()=>startSession({mode:"practice",course:c.id,phase:ph(),qs:pool().slice(0,20)});
 $("#startExam").onclick=()=>startSession({mode:"exam",course:c.id,phase:ph(),qs:pool().slice(0,20),minutes:30});
 if(mb) mb.onclick=()=>startMock(c.id, ph()==="Final"?"Final":"Mid");
}
function subsetSum(pool,target){
 pool=[...pool].sort((a,b)=>b.marks-a.marks);
 const chosen=[]; let rem=target;
 function dfs(i){ if(rem===0) return true; if(i>=pool.length||rem<0) return false;
   if(pool[i].marks<=rem){chosen.push(pool[i]);rem-=pool[i].marks;if(dfs(i+1))return true;chosen.pop();rem+=pool[i].marks}
   return dfs(i+1); }
 return dfs(0)?chosen:null;
}
function buildMock(courseId,phase){
 const target=phase==="Final"?40:30;
 const pool=qsOf(courseId,phase);
 const ordered=[...pool.filter(q=>q.kind==="Tracing"),...pool.filter(q=>q.kind==="MCQ"),...pool.filter(q=>q.kind==="Short"),...pool.filter(q=>q.kind==="Recall")];
 const picked=subsetSum(ordered,target);
 if(picked) return {qs:picked,target,gap:0,complete:true};
 let rem=target,part=[]; for(const q of ordered){if(q.marks<=rem){part.push(q);rem-=q.marks}}
 return {qs:part,target,gap:rem,complete:false};
}
function startMock(courseId,phase){
 phase=phase||state.phase||"Mid"; if(phase!=="Mid"&&phase!=="Final") phase="Mid";
 const m=buildMock(courseId,phase);
 if(!m.qs.length){toast("Ei course/phase e question nai — onno phase try koro.");return}
 startSession({mode:"exam",course:courseId,phase,qs:m.qs,minutes:phase==="Final"?120:90,mock:m});
}
function startTopicPractice(tid){
 const t=DATA.topics.find(x=>x.id===tid);
 const qs=DATA.questions.filter(q=>q.course===t.course&&q.phase===t.phase&&(q.topic.includes(t.shortTitle.split(" ")[0])||t.folder.toLowerCase().includes(q.topic.toLowerCase().split("—")[0].trim().slice(0,12))));
 startSession({mode:"practice",course:t.course,phase:t.phase,qs:qs.length?qs:qsOf(t.course,t.phase).slice(0,10)});
}
function retryMistake(mid){
 const m=load(K.mist,[]).find(x=>x.id===mid); if(!m)return;
 const q=DATA.questions.find(x=>x.id===m.qid);
 const similar=DATA.questions.filter(x=>x.course===m.courseId&&x.id!==m.qid&&(x.topic===m.topic)).slice(0,4);
 startSession({mode:"practice",course:m.courseId,phase:m.phase,qs:[q,...similar].filter(Boolean)});
}
function startSession(s){
 if(!s.qs||!s.qs.length){toast("Ei selection e question nai. Onno phase ba kind try koro.");return}
 s.idx=0;s.answers={};s.hints={};s.revealed={};s.self={};s.startedAt=Date.now();
 s.deadline=s.minutes?Date.now()+s.minutes*60000:null;
 state.session=s; state.view="session"; render();
 if(s.deadline){clearInterval(state._sessTimer);state._sessTimer=setInterval(()=>{const el=$("#sessClock");if(!el){clearInterval(state._sessTimer);return}const left=Math.max(0,Math.round((s.deadline-Date.now())/1000));el.textContent=fmtClock(left);if(left<=0){clearInterval(state._sessTimer);submitSession()}},500)}
}
function fmtClock(sec){return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function renderSession(){
 const s=state.session; if(!s){navigate("home");return}
 const q=s.qs[s.idx]; const totalMarks=s.qs.reduce((a,x)=>a+x.marks,0);
 const ansCount=s.qs.filter(x=>s.answers[x.id]!==undefined&&s.answers[x.id]!=="").length;
 let html=`<div class="row" style="justify-content:space-between"><button onclick="if(confirm('Session chere diba?')){state.session=null;navigate('home')}">← Leave</button><span class="small mut">Answered ${ansCount}/${s.qs.length}</span></div>
 <h1>${s.mock?"Mock":s.mode==="exam"?"Exam mode":"Practice mode"} <span class="mut small">Q${s.idx+1}/${s.qs.length} • ${totalMarks} marks</span></h1>
 <div class="bar"><i style="width:${Math.round(((s.idx+1)/s.qs.length)*100)}%"></i></div>
 <div class="qnav" aria-label="Question navigator">${s.qs.map((x,i)=>{const isAns=s.answers[x.id]!==undefined&&s.answers[x.id]!=="";return `<button type="button" class="${i===s.idx?"cur":isAns?"ans":""}" onclick="jumpQ(${i})">${i+1}</button>`}).join("")}</div>`;
 if(s.mode==="exam"&&s.deadline) html+=`<p><span class="lab">Time left</span> <span id="sessClock" class="timer">--:--</span> <span class="mut small">shomoy sesh hole auto-submit</span></p>`;
 html+=`<div class="qcard has-wm">${wmImg(lecWmSrc({shortTitle:q.topic,title:q.q,course:q.course}))}<div class="row">${tagFor(q)}<span class="tag">${esc(q.kind)} • ${q.marks} mark</span><span class="tag">${esc(q.topic)}</span></div>
 <p style="white-space:pre-wrap"><strong>${esc(q.q)}</strong></p>`;
 if(q.kind==="MCQ"){
   html+=q.opts.map((o,i)=>`<label class="opt"><input type="radio" name="mcq" value="${i}" ${s.answers[q.id]===i?"checked":""} onchange="state.session.answers['${q.id}']=${i}"><span>${esc(o)}</span></label>`).join("");
 } else {
   html+=`<textarea id="shortAns" aria-label="Your answer" placeholder="Tomar answer likho…">${esc(s.answers[q.id]||"")}</textarea>`;
 }
 if(s.mode==="practice"){
   html+=`<div class="row mt"><button type="button" onclick="state.session.hints['${q.id}']=true;render()">Hint</button>
   <button type="button" onclick="state.session.revealed['${q.id}']=true;render()">Answer dekho</button></div>`;
   if(s.hints[q.id]) html+=`<div class="hintbox"><strong>Hint:</strong> ${esc(q.hint||"—")}</div>`;
   if(s.revealed[q.id]) html+=answerBox(q);
 }
 html+=`</div><div class="row">
 ${s.idx>0?`<button onclick="prevQ()">← Prev</button>`:""}
 <span class="sp"></span>
 ${s.idx<s.qs.length-1?`<button class="btn-p" onclick="saveShort();nextQ()">Next →</button>`:`<button class="btn-p" onclick="saveShort();submitSession()">${s.mode==="exam"?"Submit exam":"Finish practice"}</button>`}
 </div>`;
 $("#app").innerHTML=html;
}
function answerBox(q){
 const src=`<p class="small mut">Source: ${esc(q.source||"—")}</p>`;
 if(q.kind==="MCQ") return `<div class="ansbox ans-ok"><strong>Correct:</strong> ${esc(q.opts[q.ans]||q.answer)}<br>${esc(q.exp||"")}${src}</div>`;
 return `<div class="ansbox ans-ok"><strong>Model answer:</strong><br><span style="white-space:pre-wrap">${esc(q.answer)}</span>${q.exp&&q.exp!==q.answer?`<br><span class="mut">${esc(q.exp)}</span>`:""}${src}</div>`;
}
function saveShort(){const el=$("#shortAns");if(el&&state.session){const q=state.session.qs[state.session.idx];state.session.answers[q.id]=el.value}}
function jumpQ(i){saveShort();if(state.session){state.session.idx=i;render()}}
function nextQ(){saveShort();state.session.idx++;render()}
function prevQ(){saveShort();state.session.idx--;render()}
function submitSession(){
 const s=state.session; saveShort(); clearInterval(state._sessTimer);
 let auto=0,autoMax=0; const results=[];
 for(const q of s.qs){
   let verdict=null,score=0;
   if(q.kind==="MCQ"){autoMax+=q.marks;const ok=s.answers[q.id]===q.ans;verdict=ok?"correct":"wrong";if(ok){score=q.marks;auto+=q.marks}}
   results.push({qid:q.id,verdict,score,self:null});
 }
 s.results=results; s.autoScore=auto; s.autoMax=autoMax;
 state.view="results"; render();
}
function vResults(){
 const s=state.session; if(!s||!s.results){navigate("home");return}
 let html=`<section class="blog-hero-bar">
  <div class="blog-hero-left" style="flex:1;min-width:220px">
   <span class="blog-hero-kicker">Practice Summary</span>
   <h1 class="blog-hero-title">Checked Results</h1>
   <p class="blog-hero-sub">Short/Recall/Tracing প্রশ্নে মডেল উত্তর দেখে নিজেকে honest self-mark করো</p>
  </div>
  <span class="ph-an-pill">MCQ Score: ${s.autoScore}/${s.autoMax}</span>
 </section>`;
 html+=s.qs.map((q,i)=>{
   const r=s.results[i];
   let head="";
   if(q.kind==="MCQ") head=`<span class="badge ${r.verdict==="correct"?"b-done":"b-final"}">${r.verdict==="correct"?"Correct":"Wrong"} (${r.score}/${q.marks})</span>`;
   else head=`<span class="row small">Tomar mark: ${["correct","partial","wrong"].map(v=>`<button type="button" class="${r.self===v?"ph-btn-primary":"ph-btn-outline"} ph-btn-xs" onclick="selfGrade('${q.id}','${v}')">${v}</button>`).join("")}</span>`;
   return `<div class="qcard mt"><div class="row">${tagFor(q)}<span class="tag">${esc(q.kind)} · ${q.marks}</span>${head}</div>
   <p style="white-space:pre-wrap"><strong>${esc(q.q)}</strong></p>
   ${q.kind!=="MCQ"&&s.answers[q.id]?`<p class="small"><strong>Tomar answer:</strong> ${esc(s.answers[q.id])}</p>`:""}
   ${answerBox(q)}</div>`;
 }).join("");
 html+=`<div class="ph-hero-actions mt"><button type="button" class="ph-btn-primary" onclick="finishSession()">Save Mistakes &amp; Finish</button><button type="button" class="ph-btn-outline" onclick="state.session=null;navigate('home')">Skip Saving</button></div>`;
 $("#app").innerHTML=html;
}
function selfGrade(qid,v){const s=state.session;const r=s.results.find(x=>x.qid===qid);if(r){r.self=v;r.verdict=v}render()}
function finishSession(){
 const s=state.session; const mist=load(K.mist,[]);
 const retry=dhakaPlus(1);
 for(const q of s.qs){
   const r=s.results.find(x=>x.qid===q.id);
   const bad=q.kind==="MCQ"?(r.verdict==="wrong"):(r.self==="wrong"||r.self==="partial");
   if(bad&&!mist.some(m=>m.qid===q.id&&m.date===dhakaDate())){
     mist.push({id:uid(),qid:q.id,courseId:q.course,phase:q.phase,topic:q.topic,qtext:q.q,date:dhakaDate(),retryDate:retry,done:false});
   }
 }
 save(K.mist,mist);
 const res=load(K.res,[]); res.push({id:uid(),date:dhakaDate(),mode:s.mode,mock:!!s.mock,autoScore:s.autoScore,autoMax:s.autoMax,totalQs:s.qs.length});
 save(K.res,res);
 // auto-mark touched topics as Practiced if not yet Practiced/Revised
 const tsMap=topicStatus(); let marked=0;
 for(const q of s.qs){
   const qKey=(q.topic||"").toLowerCase().split("—")[0].trim();
   const match=DATA.topics.find(t=>t.course===q.course&&((t.shortTitle||"").toLowerCase().includes(qKey.slice(0,12))||(q.topic||"").toLowerCase().includes((t.shortTitle||"").toLowerCase().split(" ")[0])));
   if(match&&!["Practiced","Revised"].includes((tsMap[match.id]||{}).status)){tsMap[match.id]={...(tsMap[match.id]||{}),status:"Practiced"};marked++;}
 }
 if(marked)save(K.ts,tsMap);
 toast(marked?`Saved! ${marked} topic marked as Practiced.`:`Session saved!`);
 state.session=null; navigate("mistakes");
}

// ---------- RESOURCES ----------
const RES_BUCKETS=[
 {id:"Lecture Slides",short:"Slides",icon:"",badge:"b-prac"},
 {id:"Best Notes",short:"Notes",icon:"",badge:"b-done"},
 {id:"Past Questions (PYQ)",short:"PYQ",icon:"",badge:"b-mid"},
 {id:"Tutorials & Assignments",short:"Tutorials",icon:"",badge:"b-lab"}
];
function resGroup(r){
 const s=((r.name||"")+" "+(r.folder||"")+" "+(r.kind||"")).toLowerCase();
 if(/tutorial|assignment|lab_assignment|lab instruction|problem solving|solution|sheet|exp-|experiment/.test(s)) return "Tutorials & Assignments";
 if(/pyq|prev|past paper|question|mid qs|final qs|_qs\.|qs\.pdf|set-|\(set [ab]\)|quiz/.test(s)) return "Past Questions (PYQ)";
 if(r.kind==="Slides (PPTX)"||/slide|\.pptx|module \d|oop-l\d|sql_part|view afr|lecture_\d|lec \(|l-\d/.test(s)) return "Lecture Slides";
 return "Best Notes";
}
const _resRegistry=[];
const _resIndexMap=new Map();
function regResItem(item){const k=(item.href||"")+"|"+(item.name||"");if(_resIndexMap.has(k))return _resIndexMap.get(k);const i=_resRegistry.length;_resRegistry.push(item);_resIndexMap.set(k,i);return i}
function isImgRes(r){return r.kind==="Image"||/\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(r.href||r.name||"")}
function isPdfRes(r){return r.kind==="PDF"||/\.pdf$/i.test(r.href||r.name||"")}
function isPptxRes(r){return r.kind==="Slides (PPTX)"||/\.pptx?$/i.test(r.href||r.name||"")}
function isHtmlRes(r){return r.kind==="Guide / HTML"||/\.html?$/i.test(r.href||r.name||"")}
function resCardHTML(r,bannerSrc,subLabel){
 if(!r.href)return `<div class="card"><strong>${esc(r.note||r.name)}</strong></div>`;
 const idx=regResItem({name:r.name,href:r.href,previewUrl:r.previewUrl||"",kind:r.kind||"File",folder:r.folder||"course root",sub:subLabel||""});
 const imgMode=isImgRes(r);
 const pptxMode=isPptxRes(r);
 const typeTag=imgMode?"Image":(pptxMode?"PPTX":"PDF");
 const grp=resGroup(r);
 const shortGrp=(RES_BUCKETS.find(x=>x.id===grp)||{}).short||grp;
 const c=DATA.courses.find(x=>x.code===subLabel||x.id===subLabel)||{id:"extra",code:subLabel||"FILE",name:subLabel||"Resource",type:"theory"};
 const badgeCls=shortGrp==="PYQ"?"cd-badge-final":(shortGrp==="Notes"?"cd-badge-lab":"cd-badge-theory");
 const cleanTitle=(r.name||"").replace(/\.[a-z0-9]{2,5}$/i,"").slice(0,38);
 const metaLine=`${c.code} · ${typeTag} · ${shortGrp}`;
 return `<article class="bt-course-card" role="button" tabindex="0" onclick="openResByIdx(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openResByIdx(${idx})}" oncontextmenu="return false">
  ${renderCourseCover(c,{showBadge:true,badgeCls,badgeTxt:shortGrp,topTag:typeTag,coverTitle:cleanTitle,bottomTag:grp,metaText:metaLine})}
  <div class="bt-course-body">
   <h4 title="${esc(r.name)}">${esc(r.name)}</h4>
   <button type="button" class="ph-btn-primary bt-card-btn" onclick="event.stopPropagation();openResByIdx(${idx})">Preview</button>
  </div>
 </article>`;
}
function openResByIdx(idx){
 const item=_resRegistry[idx]; if(!item)return;
 let modal=$("#resViewerModal");
 if(!modal){
  modal=document.createElement("div");
  modal.id="resViewerModal";
  modal.className="res-modal";
  modal.setAttribute("role","dialog");
  modal.setAttribute("aria-modal","true");
  modal.addEventListener("contextmenu",e=>e.preventDefault());
  modal.addEventListener("click",e=>{if(e.target===modal)closeResourceViewer()});
  document.body.appendChild(modal);
 }
 let bodyHTML="";
 if(isImgRes(item)){
  bodyHTML=`<div class="res-view-img-wrap" oncontextmenu="return false"><img src="${esc(item.href)}" alt="${esc(item.name)}" draggable="false"><div class="res-wm-overlay" aria-hidden="true"></div></div>`;
 } else if(isPdfRes(item)){
  const pdfSrc=item.href+(item.href.includes("#")?"&":"#")+"toolbar=0&navpanes=0&view=FitH";
  bodyHTML=`<div class="res-view-frame-wrap" oncontextmenu="return false"><iframe src="${esc(pdfSrc)}" title="${esc(item.name)}"></iframe><div class="res-pdf-corner-shield" title="View Only — Download Disabled">View Only</div></div>`;
 } else if(item.previewUrl){
  bodyHTML=`<div class="res-view-frame-wrap" oncontextmenu="return false"><iframe src="${esc(item.previewUrl)}" title="${esc(item.name)}" allow="autoplay"></iframe><div class="res-pdf-corner-shield" title="View Only — Download Disabled">View Only</div></div>`;
 } else if(isHtmlRes(item)){
  bodyHTML=`<div class="res-view-frame-wrap" oncontextmenu="return false"><iframe src="${esc(item.href)}" title="${esc(item.name)}" sandbox="allow-same-origin allow-scripts"></iframe></div>`;
 } else {
  bodyHTML=`<div class="res-view-blocked"><span class="badge b-lab">View-Only Protected</span><h3>${esc(item.name)}</h3><p class="mut">Ei file type (<strong>${esc(item.kind)}</strong>) browser-e direct download chara preview kora jay na. Download off rakha hoyeche jate file protected thake.</p></div>`;
 }
 modal.innerHTML=`<div class="res-modal-box" oncontextmenu="return false">
  <div class="res-modal-head">
   <div class="sp" style="min-width:0"><strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(item.name)}</strong><span class="small mut">${esc(item.sub?item.sub+" · ":"")}${esc(item.folder)}</span></div>
   ${isPdfRes(item)?`<button type="button" class="btn-outline res-open-tab" onclick="downloadResByIdx(${idx})">${isUserLoggedIn()?"Download PDF ↓":"🔒 Download PDF"}</button>`:(item.previewUrl?`<button type="button" class="btn-outline res-open-tab" onclick="downloadResByIdx(${idx})">${isUserLoggedIn()?"Download Slides ↓":"🔒 Download Slides"}</button>`:``)}
   <button type="button" class="btn-p" onclick="closeResourceViewer()">Close</button>
  </div>
  <div class="res-modal-body">${bodyHTML}</div>
 </div>`;
 modal.classList.remove("hide");
 document.body.style.overflow="hidden";
}
function closeResourceViewer(){
 const modal=$("#resViewerModal");
 if(modal){modal.classList.add("hide");modal.innerHTML="";}
 document.body.style.overflow="";
}
function resourcesHTML(c){
 const res=(DATA.resources[c.id]||[]).filter(r=>r.href&&!isHtmlRes(r)); const groups={};
 for(const r of res){ if(state.phase&&r.phase&&r.phase!==state.phase) continue; const g=resGroup(r); (groups[g]=groups[g]||[]).push(r) }
 let html=`<p class="small mut" style="margin:0 0 .8rem">Shob PDF, slides ebong note ekhane preview korte parbe — download korte login kora lagbe.</p>`;
 if(!Object.keys(groups).length){
  if(state.phase&&res.length) return html+`<div class="card"><p class="mut" style="margin:0 0 .6rem">Ei phase (${esc(state.phase)})-e kono separate file tag kora nai, tobe ei course-e mot ${res.length}ti file ache.</p><button type="button" class="btn-p" onclick="state.phase='';render()">Show All ${res.length} Files</button></div>`;
  return html+`<div class="card"><p class="mut" style="margin:0">Ei course folder-e ekhono kono PDF/Image/Slide file add kora hoyni.</p></div>`;
 }
 for(const bk of RES_BUCKETS){
   const items=groups[bk.id]; if(!items||!items.length)continue;
   html+=`<h3 class="mt res-bucket-head"><span>${esc(bk.id)}</span><span class="badge ${bk.badge}">${items.length}</span></h3><div class="res-card-grid">${items.map(r=>resCardHTML(r,c.banner,c.code)).join("")}</div>`;
 }
 return html;
}
const EXTRA_RESOURCES=[
 {name:"Summer 2025 Mid Questions (EEE, Stat, SD).pdf",folder:"08 - Mixed & Extra / Mixed Mid Questions",kind:"PDF",href:"../08%20-%20Mixed%20%26%20Extra/Mixed%20Mid%20Questions/Summer%202025%20Mid%20Questions%20(EEE%2C%20Stat%2C%20SD).pdf"},
 {name:"Fall-26 CSE-3111 Tutorial-1 & Statistics MCQs.jpeg",folder:"08 - Mixed & Extra / Other Course Photos",kind:"Image",href:"../08%20-%20Mixed%20%26%20Extra/Other%20Course%20Photos/WhatsApp%20Image%202026-12-14%20at%209.08.21%20PM.jpeg"}
];
const FEATURED_RESOURCES=[
 {name:"FAILTUSH_Chapter_Notes.pdf — EEE Chapter Notes (18 pages)",folder:"03 - EEE (EEE-2121)",kind:"PDF",href:"../03%20-%20EEE%20(EEE-2121)/FAILTUSH_Chapter_Notes.pdf",banner:"assets/banners/eee.svg",sub:"EEE-2121"},
 {name:"Summer 2025 Mid Questions (EEE, Stat, SD).pdf",folder:"08 - Mixed & Extra / Mixed Mid Questions",kind:"PDF",href:"../08%20-%20Mixed%20%26%20Extra/Mixed%20Mid%20Questions/Summer%202025%20Mid%20Questions%20(EEE%2C%20Stat%2C%20SD).pdf",banner:"assets/banners/topics/file.svg",sub:"Mixed PYQ"}
];
function vResources(){
 const allBuckets=DATA.courses.map(c=>({id:c.id,code:c.code,name:c.name,type:c.type,banner:c.banner||"",bannerAlt:c.bannerAlt||c.name,items:(DATA.resources[c.id]||[]).filter(r=>r.href&&!isHtmlRes(r))})).filter(b=>b.items.length);
 allBuckets.push({id:"extra",code:"EXTRA",name:"Mixed & Extra Resources",type:"extra",banner:"assets/banners/topics/file.svg",bannerAlt:"Mixed & Extra Resources",items:EXTRA_RESOURCES});
 const totalAll=allBuckets.reduce((a,b)=>a+b.items.length,0);
 const q=(state.resSearch||"").trim().toLowerCase();
 const selectedBucket=state.resCourse?allBuckets.find(b=>b.id===state.resCourse):null;
 const scopeItems=(selectedBucket?selectedBucket.items:allBuckets.flatMap(b=>b.items));
 const bucketCounts={};
 for(const bk of RES_BUCKETS) bucketCounts[bk.id]=0;
 for(const r of scopeItems){ const g=resGroup(r); bucketCounts[g]=(bucketCounts[g]||0)+1; }

 const makeCard=(r,code)=>{
  const idx=regResItem({name:r.name,href:r.href,previewUrl:r.previewUrl||"",kind:r.kind||"PDF",folder:r.folder||"",sub:code||""});
  const isImg=/image|jpg|jpeg|png/i.test(r.kind||"")||/\.(jpe?g|png|webp)$/i.test(r.href||"");
  const isPptx=isPptxRes(r);
  const typeTag=isImg?"Image":(isPptx?"PPTX":"PDF");
  const grp=resGroup(r);
  const shortGrp=(RES_BUCKETS.find(x=>x.id===grp)||{}).short||grp;
  const c=DATA.courses.find(x=>x.code===code)||{id:"extra",code:code||"EXTRA",name:code||"Extra",type:"theory"};
  const badgeCls=shortGrp==="PYQ"?"cd-badge-final":(shortGrp==="Notes"?"cd-badge-lab":"cd-badge-theory");
  const cleanTitle=(r.name||"").replace(/\.[a-z0-9]{2,5}$/i,"").slice(0,38);
  const metaLine=`${code||c.code} · ${typeTag} · ${shortGrp}`;
  return `<article class="bt-course-card" role="button" tabindex="0" onclick="openResByIdx(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openResByIdx(${idx})}">
   ${renderCourseCover(c,{showBadge:true,badgeCls,badgeTxt:shortGrp,topTag:typeTag,coverTitle:cleanTitle,bottomTag:grp,metaText:metaLine})}
   <div class="bt-course-body">
    <h4 title="${esc(r.name)}">${esc(r.name)}</h4>
    <button type="button" class="ph-btn-primary bt-card-btn" onclick="event.stopPropagation();openResByIdx(${idx})">Preview</button>
   </div>
  </article>`;
 };

 let html=`<section class="blog-hero-bar${selectedBucket?" blog-hero-bar--sub":""}">
  <div class="blog-sub-top">
   ${selectedBucket?`<button type="button" class="ph-btn-outline" data-rc="">← All Subjects</button>`:""}
   <div class="blog-hero-left" style="flex:1;min-width:200px">
    <span class="blog-hero-kicker">Resources &amp; PYQs</span>
    <h1 class="blog-hero-title">${selectedBucket?`${esc(selectedBucket.code)} · ${esc(selectedBucket.name)}`:"Slides, Notes &amp; Past Questions"}</h1>
    <p class="blog-hero-sub">${totalAll} verified PDFs, lecture slides, handwritten notes &amp; PYQs</p>
   </div>
   <div class="rv-search-wrap">
    <input type="search" id="resSearchInp" class="rv-search" placeholder="Search ${totalAll} PDFs, slides, notes, PYQs…" value="${esc(state.resSearch)}">
    ${(state.resCourse||state.resType||state.resSearch)?`<button type="button" class="ph-btn-outline" id="resResetBtn">Reset</button>`:""}
   </div>
  </div>
 </section>`;

 html+=`<div class="hub-subbar mt" role="tablist">
  <button type="button" class="hub-tab ${!state.resType?"active":""}" data-rb="">All (${scopeItems.length})</button>
  ${RES_BUCKETS.map(bk=>`<button type="button" class="hub-tab ${state.resType===bk.id?"active":""}" data-rb="${esc(bk.id)}">${esc(bk.short)} (${bucketCounts[bk.id]||0})</button>`).join("")}
 </div>`;

 if(!selectedBucket&&!q&&!state.resType){
  html+=`<div class="rv-sec-label mt">Pinned &amp; Quick Access</div>
  <div class="bt-course-grid rv-pin-grid">${FEATURED_RESOURCES.map(r=>{
   const idx=regResItem({name:r.name,href:r.href,kind:r.kind||"PDF",folder:r.folder||"",sub:r.sub||""});
   const c=DATA.courses.find(x=>x.code===r.sub)||{id:"extra",code:r.sub||"PINNED",name:r.sub||"Quick Access",type:"theory"};
   const cleanTitle=(r.name||"").replace(/\.[a-z0-9]{2,5}$/i,"").slice(0,38);
   const metaLine=`${r.sub||"Pinned"} · ${r.folder||"Quick Access"}`;
   return `<article class="bt-course-card" role="button" tabindex="0" onclick="openResByIdx(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openResByIdx(${idx})}">
    ${renderCourseCover(c,{showBadge:true,badgeCls:"cd-badge-theory",badgeTxt:"Pinned",topTag:"PDF",coverTitle:cleanTitle,bottomTag:"Quick Access",metaText:metaLine})}
    <div class="bt-course-body">
     <h4 title="${esc(r.name)}">${esc(r.name)}</h4>
     <button type="button" class="ph-btn-primary bt-card-btn" onclick="event.stopPropagation();openResByIdx(${idx})">Preview</button>
    </div>
   </article>`;
  }).join("")}</div>`;

  html+=`<div class="rv-sec-label mt">Select a Subject (${allBuckets.length})</div>
  <div class="bt-course-grid rv-sub-grid">${allBuckets.map(b=>{
   const cMap={};
   for(const r of b.items){const g=resGroup(r);cMap[g]=(cMap[g]||0)+1;}
   const metaParts=RES_BUCKETS.filter(bk=>cMap[bk.id]).map(bk=>`${cMap[bk.id]} ${bk.short}`);
   const courseObj=courseById(b.id)||{id:b.id,code:b.code,name:b.name,type:"theory"};
   const isLab=courseObj.type==="lab";
   const badgeCls=isLab?"cd-badge-lab":"cd-badge-theory";
   const badgeTxt=b.id==="extra"?"Extra":(isLab?"Lab":"Theory");
   const metaLine=`${b.items.length} files${metaParts.length?` · ${metaParts.join(", ")}`:""}`;
   return `<article class="bt-course-card" data-rc="${esc(b.id)}">
    ${renderCourseCover(courseObj,{showBadge:true,badgeCls,badgeTxt,metaText:metaLine})}
    <div class="bt-course-body">
     <h4>${esc(b.name)}</h4>
     <button type="button" class="ph-btn-primary bt-card-btn" data-rc="${esc(b.id)}">Open ${b.items.length} Files</button>
    </div>
   </article>`;
  }).join("")}</div>`;
 } else {
  const filteredBuckets=[];
  for(const b of allBuckets){
   if(state.resCourse&&b.id!==state.resCourse)continue;
   const items=b.items.filter(r=>{
    if(state.resType&&resGroup(r)!==state.resType)return false;
    if(q&&!(r.name+" "+(r.folder||"")+" "+(r.kind||"")+" "+b.code+" "+b.name+" "+resGroup(r)).toLowerCase().includes(q))return false;
    return true;
   });
   if(items.length)filteredBuckets.push({...b,items});
  }
  let paneHTML="";
  if(!filteredBuckets.length){
   paneHTML=`<div class="rv-empty mt">Ei filter-e kono file pawa jayni. Search ba filter reset kore dekho.</div>`;
  } else if(selectedBucket){
   const b=filteredBuckets[0];
   const groups={};
   for(const r of b.items){const g=resGroup(r);(groups[g]=groups[g]||[]).push(r);}
   for(const bk of RES_BUCKETS){
    const items=groups[bk.id]; if(!items||!items.length)continue;
    paneHTML+=`<div class="rv-group"><div class="rv-ghead"><span>${esc(bk.id)}</span><span class="rv-gcnt">${items.length}</span></div><div class="rv-list">${items.map(r=>makeCard(r,b.code)).join("")}</div></div>`;
   }
  } else {
   for(const b of filteredBuckets){
    paneHTML+=`<div class="rv-group"><div class="rv-ghead"><span><strong>${esc(b.code)}</strong> · ${esc(b.name)}</span><span class="rv-gcnt">${b.items.length}</span></div><div class="rv-list">${b.items.map(r=>makeCard(r,b.code)).join("")}</div></div>`;
   }
  }
  html+=`<div class="rv-groups mt">${paneHTML}</div>`;
 }

 $("#app").innerHTML=html;
 $$("[data-rc]").forEach(btn=>{
  btn.onclick=()=>{state.resCourse=btn.dataset.rc;vResources();window.scrollTo({top:0,behavior:"smooth"})};
  btn.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();state.resCourse=btn.dataset.rc;vResources();window.scrollTo({top:0,behavior:"smooth"})}};
 });
 $$("[data-rb]").forEach(btn=>btn.onclick=()=>{state.resType=btn.dataset.rb;vResources()});
 const inp=$("#resSearchInp");
 if(inp)inp.oninput=e=>{state.resSearch=e.target.value;const pos=inp.selectionStart;vResources();const ni=$("#resSearchInp");if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch(err){}}};
 const rst=$("#resResetBtn"); if(rst)rst.onclick=()=>{state.resCourse="";state.resType="";state.resSearch="";vResources()};
}

// ---------- ASSESSMENT & PLANNER ----------
function assessHTML(c){
 const p=DATA.pattern[c.id]; const plan=load(K.plan,{})[c.id]||{};
 const checks=load(K.assess,{})[c.id]||{};
 const slots=(arr,key,label)=>`<h3>${label}</h3>`+arr.map((v,i)=>`<div class="slot"><span class="small mut">Slot ${i+1}</span><input data-plan="${key}:${i}" value="${esc(plan[key+":"+i]??v)}" aria-label="Slot ${i+1}"></div>`).join("");
 let html="";
 if(p) html+=`<div class="card has-wm">${wmImg(courseWmSrc(c.id))}<h3>Exam pattern (past-paper derived)</h3>
 <div class="scrollx"><table><tr><th></th><th>Mid</th><th>Final</th></tr><tr><th>Time &amp; marks</th><td>${esc(p.mid)}</td><td>${esc(p.final)}</td></tr>
 <tr><th>Most frequent types</th><td colspan="2">${esc(p.most)}</td></tr><tr><th>Main source files</th><td colspan="2">${esc(p.src)}</td></tr></table></div>
 </div>`;

 const sugg=DATA.assessSuggest[c.id]||[];
 html+=`<div class="card has-wm mt">${wmImg(courseWmSrc(c.id))}<h3>Assessment checklist (editable)</h3>
 
 ${sugg.length?sugg.map((s,i)=>`<label class="row small"><input type="checkbox" data-assess="${i}" ${checks[i]?"checked":""}> ${esc(s)}</label>`).join(""):'<p class="mut small">Report e ei course er jonno specific suggestion pai ni — nijer checklist add koro Routine &amp; Deadlines e.</p>'}
 ${[0,1,2].map(i=>sugg.length+i<3?`<label class="row small"><input type="checkbox" data-assess="x${i}" ${checks["x"+i]?"checked":""}> <input data-assessnote="${i}" placeholder="Add own item…" value="${esc(checks["x"+i+"_note"]||"")}"></label>`:"").join("")}
 </div>`;
 const pl=DATA.planner[c.id];
 if(pl){
   const isLab=c.type!=="theory";
   const preLabel=isLab?"Pre-Mid Lab Slots (1–14 · Experiments, Practice & Mid Lab Viva)":"Pre-Mid Lecture Slots (1–14 · Tutorial/Assignment shurur dike; viva nai)";
   const postLabel=isLab?"Post-Mid Lab Slots (1–14 · Advanced Labs, Project & Final Lab Viva)":"Post-Mid Lecture Slots (1–14 · Tutorial/Quiz/Presentation/Viva/Assignment)";
   html+=`<div class="card has-wm mt">${wmImg(courseWmSrc(c.id))}<h3>14+14 ${isLab?"Lab":"Lecture"} Plan (editable — save auto)</h3>
   ${slots(pl.pre,"pre",preLabel)}
   ${slots(pl.post,"post",postLabel)}
   </div>`;
 }
 return html;
}
function bindAssess(c){
 $$("[data-plan]").forEach(el=>el.addEventListener("change",()=>{
   const m=load(K.plan,{}); m[c.id]=m[c.id]||{}; m[c.id][el.dataset.plan]=el.value; save(K.plan,m);
 }));
 $$("[data-assess]").forEach(el=>el.addEventListener("change",()=>{
   const m=load(K.assess,{}); m[c.id]=m[c.id]||{}; m[c.id][el.dataset.assess]=el.checked; save(K.assess,m);
 }));
 $$("[data-assessnote]").forEach(el=>el.addEventListener("change",()=>{
   const m=load(K.assess,{}); m[c.id]=m[c.id]||{}; m[c.id]["x"+el.dataset.assessnote+"_note"]=el.value; save(K.assess,m);
 }));
}

// ---------- CLASS ROUTINE (Batch 66 · Section H · Spring 2027) ----------
const CR_DAYS=["Tuesday","Wednesday","Thursday","Saturday","Sunday","Monday","Friday"];
const CR_ACTIVE_DAYS=["Tuesday","Wednesday","Thursday","Saturday"];
const CR_SLOTS=["10:50–11:50 AM","11:50–12:50 PM","1:10–2:10 PM","2:10–3:10 PM","3:10–4:10 PM"];
const DEFAULT_CLASS_ROUTINE={
  Tuesday:[
    {t:"10:50–11:50 AM",c:"oop",code:"CSE-3111",teacher:"JAC",r:"RAB-401"},
    {t:"11:50–12:50 PM",c:"oopLab",code:"CSE-3112",teacher:"JAC",r:"ACL-3"},
    {t:"2:10–3:10 PM",c:"eee",code:"EEE-2121",teacher:"OTR",r:"RKB-404"},
    {t:"3:10–4:10 PM",c:"stat",code:"MAT-3151",teacher:"SSS",r:"RKB-402"}
  ],
  Wednesday:[
    {t:"10:50–11:50 AM",c:"eee",code:"EEE-2121",teacher:"OTR",r:"RKB-404"},
    {t:"11:50–12:50 PM",c:"eeeLab",code:"EEE-2122",teacher:"MTM",r:"ECL-1"},
    {t:"2:10–3:10 PM",c:"stat",code:"MAT-3151",teacher:"SSS",r:"RKB-404"}
  ],
  Thursday:[
    {t:"10:50–11:50 AM",c:"oop",code:"CSE-3111",teacher:"JAC",r:"RKB-106"},
    {t:"11:50–12:50 PM",c:"oopLab",code:"CSE-3112",teacher:"JAC",r:"ACL-3"},
    {t:"1:10–2:10 PM",c:"dbms",code:"CSE-3113",teacher:"MHH",r:"RKB-106"},
    {t:"2:10–3:10 PM",c:"dbmsLab",code:"CSE-3114",teacher:"ABM",r:"ACL-5"},
    {t:"3:10–4:10 PM",c:"cad",code:"CSE-3121",teacher:"BPK",r:"RKB-402"}
  ],
  Saturday:[
    {t:"1:10–2:10 PM",c:"dbms",code:"CSE-3113",teacher:"MHH",r:"RKB-106"},
    {t:"2:10–3:10 PM",c:"dbmsLab",code:"CSE-3114",teacher:"ABM",r:"ACL-3"},
    {t:"3:10–4:10 PM",c:"cad",code:"CSE-3121",teacher:"BPK",r:"RKB-103"}
  ],
  Sunday:[],Monday:[],Friday:[]
};
const CR_FACULTY=[
  {code:"JAC",name:"Md. Jalal Uddin Chowdhury",desig:"Lecturer, CSE",courses:"CSE-3111, CSE-3112"},
  {code:"MHH",name:"Md. Mahdi Hossain Hira",desig:"Adjunct Lecturer, CSE",courses:"CSE-3113"},
  {code:"ABM",name:"Abdulla Al Mahmud Mugdo",desig:"Lecturer, CSE",courses:"CSE-3114"},
  {code:"BPK",name:"Bipul Karmokar",desig:"Adjunct Lecturer, CSE",courses:"CSE-3121"},
  {code:"OTR",name:"Owafa Tashmeem Rafa",desig:"Adjunct Lecturer, EEE, LU",courses:"EEE-2121"},
  {code:"MTM",name:"Mahzabin Tabassum",desig:"Adjunct Lecturer, EEE, LU",courses:"EEE-2122"},
  {code:"SSS",name:"Sajida Sultana Shammy",desig:"Adjunct Lecturer, STAT, SUST",courses:"MAT-3151"}
];
const CR_ROOMS=[
  {code:"RAB",desc:"Ragib Ali Building"},
  {code:"RKB",desc:"Rabeya Khatun Building"},
  {code:"ACL-3",desc:"Advanced Computer Lab 3 (Rabeya Khatun Building, 3rd Floor)"}
];
function activeSectionId(){
  return (window.FailtushReminders&&window.FailtushReminders.getUserSection())||"H";
}
function activeSectionMeta(secId){
  const s=(secId||activeSectionId()).toUpperCase();
  if(window.BATCH66_SECTIONS&&window.BATCH66_SECTIONS[s])return window.BATCH66_SECTIONS[s];
  return {label:"Section "+s,term:"Spring 2027",days:CR_ACTIVE_DAYS,slots:CR_SLOTS,routine:DEFAULT_CLASS_ROUTINE,faculty:[]};
}
function cloneDefaultRoutine(secId){
  const meta=activeSectionMeta(secId);
  return JSON.parse(JSON.stringify(meta.routine||DEFAULT_CLASS_ROUTINE));
}
function getClassRoutine(){
  const raw=localStorage.getItem(K.cr);
  if(!raw)return cloneDefaultRoutine();
  try{
    const parsed=JSON.parse(raw);
    if(parsed&&typeof parsed==="object"&&Object.keys(parsed).length>0)return parsed;
  }catch(e){}
  return cloneDefaultRoutine();
}
function dhakaWeekday(){try{return new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",weekday:"long"}).format(new Date())}catch(e){return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()]}}
const CR_COLORS={oop:"#2563eb",oopLab:"#2563eb",dbms:"#4f46e5",dbmsLab:"#059669",cse3113:"#4f46e5",cse3114:"#059669",cad:"#4f46e5",eee:"#d97706",eeeLab:"#b45309",stat:"#059669",sd:"#0284c7"};
function crCourseMeta(e){
  const cid=e.c==="cse3113"?"dbms":(e.c==="cse3114"?"dbmsLab":e.c);
  const co=courseById(cid);
  if(co)return {code:e.code||co.code,name:co.name,linkable:true,id:co.id};
  return {code:e.code||e.c||"Class",name:"",linkable:false,id:null};
}
function vClassRoutine(){
 const secId=activeSectionId();
 const secMeta=activeSectionMeta(secId);
 const routine=getClassRoutine();
 const todayName=dhakaWeekday();
 const dayEntries=d=>Array.isArray(routine[d])?routine[d]:[];
 const total=CR_DAYS.reduce((a,d)=>a+dayEntries(d).length,0);
 const activeDaysList=CR_DAYS.filter(d=>dayEntries(d).length>0);
 const activeDays=activeDaysList.length;
 const gridDays=activeDaysList.length?activeDaysList:(secMeta.days||CR_ACTIVE_DAYS);
 const busiest=CR_DAYS.reduce((best,d)=>dayEntries(d).length>dayEntries(best).length?d:best,CR_DAYS[0]);
 const courseOpts=(sel)=>DATA.courses.map(c=>`<option value="${c.id}" ${c.id===sel?"selected":""}>${esc(c.id==="stat"?"MAT-3151 / "+c.code:c.code)} — ${esc(c.name)}</option>`).join("");
 const todayList=dayEntries(todayName);
 const quickDay=state.crAddDay||todayName;
 const remOn=window.FailtushReminders?window.FailtushReminders.isRemindersEnabled():false;
 const nextInfo=window.FailtushReminders?window.FailtushReminders.getNextClassInfo(routine):null;

 // Compute dynamic slots for this section (pre-break vs post-break)
 const allStdSlots=(window.BATCH66_ALL_SLOTS||["08:50–09:50 AM","09:50–10:50 AM","10:50–11:50 AM","11:50–12:50 PM","1:10–2:10 PM","2:10–3:10 PM","3:10–4:10 PM"]);
 const usedSlots=new Set(secMeta.slots||CR_SLOTS);
 gridDays.forEach(d=>dayEntries(d).forEach(e=>{if(e.t&&allStdSlots.includes(e.t))usedSlots.add(e.t);}));
 const preBreakAll=["08:50–09:50 AM","09:50–10:50 AM","10:50–11:50 AM","11:50–12:50 PM"];
 const postBreakAll=["1:10–2:10 PM","2:10–3:10 PM","3:10–4:10 PM"];
 const preSlots=preBreakAll.filter(s=>usedSlots.has(s));
 const postSlots=postBreakAll.filter(s=>usedSlots.has(s));
 const presetSlots=[...preSlots,...postSlots];

 let html=`<div class="tl-bar tl-cr-bar">
  <div class="tl-bar-left">
   <span class="tl-bar-lbl">Sec</span>
   <div class="tl-sec-pills" role="group" aria-label="Batch 66 Section">
    ${["A","B","C","D","E","F","G","H"].map(s=>`<button type="button" class="tl-pill${s===secId?" is-active":""}" data-cr-sec="${s}">${s}</button>`).join("")}
   </div>
   <span class="tl-meta-chip">${activeDays}d · ${total} classes</span>
  </div>
  <div class="tl-bar-right">
   <button type="button" class="tl-btn" id="crBellBtn">${remOn?"🔔 Alerts ON":"🔕 Alerts"}</button>
   <button type="button" class="tl-btn" id="crIcsBtn">📅 .ics</button>
   <button type="button" class="tl-btn" onclick="window.print()">Print</button>
  </div>
 </div>`;

 if(todayList.length){
  html+=`<div class="card cr-today-strip cr-wg mt"><div class="row" style="margin-bottom:.65rem"><strong class="sp">Today's Classes (${esc(todayName)})</strong><span class="cr-wg-pill">${todayList.length} scheduled</span></div><div class="cr-today-pills">${todayList.map(e=>{const meta=crCourseMeta(e);const col=CR_COLORS[e.c]||"#0a58ca";return `<div class="cr-tpill" style="--cc:${col}"><span class="cr-t-time">${esc(e.t||"TBA")}</span><div class="cr-t-main"><strong class="cr-course-lbl">${esc(meta.code)}${meta.name?` · ${esc(meta.name)}`:``}</strong><span class="small mut">${e.teacher?`<strong>${esc(e.teacher)}</strong> · `:``}${e.r?`Room ${esc(e.r)}`:``}</span></div>${meta.linkable?`<button type="button" class="ph-btn-outline" onclick="openCourse('${esc(meta.id)}')">Open</button>`:``}</div>`}).join("")}</div></div>`;
 }

 html+=`<div class="card cr-grid-card cr-wg mt">
  <div class="cr-grid-head"><h3 style="margin:0">Official Timetable Grid</h3><span class="cr-wg-pill">${esc(secMeta.label)} · Spring 2027</span></div>
  <div class="cr-matrix-wrap">
   <table class="cr-matrix">
    <thead>
     <tr>
      <th>Day</th>
      ${preSlots.map(s=>`<th>${esc(s)}</th>`).join("")}
      <th class="cr-break-col">12:50–1:10 PM</th>
      ${postSlots.map(s=>`<th>${esc(s)}</th>`).join("")}
     </tr>
    </thead>
    <tbody>
     ${gridDays.map(d=>{const list=dayEntries(d);const isToday=d===todayName;const findSlot=sl=>list.find(x=>x.t===sl);const cell=sl=>{const e=findSlot(sl);if(!e)return `<td class="cr-cell-empty">—</td>`;const meta=crCourseMeta(e);const col=CR_COLORS[e.c]||"#0a58ca";return `<td><div class="cr-cell-box" style="--cc:${col}" ${meta.linkable?`onclick="openCourse('${esc(meta.id)}')" title="Open ${esc(meta.name)}"`:``}><strong class="cr-course-lbl">${esc(meta.code)}</strong><span>${e.teacher?`<b>${esc(e.teacher)}</b> · `:``}${esc(e.r||"")}</span></div></td>`;};return `<tr class="${isToday?"is-today-row":""}"><td class="cr-day-col"><span>${esc(d)}</span>${isToday?`<span class="cr-today-tag">Today</span>`:``}</td>${preSlots.map(cell).join("")}<td class="cr-break-cell"><span class="cr-break-pill">Break</span></td>${postSlots.map(cell).join("")}</tr>`;}).join("")}
    </tbody>
   </table>
  </div>
  <div class="cr-mob-days">
   ${[...gridDays].sort((a,b)=>(a===todayName?-1:b===todayName?1:0)).map(d=>{const list=dayEntries(d);const isToday=d===todayName;return `<section class="cr-mday${isToday?" is-today":""}">
    <div class="cr-mday-head"><strong>${esc(d)}${isToday?` <span class="cr-today-tag">Today</span>`:""}</strong><span class="cr-mday-cnt">${list.length} ${list.length===1?"class":"classes"}</span></div>
    <div class="cr-mday-list">${list.map(e=>{const meta=crCourseMeta(e);const col=CR_COLORS[e.c]||"#0a58ca";return `<div class="cr-mitem" style="--cc:${col}" ${meta.linkable?`onclick="openCourse('${esc(meta.id)}')"`:""}><div class="cr-mitem-main"><span class="cr-mitem-time">${esc(e.t||"TBA")}</span><span class="cr-mitem-course">${esc(meta.code)}${meta.name?` · ${esc(meta.name)}`:""}</span><span class="cr-mitem-meta">${e.teacher?`<strong>${esc(e.teacher)}</strong>`:""}${e.teacher&&e.r?" · ":""}${e.r?`Room ${esc(e.r)}`:""}</span></div>${meta.linkable?`<span class="cr-mitem-go">›</span>`:""}</div>`;}).join("")}</div>
   </section>`;}).join("")}
  </div>
 </div>`;

 if(Array.isArray(secMeta.faculty)&&secMeta.faculty.length){
  html+=`<details class="card cr-wg mt"><summary style="cursor:pointer;font-weight:700">Faculty &amp; Course List — ${esc(secMeta.label)} (${secMeta.faculty.length} courses)</summary>
   <div style="margin-top:.75rem">
    <table class="cr-fac-table">
     <thead><tr><th>Course Code</th><th>Course Title</th><th>Teacher</th></tr></thead>
     <tbody>${secMeta.faculty.map(f=>`<tr><td><strong>${esc(f.code)}</strong></td><td>${esc(f.title)}</td><td><strong>${esc(f.init)}</strong> — ${esc(f.name)}</td></tr>`).join("")}</tbody>
    </table>
   </div>
  </details>`;
 }

 html+=`<details class="card cr-wg mt"><summary style="cursor:pointer;font-weight:700">Customize / Edit / Share Routine</summary>
  <div class="cr-add-card" style="margin-top:.85rem">
   <div class="row" style="margin-bottom:.65rem"><strong class="sp">Quick Add Class</strong><div class="cr-slot-presets">${presetSlots.map(p=>`<button type="button" class="cr-preset-chip" data-cr-preset="${esc(p)}">${esc(p)}</button>`).join("")}</div></div>
   <div class="cr-add-grid">
    <label class="cr-field"><span>Day</span><select id="crNewDay">${CR_DAYS.map(d=>`<option value="${d}" ${d===quickDay?"selected":""}>${d}${d===todayName?" (Today)":""}</option>`).join("")}</select></label>
    <label class="cr-field"><span>Course</span><select id="crNewCourse">${courseOpts("oop")}</select></label>
    <label class="cr-field"><span>Time Slot</span><input type="text" id="crNewTime" placeholder="e.g. 10:50–11:50 AM"></label>
    <label class="cr-field"><span>Teacher &amp; Room</span><input type="text" id="crNewRoom" placeholder="e.g. JAC · RAB-401"></label>
    <button type="button" class="btn-p cr-add-btn" id="crQuickAdd">+ Add Class</button>
   </div>
  </div>
  <div class="cr-week-grid mt">${CR_DAYS.map((d,di)=>{const list=dayEntries(d);const isToday=d===todayName;return `<section class="cr-day-card ${isToday?"is-today":""} cr-d-${di}">
   <div class="cr-day-head">
    <div class="cr-day-title"><strong>${esc(d)}</strong>${isToday?`<span class="cr-today-tag">TODAY</span>`:``}</div>
    <span class="cr-day-cnt">${list.length} ${list.length===1?"class":"classes"}</span>
   </div>
   <div class="cr-day-body">
    ${list.length?list.map((e,i)=>{const meta=crCourseMeta(e);const col=CR_COLORS[e.c]||"#0284c7";return `<div class="cr-slot-card" style="--cc:${col}">
     <div class="cr-slot-top"><span class="cr-slot-time">${esc(e.t||"Time TBA")}</span><button type="button" class="cr-slot-del" data-crdel-day="${d}" data-crdel-idx="${i}" title="Remove class" aria-label="Remove">×</button></div>
     <div class="cr-slot-name" ${meta.linkable?`onclick="openCourse('${esc(meta.id)}')"`:``}><strong class="cr-course-lbl">${esc(meta.code)}${meta.name?` · ${esc(meta.name)}`:``}</strong></div>
     ${(e.teacher||e.r)?`<div class="cr-slot-room">${e.teacher?`${esc(e.teacher)} · `:``}${esc(e.r||"")}</div>`:``}
    </div>`}).join(""):`<div class="cr-empty-day">Off day</div>`}
   </div>
   <button type="button" class="cr-day-add" data-crfocus="${d}">+ Add to ${esc(d.slice(0,3))}</button>
  </section>`}).join("")}</div>
  <div class="row mt" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem"><span class="small mut">${total?`Busiest day: <strong>${esc(busiest)}</strong> (${dayEntries(busiest).length} classes) · `:``}Auto-saved &amp; cloud synced.</span><div class="row" style="gap:.5rem;flex-wrap:wrap"><button type="button" id="crShareBtn" class="btn-outline">Share Code</button><button type="button" id="crImportBtn" class="btn-outline">Import Code</button><button type="button" id="crReset" class="btn-outline">Reset to ${esc(secMeta.label)}</button>${total?`<button type="button" id="crClear" class="btn-outline">Clear all</button>`:``}</div></div>
 </details>`;
 $("#app").innerHTML=html;
 if(window.FailtushReminders)window.FailtushReminders.renderBellUI();

 $$("[data-cr-sec]").forEach(b=>b.onclick=()=>{
  const nextSec=b.dataset.crSec;
  if(window.FailtushReminders){
   window.FailtushReminders.setUserSection(nextSec,true);
  }else{
   localStorage.removeItem(K.cr);
  }
  toast(`Switched to Batch 66 Section ${nextSec}!`);
  render();
 });
 const crBell=$("#crBellBtn");
 if(crBell&&window.FailtushReminders)crBell.onclick=async()=>{const res=await window.FailtushReminders.toggleReminders();toast(res.msg);render();};
 const crIcs=$("#crIcsBtn");
 if(crIcs&&window.FailtushReminders)crIcs.onclick=()=>{const n=window.FailtushReminders.downloadRoutineICS();toast(n?`Exported ${n} weekly classes (.ics)!`:"No classes to export.");};
 const crShare=$("#crShareBtn");
 if(crShare)crShare.onclick=()=>{
  const code=btoa(unescape(encodeURIComponent(JSON.stringify({sec:secId,routine:getClassRoutine()}))));
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(code).then(()=>toast("Routine share code copied!")).catch(()=>prompt("Copy your routine code:",code));
  }else{prompt("Copy your routine code:",code);}
 };
 const crImport=$("#crImportBtn");
 if(crImport)crImport.onclick=()=>{
  const code=prompt("Paste a Failtush routine share code:");
  if(!code||!code.trim())return;
  try{
   const obj=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
   if(obj&&obj.routine&&typeof obj.routine==="object"){
    if(obj.sec&&window.FailtushReminders)window.FailtushReminders.setUserSection(obj.sec,false);
    save(K.cr,obj.routine);
    toast(`Imported routine${obj.sec?" (Section "+obj.sec+")":""}!`);
    render();
   }else{toast("Invalid routine code.");}
  }catch(e){toast("Could not read routine code.");}
 };

 $$("[data-cr-preset]").forEach(b=>b.onclick=()=>{const inp=$("#crNewTime");if(inp){inp.value=b.dataset.crPreset;inp.focus();}});
 $$("[data-crfocus]").forEach(b=>b.onclick=()=>{state.crAddDay=b.dataset.crfocus;const sel=$("#crNewDay");if(sel)sel.value=b.dataset.crfocus;const inp=$("#crNewTime");if(inp){inp.scrollIntoView({behavior:"smooth",block:"center"});inp.focus();}});
 const addBtn=$("#crQuickAdd");
 if(addBtn)addBtn.onclick=()=>{
  const d=$("#crNewDay").value, c=$("#crNewCourse").value, t=$("#crNewTime").value.trim(), rm=$("#crNewRoom").value.trim();
  state.crAddDay=d;
  const r=getClassRoutine(); if(!Array.isArray(r[d]))r[d]=[];
  const codeMap={oop:"CSE-3111",oopLab:"CSE-3112",dbms:"CSE-3113",dbmsLab:"CSE-3114",cad:"CSE-3121",eee:"EEE-2121",eeeLab:"EEE-2122",stat:"MAT-3151"};
  r[d].push({t:t||"TBA",c,code:codeMap[c]||"",r:rm}); save(K.cr,r);
  toast(`Added to ${d}!`);
  const y=window.scrollY; render(); window.scrollTo(0,y);
 };
 $$("#app [data-crdel-day]").forEach(b=>b.onclick=()=>{
  const r=getClassRoutine(); const d=b.dataset.crdelDay, i=+b.dataset.crdelIdx;
  if(Array.isArray(r[d]))r[d].splice(i,1); save(K.cr,r);
  toast("Class removed.");
  const y=window.scrollY; render(); window.scrollTo(0,y);
 });
 const rst=$("#crReset"); if(rst)rst.onclick=()=>{if(window.FailtushReminders){window.FailtushReminders.setUserSection(secId,true);}else{localStorage.removeItem(K.cr);}toast(`Batch 66 (${secMeta.label}) routine restored!`);render()};
 const clr=$("#crClear"); if(clr)clr.onclick=()=>{if(confirm("Shob class routine entry muche diba?")){save(K.cr,{Tuesday:[],Wednesday:[],Thursday:[],Saturday:[],Sunday:[],Monday:[],Friday:[]});toast("Routine cleared.");render()}};
}

// ---------- SESSIONS (course session rows + phase weeks) ----------
const IC_PLAY='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor" stroke="none"/></svg>';
const IC_CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#16a34a"/><path d="m8 12.5 2.5 2.5L16 9.5" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const IC_BOOK='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C10 4.5 7.5 4 4 4v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2z"/><path d="M12 6v14"/></svg>';
function vSessions(){
 const st=topicStatus();
 const last=load(K.last,null); let featTopic=last?DATA.topics.find(t=>t.id===last):null;
 if(!featTopic){for(const c of DATA.courses){const nx=topicsOf(c.id).find(t=>!["Practiced","Revised"].includes((st[t.id]||{}).status));if(nx){featTopic=nx;break}}}
 const featCourse=featTopic?courseById(featTopic.course):null;
 let html=`<h1>Welcome back, ready for your next lesson?</h1>`;
 if(featTopic&&featCourse){
  html+=`<div class="card feat-card"><div class="feat-banner"><img src="${esc(featCourse.banner||"")}" alt="${esc(featCourse.bannerAlt||"")}"><span class="feat-badge">Conceptual Sessions</span></div><div class="feat-body"><h3>${esc(featCourse.name)} (Conceptual Sessions)</h3><button type="button" class="btn-outline" onclick="openTopic('${featTopic.id}')">Continue Course <span aria-hidden="true">↗</span></button></div></div>`;
 }
 html+=`<h2>My Sessions</h2><div class="sess-list">${DATA.courses.map(c=>{
  const ts=topicsOf(c.id); const vc=ts.reduce((a,t)=>a+((t.videos&&t.videos.length)||0),0);
  return `<div class="card sess-row"><div class="sess-thumb"><img src="${esc(c.banner||"")}" alt="${esc(c.bannerAlt||"")}" loading="lazy"></div><div class="sess-mid"><span class="sess-track">CSE-66 • Semester 5 — ${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</span><h3>${esc(c.name)} (Sessions)</h3><p class="small mut">${IC_PLAY} ${ts.length} topics • ${qsOf(c.id).length} questions • ${vc} videos • ${courseProgress(c.id)}% practiced/revised</p></div><div class="sess-side"><span class="badge sess-badge">Sessions</span><span class="sess-kind">${IC_PLAY} Conceptual Sessions</span><button type="button" class="btn-p" onclick="navigate('sessioncourse','${c.id}')">Conceptual Sessions</button></div></div>`;
 }).join("")}</div>`;
 $("#app").innerHTML=html;
}
function vSessionCourse(){
 const c=courseById(state.arg); if(!c){navigate("home");return}
 const ts=topicsOf(c.id); const st=topicStatus();
 const doneAll=ts.filter(t=>["Practiced","Revised"].includes((st[t.id]||{}).status)).length;
 const pctAll=ts.length?Math.round((doneAll/ts.length)*100):0;
 const phases=[]; for(const t of ts){if(!phases.includes(t.phase))phases.push(t.phase)}
 let html=`<div class="row" style="gap:.5rem"><button type="button" onclick="navigate('home')">← All Courses</button><button type="button" class="btn-outline" onclick="openCourse('${c.id}','reading')">Reading Cards</button><button type="button" class="btn-outline" onclick="openCourse('${c.id}','resources')">PDFs &amp; PYQs</button></div>
 <div class="card outline-hero mt">
  <div class="outline-hero-main">
   <span class="badge b-mid">${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</span>
   <h1 style="margin:.35rem 0 .2rem">${esc(c.name)} — Course Outline</h1>
   <p class="mut small" style="margin:0 0 .75rem">Complete syllabus roadmap — ${ts.length} structured lectures across ${phases.length} term phase${phases.length>1?"s":""}.</p>
   <div class="row small dash-prog"><span class="bar"><i style="width:${pctAll}%;background:#0284c7;background-image:none"></i></span><strong>${pctAll}%</strong><span class="mut">(${doneAll}/${ts.length} completed)</span></div>
  </div>
  <div class="outline-hero-acts">
   ${c.type==="theory"?`<button type="button" class="btn-p" onclick="startMock('${c.id}','Mid')">Mid Mock</button><button type="button" class="btn-outline" onclick="startMock('${c.id}','Final')">Final Mock</button>`:`<button type="button" class="btn-p" onclick="openCourse('${c.id}','reading')">Open Lab</button>`}
  </div>
 </div>`;
 phases.forEach((ph,pi)=>{
  const list=ts.filter(t=>t.phase===ph);
  const phDone=list.filter(t=>["Practiced","Revised"].includes((st[t.id]||{}).status)).length;
  const phPct=list.length?Math.round((phDone/list.length)*100):0;
  const vc=list.reduce((a,t)=>a+((t.videos&&t.videos.length)||0),0);
  const active=(list.find(t=>!["Practiced","Revised"].includes((st[t.id]||{}).status))||{}).id;
  const phaseName=ph==="Mid"?"Mid Term Syllabus":ph==="Final"?"Final Term Syllabus (Upcoming)":ph;
  html+=`<details class="card outline-phase ${phaseCls(ph)} mt" ${pi===0?"open":""}>
   <summary class="outline-sum">
    <div class="outline-sum-l">
     <span class="badge ${ph==="Mid"?"b-mid":ph==="Final"?"b-final":"b-lab"}">${ph==="Final"?"UPCOMING · FINAL":esc(phaseLabel(ph))}</span>
     <strong>${esc(phaseName)}</strong>
    </div>
    <div class="outline-sum-r">
     <span class="small mut">${phDone}/${list.length} done · ${vc} videos</span>
     <span class="outline-pct">${phPct}%</span>
    </div>
   </summary>
   <div class="outline-list">${list.map((t,idx)=>{
    const done=["Practiced","Revised"].includes((st[t.id]||{}).status);
    const vids=t.videos||[];
    const num=String(idx+1).padStart(2,"0");
    return `<article class="outline-row ${t.id===active?"is-next":""} ${done?"is-done":""}" tabindex="0" role="button" onclick="openTopic('${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTopic('${t.id}')}">
     <span class="outline-num">${done?IC_CHECK:num}</span>
     <div class="outline-row-main">
      <div class="outline-row-t">${esc(t.shortTitle)}</div>
      <div class="outline-row-sub">${esc(t.title)}${vids.length?` · ${vids.length} video${vids.length>1?"s":""}`:``}</div>
     </div>
     <div class="outline-row-right">${statusBadge(t.id)}<span class="outline-go">Open →</span></div>
    </article>`;
   }).join("")}</div>
  </details>`;
 });
 $("#app").innerHTML=html;
}

// ---------- STUDY BLOG (Easy-Bangla Detailed Articles with Failtush, Abdullah & Rashed) ----------
function blogBannerSrc(t){return lecWmSrc(t).replace("topics-wm/","topics/");}
function readMins(t){const w=(t.sections||[]).reduce((a,s)=>a+s.blocks.reduce((x,b)=>x+((b.p||"").split(/\s+/).filter(Boolean).length),0),0);return Math.max(4,Math.round(w/180)+3);}
function fmtBlog(str){
 if(!str)return "";
 const slots=[];
 let s=esc(str)
  .replace(/`([^`]+)`/g,(_,c)=>{slots.push("<code class='blog-inline-code'>"+c+"</code>");return "\u0000"+(slots.length-1)+"\u0000";})
  .replace(/\$([^$\n]+)\$/g,(m)=>{slots.push(m);return "\u0000"+(slots.length-1)+"\u0000";});
 s=s.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/(^|[\s(\[—–-])\*([^\s*][^*]*?[^\s*])\*(?=[\s.,;:!?\)\]—–-]|$)/g,"$1<em>$2</em>");
 return s.replace(/\u0000(\d+)\u0000/g,(_,i)=>slots[+i]);
}
function speakerClass(sp){
 if(!sp)return "sp-default";
 if(/প্রীতম|pritom|জালাল|মাহদী|মুগ্ধ|বিপুল|রাফা|মাহজাবিন|শাম্মী|স্যার|ম্যাম|sir|ma'am/i.test(sp))return "sp-pritom";
 if(/হুসাইন|hussain|ফেইলতুশ|failtush|তানভীর|tanvir|নাফিস|nafis|সিয়াম|siam/i.test(sp))return "sp-failtush";
 if(/আব্দুল্লাহ|abdullah|ফাহিম|fahim|মেহেদী|mehedi|রাকিব|rakib|জাহিন|zahin/i.test(sp))return "sp-abdullah";
 if(/রাশেদ|rashed|নাবিল|nabil|তারেক|tarek|রফিক|rafiq|সাজিদ|sajid/i.test(sp))return "sp-rashed";
 if(/শাহাদাত|সাদাত|shahadat|shadat|সামি|sami|আরিফ|arif|শাকিব|shakib|রিফাত|rifat|মাহিন|mahin/i.test(sp))return "sp-shadat";
 return "sp-default";
}
function openBlogPost(tid){if(!isFreeSampleTopic(tid)&&!hasContentAccess()){const t=DATA.topics.find(x=>x.id===tid);showAdminLockModal(t?t.shortTitle:"Locked");return;}save(K.last,tid);navigate("blogpost",tid)}
function openBlogSubject(cid){state.blogCourse=cid;state.blogPhase="";state.blogQ="";navigate("blog",cid)}
function vBlog(){
 const st=topicStatus();
 if(state.arg&&courseById(state.arg))state.blogCourse=state.arg;
 else if(!state.arg)state.blogCourse="";
 const selCourse=state.blogCourse?courseById(state.blogCourse):null;
 const q=(state.blogQ||"").trim();

 // --- MODE 1: SUBJECT-WISE CARDS FIRST ---
 if(!selCourse&&!q){
  let html=`<section class="blog-hero-bar">
   <div class="blog-hero-left">
    <div class="blog-hero-meta"><span class="blog-hero-kicker">Study Blog</span><span class="blog-hero-dot">·</span><span>${DATA.courses.length} subjects · ${DATA.topics.length} lectures</span></div>
    <h1 class="blog-hero-title">Study Blog</h1>
    <p class="blog-hero-sub">সাবজেক্ট বেছে টপিক আর্টিকেল পড়ো</p>
   </div>
   <div class="blog-search-box">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" id="blogGlobalSearch" placeholder="টপিক খুঁজো (Polymorphism, Bayes, BJT…)" value="" aria-label="Search blog topics">
   </div>
  </section>
  <div class="bt-course-grid blog-subj-grid mt">${DATA.courses.map(c=>{
   const ts=topicsOf(c.id);
   const midN=ts.filter(t=>t.phase==="Mid").length;
   const finN=ts.filter(t=>t.phase==="Final").length;
   const doneN=ts.filter(t=>["Practiced","Revised"].includes((st[t.id]||{}).status)).length;
   const pct=ts.length?Math.round((doneN/ts.length)*100):0;
   const isLab=c.type==="lab";
   const badgeCls=isLab?"cd-badge-lab":"cd-badge-theory";
   const badgeTxt=isLab?"Lab":"Theory";
   const metaLine=`${ts.length} articles${midN?`, Mid ${midN}`:""}${finN?`, Final ${finN}`:""}`;
   return `<article class="bt-course-card">
    ${renderCourseCover(c,{showBadge:true,badgeCls,badgeTxt,metaText:metaLine,onclick:`openBlogSubject('${c.id}')`})}
    <div class="bt-course-body">
     <h4 onclick="openBlogSubject('${c.id}')">${esc(c.name)}</h4>
     <div class="bt-mini-prog"><span class="ph-prog-bar"><i style="width:${pct}%"></i></span><span>${pct}%</span></div>
     <button type="button" class="ph-btn-primary bt-card-btn" onclick="openBlogSubject('${c.id}')">Open Topics</button>
    </div>
   </article>`;
  }).join("")}</div>`;
  $("#app").innerHTML=html;
  const gs=$("#blogGlobalSearch");
  if(gs)gs.addEventListener("input",()=>{state.blogQ=gs.value;if(state.blogQ.trim()){vBlog();const n=$("#blogSearch");if(n){n.focus();try{n.setSelectionRange(n.value.length,n.value.length)}catch(e){}}}});
  return;
 }

 // --- MODE 2: TOPICS INSIDE SELECTED SUBJECT (OR SEARCH RESULTS) ---
 const subjTs=selCourse?topicsOf(selCourse.id):DATA.topics;
 const midCnt=subjTs.filter(t=>t.phase==="Mid").length;
 const finCnt=subjTs.filter(t=>t.phase==="Final").length;
 let html=`<section class="blog-hero-bar blog-hero-bar--sub">
  <div class="blog-sub-top">
   <button type="button" class="ph-btn-outline" id="blogBackSubj">← All Subjects</button>
   <div class="blog-hero-left" style="flex:1;min-width:200px">
    <h1 class="blog-hero-title">${selCourse?`${esc(selCourse.code)} · ${esc(selCourse.name)}`:`Search Results`}</h1>
    <p class="blog-hero-sub">${selCourse?`${subjTs.length} articles · ${midCnt} Mid · ${finCnt} Final`:`সব কোর্স থেকে সার্চ রেজাল্ট`}</p>
   </div>
   <select id="blogCourse" class="blog-select" aria-label="Switch subject"><option value="">All Subjects</option>${DATA.courses.map(c=>`<option value="${c.id}" ${state.blogCourse===c.id?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("")}</select>
  </div>
  <div class="blog-sub-controls">
   <div class="ph-filter-pills" role="group" aria-label="Phase filter">
    <button type="button" class="ph-fpill ${!state.blogPhase?"active":""}" data-bph="">All (${subjTs.length})</button>
    ${midCnt?`<button type="button" class="ph-fpill ${state.blogPhase==="Mid"?"active":""}" data-bph="Mid">Mid Term (${midCnt})</button>`:``}
    ${finCnt?`<button type="button" class="ph-fpill ${state.blogPhase==="Final"?"active":""}" data-bph="Final">Final Term (${finCnt})</button>`:``}
   </div>
   <div class="blog-search-box">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" id="blogSearch" placeholder="এই সাবজেক্টে টপিক খুঁজো…" value="${esc(state.blogQ||"")}" aria-label="Search blog posts">
   </div>
  </div>
 </section>
 <div id="blogGrid" class="blog-grid mt"></div>`;
 $("#app").innerHTML=html;

 const renderBlog=()=>{
  const f=state.blogCourse||"", ph=state.blogPhase||"", qq=(state.blogQ||"").toLowerCase().trim();
  const ts=DATA.topics.filter(t=>{
   if(f&&t.course!==f)return false;
   if(ph&&t.phase!==ph)return false;
   if(!qq)return true;
   const stObj=window.getBlogStory?window.getBlogStory(t):null;
   return (t.title+" "+t.shortTitle+" "+t.guideFile+" "+(stObj?(stObj.hook+" "+(stObj.subtitle||"")+" "+(stObj.tag||"")):"")).toLowerCase().includes(qq);
  });
  const admin=hasContentAccess();
  $("#blogGrid").innerHTML=ts.length?ts.map(t=>{const c=courseById(t.course)||{id:"extra",code:"",name:"",type:"theory"};const s=window.getBlogStory?window.getBlogStory(t):null;const isSample=isFreeSampleTopic(t.id);const canRead=admin||isSample;const badgeCls=t.phase==="Mid"?"cd-badge-theory":(t.phase==="Final"?"cd-badge-final":"cd-badge-lab");const badgeTxt=t.phase==="Mid"?"Mid Term":(t.phase==="Final"?"Final Term":"Lab");const mins=readMins(t);const btnTxt=canRead?"আর্টিকেল পড়ো":"🔒 Locked";return `<article class="bt-course-card blog-card ${phaseCls(t.phase)}" tabindex="0" role="button" aria-label="Read ${esc(t.shortTitle)}" onclick="openBlogPost('${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openBlogPost('${t.id}')}">${renderCourseCover(c,{showBadge:true,badgeCls,badgeTxt,topTag:!admin&&isSample?"Free Sample":(s&&s.tag?s.tag:"Semester 5"),coverTitle:t.shortTitle,bottomTag:`${mins} min read`})}<div class="bt-course-body blog-body"><h4>${esc(t.shortTitle)}</h4>${s&&s.subtitle?`<p class="blog-card-sub">${fmtBlog(s.subtitle)}</p>`:``}<p class="blog-ex">${fmtBlog(s?s.hook:(t.objective||"").slice(0,120))}</p><p class="ph-course-meta">${esc(c.code)} · ${mins} min read</p><button type="button" class="ph-btn-primary bt-card-btn">${btnTxt}</button></div></article>`}).join(""):`<div class="card"><p class="mut" style="margin:0">এই ফিল্টারে কোনো ব্লগ আর্টিকেল পাওয়া যায়নি।</p></div>`;
  renderMath($("#blogGrid"));
 };
 renderBlog();
 const bk=$("#blogBackSubj"); if(bk)bk.onclick=()=>{state.blogCourse="";state.blogPhase="";state.blogQ="";navigate("blog");};
 const bc=$("#blogCourse"); if(bc)bc.onchange=()=>{state.blogCourse=bc.value;state.blogPhase="";if(bc.value)navigate("blog",bc.value);else navigate("blog");};
 $$("[data-bph]").forEach(b=>b.onclick=()=>{state.blogPhase=b.dataset.bph||"";vBlog();});
 const bs=$("#blogSearch"); if(bs)bs.addEventListener("input",()=>{state.blogQ=bs.value;if(!state.blogCourse&&!state.blogQ.trim()){vBlog();return;}renderBlog();});
}
function vBlogPost(){
 const t=DATA.topics.find(x=>x.id===state.arg); if(!t){navigate("blog");return}
 if(!isFreeSampleTopic(t.id)&&!hasContentAccess()){if(!isAuthReady()){renderAuthCheckingView();return;}renderAdminLockedView(t.shortTitle,"blog");return;}
 const c=courseById(t.course);
 const s=window.getBlogStory?window.getBlogStory(t):null;
 const isBm=!!bookmarks()[t.id];
 const curSt=(topicStatus()[t.id]||{}).status||"Not Started";
 const isDone=["Practiced","Revised"].includes(curSt);
 const cTopics=topicsOf(t.course);
 const idx=cTopics.findIndex(x=>x.id===t.id);
 const prevT=idx>0?cTopics[idx-1]:null;
 const nextT=idx>=0&&idx<cTopics.length-1?cTopics[idx+1]:null;
 const bnNum=n=>String(n).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
 let secNo=0;
 const nextSec=()=>bnNum(++secNo)+".";
 const renderSec=sec=>{if(!sec)return "";let out=`<h3>${esc(sec.heading)}</h3>`,inUl=false;for(const b of (sec.blocks||[])){if(b.t==="li"){if(!inUl){out+="<ul>";inUl=true;}out+=`<li>${b.h}</li>`;}else{if(inUl){out+="</ul>";inUl=false;}out+=b.t==="pre"?`<pre>${b.h}</pre>`:b.t==="table"?`<div class="scrollx">${b.h}</div>`:`<p>${b.h}</p>`;}}if(inUl)out+="</ul>";return out;};

 const enr=(s&&window.BLOG_STORY_ENRICH&&window.BLOG_STORY_ENRICH[s.id])||null;
 const chPack=(s&&window.BLOG_STORY_CHAPTERS&&window.BLOG_STORY_CHAPTERS[s.id])||null;
 const tocItems=[];
 if(chPack&&chPack.chapters&&chPack.chapters.length){
  tocItems.push(["sec-chapters","গল্পে গল্পে টপিক"]);
  if(chPack.fullRecap)tocItems.push(["sec-full-recap","পুরো Recap"]);
  if(chPack.atAGlance)tocItems.push(["sec-glance","একনজরে"]);
 }else{
  if(s&&((s.dialogue&&s.dialogue.length)||s.story))tocItems.push(["sec-convo","গল্প ও সংলাপ"]);
  if(enr&&enr.mentalModel)tocItems.push(["sec-model","বাস্তব ছবি"]);
  if(enr&&enr.miniExample)tocItems.push(["sec-mini","মিনি উদাহরণ"]);
  if(enr&&enr.checks&&enr.checks.length)tocItems.push(["sec-checks","নিজেকে যাচাই"]);
  if(s&&s.recap)tocItems.push(["sec-recap","সারসংক্ষেপ"]);
 }

 const coverMeta=(typeof COURSE_COVER_META!=="undefined"&&COURSE_COVER_META[c.id])||{theme:"oop",icon:""};
 const isAdm=hasContentAccess();
 let html=`<article class="blog-article-wrap"><section class="blog-hero-banner cd-cover--${coverMeta.theme}">
  ${typeof COVER_MESH_BG!=="undefined"?COVER_MESH_BG:""}
  <div class="blog-hb-inner">
   <div class="blog-hb-top">
    <button type="button" class="blog-hb-back" onclick="navigate('blog')">← সব ব্লগ</button>
    <div class="blog-hb-acts">
     ${(isAdm||isFreeSampleTopic(t.id))?`<button type="button" class="blog-hb-btn" onclick="openTopic('${t.id}')">টপিক ভিউ</button>`:``}
     <button type="button" class="blog-hb-btn${isBm?' is-saved':''}" onclick="toggleBookmark('${t.id}')">${isBm?'✓ বুকমার্কড':'🔖 বুকমার্ক'}</button>
    </div>
   </div>
   <div class="blog-hb-body">
    <div class="blog-hb-text">
     <div class="blog-hb-meta">
      <span class="blog-hb-code">${esc(c.code)}</span>
      <span class="blog-hb-sep" aria-hidden="true">·</span>
      <span>${esc(t.phase)}</span>
      ${idx>=0?`<span class="blog-hb-sep" aria-hidden="true">·</span><span>Lesson ${idx+1}/${cTopics.length}</span>`:``}
      <span class="blog-hb-sep" aria-hidden="true">·</span>
      <span>${readMins(t)} min read</span>
      ${isDone?`<span class="blog-hb-sep" aria-hidden="true">·</span><span class="blog-hb-done">✓ Done</span>`:``}
     </div>
     <h1 class="blog-hb-title">${esc(t.title)}</h1>
     ${s&&s.subtitle?`<p class="blog-hb-sub">${fmtBlog(s.subtitle)}</p>`:``}
     <div class="blog-hb-credit">Curated by ${esc(window.STUDY_HUB_CREDIT||"Failtush")}</div>
    </div>
    ${coverMeta.icon?`<div class="blog-hb-icon" aria-hidden="true">${coverMeta.icon}</div>`:``}
   </div>
  </div>
 </section>${tocItems.length?`<nav class="blog-toc-bar" aria-label="Jump to section">${tocItems.map(([id,lbl])=>`<button type="button" class="blog-toc-pill" data-blog-jump="${id}">${esc(lbl)}</button>`).join("")}</nav>`:``}`;

 if(s){
  // 1. Roadmap ("এই পর্বে যা শিখবে")
  if(s.roadmap&&s.roadmap.length){
   html+=`<section class="card blog-roadmap mt"><h2 class="blog-sec-h">এই পর্বে যা শিখবে</h2><ul class="blog-roadmap-list">${s.roadmap.map(r=>`<li><span class="rm-chk" aria-hidden="true">✓</span><span>${fmtBlog(r)}</span></li>`).join("")}</ul></section>`;
  }

  const enNameMap={"হুসাইন":"Hussain","আব্দুল্লাহ":"Abdullah","রাশেদ":"Rashed","শাহাদাত":"Shahadat","জালাল স্যার":"Jalal Sir","বিপুল স্যার":"Bipul Sir","রাফা ম্যাম":"Rafa Ma'am","মাহজাবিন ম্যাম":"Mahjabin Ma'am","শাম্মী ম্যাম":"Shammi Ma'am","মাহদী স্যার":"Mahdi Sir","মুগ্ধ স্যার":"Mugdho Sir"};
  const toEnSp=sp=>enNameMap[String(sp||"").trim()]||String(sp||"Member").trim();
  const themeCls={oop:"oop",oopLab:"oop",cad:"cad",eee:"eee",eeeLab:"eee",stat:"stat",dbms:"dbms",dbmsLab:"dbms"}[c.id]||"oop";
  const renderDlgMsg=(d,i)=>{
   const cls=speakerClass(d.speaker);
   const spEn=toEnSp(d.speaker);
   const isExplain=cls==="sp-failtush";
   return `<article class="dlg-item${isExplain?" is-explain":""}" data-dlg-step="${i}" data-sp="${esc(spEn)}"><div class="dlg-meta"><span class="dlg-name ${cls}-nm">${esc(spEn)}</span></div><div class="dlg-body">${fmtBlog(d.text)}</div></article>`;
  };

  if(chPack&&chPack.chapters&&chPack.chapters.length){
   html+=`<section id="sec-chapters" class="blog-ch-wrap mt">`;
   if(chPack.storyTitle){
    html+=`<div class="blog-ch-banner"><span class="blog-ch-kicker">গল্পে ও সংলাপে পুরো অধ্যায়</span><h2 class="blog-ch-main-title">${esc(chPack.storyTitle)}</h2></div>`;
   }
   html+=chPack.chapters.map((ch,ci)=>{
    let storyBody="";
    if(Array.isArray(ch.dialogue)&&ch.dialogue.length){
     const chScenes=ch.dialogue.filter(d=>d.speaker==="Narrator");
     const chRows=ch.dialogue.filter(d=>d.speaker!=="Narrator");
     const chSceneHtml=chScenes.length?`<div class="dlg-scene">${chScenes.map(d=>fmtBlog(d.text)).join(" ")}</div>`:"";
     storyBody=`<div class="dlg-canvas blog-ch-dlg-canvas">${chSceneHtml}<div class="blog-dialogue">${chRows.map(renderDlgMsg).join("")}</div></div>`;
    }else if(ch.storyLead){
     storyBody=`<p class="blog-ch-lead">${fmtBlog(ch.storyLead)}</p>`;
    }
    return `<article class="card blog-ch-card">
    <div class="blog-ch-story blog-dialogue-card dlg-theme-${themeCls}">
     <div class="blog-ch-story-head">
      <span class="blog-ch-part">${esc(ch.part||("পর্ব "+bnNum(ci+1)))}</span>
      <span class="blog-ch-dlg-tag">Classroom Conversation</span>
     </div>
     ${storyBody}
    </div>
    <div class="blog-ch-concept">
     <h3 class="blog-ch-topic">${fmtBlog(ch.topicTitle)}</h3>
     <p class="blog-ch-exp">${fmtBlog(ch.explanation)}</p>
     ${ch.bullets&&ch.bullets.length?`<ul class="blog-ch-bullets">${ch.bullets.map(b=>`<li>${fmtBlog(b)}</li>`).join("")}</ul>`:""}
     ${ch.code?rnRenderCodeBlock(ch.code,ch.lang||"java"):""}
     ${ch.output?`<div class="rn-output-box"><div class="rn-output-lbl">Output</div><pre class="rn-output-pre">${esc(ch.output)}</pre></div>`:""}
    </div>
   </article>`;
   }).join("");
   html+=`</section>`;
   if(chPack.fullRecap){
    html+=`<section id="sec-full-recap" class="card blog-full-recap mt"><div class="blog-ch-kicker">পুরো Recap</div><h2 class="blog-sec-h" style="margin-top:.2rem">গল্প + কনসেপ্ট একসাথে ঝালাই</h2><p class="blog-ch-exp" style="margin:0">${fmtBlog(chPack.fullRecap)}</p></section>`;
   }
   if(chPack.atAGlance&&chPack.atAGlance.points&&chPack.atAGlance.points.length){
    html+=`<section id="sec-glance" class="card blog-glance-card mt"><div class="blog-glance-kicker">একনজরে · Exam-Night Sheet</div><h2 class="blog-sec-h" style="margin-top:.2rem">${esc(chPack.atAGlance.title||"একনজরে গুরুত্বপূর্ণ পয়েন্ট")}</h2><ul class="blog-glance-list">${chPack.atAGlance.points.map(p=>`<li>${fmtBlog(p)}</li>`).join("")}</ul></section>`;
   }
  }else{
   // 2. Story Dialogue — Clean Classroom Conversation Card (v146: Hind Siliguri, no avatars/borders, inline takeaway)
   if(s.dialogue&&s.dialogue.length){
    const sceneTag={oop:"Code Review",oopLab:"Lab Debug",cad:"Architecture Class",eee:"Circuit Lab",eeeLab:"Circuit Lab",stat:"Data Room",dbms:"Query Room",dbmsLab:"Query Room"}[c.id]||"Classroom";
    const sceneRows=s.dialogue.filter(d=>d.speaker==="Narrator");
    const sceneHtml=sceneRows.length?`<div class="dlg-scene">${sceneRows.map(d=>fmtBlog(d.text)).join(" ")}</div>`:"";
    const rows=s.dialogue.filter(d=>d.speaker!=="Narrator");
    const verdictIdx=rows.findIndex(d=>speakerClass(d.speaker)==="sp-pritom");
    const verdictRow=verdictIdx>=0?rows[verdictIdx]:null;
    const baseConvo=verdictIdx>=0?rows.filter((_,i)=>i!==verdictIdx):rows;
    const convoRows=(enr&&Array.isArray(enr.extraDialogue)&&enr.extraDialogue.length)?baseConvo.concat(enr.extraDialogue):baseConvo;
    const renderMsg=renderDlgMsg;
    const takeawayHtml=verdictRow
     ?`<div class="dlg-takeaway-wrap"><aside class="dlg-takeaway" data-dlg-step="${convoRows.length}"><div class="dlg-takeaway-title">মনে রাখবে</div><div class="dlg-takeaway-body">${fmtBlog(verdictRow.text)}</div></aside><p class="dlg-footnote">কাল্পনিক সংলাপ, বোঝানোর জন্য।</p></div>`
     :`<div class="dlg-takeaway-wrap"><p class="dlg-footnote">কাল্পনিক সংলাপ, বোঝানোর জন্য।</p></div>`;
    html+=`<div id="sec-convo" class="blog-dialogue-wrap mt" data-dlg-card><section class="card blog-dialogue-card dlg-theme-${themeCls}"><header class="dlg-win-bar"><div class="dlg-win-titles"><h2 class="dlg-win-title">${nextSec()} ${sceneTag}: Classroom Conversation</h2><span class="dlg-win-sub">CSE-66 Friends</span></div>${verdictRow?`<div class="dlg-win-acts"><button type="button" class="dlg-tldr-btn" data-dlg-tldr aria-pressed="false">শুধু মনে রাখবে</button></div>`:""}</header><div class="dlg-canvas">${sceneHtml}<div class="blog-dialogue">${convoRows.map(renderMsg).join("")}</div></div>${takeawayHtml}</section></div>`;
   }else if(s.story){
    html+=`<div id="sec-convo" class="firstbox mt"><h2 class="blog-sec-h">${nextSec()} বাস্তব গল্প</h2><p style="font-size:1.05rem;line-height:1.8">${fmtBlog(s.story)}</p>${s.insight?`<div class="blog-insight"><strong>মূল কথা:</strong> ${fmtBlog(s.insight)}</div>`:""}</div>`;
   }

   // 2b. Visual Diagram + Deep Learning Enrichments (Mental Model, Carbon Code Card, Checks)
   const visObj=(enr&&enr.visual)||(window.BLOG_STORY_VISUALS&&window.BLOG_STORY_VISUALS[s.id])||null;
   const hlMiniCode=raw=>String(raw||"").split("\n").map((ln,li)=>{
    let sLn=esc(ln);
    let cm="";
    const ci=sLn.indexOf("//");
    if(ci>=0){cm=`<span class="tok-cm">${sLn.slice(ci)}</span>`;sLn=sLn.slice(0,ci);}
    sLn=sLn
     .replace(/('[^']*'|"[^"]*")/g,'<span class="tok-str">$1</span>')
     .replace(/\b(SELECT|FROM|WHERE|INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL JOIN|ON|GROUP BY|HAVING|ORDER BY|NULL|new|class|void|int|double|if|else|return|try|catch|public|static|javac|java|Cycle|Circuit|Given|Table|Fix|Output|Comparator|Practical|Summing)\b/g,'<span class="tok-kw">$1</span>')
     .replace(/\b(\d+(?:\.\d+)?(?:\s?(?:V|mA|µA|kΩ|Ω|ms|kHz|GHz|%))?)\b/g,'<span class="tok-num">$1</span>')
     .replace(/(--&gt;|-&gt;|=&gt;|→|≈|≥|≤)/g,'<span class="tok-op">$1</span>');
    return `<div class="blog-code-ln"><span class="blog-code-no">${li+1}</span><span class="blog-code-tx">${sLn}${cm}</span></div>`;
   }).join("");
   if(enr&&enr.mentalModel){
    html+=`<section id="sec-model" class="card blog-model-card mt"><div class="blog-enr-kicker">${nextSec()} বাস্তব জীবনের ছবি · Mental Model</div><h3 class="blog-enr-title">${esc(enr.mentalModel.title)}</h3><p class="blog-enr-body">${fmtBlog(enr.mentalModel.text)}</p>${visObj?`<figure class="blog-visual-fig"><img src="${esc(visObj.src)}" alt="${esc(visObj.caption||enr.mentalModel.title)}" loading="lazy"><figcaption>${esc(visObj.caption||enr.mentalModel.title)}</figcaption></figure>`:``}${enr.mentalModel.cue?`<div class="blog-model-cue">${esc(enr.mentalModel.cue)}</div>`:``}</section>`;
   }else if(visObj){
    html+=`<section id="sec-model" class="card blog-model-card mt"><div class="blog-enr-kicker">${nextSec()} ভিজ্যুয়াল ডায়াগ্রাম · Visual Concept</div><figure class="blog-visual-fig"><img src="${esc(visObj.src)}" alt="${esc(visObj.caption||s.tag)}" loading="lazy"><figcaption>${esc(visObj.caption||s.tag)}</figcaption></figure></section>`;
   }
   if(enr&&enr.miniExample){
    const rawCodeAttr=esc(enr.miniExample.code).replace(/"/g,"&quot;");
    html+=`<section id="sec-mini" class="card blog-mini-card mt"><div class="blog-enr-kicker">${nextSec()} মিনি ড্রাই-রান · চোখে দেখা উদাহরণ</div><h3 class="blog-enr-title">${esc(enr.miniExample.title)}</h3><div class="blog-code-win"><div class="blog-code-bar"><div class="blog-code-dots" aria-hidden="true"><span></span><span></span><span></span></div><span class="blog-code-lang">${esc(enr.miniExample.lang||"Trace · Example")}</span><button type="button" class="blog-code-copy" data-copy-mini="${rawCodeAttr}">Copy</button></div><div class="blog-code-body">${hlMiniCode(enr.miniExample.code)}</div></div>${enr.miniExample.explain?`<p class="blog-mini-exp">${fmtBlog(enr.miniExample.explain)}</p>`:``}</section>`;
   }
   if(enr&&Array.isArray(enr.checks)&&enr.checks.length){
    html+=`<section id="sec-checks" class="card blog-checks-card mt"><div class="blog-enr-kicker">${nextSec()} নিজেকে যাচাই করো · Tap to Reveal</div><div class="blog-checks-list">${enr.checks.map((ck,ci)=>`<details class="blog-check-item"><summary class="blog-check-q"><span class="blog-check-num">Q${ci+1}</span><span class="blog-check-qt">${fmtBlog(ck.q)}</span><span class="blog-check-chev" aria-hidden="true">▾</span></summary><div class="blog-check-a">${fmtBlog(ck.a)}</div></details>`).join("")}</div></section>`;
   }

   // 3. Quick Recap ("এক নজরে সারসংক্ষেপ") — keeps Blog clean & story-first
   if(Array.isArray(s.recap)&&s.recap.length){
    html+=`<section id="sec-recap" class="objbox mt"><span class="lab">${nextSec()} এক নজরে সারসংক্ষেপ</span><ul class="blog-recap-list">${s.recap.map(r=>`<li>${fmtBlog(r)}</li>`).join("")}</ul></section>`;
   }else if(s.recap){
    html+=`<div id="sec-recap" class="objbox mt"><span class="lab">${nextSec()} এক নজরে সারসংক্ষেপ</span><p style="font-weight:600;margin:.3rem 0 0">${fmtBlog(s.recap)}</p></div>`;
   }
  }
 }

 html+=`<section class="card blog-notes-cta mt"><div class="blog-notes-cta-t"><strong>ডায়াগ্রাম, তুলনা টেবিল, কোড ও Exam Q&amp;A</strong><p>এই টপিকের সম্পূর্ণ ভিজ্যুয়াল ডায়াগ্রাম, কোড উদাহরণ, কুইজ এবং পরীক্ষার উত্তর Lecture Notes-এ গুছিয়ে দেওয়া আছে।</p></div><button type="button" class="ph-btn-primary" onclick="openTopic('${t.id}')">Lecture Notes দেখো →</button></section>`;

 html+=`<div class="blog-foot-bar mt"><button type="button" class="blog-done-btn${isDone?" is-done":""}" data-blog-done="${t.id}">${isDone?"✓ Lesson Completed":"✓ Mark Lesson Complete"}</button><div class="blog-foot-nav">${prevT?`<button type="button" onclick="openBlogPost('${prevT.id}')">← আগের পর্ব</button>`:""}<button type="button" class="btn-p" onclick="startTopicPractice('${t.id}')">প্র্যাকটিস করো →</button>${nextT?`<button type="button" class="btn-outline" onclick="openBlogPost('${nextT.id}')">পরের পর্ব →</button>`:""}</div></div></article>`;
 $("#app").innerHTML=html;

 // Copy Mini Code button
 $$("#app [data-copy-mini]").forEach(btn=>btn.addEventListener("click",()=>{
  const raw=btn.getAttribute("data-copy-mini")||"";
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(raw).then(()=>{btn.textContent="✓ Copied";toast("কোড কপি হয়েছে!");setTimeout(()=>btn.textContent="Copy",1600);}).catch(()=>{});}
 }));
 // Quick Jump smooth scroll
 $$("#app [data-blog-jump]").forEach(btn=>btn.addEventListener("click",()=>{
  const target=document.getElementById(btn.dataset.blogJump);
  if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
 }));
 // Mark Lesson Complete toggle
 $$("#app [data-blog-done]").forEach(btn=>btn.addEventListener("click",()=>{
  if(!requireLogin("track lesson progress"))return;
  const tid=btn.dataset.blogDone;
  const nowDone=!btn.classList.contains("is-done");
  setTopicStatus(tid,{status:nowDone?"Revised":"In Progress"});
  btn.classList.toggle("is-done",nowDone);
  btn.textContent=nowDone?"✓ Lesson Completed":"✓ Mark Lesson Complete";
  toast(nowDone?"লেসনটি সম্পন্ন হিসেবে সেভ করা হয়েছে!":"লেসনটি পুনরায় পড়ার তালিকায় রাখা হয়েছে।");
 }));

 $$("#app [data-dlg-tldr]").forEach(btn=>btn.addEventListener("click",()=>{
  const card=btn.closest("[data-dlg-card]"); if(!card)return;
  const on=card.classList.toggle("is-tldr");
  btn.setAttribute("aria-pressed",on?"true":"false");
  btn.textContent=on?"পুরো সংলাপ দেখো":"শুধু মনে রাখবে";
 }));
 $$("#app [data-dlg-play]").forEach(btn=>btn.addEventListener("click",()=>{
  const card=btn.closest("[data-dlg-card]"); if(!card)return;
  if(card._dlgTimer){clearTimeout(card._dlgTimer);card._dlgTimer=null;}
  card.classList.remove("is-tldr");
  const tldr=card.querySelector("[data-dlg-tldr]");
  if(tldr){tldr.setAttribute("aria-pressed","false");tldr.textContent="শুধু মনে রাখবে";}
  const steps=$$("[data-dlg-step]",card);
  const typing=card.querySelector("[data-dlg-typing]");
  const tyName=card.querySelector("[data-dlg-ty-name]");
  steps.forEach(el=>{el.classList.add("dlg-hidden");el.classList.remove("dlg-pop");});
  btn.textContent="Playing…"; btn.disabled=true;
  let i=0;
  const next=()=>{
   if(i>=steps.length){
    if(typing)typing.classList.add("hide");
    btn.textContent="↻ Replay"; btn.disabled=false;
    return;
   }
   const el=steps[i];
   const sp=el.dataset.sp||"Someone";
   if(typing&&tyName){tyName.textContent=`${sp} is speaking`;typing.classList.remove("hide");}
   card._dlgTimer=setTimeout(()=>{
    if(typing)typing.classList.add("hide");
    el.classList.remove("dlg-hidden");
    el.classList.add("dlg-pop");
    i++;
    card._dlgTimer=setTimeout(next,420);
   },650);
  };
  next();
 }));
 bindBlogQuizAndCopy($("#app"));
 renderMath($("#app"));
}
function renderBlogCode(raw,cid){
 const txt=String(raw||"").replace(/\r\n/g,"\n").replace(/^\n+|\n+$/g,"");
 const clsM=txt.match(/\b(?:class|interface)\s+([A-Z][A-Za-z0-9_]*)/);
 const isSql=/\b(SELECT|INSERT|UPDATE|DELETE|CREATE TABLE|ROLLBACK|TRUNCATE|GROUP BY)\b/i.test(txt);
 const isJava=(cid==="oop"||cid==="oopLab"||/\b(public|private|static|void|System\.out|new\s+[A-Z])\b/.test(txt));
 const lang=isJava?"Java":isSql?"SQL":cid==="cad"?"CAD Trace":(cid==="eee"||cid==="eeeLab")?"Circuit Math":cid==="stat"?"Stats Trace":"Example";
 const fname=clsM?`${clsM[1]}.java`:isJava?"Main.java":isSql?"query.sql":cid==="cad"?"trace.rtl":(cid==="eee"||cid==="eeeLab")?"circuit-steps.txt":cid==="stat"?"solution.txt":"example.txt";
 const kwRe=/\b(public|private|protected|class|interface|extends|implements|static|final|void|new|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|throws|synchronized|abstract|super|this|import|package|int|double|float|long|boolean|char|byte|true|false|null|SELECT|FROM|WHERE|GROUP|BY|HAVING|ORDER|JOIN|INNER|LEFT|RIGHT|ON|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|BEGIN|COMMIT|ROLLBACK|TRUNCATE|NULL|IS|NOT|AND|OR|AS|COUNT|SUM|AVG|MAX|MIN)\b/;
 const tyRe=/\b(String|System|Scanner|ArrayList|HashMap|HashSet|Integer|Double|Object|Thread|Runnable|Exception|ArithmeticException|NullPointerException|FileWriter|BufferedReader|ResultSet|Connection|Statement|PreparedStatement|ActionListener|Math|Arrays|StringBuilder)\b/;
 const hlSeg=seg=>{
  const tokRe=/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:public|private|protected|class|interface|extends|implements|static|final|void|new|return|if|else|for|while|do|switch|case|break|continue|try|catch|finally|throw|throws|synchronized|abstract|super|this|import|package|int|double|float|long|boolean|char|byte|true|false|null|SELECT|FROM|WHERE|GROUP|BY|HAVING|ORDER|JOIN|INNER|LEFT|RIGHT|ON|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|BEGIN|COMMIT|ROLLBACK|TRUNCATE|NULL|IS|NOT|AND|OR|AS|COUNT|SUM|AVG|MAX|MIN)\b|\b(?:String|System|Scanner|ArrayList|HashMap|HashSet|Integer|Double|Object|Thread|Runnable|Exception|ArithmeticException|NullPointerException|FileWriter|BufferedReader|ResultSet|Connection|Statement|PreparedStatement|ActionListener|Math|Arrays|StringBuilder)\b|\b\d+(?:\.\d+)?\b|->|<-|=>|→|←)/g;
  let out="",last=0,m;
  while((m=tokRe.exec(seg))!==null){
   if(m.index>last)out+=esc(seg.slice(last,m.index));
   const v=m[0];
   const cName=(v[0]==='"'||v[0]==="'")?"bc-str":(/^(->|<-|=>|→|←)$/.test(v))?"bc-op":(/^\d/.test(v))?"bc-num":tyRe.test(v)?"bc-ty":kwRe.test(v)?"bc-kw":"";
   out+=cName?`<span class="${cName}">${esc(v)}</span>`:esc(v);
   last=m.index+v.length;
  }
  if(last<seg.length)out+=esc(seg.slice(last));
  return out;
 };
 const hlLine=line=>{
  let inQ=null,cmIdx=-1;
  for(let i=0;i<line.length;i++){
   const ch=line[i];
   if(inQ){if(ch==="\\"){i++;continue;}if(ch===inQ)inQ=null;continue;}
   if(ch==='"'||ch==="'"){inQ=ch;continue;}
   if((ch==="/"&&line[i+1]==="/")||(isSql&&ch==="-"&&line[i+1]==="-")){cmIdx=i;break;}
  }
  if(cmIdx>=0){
   const pre=line.slice(0,cmIdx), cm=line.slice(cmIdx);
   const isStep=/^(\/\/|--)?\s*(ধাপ|Output|Result|চূড়ান্ত|Step|Cycle)/i.test(cm);
   return `${hlSeg(pre)}<span class="${isStep?"bc-cm bc-cm-step":"bc-cm"}">${esc(cm)}</span>`;
  }
  return hlSeg(line);
 };
 const lines=txt.split("\n");
 const rowsHtml=lines.map((ln,i)=>{
  const isStepLn=/^\s*(\/\/|--)?\s*(ধাপ|Output|Result|চূড়ান্ত|=>)/i.test(ln);
  return `<div class="bc-line${isStepLn?" bc-step-line":""}"><span class="bc-ln" aria-hidden="true">${i+1}</span><span class="bc-tx">${ln.length?hlLine(ln):" "}</span></div>`;
 }).join("");
 return `<div class="blog-code-win" data-bc-win><div class="bc-bar"><div class="bc-bar-l"><span class="bc-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="bc-file">${esc(fname)}</span><span class="bc-lang">${esc(lang)}</span></div><button type="button" class="bc-copy" data-bc-copy data-raw="${esc(encodeURIComponent(txt))}">Copy</button></div><div class="bc-body" role="region" aria-label="${esc(fname)}">${rowsHtml}</div></div>`;
}
function buildBlogQuiz(topic,story){
 const out=[], seen=new Set();
 const norm=x=>String(x||"").toLowerCase().replace(/\s+/g," ").trim();
 const add=item=>{
  if(!item||!item.q||!Array.isArray(item.options)||item.options.length<2)return;
  const k=norm(item.q); if(seen.has(k))return;
  seen.add(k); out.push(item);
 };
 if(story&&Array.isArray(story.quiz))story.quiz.forEach(add);
 const pool=(DATA.questions||[]).filter(q=>q&&q.course===topic.course&&Array.isArray(q.opts)&&q.opts.length>=2&&typeof q.ans==="number"&&q.ans>=0&&q.ans<q.opts.length);
 const kws=norm(`${topic.title} ${topic.shortTitle} ${story&&story.tag||""}`).split(/[^a-z0-9]+/).filter(w=>w.length>2);
 const scoreQ=q=>{
  let sc=0;
  if(q.phase&&topic.phase&&q.phase===topic.phase)sc+=3;
  const qt=norm(`${q.topic||""} ${q.q||""}`);
  for(const w of kws)if(qt.includes(w))sc+=2;
  return sc;
 };
 const ranked=pool.map((q,i)=>({q,sc:scoreQ(q),i})).sort((a,b)=>b.sc-a.sc||a.i-b.i);
 for(const {q} of ranked){
  if(out.length>=10)break;
  add({q:q.q,options:q.opts,answer:q.ans,explain:q.exp||q.answer||""});
 }
 return out.slice(0,10);
}
function bindBlogQuizAndCopy(root){
 if(!root)return;
 $$("[data-bc-copy]",root).forEach(btn=>btn.addEventListener("click",()=>{
  const raw=decodeURIComponent(btn.dataset.raw||"");
  const done=()=>{btn.textContent="✓ Copied";btn.classList.add("is-ok");setTimeout(()=>{btn.textContent="Copy";btn.classList.remove("is-ok");},1500);};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(raw).then(done).catch(()=>{});}
  else{const ta=document.createElement("textarea");ta.value=raw;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(e){}ta.remove();done();}
 }));
 $$("[data-bq-wrap]",root).forEach(wrap=>{
  const items=$$(".blog-quiz-item",wrap);
  const segs=$$("[data-bq-jump]",wrap);
  const total=items.length||1;
  const scoreEl=wrap.querySelector("[data-bq-score]");
  const stepEl=wrap.querySelector("[data-bq-step]");
  const midEl=wrap.querySelector("[data-bq-mid]");
  const prevBtn=wrap.querySelector("[data-bq-prev]");
  const nextBtn=wrap.querySelector("[data-bq-next]");
  const navBar=wrap.querySelector("[data-bq-nav]");
  const sumBox=wrap.querySelector("[data-bq-summary]");
  const sumPct=wrap.querySelector("[data-bq-sum-pct]");
  const sumTitle=wrap.querySelector("[data-bq-sum-title]");
  const sumSub=wrap.querySelector("[data-bq-sum-sub]");
  const reviewBtn=wrap.querySelector("[data-bq-review]");
  const resetBtn=wrap.querySelector("[data-bq-reset]");
  let cur=0, autoTimer=null;
  const clearAuto=()=>{if(autoTimer){clearTimeout(autoTimer);autoTimer=null;}};
  const updateMeta=()=>{
   const answered=items.filter(x=>x.dataset.picked!==undefined).length;
   const right=items.filter(x=>x.dataset.correct==="1").length;
   if(scoreEl){
    scoreEl.textContent=`Score: ${right} / ${total}`;
    scoreEl.classList.toggle("is-perfect",answered===total&&right===total);
   }
   segs.forEach((sg,i)=>{
    sg.classList.toggle("is-cur",i===cur&&sumBox.classList.contains("hide"));
    sg.classList.toggle("is-ok",items[i]?.dataset.correct==="1");
    sg.classList.toggle("is-no",items[i]?.dataset.correct==="0");
   });
  };
  const showStep=idx=>{
   clearAuto();
   cur=Math.max(0,Math.min(total-1,idx));
   if(sumBox)sumBox.classList.add("hide");
   if(navBar)navBar.classList.remove("hide");
   items.forEach((el,i)=>el.classList.toggle("hide",i!==cur));
   if(stepEl)stepEl.textContent=`Q ${cur+1} / ${total}`;
   if(midEl)midEl.textContent=`${cur+1} of ${total}`;
   if(prevBtn)prevBtn.disabled=cur===0;
   if(nextBtn)nextBtn.textContent=cur===total-1?"Finish →":"Next →";
   updateMeta();
  };
  const showSummary=()=>{
   clearAuto();
   items.forEach(el=>el.classList.add("hide"));
   if(navBar)navBar.classList.add("hide");
   if(sumBox)sumBox.classList.remove("hide");
   const right=items.filter(x=>x.dataset.correct==="1").length;
   const pct=Math.round((right/total)*100);
   if(sumPct)sumPct.textContent=`${pct}%`;
   if(sumTitle)sumTitle.textContent=pct>=80?"দারুণ পারফরম্যান্স!":pct>=50?"ভালো করেছো, আরেকটু প্র্যাকটিস করো!":"আরেকবার রিভিশন দিয়ে ট্রাই করো!";
   if(sumSub)sumSub.textContent=`তুমি ${total}টা প্রশ্নের মধ্যে ${right}টা সঠিক উত্তর দিয়েছো।`;
   if(stepEl)stepEl.textContent="Done";
   updateMeta();
  };
  items.forEach((box,qi)=>{
   const ans=+box.dataset.ans;
   const exp=box.querySelector("[data-bq-exp]");
   const hd=box.querySelector("[data-bq-hd]");
   $$(".bq-opt",box).forEach(btn=>btn.addEventListener("click",()=>{
    const firstTime=box.dataset.picked===undefined;
    const chosen=+btn.dataset.bqo;
    const ok=chosen===ans;
    box.dataset.picked=String(chosen);
    box.dataset.correct=ok?"1":"0";
    box.classList.add("is-answered");
    $$(".bq-opt",box).forEach(b=>{
     const idx=+b.dataset.bqo;
     const mk=b.querySelector(".bq-mark");
     b.classList.remove("is-right","is-wrong","is-dim");
     if(idx===ans){b.classList.add("is-right");if(mk)mk.textContent="✓";}
     else if(idx===chosen){b.classList.add("is-wrong");if(mk)mk.textContent="✗";}
     else{b.classList.add("is-dim");if(mk)mk.textContent="";}
    });
    if(exp){
     exp.classList.remove("hide");
     exp.classList.toggle("exp-ok",ok);
     exp.classList.toggle("exp-no",!ok);
     if(hd)hd.textContent=ok?"একদম সঠিক! (Correct)":"একটু ভুল হয়েছে — আসল কারণ:";
    }
    updateMeta();
    if(firstTime){
     clearAuto();
     autoTimer=setTimeout(()=>{
      if(cur===qi){
       if(qi<total-1)showStep(qi+1);
       else showSummary();
      }
     },900);
    }
   }));
  });
  if(prevBtn)prevBtn.addEventListener("click",()=>showStep(cur-1));
  if(nextBtn)nextBtn.addEventListener("click",()=>{if(cur<total-1)showStep(cur+1);else showSummary();});
  segs.forEach(sg=>sg.addEventListener("click",()=>showStep(+sg.dataset.bqJump)));
  if(reviewBtn)reviewBtn.addEventListener("click",()=>showStep(0));
  if(resetBtn)resetBtn.addEventListener("click",()=>{
   clearAuto();
   items.forEach(box=>{
    delete box.dataset.picked; delete box.dataset.correct;
    box.classList.remove("is-answered");
    $$(".bq-opt",box).forEach(b=>{
     b.classList.remove("is-right","is-wrong","is-dim");
     const mk=b.querySelector(".bq-mark"); if(mk)mk.textContent="";
    });
    const exp=box.querySelector("[data-bq-exp]");
    if(exp){exp.classList.add("hide");exp.classList.remove("exp-ok","exp-no");}
   });
   showStep(0);
  });
  showStep(0);
 });
}

// ---------- HOMEWORK ----------
// HW tasks are taken from each guide's own "What to study first" bullet +
// closed-book prompt (labelled as such). No due dates are invented; the only
// original assignment file found locally is Statistics Assignment-1 (PDF).
// Master Report §5 checkpoints are labelled "suggested", not section instructions.
const HW_CP_KEY="sem5_hw_cp_v1", HW_CUST_KEY="sem5_hw_custom_v1";
function hwDueBadge(dueIso){
 if(!dueIso)return "";
 const diff=daysUntil(dueIso);
 if(diff<0)return `<span class="hw-due is-over">overdue</span>`;
 if(diff===0)return `<span class="hw-due is-today">due today</span>`;
 return `<span class="hw-due is-left">${diff} ${diff===1?"day":"days"} left</span>`;
}
function hwSyncMenuCount(){
 try{
  const btn=document.getElementById("phMenuHw");
  if(!btn)return;
  const cpMap=load(HW_CP_KEY,{});
  const customHw=load(HW_CUST_KEY,[]);
  let pending=0;
  for(const c of DATA.courses){const s=DATA.assessSuggest[c.id]||[];for(let i=0;i<s.length;i++)if(!cpMap[c.id+"_"+i])pending++;}
  for(const x of customHw)if(x&&!x.done)pending++;
  let pill=btn.querySelector(".ph-prof-cnt");
  if(pending>0){
   if(!pill){pill=document.createElement("em");pill.className="ph-prof-cnt";btn.appendChild(pill);}
   pill.textContent=String(pending);
  }else if(pill){pill.remove();}
 }catch(e){}
}
function vHomework(){
 const cpMap=load(HW_CP_KEY,{});
 const customHw=load(HW_CUST_KEY,[]);
 const asg=(DATA.resources.stat||[]).find(r=>/aasihnment|assignment/i.test(r.name));
 const l1=DATA.topics.find(t=>t.course==="stat"&&t.shortTitle.startsWith("L-1 "));
 const filter=state.hwFilter||"all";
 const searchQ=(state.hwSearch||"").toLowerCase().trim();
 const addOpen=!!state.hwAddOpen;
 const confirmId=state.hwConfirmDel||null;

 // Build unified per-course task list (existing checkpoints + custom tasks)
 const allTasks=[];
 const byCourse={};
 for(const c of DATA.courses){
  const list=[];
  const s=DATA.assessSuggest[c.id]||[];
  s.forEach((title,i)=>{
   const k=c.id+"_"+i;
   const item={kind:"cp",key:k,course:c.id,title,due:"",done:!!cpMap[k]};
   list.push(item); allTasks.push(item);
  });
  customHw.forEach((x,idx)=>{
   if(x&&x.course===c.id){
    const item={kind:"cust",idx,id:x.id||("c_"+idx),course:c.id,title:x.title,due:x.due||"",time:x.time||"",type:x.type||"",prio:x.prio||"normal",done:!!x.done};
    list.push(item); allTasks.push(item);
   }
  });
  byCourse[c.id]=list;
 }

 const totalAll=allTasks.length;
 const doneAll=allTasks.filter(t=>t.done).length;
 const pctAll=totalAll?Math.round((doneAll/totalAll)*100):0;
 const hwSec=window.FailtushReminders?window.FailtushReminders.getUserSection():"H";
 const remOn=window.FailtushReminders?window.FailtushReminders.isRemindersEnabled():false;

 // Next up: pending task with nearest due date first, else first pending task
 const pendingTasks=allTasks.filter(t=>!t.done);
 pendingTasks.sort((a,b)=>{
  if(a.due&&b.due)return a.due.localeCompare(b.due);
  if(a.due)return -1;
  if(b.due)return 1;
  return 0;
 });
 const nextTask=pendingTasks[0]||null;
 const nextCourse=nextTask?courseById(nextTask.course):null;
 const undoAct=state.hwUndo||null;

 let html=`<section class="hw-page">
  <div class="hw-top-card">
   <div class="hw-top-head">
    <div>
     <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
      <h1 class="hw-title" style="margin:0">Class Homework</h1>
      <span class="hw-sec-tag">Section ${esc(hwSec)}</span>
     </div>
     <p class="hw-summary">${doneAll} of ${totalAll} done (${pctAll}%)</p>
    </div>
    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
     <button type="button" class="ph-btn-outline hw-sm-btn" id="hwBellBtn" title="Toggle class & homework reminders">${remOn?"🔔 Alerts ON":"🔕 Alerts OFF"}</button>
     <button type="button" class="ph-btn-outline hw-sm-btn" id="hwIcsBtn" title="Export due dates to phone calendar">📅 .ics</button>
     <button type="button" class="hw-add-toggle" id="hwToggleAdd" aria-expanded="${addOpen}">${addOpen?"Close":"+ Add homework"}</button>
    </div>
   </div>
   <div class="hw-top-prog"><span style="width:${pctAll}%"></span></div>
   <div class="hw-next-row">
    <div class="hw-next-info">
     <span class="hw-next-lbl">Next up</span>
     ${nextTask?`<span class="hw-next-txt"><strong>${esc(nextCourse?nextCourse.code:"")}</strong> · ${esc(nextTask.title)} ${hwDueBadge(nextTask.due)}</span>`:`<span class="hw-next-txt hw-all-clear">All homework tasks completed!</span>`}
    </div>
    <div class="hw-next-btns">
     ${nextTask?`<button type="button" class="ph-btn-primary hw-sm-btn" id="hwNextDone">Mark done</button>`:""}
     ${undoAct?`<button type="button" class="ph-btn-outline hw-sm-btn" id="hwNextUndo">Undo</button>`:`<button type="button" class="ph-btn-outline hw-sm-btn" id="hwNextUndo" disabled>Undo</button>`}
    </div>
   </div>
  </div>`;

 if(asg&&asg.href){
  const aIdx=regResItem({name:asg.name,href:asg.href,kind:"PDF",folder:"04 - Statistics (GED-2192)",sub:"MAT-3151"});
  html+=`<section class="hw-pin-bar">
   <div class="hw-pin-info">
    <span class="hw-pin-tag">Pinned Assignment</span>
    <strong class="hw-pin-name">${esc(asg.name)}</strong>
   </div>
   <div class="hw-pin-actions">
    ${l1?`<button type="button" class="ph-btn-outline" onclick="openTopic('${l1.id}')">Related Topic (L-1)</button>`:""}
    <button type="button" class="ph-btn-primary" onclick="openResByIdx(${aIdx})">Preview PDF →</button>
   </div>
  </section>`;
 }

 if(addOpen){
  html+=`<form class="hw-add-card" id="hwAddForm" style="flex-wrap:wrap">
   <select id="hwNewCourse" class="hw-in" aria-label="Course">${DATA.courses.map(c=>`<option value="${esc(c.id)}">${esc(c.code)} — ${esc(c.name)}</option>`).join("")}</select>
   <input type="text" id="hwNewTitle" class="hw-in hw-in-grow" placeholder="Homework title (e.g. OOP Lab Report 3…)" required>
   <select id="hwNewType" class="hw-in" aria-label="Task Type">
    <option value="Assignment">Assignment</option>
    <option value="Lab Report">Lab Report</option>
    <option value="Quiz">Quiz</option>
    <option value="Presentation">Presentation</option>
   </select>
   <select id="hwNewPrio" class="hw-in" aria-label="Priority">
    <option value="normal">Normal</option>
    <option value="high">High Priority</option>
   </select>
   <input type="date" id="hwNewDue" class="hw-in" aria-label="Due date">
   <input type="time" id="hwNewTime" class="hw-in" aria-label="Due time">
   <button type="submit" class="ph-btn-primary hw-sm-btn">Save</button>
  </form>`;
 }

 const filters=[["all","All"],["theory","Theory"],["lab","Lab"],["pending","Pending"]];
 html+=`<div class="hw-toolbar">
  <div class="hw-pills" role="tablist" aria-label="Filter homework">
   ${filters.map(([k,l])=>`<button type="button" role="tab" aria-selected="${filter===k}" class="hw-pill ${filter===k?"is-active":""}" data-hw-flt="${k}">${l}</button>`).join("")}
  </div>
  <div class="hw-search-wrap">
   <svg class="hw-search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
   <input type="search" id="hwSearchInp" class="hw-search" placeholder="Search courses or tasks…" value="${esc(state.hwSearch||"")}" aria-label="Search homework">
  </div>
 </div>`;

 const cardsHtml=DATA.courses.map(c=>{
  const tasks=byCourse[c.id]||[];
  if(!tasks.length)return "";
  const isLab=c.type==="lab";
  if(filter==="theory"&&isLab)return "";
  if(filter==="lab"&&!isLab)return "";
  const doneCnt=tasks.filter(t=>t.done).length;
  const allDone=doneCnt===tasks.length;
  if(filter==="pending"&&allDone)return "";

  let visTasks=tasks;
  if(searchQ){
   const courseMatch=(c.code+" "+c.name).toLowerCase().includes(searchQ);
   if(!courseMatch){
    visTasks=tasks.filter(t=>t.title.toLowerCase().includes(searchQ));
    if(!visTasks.length)return "";
   }
  }

  // Sort: pending first, finished at bottom
  const sorted=[...visTasks.filter(t=>!t.done),...visTasks.filter(t=>t.done)];
  const cPct=Math.round((doneCnt/tasks.length)*100);
  return `<article class="hw-card${allDone?" is-complete":""}">
   <div class="hw-card-top">
    <span class="hw-chip ${isLab?"is-lab":"is-theory"}">${esc(c.code)}</span>
    <span class="hw-cnt">${doneCnt}/${tasks.length}</span>
   </div>
   <h3 class="hw-cname">${esc(c.name)}</h3>
   <div class="hw-cbar"><span style="width:${cPct}%"></span></div>
   <div class="hw-list">${sorted.map(t=>{
    const isConf=t.kind==="cust"&&confirmId===t.id;
    const attr=t.kind==="cp"?`data-hwcp="${esc(t.key)}"`:`data-hwcust-chk="${t.idx}"`;
    const prioTag=t.kind==="cust"&&t.prio==="high"?` <span class="hw-prio-hi">HIGH</span>`:"";
    const typeTag=t.kind==="cust"&&t.type?` <span class="hw-type-tag">${esc(t.type)}</span>`:"";
    const timeTag=t.kind==="cust"&&t.time?` <span class="hw-type-tag">${esc(t.time)}</span>`:"";
    return `<div class="hw-row${t.done?" is-done":""}">
     <label class="hw-row-lbl">
      <input type="checkbox" class="hw-cb" ${attr} ${t.done?"checked":""}>
      <span class="hw-row-txt">${esc(t.title)}${prioTag}${typeTag}${t.kind==="cust"&&t.due?` ${hwDueBadge(t.due)}`:""}${timeTag}</span>
     </label>
     ${t.kind==="cust"?`<button type="button" class="hw-del${isConf?" is-conf":""}" data-hwcust-del="${t.idx}" data-hwcust-id="${esc(t.id)}" title="${isConf?"Click again to confirm delete":"Delete task"}">${isConf?"Confirm?":"×"}</button>`:""}
    </div>`;
   }).join("")}</div>
  </article>`;
 }).filter(Boolean).join("");

 html+=cardsHtml?`<div class="hw-grid">${cardsHtml}</div>`:`<div class="hw-empty">No homework matches this filter.</div>`;
 html+=`</section>`;
 $("#app").innerHTML=html;
 hwSyncMenuCount();
 if(window.FailtushReminders)window.FailtushReminders.renderBellUI();

 const hwBell=$("#hwBellBtn");
 if(hwBell&&window.FailtushReminders)hwBell.onclick=async()=>{const res=await window.FailtushReminders.toggleReminders();toast(res.msg);vHomework();};
 const hwIcs=$("#hwIcsBtn");
 if(hwIcs&&window.FailtushReminders)hwIcs.onclick=()=>{const n=window.FailtushReminders.downloadHomeworkICS();toast(n?`Exported ${n} homework deadline${n>1?"s":""} (.ics)!`:"No pending homework with due dates to export.");};

 const tAdd=$("#hwToggleAdd");
 if(tAdd)tAdd.onclick=()=>{if(!requireLogin("add & sync homework"))return;state.hwAddOpen=!state.hwAddOpen;vHomework();if(state.hwAddOpen){const ti=$("#hwNewTitle");if(ti)ti.focus();}};

 const addForm=$("#hwAddForm");
 if(addForm)addForm.onsubmit=(e)=>{
  e.preventDefault();
  if(!requireLogin("add & sync homework"))return;
  const title=($("#hwNewTitle").value||"").trim(); if(!title){toast("Enter a homework title.");return;}
  const list=load(HW_CUST_KEY,[]);
  const sec=window.FailtushReminders?window.FailtushReminders.getUserSection():"H";
  list.unshift({
   id:uid(),
   course:$("#hwNewCourse").value,
   title,
   due:$("#hwNewDue").value||"",
   time:($("#hwNewTime")?$("#hwNewTime").value:"")||"",
   type:($("#hwNewType")?$("#hwNewType").value:"Assignment")||"Assignment",
   prio:($("#hwNewPrio")?$("#hwNewPrio").value:"normal")||"normal",
   section:sec,
   done:false
  });
  save(HW_CUST_KEY,list); state.hwAddOpen=false; state.hwConfirmDel=null;
  if(window.FailtushReminders)window.FailtushReminders.renderBellUI();
  toast("Homework added!"); vHomework();
 };

 const nDone=$("#hwNextDone");
 if(nDone&&nextTask)nDone.onclick=()=>{
  if(!requireLogin("track homework progress"))return;
  if(nextTask.kind==="cp"){
   const cp=load(HW_CP_KEY,{}); cp[nextTask.key]=true; save(HW_CP_KEY,cp);
   state.hwUndo={kind:"cp",key:nextTask.key};
  }else{
   const list=load(HW_CUST_KEY,[]); if(list[nextTask.idx])list[nextTask.idx].done=true; save(HW_CUST_KEY,list);
   state.hwUndo={kind:"cust",idx:nextTask.idx};
  }
  vHomework();
 };

 const nUndo=$("#hwNextUndo");
 if(nUndo&&undoAct)nUndo.onclick=()=>{
  if(undoAct.kind==="cp"){
   const cp=load(HW_CP_KEY,{}); cp[undoAct.key]=false; save(HW_CP_KEY,cp);
  }else{
   const list=load(HW_CUST_KEY,[]); if(list[undoAct.idx])list[undoAct.idx].done=false; save(HW_CUST_KEY,list);
  }
  state.hwUndo=null; vHomework();
 };

 $$("[data-hw-flt]").forEach(b=>b.onclick=()=>{state.hwFilter=b.dataset.hwFlt;state.hwConfirmDel=null;vHomework();});
 const sInp=$("#hwSearchInp");
 if(sInp)sInp.oninput=()=>{state.hwSearch=sInp.value;vHomework();const ni=$("#hwSearchInp");if(ni){ni.focus();ni.setSelectionRange(ni.value.length,ni.value.length);}};

 $$("[data-hwcp]").forEach(el=>el.onchange=()=>{
  if(!requireLogin("track homework progress")){el.checked=!el.checked;return;}
  const cp=load(HW_CP_KEY,{}); cp[el.dataset.hwcp]=el.checked; save(HW_CP_KEY,cp);
  if(el.checked)state.hwUndo={kind:"cp",key:el.dataset.hwcp};
  vHomework();
 });
 $$("[data-hwcust-chk]").forEach(el=>el.onchange=()=>{
  if(!requireLogin("track homework progress")){el.checked=!el.checked;return;}
  const list=load(HW_CUST_KEY,[]); const i=+el.dataset.hwcustChk;
  if(list[i])list[i].done=el.checked; save(HW_CUST_KEY,list);
  if(el.checked)state.hwUndo={kind:"cust",idx:i};
  vHomework();
 });
 $$("[data-hwcust-del]").forEach(b=>b.onclick=()=>{
  const id=b.dataset.hwcustId; const i=+b.dataset.hwcustDel;
  if(state.hwConfirmDel===id){
   const list=load(HW_CUST_KEY,[]); list.splice(i,1); save(HW_CUST_KEY,list);
   state.hwConfirmDel=null; toast("Homework deleted."); vHomework();
  }else{
   state.hwConfirmDel=id; vHomework();
  }
 });
}

// ---------- TODAY ----------
function vToday(){
 const today=dhakaDate(); const tg=load(K.targ,{min:60,target:90});
 const allLogs=load(K.logs,[]);
 const logs=allLogs.filter(l=>l.date===today); const mins=logs.reduce((a,l)=>a+(+l.minutes||0),0);
 const pct=Math.min(100,Math.round(mins/Math.max(1,tg.target)*100));
 const mist=load(K.mist,[]).filter(m=>m.retryDate<=today&&!m.done);
 const pre=state.logPrefill||{}; state.logPrefill=null;
 const subjOpts=(sel)=>DATA.courses.map(c=>`<option value="${esc(c.name)}" ${c.name===sel?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("");

 // Last 7 days analytics
 const week=[]; let weekTotal=0, activeDays=0;
 for(let i=6;i>=0;i--){
  const d=dhakaPlus(-i);
  const day=allLogs.filter(l=>l.date===d);
  const mm=day.reduce((a,l)=>a+(+l.minutes||0),0);
  weekTotal+=mm; if(mm>0)activeDays++;
  const dt=new Date(d+"T12:00:00");
  week.push({d,mm,sess:day.length,label:new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"numeric"}).format(dt),isToday:i===0});
 }
 const wMax=Math.max(30,...week.map(w=>w.mm));

 let html=`<div class="td-hero">
  <div><span class="cr-kicker">Daily Focus &amp; Study Log · Asia/Dhaka</span><h1>Today — ${today}</h1></div>
  <div class="cr-hero-stats">
   <div class="cr-stat"><b>${mins}m</b><span>Today</span></div>
   <div class="cr-stat"><b>${pct}%</b><span>Target</span></div>
   <div class="cr-stat"><b>${activeDays}/7</b><span>Active Days</span></div>
  </div>
 </div>

 <div class="td-top-grid mt">
  <div class="card td-timer-card">
   <div class="row"><h3 style="margin:0" class="sp">Focus Timer</h3><span class="td-live-dot ${state.timer.run?"on":""}">${state.timer.run?"Running":"Ready"}</span></div>
   <div class="td-clock" id="timerClock">00:00</div>
   <div class="td-presets">${[25,45,60].map(m=>`<button type="button" class="cr-preset-chip" data-td-pre="${m}">${m}m Focus</button>`).join("")}<button type="button" class="cr-preset-chip" id="tmReset">Reset</button></div>
   <div class="td-timer-acts">
    <button id="tmStart" class="btn-p" type="button">Start</button>
    <button id="tmPause" class="btn-outline" type="button">Pause</button>
    <button id="tmFinish" class="btn-outline" type="button">Finish &amp; Log →</button>
   </div>
  </div>

  <div class="card td-target-card">
   <div class="row"><h3 style="margin:0" class="sp">Today's Target</h3><span class="badge ${mins>=tg.target?"b-done":mins>=tg.min?"b-mid":"b-learn"}">${mins} / ${tg.target} min</span></div>
   <div class="td-bar-wrap mt"><div class="bar" style="margin:0;height:12px"><i style="width:${pct}%;background:linear-gradient(90deg,#06b6d4,#0284c7)"></i></div></div>
   <p class="small mut" style="margin:.45rem 0 .85rem">Minimum goal: <strong>${tg.min} min</strong> · Target goal: <strong>${tg.target} min</strong></p>
   <div class="td-tg-form">
    <label class="cr-field"><span>Min (min)</span><input type="number" id="tgMin" value="${tg.min}" min="5"></label>
    <label class="cr-field"><span>Target (min)</span><input type="number" id="tgTarget" value="${tg.target}" min="10"></label>
    <button id="tgSave" class="btn-outline" type="button" style="align-self:end">Save</button>
   </div>
   <div class="td-mist-box mt">
    <div class="row" style="margin-bottom:.35rem"><strong class="small sp">Mistakes Due Today (${mist.length})</strong>${mist.length?`<button type="button" class="dash-mocklink" onclick="navigate('mistakes')">View all →</button>`:``}</div>
    ${mist.length?mist.slice(0,3).map(m=>`<div class="row small" style="gap:.4rem;margin-top:.3rem"><span class="sp">${esc(m.qtext.slice(0,55))}…</span><button type="button" class="btn-outline" style="min-height:28px;padding:.15rem .5rem;font-size:.76rem" onclick="retryMistake('${m.id}')">Retry</button><button type="button" class="btn-outline" style="min-height:28px;padding:.15rem .5rem;font-size:.76rem" onclick="mistDone('${m.id}')">Done</button></div>`).join(""):'<p class="mut small" style="margin:0">Aajke kono due mistake nai — all clear!</p>'}
   </div>
  </div>
 </div>

 <div class="card td-log-card mt">
  <div class="row" style="margin-bottom:.85rem"><h3 style="margin:0" class="sp">Manual Study Log</h3><span class="small mut">Record what you read, practiced, or revised</span></div>
  <div class="td-form-grid">
   <label class="cr-field"><span>Subject</span><select id="lgSubject">${subjOpts(pre.course?courseById(pre.course).name:"")}</select></label>
   <label class="cr-field"><span>Topic Name</span><input id="lgTopic" value="${esc(pre.topic||"")}" placeholder="e.g. Polymorphism, BJT Biasing…"></label>
   <label class="cr-field"><span>Minutes</span><input type="number" id="lgMins" min="1" placeholder="e.g. 45"></label>
   <label class="cr-field"><span>Status</span><select id="lgStatus"><option>Learning</option><option>Practiced</option><option>Revised</option></select></label>
   <label class="cr-field"><span>Understanding</span><select id="lgResult"><option>Understood</option><option>Partially understood</option><option>Need retry</option><option>Not started</option></select></label>
   <label class="cr-field"><span>Next Revision</span><input type="date" id="lgNext"></label>
  </div>
  <div class="td-form-foot mt">
   <label class="td-check-pill"><input type="checkbox" id="lgNoNotes"><span>Note chara answer korte perechi</span></label>
   <button class="btn-p" id="lgSave" type="button">Save Study Log →</button>
  </div>
 </div>

 <div class="td-bottom-grid mt">
  <div class="card">
   <div class="row" style="margin-bottom:.75rem"><h3 style="margin:0" class="sp">Today's Logs (${logs.length})</h3><span class="badge b-mid">${mins} min total</span></div>
   ${logs.length?`<div class="td-log-list">${logs.map(l=>`<div class="td-log-item"><div class="td-log-top"><strong>${esc(l.topic)}</strong><span class="badge b-done">${l.minutes} min</span></div><div class="td-log-meta"><span class="small mut">${esc(l.subject)}</span><span>·</span><span class="badge b-prac">${esc(l.status)}</span><span class="badge">${esc(l.result)}</span>${l.withoutNotes?`<span class="badge b-done">Closed-book</span>`:``}${l.nextRevision?`<span class="small mut">Rev: ${esc(l.nextRevision)}</span>`:``}<button type="button" class="cr-slot-del" data-del-log="${esc(l.id)}" title="Delete log">×</button></div></div>`).join("")}</div>`:'<div class="cr-empty-day">Aajke ekhono kono study log add kora hoyni.</div>'}
  </div>

  <div class="card">
   <div class="row" style="margin-bottom:.35rem"><h3 style="margin:0" class="sp">Last 7 Days</h3><span class="badge b-mid">${weekTotal} min total</span></div>
   <div class="chart" style="height:145px">${week.map(w=>`<div class="chart-col"><span class="chart-val">${w.mm?w.mm+"m":""}</span><div class="chart-bar ${w.isToday?"is-today":""}" style="height:${Math.max(4,Math.round(w.mm/wMax*100))}%" title="${w.d}: ${w.mm} min (${w.sess} sessions)"></div><span class="chart-lab">${esc(w.label)}</span></div>`).join("")}</div>
   <div class="td-week-rows mt">${week.slice().reverse().map(w=>`<div class="td-wrow ${w.isToday?"is-today":""}"><span>${esc(w.d)}${w.isToday?" (Today)":""}</span><span><strong>${w.mm} min</strong> · ${w.sess} session${w.sess===1?"":"s"}</span></div>`).join("")}</div>
  </div>
 </div>`;
 $("#app").innerHTML=html;

 // persistent global timer bind
 const syncTimerUI=()=>{
   const txt=fmtClock(state.timer.sec);
   const clk=$("#timerClock"); if(clk){clk.textContent=txt;clk.classList.toggle("running",state.timer.run);}
   const top=$("#topTimer"); if(top){top.textContent=txt;top.classList.toggle("hide",!state.timer.run&&state.timer.sec===0);}
 };
 syncTimerUI();
 $$("[data-td-pre]").forEach(b=>b.onclick=()=>{$("#lgMins").value=b.dataset.tdPre;toast(`${b.dataset.tdPre} min focus preset ready — click Start!`);});
 const rstBtn=$("#tmReset"); if(rstBtn)rstBtn.onclick=()=>{clearInterval(state.timer.id);state.timer.id=null;state.timer.run=false;state.timer.sec=0;syncTimerUI();};
 $("#tmStart").onclick=()=>{
   if(state.timer.id)return;
   state.timer.run=true;
   state.timer.id=setInterval(()=>{state.timer.sec++;syncTimerUI();},1000);
   syncTimerUI();
 };
 $("#tmPause").onclick=()=>{
   clearInterval(state.timer.id);state.timer.id=null;state.timer.run=false;syncTimerUI();
 };
 $("#tmFinish").onclick=()=>{
   clearInterval(state.timer.id);state.timer.id=null;state.timer.run=false;
   const m=Math.max(1,Math.round(state.timer.sec/60));
   state.timer.sec=0; syncTimerUI();
   $("#lgMins").value=m;$("#lgTopic").focus();
   toast(`Timer finished (${m} min) — Save Study Log click koro.`);
 };
 $("#tgSave").onclick=()=>{save(K.targ,{min:+$("#tgMin").value||60,target:+$("#tgTarget").value||90});toast("Daily targets saved!");render()};
 $("#lgSave").onclick=()=>{
   const mins=+$("#lgMins").value||0; if(!mins){toast("Minutes dao age.");return}
   const curLogs=load(K.logs,[]);
   curLogs.push({id:uid(),date:today,subject:$("#lgSubject").value,topic:$("#lgTopic").value||"(no topic)",minutes:mins,status:$("#lgStatus").value,result:$("#lgResult").value,withoutNotes:$("#lgNoNotes").checked,nextRevision:$("#lgNext").value||"",source:"manual/timer"});
   save(K.logs,curLogs); toast("Study log saved!"); render();
 };
 $$("[data-del-log]").forEach(b=>b.onclick=()=>{const cur=load(K.logs,[]).filter(x=>x.id!==b.dataset.delLog);save(K.logs,cur);toast("Log deleted.");render();});
}
function mistDone(mid){const m=load(K.mist,[]);const x=m.find(i=>i.id===mid);if(x)x.done=true;save(K.mist,m);toast("Marked as done!");render()}

// ---------- MISTAKES ----------
function vMistakes(){
 const all=load(K.mist,[]).slice().sort((a,b)=>(a.retryDate||"").localeCompare(b.retryDate||""));
 const mist=all.filter(m=>(!state.mistCourse||m.courseId===state.mistCourse)&&(!state.mistHideDone||!m.done));
 let html=`<section class="blog-hero-bar">
  <div class="blog-hero-left" style="flex:1;min-width:220px">
   <span class="blog-hero-kicker">Spaced Review</span>
   <h1 class="blog-hero-title">Mistake Retry Queue</h1>
   <p class="blog-hero-sub">ভুল করা প্রশ্নগুলো আবার প্র্যাকটিস করে ক্লিয়ার করে ফেলো</p>
  </div>
  <span class="ph-an-pill">Showing ${mist.length} of ${all.length}</span>
 </section>
 <div class="course-filter-bar mt">
  <label class="cf-label">Course <select id="mistCourseSel" class="hw-input"><option value="">All courses</option>${DATA.courses.map(c=>`<option value="${c.id}" ${state.mistCourse===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
  <label class="cf-check"><input type="checkbox" class="hw-chk" id="mistHideDone" ${state.mistHideDone?"checked":""}> Hide done</label>
 </div><div class="mt">`;
 html+=(mist.length?mist.map(m=>`<div class="card mt"><div class="row">${m.done?'<span class="badge b-done">Done</span>':`<span class="badge b-final">Due ${esc(m.retryDate)}</span>`}<span class="tag">${esc(courseById(m.courseId)?.name||m.courseId)}</span></div>
 <p style="white-space:pre-wrap">${esc(m.qtext)}</p><p class="small mut">Missed: ${esc(m.date)} · Topic: ${esc(m.topic)}</p>
 <div class="ph-hero-actions"><button type="button" class="ph-btn-primary" onclick="retryMistake('${m.id}')">Retry Similar →</button>${m.done?"":`<button type="button" class="ph-btn-outline" onclick="mistDone('${m.id}')">Mark Done</button>`}</div></div>`).join(""):'<div class="card mt"><p class="mut" style="margin:0">Ei filter e kono active mistake nai.</p></div>')+"</div>";
 $("#app").innerHTML=html;
 const mc=$("#mistCourseSel"); if(mc)mc.onchange=()=>{state.mistCourse=mc.value;vMistakes();renderMath();};
 const mh=$("#mistHideDone"); if(mh)mh.onchange=()=>{state.mistHideDone=mh.checked;vMistakes();renderMath();};
}

// (Exam PL & Grade Calc section removed)

// ---------- FLASHCARDS (SUBJECT DECK HUB + POOKIE 3D FLIP PLAYER) ----------
const FC_DECK_META={
 "CSE-3111":{title:"Object-Oriented Programming",short:"Object-Oriented Programming",theme:"fc-t-oop",vibe:"Java pillars, memory & JDBC",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 6-5 6 5 6"/><path d="m16 6 5 6-5 6"/><path d="m14 4-4 16"/></svg>'},
 "CSE-3121":{title:"Computer Architecture & Design",short:"CAD",theme:"fc-t-cad",vibe:"Morris Mano, cache & pipelines",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>'},
 "EEE-2121":{title:"Electronics & Circuits",short:"EEE",theme:"fc-t-eee",vibe:"Diodes, BJT, JFET & Op-Amp",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 10-12h-7z"/></svg>'},
 "MAT-3151":{title:"Statistics & Probability",short:"Statistics",theme:"fc-t-stat",vibe:"Formulas, Bayes & Markov chains",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18"/><path d="M5 17c3 0 3.5-11 7-11s4 11 7 11"/><circle cx="12" cy="6" r="1.4" fill="currentColor"/></svg>'},
 "CSE-3113":{title:"Database Management Systems",short:"DBMS",theme:"fc-t-cad",vibe:"ER, Keys, Relational Algebra & ACID",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>'},
 "CSE-3114":{title:"DBMS Sessional (SQL Lab)",short:"DBMS Lab",theme:"fc-t-ooplab",vibe:"DDL/DML, Joins, Views & Viva traps",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="m8 10 2.5 2L8 14"/><path d="M13 14h3"/><path d="M8 21h8"/></svg>'},
 "EEE-2122":{title:"Electronics Sessional",short:"EEE Lab",theme:"fc-t-eeelab",vibe:"Viva traps, scope & LM741 pins",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h4l2.5-6 4 12 2.5-6H22"/></svg>'},
 "CSE-3112":{title:"OOP Sessional",short:"OOP Lab",theme:"fc-t-ooplab",vibe:"Scanner traps, JDBC & viva ready",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="m8 10 2.5 2L8 14"/><path d="M13 14h3"/><path d="M8 21h8"/></svg>'}
};
const FC_SPARKLE_SVG='<svg class="fc-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 6.2L20 10l-5.9 1.8L12 18l-2.1-6.2L4 10l5.9-1.8L12 2z"/></svg>';
const FC_HEART_SVG='<svg class="fc-heart-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7-4.5-9.2-8.7C1.1 9 2.9 5.5 6.4 5.5c2 0 3.4 1.1 4.2 2.3.8-1.2 2.2-2.3 4.2-2.3 3.5 0 5.3 3.5 3.6 6.8C19 16.5 12 21 12 21z"/></svg>';
const FC_STAR_SVG='<svg class="fc-star-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 16.8l-5.7 2.9 1.1-6.2-4.5-4.4 6.3-.9L12 2.5z"/></svg>';
function fcDeckMeta(code){return FC_DECK_META[code]||{title:code,short:code,theme:"fc-t-oop",vibe:"Quick active recall",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="16" height="16" rx="3"/></svg>'}}
let _fcAllCache=null;
function getAllFlashcards(){
 if(_fcAllCache)return _fcAllCache;
 const out=[];
 const seen=new Set();
 const norm=s=>String(s||"").toLowerCase().replace(/\s+/g," ").trim();
 const base=(Array.isArray(window.FLASHCARDS_DATA)?window.FLASHCARDS_DATA:[]).filter(x=>x.course!=="GED-1261");
 for(const x of base){
  const k=norm(x.q);
  if(!k||seen.has(k))continue;
  seen.add(k);
  out.push(x);
 }
 const rn=window.READING_NOTES_DATA||{};
 if(typeof DATA!=="undefined"&&Array.isArray(DATA.topics)){
  for(const t of DATA.topics){
   const c=courseById(t.course);
   if(!c||c.code==="GED-1261")continue;
   const d=rn[t.id];
   if(!d||!Array.isArray(d.activeRecall))continue;
   d.activeRecall.forEach((ar,i)=>{
    if(!ar||!ar.q||!ar.a)return;
    const k=norm(ar.q);
    if(!k||seen.has(k))return;
    seen.add(k);
    out.push({
     id:"rn_"+t.id+"_"+i,
     course:c.code,
     phase:t.phase||"Mid",
     q:ar.q,
     a:ar.a,
     imp:i===0,
     tag:t.shortTitle,
     topicId:t.id
    });
   });
  }
 }
 _fcAllCache=out;
 return out;
}

const _fcSess={
 key:"",
 queue:[],
 idx:0,
 streak:0,
 bestStreak:0,
 gotIds:new Set(),
 missedIds:new Set(),
 done:false,
 blitz:false,
 blitzLeft:60,
 blitzScore:0,
 blitzStarted:false,
 blitzDone:false,
 blitzTimer:null
};

function stopFcBlitzTimer(){
 if(_fcSess.blitzTimer){clearInterval(_fcSess.blitzTimer);_fcSess.blitzTimer=null;}
}

function filteredFlashcards(forcedCode){
 const all=getAllFlashcards();
 const rawCode=forcedCode||state.fcCourse||"";
 const cCode=rawCode==="__ALL__"?"":rawCode;
 const ph=forcedCode?(state.phase||""):(state.fcPhase||"");
 const mastered=load(K.fc,{});
 return all.filter(x=>(!cCode||x.course===cCode)&&(!ph||x.phase===ph)&&(!state.fcUnmastered||!mastered[x.id])&&(!state.fcImpOnly||!!x.imp));
}

function syncFcSession(forcedCode,forceReset,onlyIds){
 const cards=filteredFlashcards(forcedCode);
 const key=(forcedCode||state.fcCourse||"")+"|"+(forcedCode?(state.phase||""):(state.fcPhase||""))+"|"+(state.fcImpOnly?1:0)+"|"+(state.fcUnmastered?1:0)+"|"+(_fcSess.blitz?1:0);
 if(forceReset||_fcSess.key!==key||onlyIds){
  stopFcBlitzTimer();
  _fcSess.key=key;
  let q=onlyIds?cards.filter(c=>onlyIds.has(c.id)):cards.slice();
  if(_fcSess.blitz){
   for(let i=q.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]];}
  }
  _fcSess.queue=q;
  _fcSess.idx=0;
  _fcSess.streak=0;
  _fcSess.bestStreak=0;
  _fcSess.gotIds=new Set();
  _fcSess.missedIds=new Set();
  _fcSess.done=false;
  _fcSess.blitzLeft=60;
  _fcSess.blitzScore=0;
  _fcSess.blitzStarted=false;
  _fcSess.blitzDone=false;
  state.fcFlip=false;
 }
 return cards;
}

function fcBestKey(forcedCode){
 return "fc_blitz_best_"+(forcedCode||state.fcCourse||"ALL");
}

function flashcardsHTML(forcedCode){
 const baseCards=syncFcSession(forcedCode,false);
 const mastered=load(K.fc,{});
 if(!baseCards.length){
  return `<div class="fc2-empty"><h3>Ei filter-e kono card baki nai!</h3><p class="mut">Filter reset koro ba onno term/subject select koro.</p></div>`;
 }
 const q=_fcSess.queue;
 const totalBase=baseCards.length;
 const doneCount=baseCards.filter(x=>mastered[x.id]).length;
 const pct=Math.round((doneCount/totalBase)*100);

 // Blitz start screen
 if(_fcSess.blitz&&!_fcSess.blitzStarted&&!_fcSess.blitzDone){
  const best=Number(localStorage.getItem(fcBestKey(forcedCode))||0);
  return `<div class="fc2-summary">
   <span class="fc2-sum-kicker">60-SECOND RAPID BLITZ</span>
   <h3>60 সেকেন্ডে কয়টা কার্ড ফটাফট পারো?</h3>
   <p class="mut">কার্ড ফ্লিপ করো, পারলে <strong>Got It (+1)</strong> আর আটকালে <strong>Skip</strong>। দ্রুত রিভিশনের জন্য বেস্ট মোড।</p>
   <div class="fc2-sum-stats">
    <div class="fc2-stat"><b>${q.length}</b><span>Deck Cards</span></div>
    <div class="fc2-stat"><b>60s</b><span>Time Limit</span></div>
    <div class="fc2-stat"><b>${best}</b><span>Best Score</span></div>
   </div>
   <div class="fc2-sum-actions">
    <button type="button" class="ph-btn-primary" id="fcBlitzGo">Start 60s Blitz →</button>
    <button type="button" class="ph-btn-outline" id="fcExitBlitz">Back to Classic</button>
   </div>
  </div>`;
 }

 // Blitz finished screen
 if(_fcSess.blitz&&_fcSess.blitzDone){
  const best=Number(localStorage.getItem(fcBestKey(forcedCode))||0);
  return `<div class="fc2-summary">
   <span class="fc2-sum-kicker">TIME'S UP · BLITZ COMPLETE</span>
   <h3>দারুণ স্পিড! স্কোর: ${_fcSess.blitzScore}</h3>
   <div class="fc2-sum-stats">
    <div class="fc2-stat"><b>${_fcSess.blitzScore}</b><span>Cards Nailed</span></div>
    <div class="fc2-stat"><b>${best}</b><span>Best Score</span></div>
    <div class="fc2-stat"><b>${_fcSess.bestStreak}</b><span>Best Streak</span></div>
   </div>
   <div class="fc2-sum-actions">
    <button type="button" class="ph-btn-primary" id="fcBlitzAgain">Play Again</button>
    <button type="button" class="ph-btn-outline" id="fcExitBlitz">Classic Mode</button>
   </div>
  </div>`;
 }

 // Classic session complete summary
 if(!_fcSess.blitz&&(_fcSess.done||_fcSess.idx>=q.length)){
  const gotN=_fcSess.gotIds.size;
  const missN=_fcSess.missedIds.size;
  const acc=gotN+missN?Math.round((gotN/(gotN+missN))*100):100;
  return `<div class="fc2-summary">
   <span class="fc2-sum-kicker">SESSION COMPLETE</span>
   <h3>ডেক রিভিশন শেষ!</h3>
   <div class="fc2-sum-stats">
    <div class="fc2-stat"><b>${acc}%</b><span>Accuracy</span></div>
    <div class="fc2-stat"><b>${gotN}</b><span>Got It</span></div>
    <div class="fc2-stat"><b>${missN}</b><span>Need Review</span></div>
    <div class="fc2-stat"><b>${_fcSess.bestStreak}</b><span>Best Streak</span></div>
   </div>
   <div class="fc2-sum-actions">
    ${missN?`<button type="button" class="ph-btn-primary" id="fcRetryMissed">Retry Missed Only (${missN})</button>`:""}
    <button type="button" class="${missN?"ph-btn-outline":"ph-btn-primary"}" id="fcRestartDeck">Restart Full Deck</button>
   </div>
  </div>`;
 }

 const card=q[_fcSess.idx]||q[0];
 const isMastered=!!mastered[card.id];
 const meta=fcDeckMeta(card.course);
 const posPct=Math.round(((_fcSess.idx+1)/q.length)*100);
 const qHtml=esc(card.q);
 const aHtml=esc(card.a).replace(/\n/g,"<br>");

 return `<div class="fc2-player">
  <div class="fc2-top">
   <div class="fc2-meta">
    <span class="fc2-code">${esc(card.course)}</span>
    <span class="fc2-dot">·</span>
    <span>${esc(card.phase)} Term</span>
    ${card.tag?`<span class="fc2-dot">·</span><span class="fc2-tag">${esc(card.tag)}</span>`:""}
   </div>
   <div class="fc2-right-stats">
    ${_fcSess.blitz
      ?`<span class="fc2-blitz-pill" id="fcBlitzTime">⏱ ${_fcSess.blitzLeft}s</span><span class="fc2-score-pill">Score: ${_fcSess.blitzScore}</span>`
      :`${_fcSess.streak>=2?`<span class="fc2-streak-pill">🔥 ${_fcSess.streak} streak</span>`:""}<span class="fc2-counter"><b>${_fcSess.idx+1}</b> / ${q.length} · ${pct}% Mastered</span>`
    }
   </div>
  </div>
  <div class="fc2-track" aria-hidden="true"><span style="width:${posPct}%"></span></div>

  <div class="fc2-deck-wrap">
   <div class="fc2-stage">
    <div id="fcCardBox" class="fc2-card3d ${state.fcFlip?"is-flipped":""}" tabindex="0" role="button" aria-label="Flip flashcard">
     <div class="fc2-face fc2-front">
      <div class="fc2-face-head">
       <span class="fc2-kicker">QUESTION</span>
       ${isMastered?`<span class="fc2-badge-done">Mastered</span>`:(card.imp?`<span class="fc2-badge-imp">High Yield</span>`:"")}
      </div>
      <div class="fc2-face-body"><p class="fc2-q-text">${qHtml}</p></div>
      <div class="fc2-face-foot">
       <span class="fc2-hint">Tap card or press <kbd>Space</kbd> to flip</span>
      </div>
     </div>
     <div class="fc2-face fc2-back">
      <div class="fc2-face-head">
       <span class="fc2-kicker fc2-kicker-ans">ANSWER</span>
       ${card.topicId?`<button type="button" class="fc2-note-link" id="fcOpenNote" data-tid="${esc(card.topicId)}">Read Full Note →</button>`:""}
      </div>
      <div class="fc2-face-body"><div class="fc2-a-text">${aHtml}</div></div>
      <div class="fc2-face-foot">
       <span class="fc2-hint">${_fcSess.blitz?"Rate fast to keep your streak":"Rate recall: <kbd>1</kbd> Again · <kbd>2</kbd> Hard · <kbd>3</kbd> Got It"}</span>
      </div>
     </div>
    </div>
   </div>
  </div>

  <div class="fc2-actions" id="fcActionsRow">
   ${_fcSess.blitz
     ? (state.fcFlip
       ? `<button type="button" class="fc2-rate fc2-r-hard" id="fcRateSkip">Skip</button>
          <button type="button" class="fc2-rate fc2-r-good" id="fcRateGood">Got It (+1) →</button>`
       : `<button type="button" class="ph-btn-primary fc2-flip-main" id="fcFlipBtn">Reveal Answer (Space)</button>`)
     : (state.fcFlip
       ? `<button type="button" class="fc2-rate fc2-r-again" id="fcRateAgain"><kbd>1</kbd> Again <span>ভুলে গেছি</span></button>
          <button type="button" class="fc2-rate fc2-r-hard" id="fcRateHard"><kbd>2</kbd> Hard <span>আটকে গেছি</span></button>
          <button type="button" class="fc2-rate fc2-r-good" id="fcRateGood"><kbd>3</kbd> Got It <span>পাক্কা পারি</span></button>`
       : `<div class="fc2-nav-row">
           <button type="button" class="fc2-btn" id="fcPrev">← Prev</button>
           <button type="button" class="ph-btn-primary fc2-flip-main" id="fcFlipBtn">Reveal Answer</button>
           <button type="button" class="fc2-btn" id="fcNext">Next →</button>
           <button type="button" class="fc2-btn fc2-btn-ghost" id="fcShuf">Shuffle</button>
          </div>`)
   }
  </div>
 </div>`;
}

function bindFlashcards(forcedCode){
 const reRender=()=>{
  if(forcedCode){
   const b=$("#courseBody");const c=courseById(state.arg);
   if(b&&c){b.innerHTML=flashcardsHTML(c.code);bindFlashcards(c.code);renderMath(b);}
  }else{
   vFlashcards();renderMath();
  }
 };

 // Blitz start/retry handlers
 const bGo=$("#fcBlitzGo");
 if(bGo)bGo.onclick=()=>{
  _fcSess.blitzStarted=true;
  _fcSess.blitzDone=false;
  _fcSess.blitzLeft=60;
  _fcSess.blitzScore=0;
  _fcSess.idx=0;
  state.fcFlip=false;
  stopFcBlitzTimer();
  _fcSess.blitzTimer=setInterval(()=>{
   _fcSess.blitzLeft--;
   const el=$("#fcBlitzTime");
   if(el)el.textContent="⏱ "+_fcSess.blitzLeft+"s";
   if(_fcSess.blitzLeft<=0){
    stopFcBlitzTimer();
    _fcSess.blitzDone=true;
    const prev=Number(localStorage.getItem(fcBestKey(forcedCode))||0);
    if(_fcSess.blitzScore>prev)localStorage.setItem(fcBestKey(forcedCode),String(_fcSess.blitzScore));
    reRender();
   }
  },1000);
  reRender();
 };
 const bAgain=$("#fcBlitzAgain");
 if(bAgain)bAgain.onclick=()=>{syncFcSession(forcedCode,true);_fcSess.blitz=true;reRender();$("#fcBlitzGo")?.click();};
 const bExit=$("#fcExitBlitz");
 if(bExit)bExit.onclick=()=>{stopFcBlitzTimer();_fcSess.blitz=false;syncFcSession(forcedCode,true);reRender();};

 // Summary handlers
 const rMiss=$("#fcRetryMissed");
 if(rMiss)rMiss.onclick=()=>{const ids=new Set(_fcSess.missedIds);syncFcSession(forcedCode,true,ids);reRender();};
 const rDeck=$("#fcRestartDeck");
 if(rDeck)rDeck.onclick=()=>{syncFcSession(forcedCode,true);reRender();};

 const q=_fcSess.queue;
 if(!q.length||_fcSess.idx>=q.length)return;
 const card=q[_fcSess.idx];

 const openNoteBtn=$("#fcOpenNote");
 if(openNoteBtn)openNoteBtn.onclick=e=>{e.stopPropagation();stopFcBlitzTimer();openTopic(openNoteBtn.dataset.tid);};

 const doFlip=()=>{
  state.fcFlip=!state.fcFlip;
  const bEl=$("#fcCardBox");
  if(bEl){
   bEl.classList.toggle("is-flipped",state.fcFlip);
   const act=$("#fcActionsRow");
   if(act){
    act.innerHTML=_fcSess.blitz
     ? (state.fcFlip
       ? '<button type="button" class="fc2-rate fc2-r-hard" id="fcRateSkip">Skip</button><button type="button" class="fc2-rate fc2-r-good" id="fcRateGood">Got It (+1) →</button>'
       : '<button type="button" class="ph-btn-primary fc2-flip-main" id="fcFlipBtn">Reveal Answer (Space)</button>')
     : (state.fcFlip
       ? '<button type="button" class="fc2-rate fc2-r-again" id="fcRateAgain"><kbd>1</kbd> Again <span>ভুলে গেছি</span></button><button type="button" class="fc2-rate fc2-r-hard" id="fcRateHard"><kbd>2</kbd> Hard <span>আটকে গেছি</span></button><button type="button" class="fc2-rate fc2-r-good" id="fcRateGood"><kbd>3</kbd> Got It <span>পাক্কা পারি</span></button>'
       : '<div class="fc2-nav-row"><button type="button" class="fc2-btn" id="fcPrev">← Prev</button><button type="button" class="ph-btn-primary fc2-flip-main" id="fcFlipBtn">Reveal Answer</button><button type="button" class="fc2-btn" id="fcNext">Next →</button><button type="button" class="fc2-btn fc2-btn-ghost" id="fcShuf">Shuffle</button></div>');
    bindFlashcards(forcedCode);
   }
  }else{reRender();}
 };
 const box=$("#fcCardBox");
 if(box){
  box.onclick=e=>{if(e.target&&e.target.closest&&e.target.closest("#fcOpenNote"))return;doFlip();};
  box.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();doFlip();}};
 }
 const fb=$("#fcFlipBtn"); if(fb)fb.onclick=doFlip;
 const pv=$("#fcPrev"); if(pv)pv.onclick=()=>{_fcSess.idx=(_fcSess.idx-1+q.length)%q.length;state.fcFlip=false;reRender();};
 const nx=$("#fcNext"); if(nx)nx.onclick=()=>{_fcSess.idx=(_fcSess.idx+1)%q.length;state.fcFlip=false;reRender();};
 const sh=$("#fcShuf"); if(sh)sh.onclick=()=>{
  for(let i=q.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]];}
  _fcSess.idx=0;state.fcFlip=false;reRender();
 };

 const advance=()=>{
  state.fcFlip=false;
  _fcSess.idx++;
  if(_fcSess.blitz){
   if(_fcSess.idx>=q.length)_fcSess.idx=0;
  }else if(_fcSess.idx>=q.length){
   _fcSess.done=true;
  }
  reRender();
 };

 const rAgain=$("#fcRateAgain");
 if(rAgain)rAgain.onclick=()=>{
  _fcSess.missedIds.add(card.id);
  _fcSess.streak=0;
  const ins=Math.min(_fcSess.idx+4,q.length);
  q.splice(ins,0,card);
  advance();
 };
 const rHard=$("#fcRateHard");
 if(rHard)rHard.onclick=()=>{
  _fcSess.missedIds.add(card.id);
  _fcSess.streak=0;
  q.push(card);
  advance();
 };
 const rSkip=$("#fcRateSkip");
 if(rSkip)rSkip.onclick=()=>{
  _fcSess.streak=0;
  advance();
 };
 const rGood=$("#fcRateGood");
 if(rGood)rGood.onclick=()=>{
  const m=load(K.fc,{});
  m[card.id]=true;
  save(K.fc,m);
  _fcSess.gotIds.add(card.id);
  _fcSess.missedIds.delete(card.id);
  _fcSess.streak++;
  if(_fcSess.streak>_fcSess.bestStreak)_fcSess.bestStreak=_fcSess.streak;
  if(_fcSess.blitz)_fcSess.blitzScore++;
  advance();
 };
}

function openFcDeck(code,opts){
 stopFcBlitzTimer();
 _fcSess.blitz=false;
 state.fcCourse=code;
 state.fcIdx=0;
 state.fcFlip=false;
 if(opts&&typeof opts.imp==="boolean")state.fcImpOnly=opts.imp;
 if(opts&&typeof opts.phase==="string")state.fcPhase=opts.phase;
 syncFcSession("",true);
 vFlashcards();
 renderMath();
 window.scrollTo({top:0,behavior:"smooth"});
}

function vFlashcards(){
 const all=getAllFlashcards();
 const mastered=load(K.fc,{});
 const totalDone=all.filter(x=>mastered[x.id]).length;
 const totalImp=all.filter(x=>x.imp).length;
 const totalPct=all.length?Math.round((totalDone/all.length)*100):0;
 const orderedCodes=["CSE-3111","CSE-3113","CSE-3121","EEE-2121","MAT-3151","CSE-3112","EEE-2122","CSE-3114"];
 const extraCodes=[...new Set(all.map(x=>x.course))].filter(c=>!orderedCodes.includes(c));
 const codes=[...orderedCodes.filter(c=>all.some(x=>x.course===c)),...extraCodes];

 // --- MODE 1: SUBJECT-WISE DECK HUB ---
 if(!state.fcCourse){
  stopFcBlitzTimer();
  const decksHTML=codes.map(cd=>{
   const list=all.filter(x=>x.course===cd);
   const m=fcDeckMeta(cd);
   const c=DATA.courses.find(x=>x.code===cd)||{id:"extra",code:cd,name:m.title,type:"theory"};
   const done=list.filter(x=>mastered[x.id]).length;
   const midN=list.filter(x=>x.phase==="Mid").length;
   const finN=list.filter(x=>x.phase==="Final").length;
   const pct=list.length?Math.round((done/list.length)*100):0;
   const isLab=c.type==="lab";
   const badgeCls=isLab?"cd-badge-lab":"cd-badge-theory";
   const badgeTxt=isLab?"Lab":"Theory";
   const metaLine=`${list.length} cards · Mid ${midN} · Final ${finN}`;
   return `<article class="bt-course-card">
    ${renderCourseCover(c,{showBadge:true,badgeCls,badgeTxt,metaText:metaLine,onclick:`openFcDeck('${esc(cd)}',{imp:false,phase:''})`})}
    <div class="bt-course-body">
     <h4 onclick="openFcDeck('${esc(cd)}',{imp:false,phase:''})">${esc(c.name)}</h4>
     <div class="bt-mini-prog"><span class="ph-prog-bar"><i style="width:${pct}%"></i></span><span>${pct}%</span></div>
     <button type="button" class="ph-btn-primary bt-card-btn" onclick="openFcDeck('${esc(cd)}',{imp:false,phase:''})">Start Deck</button>
    </div>
   </article>`;
  }).join("");

  $("#app").innerHTML=`<div class="fc-hub">
   <section class="blog-hero-bar">
    <div class="blog-hero-left" style="flex:1;min-width:220px">
     <h1 class="blog-hero-title" style="margin:0">Flashcard Decks</h1>
     <p class="blog-hero-sub" style="margin:.3rem 0 0">${all.length} active-recall cards · ${totalDone} mastered (${totalPct}%)</p>
    </div>
    <div class="ph-hero-actions">
     <button type="button" class="ph-btn-primary" onclick="openFcDeck('__ALL__',{imp:true,phase:''})">High-Yield (${totalImp})</button>
     <button type="button" class="ph-btn-outline" onclick="openFcDeck('__ALL__',{imp:false,phase:''})">Mix All (${all.length})</button>
    </div>
   </section>
   <div class="bt-course-grid mt">${decksHTML}</div>
  </div>`;
  injectHubSubbar("practice","flashcards");
  return;
 }

 // --- MODE 2: CLEAN 3D ACTIVE RECALL DECK ---
 const isAll=state.fcCourse==="__ALL__";
 const curMeta=isAll?{title:"All Subjects Mix",short:"All Sem 5"}:fcDeckMeta(state.fcCourse);
 const html=`<div class="fc2-shell">
  <div class="fc2-topbar">
   <button type="button" class="fc2-back-btn" id="fcBackDecks">← Decks</button>
   <select id="fcCourseSel" class="fc2-sel" aria-label="Switch subject deck">
    <option value="__ALL__" ${isAll?"selected":""}>All Subjects Mix</option>
    ${codes.map(cd=>`<option value="${esc(cd)}" ${state.fcCourse===cd?"selected":""}>${esc(cd)} — ${esc(fcDeckMeta(cd).short)}</option>`).join("")}
   </select>
   <div class="fc2-seg" role="group" aria-label="Filter by term">
    <button type="button" class="fc2-seg-btn ${!state.fcPhase?"on":""}" data-fc-phase="">All</button>
    <button type="button" class="fc2-seg-btn ${state.fcPhase==="Mid"?"on":""}" data-fc-phase="Mid">Mid</button>
    <button type="button" class="fc2-seg-btn ${state.fcPhase==="Final"?"on":""}" data-fc-phase="Final">Final</button>
   </div>
   <div class="fc2-toggles">
    <button type="button" id="fcImpBtn" class="fc2-chip ${state.fcImpOnly?"on":""}">High-Yield</button>
    <button type="button" id="fcUnmBtn" class="fc2-chip ${state.fcUnmastered?"on":""}">Unmastered</button>
   </div>
   <div class="fc2-seg fc2-mode-seg" role="group" aria-label="Study mode">
    <button type="button" class="fc2-seg-btn ${!_fcSess.blitz?"on":""}" id="fcModeClassic">Classic</button>
    <button type="button" class="fc2-seg-btn ${_fcSess.blitz?"on":""}" id="fcModeBlitz">60s Blitz</button>
   </div>
  </div>
  <div class="fc2-stage-outer">${flashcardsHTML("")}</div>
 </div>`;
 $("#app").innerHTML=html;
 injectHubSubbar("practice","flashcards");

 const backBtn=$("#fcBackDecks"); if(backBtn)backBtn.onclick=()=>{stopFcBlitzTimer();_fcSess.blitz=false;state.fcCourse="";state.fcPhase="";state.fcImpOnly=false;state.fcUnmastered=false;state.fcFlip=false;vFlashcards();};
 const cs=$("#fcCourseSel"); if(cs)cs.onchange=()=>{state.fcCourse=cs.value;state.fcFlip=false;syncFcSession("",true);vFlashcards();renderMath();};
 $$("[data-fc-phase]").forEach(b=>b.onclick=()=>{state.fcPhase=b.dataset.fcPhase||"";state.fcFlip=false;syncFcSession("",true);vFlashcards();renderMath();});
 const ib=$("#fcImpBtn"); if(ib)ib.onclick=()=>{state.fcImpOnly=!state.fcImpOnly;state.fcFlip=false;syncFcSession("",true);vFlashcards();renderMath();};
 const ub=$("#fcUnmBtn"); if(ub)ub.onclick=()=>{state.fcUnmastered=!state.fcUnmastered;state.fcFlip=false;syncFcSession("",true);vFlashcards();renderMath();};
 const mCls=$("#fcModeClassic"); if(mCls)mCls.onclick=()=>{if(_fcSess.blitz){stopFcBlitzTimer();_fcSess.blitz=false;syncFcSession("",true);vFlashcards();renderMath();}};
 const mBlz=$("#fcModeBlitz"); if(mBlz)mBlz.onclick=()=>{if(!_fcSess.blitz){stopFcBlitzTimer();_fcSess.blitz=true;syncFcSession("",true);vFlashcards();renderMath();}};
 bindFlashcards("");
}

// ---------- export/import & global search/shortcuts ----------
$("#themeToggle").onclick=()=>{applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");const sb=document.querySelector(".sidebar")||$("#sideNav"),mt=$("#mobNavToggle");if(sb)sb.classList.remove("mob-open");if(mt)mt.setAttribute("aria-expanded","false");};
function closeHeadSearch(){
 const p=document.getElementById("phSearchPop"); if(p)p.classList.remove("is-open");
 const r=document.getElementById("headResults"); if(r)r.classList.add("hide");
}
window.closeHeadSearch=closeHeadSearch;
$("#headSearch").addEventListener("input",e=>{
 const s=e.target.value.trim().toLowerCase(); const box=$("#headResults");
 if(s.length<2){box.classList.add("hide");box.innerHTML="";return}
 const tHits=DATA.topics.filter(t=>(t.title+" "+t.shortTitle+" "+t.guideFile+" "+t.folder).toLowerCase().includes(s)).slice(0,5).map(t=>`<button type="button" onclick="closeHeadSearch();openTopic('${t.id}')"><span class="badge b-mid" style="margin-right:.4rem">Topic</span>${esc(t.shortTitle)} <span class="mut small">— ${esc(courseById(t.course).code)}</span></button>`);
 const bHits=DATA.topics.filter(t=>{const st=window.getBlogStory?window.getBlogStory(t):null;return st&&((st.hook||"")+" "+(st.tag||"")+" "+t.shortTitle).toLowerCase().includes(s)}).slice(0,3).map(t=>`<button type="button" onclick="closeHeadSearch();openBlogPost('${t.id}')"><span class="badge b-done" style="margin-right:.4rem">Blog</span>${esc(t.shortTitle)}</button>`);
 const rHits=[];
 for(const [cid,list] of [...Object.entries(DATA.resources||{}),["extra",EXTRA_RESOURCES]]){
  const subCode=cid==="extra"?"EXTRA":((courseById(cid)||{}).code||"");
  for(const r of list){if(r.href&&!isHtmlRes(r)&&(r.name+" "+(r.folder||"")+" "+subCode).toLowerCase().includes(s)){const rIdx=regResItem({name:r.name,href:r.href,previewUrl:r.previewUrl||"",kind:r.kind||"File",folder:r.folder||"course root",sub:subCode});rHits.push(`<button type="button" onclick="closeHeadSearch();openResByIdx(${rIdx})"><span class="badge b-lab" style="margin-right:.4rem">${esc(r.kind||"File")}</span>${esc(r.name)}</button>`);}}
 }
 const allHits=[...tHits,...bHits,...rHits.slice(0,4)];
 box.innerHTML=allHits.length?allHits.join(""):`<p class="small mut" style="padding:.4rem .6rem">Kono topic, blog ba PDF pai ni.</p>`;
 box.classList.remove("hide");
});
document.addEventListener("keydown",e=>{
 const modalOpen=$("#resViewerModal")&&!$("#resViewerModal").classList.contains("hide");
 if(modalOpen){
  if(e.key==="Escape"){closeResourceViewer();return}
  if((e.ctrlKey||e.metaKey)&&["s","p","u"].includes(e.key.toLowerCase())){e.preventDefault();toast("View-Only mode — download & print disabled.");return}
 }
 const tag=(e.target&&e.target.tagName||"").toLowerCase();
 const typing=tag==="input"||tag==="textarea"||tag==="select";
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();const p=$("#phSearchPop");if(p)p.classList.add("is-open");const hs=$("#headSearch");if(hs){hs.focus();hs.select();}return}
 if(!typing&&e.key==="/"){e.preventDefault();const p=$("#phSearchPop");if(p)p.classList.add("is-open");const hs=$("#headSearch");if(hs){hs.focus();hs.select();}return}
 if(e.key==="Escape"){closeHeadSearch();$("#headSearch")?.blur();return}
 if(!typing&&(state.view==="flashcards"||(state.view==="course"&&state.courseTab==="flashcards"))){
  if(e.key===" "){e.preventDefault();if($("#fcFlipBtn"))$("#fcFlipBtn").click();else $("#fcCardBox")?.click();}
  else if(e.key==="1"){$("#fcRateAgain")?.click();}
  else if(e.key==="2"){$("#fcRateHard")?.click();$("#fcRateSkip")?.click();}
  else if(e.key==="3"){$("#fcRateGood")?.click();}
  else if(e.key==="ArrowRight"){$("#fcNext")?.click();}
  else if(e.key==="ArrowLeft"){$("#fcPrev")?.click();}
 }
});
const _closeSearchOutside=e=>{const p=document.getElementById("phSearchPop");if(!p||!p.classList.contains("is-open"))return;const t=e.target;if(!t||!t.closest||!t.closest(".ph-search-pop-wrap"))closeHeadSearch();};
document.addEventListener("pointerdown",_closeSearchOutside,true);
document.addEventListener("click",_closeSearchOutside,true);
const _hsEl=$("#headSearch");
if(_hsEl){_hsEl.addEventListener("blur",()=>{setTimeout(()=>{const ae=document.activeElement;if(!ae||!ae.closest||!ae.closest(".ph-search-pop-wrap"))closeHeadSearch();},140);});}

// ---------- motion: scroll reveal + subtle tilt ----------
const REDUCED=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function bindReveal(){
 const els=$$("#app .card,#app .topic-item,#app .lec-card,#app .yt-card,#app .qcard,#app .article,#app .flag,#app .sourcebox,#app .firstbox,#app .objbox,#app .steps li,#app .pl");
 if(!els.length)return;
 if(REDUCED()||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
 const vh=window.innerHeight||800;
 const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:0,rootMargin:"80px 0px 80px 0px"});
 els.forEach(e=>{
  const r=e.getBoundingClientRect();
  if(r.top<vh+80){e.classList.add("in");}else{e.classList.add("reveal");io.observe(e);}
 });
}
function bindTilt(){
 if(REDUCED()||!matchMedia("(pointer: fine)").matches)return;
 $$("#app .tilt").forEach(el=>{
  el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateX(${(-py*5).toFixed(2)}deg) rotateY(${(px*6).toFixed(2)}deg) translateY(-2px)`});
  el.addEventListener("mouseleave",()=>{el.style.transform=""});
 });
}

// ---------- clean step-by-step dry-run trace cards ----------
function rnRenderDryRunTrace(headers,rows){
 if(!Array.isArray(headers)||!Array.isArray(rows)||!rows.length)return "";
 const isEmptyCell=v=>{const s=String(v==null?"":v).trim();return !s||s==="—"||s==="-"||s==="–";};
 const lastIdx=headers.length-1;
 const hasWhy=lastIdx>=2&&/why|reason|explain|note/i.test(String(headers[lastIdx]||""));
 const stepsHtml=rows.map((r,idx)=>{
  const lineVal=r[0]!=null?String(r[0]).trim():String(idx+1);
  const lineLbl=/^(line|step)/i.test(String(headers[0]||""))?`${headers[0]} ${lineVal}`:lineVal;
  const stmtVal=r[1]!=null?String(r[1]).trim():"";
  const states=[];
  let outVal="";
  let outLbl="Console Output";
  const endMid=hasWhy?lastIdx:headers.length;
  for(let i=2;i<endMid;i++){
   const h=String(headers[i]||"").trim();
   const val=r[i]!=null?String(r[i]).trim():"";
   if(/output|console|print/i.test(h)){
    if(!isEmptyCell(val)){outVal=val;outLbl=h;}
   }else if(!isEmptyCell(val)){
    states.push({label:h,val});
   }
  }
  const whyVal=hasWhy&&!isEmptyCell(r[lastIdx])?String(r[lastIdx]).trim():"";
  return `<div class="rn-trace-step">
   <div class="rn-trace-head">
    <span class="rn-trace-line">${esc(lineLbl)}</span>
    <code class="rn-trace-stmt">${esc(stmtVal)}</code>
   </div>
   ${states.length?`<div class="rn-trace-grid">${states.map(st=>`<div class="rn-trace-cell"><span class="rn-trace-lbl">${esc(st.label)}</span><div class="rn-trace-val">${rnInline(st.val)}</div></div>`).join("")}</div>`:""}
   ${outVal?`<div class="rn-trace-out"><span class="rn-trace-out-lbl">${esc(outLbl)}</span><code>${esc(outVal)}</code></div>`:""}
   ${whyVal?`<div class="rn-trace-why"><strong>Why:</strong> ${rnInline(whyVal)}</div>`:""}
  </div>`;
 }).join("");
 return `<div class="rn-trace-wrap"><div class="rn-trace-bar"><span class="rn-table-title">Execution Order &amp; Step-by-Step Dry-Run Trace</span><span class="rn-trace-count">${rows.length} steps</span></div><div class="rn-trace-list">${stepsHtml}</div></div>`;
}

// ---------- reusable compact YouTube video list ----------
function extractYtId(url,fallbackId){
 const m=String(url||"").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
 return m?m[1]:(fallbackId||"");
}
function renderYtList(videos){
 if(!Array.isArray(videos)||!videos.length)return "";
 return `<div class="yt-embed-grid">${videos.map(v=>{
  const vid=extractYtId(v.url,v.id);
  const meta=[];
  if(v.ch&&String(v.ch).trim())meta.push(esc(v.ch));
  if(v.dur&&String(v.dur).trim())meta.push(esc(v.dur));
  if(!vid){
   const href=v.url||"#";
   return `<a class="yt-embed-card yt-embed-fallback" href="${esc(href)}" target="_blank" rel="noopener noreferrer"><div class="yt-embed-info"><div class="yt-embed-title">${esc(v.title||"")}</div>${meta.length?`<div class="yt-embed-sub">${meta.join(" · ")}</div>`:""}</div></a>`;
  }
  return `<article class="yt-embed-card"><div class="yt-embed-frame"><iframe src="https://www.youtube-nocookie.com/embed/${esc(vid)}?rel=0" title="${esc(v.title||"YouTube Video")}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div><div class="yt-embed-info"><div class="yt-embed-title">${esc(v.title||"")}</div>${meta.length?`<div class="yt-embed-sub">${meta.join(" · ")}</div>`:""}</div></article>`;
 }).join("")}</div>`;
}

// ---------- router ----------
function renderNavCountdown(){
 const el=$("#navCountdown"); if(!el)return;
 const midD=Math.max(0,daysUntil("2027-02-28"));
 el.innerHTML=`<span class="nc-pill nc-mid"><span class="nc-lab">Mid PL</span><span class="nc-dot" aria-hidden="true"></span><span class="nc-days">${midD}d</span></span>`;
}
function vMocks(){
 let html=`<section class="blog-hero-bar">
  <div class="blog-hero-left" style="flex:1;min-width:220px">
   <span class="blog-hero-kicker">Timed Practice</span>
   <h1 class="blog-hero-title">Mock Exams &amp; Quick Practice</h1>
   <p class="blog-hero-sub">Jekono course-er Mid ba Final timed mock test 1 click-e shuru koro</p>
  </div>
  <span class="ph-an-pill">${DATA.questions.length} Total Questions</span>
 </section>
 <div class="bt-course-grid mt">${DATA.courses.map(c=>{
  const allQ=qsOf(c.id,"").length;
  const midQ=qsOf(c.id,"Mid").length;
  const finQ=qsOf(c.id,"Final").length;
  const metaLine=`${allQ} questions · Mid ${midQ} · Final ${finQ}`;
  const firstClick=midQ?`startMock('${c.id}','Mid')`:(finQ?`startMock('${c.id}','Final')`:`openCourse('${c.id}','practice')`);
  return `<article class="bt-course-card">
   ${renderCourseCover(c,{metaText:metaLine,onclick:firstClick})}
   <div class="bt-course-body">
    <h4 onclick="${firstClick}">${esc(c.name)}</h4>
    <div class="mock-actions">
     ${midQ?`<button type="button" class="ph-btn-primary" onclick="startMock('${c.id}','Mid')">Mid (${midQ})</button>`:""}
     ${finQ?`<button type="button" class="ph-btn-outline" onclick="startMock('${c.id}','Final')">Final (${finQ})</button>`:""}
     ${!midQ&&!finQ?`<button type="button" class="ph-btn-outline" onclick="openCourse('${c.id}','practice')">Practice</button>`:""}
    </div>
   </div>
  </article>`;
 }).join("")}</div>`;
 $("#app").innerHTML=html;
}
function injectHubSubbar(group,active){
 const app=$("#app"); if(!app)return;
 if(group==="practice"){
  const due=load(K.mist,[]).filter(m=>m.retryDate<=dhakaDate()&&!m.done).length;
  const tabs=[
   {id:"flashcards",label:"Flashcards"},
   {id:"mistakes",label:`Mistakes${due?` (${due})`:""}`},
   {id:"mocks",label:"Mock Exams"}
  ];
  const bar=document.createElement("div");
  bar.className="hub-subbar";
  bar.setAttribute("role","tablist");
  bar.innerHTML=tabs.map(t=>`<button type="button" role="tab" class="hub-tab ${active===t.id?"active":""}" aria-selected="${active===t.id?"true":"false"}" onclick="navigate('${t.id}')">${t.label}</button>`).join("");
  app.prepend(bar);
  return;
 }

 // Tools Command Center: Live 3-chip strip + clean tab bar with live counts
 let nextChip="No classes scheduled";
 let nextLive=false;
 try{
  const routine=getClassRoutine();
  const ni=window.FailtushReminders?window.FailtushReminders.getNextClassInfo(routine):null;
  if(ni&&ni.entry){
   const e=ni.entry;
   const m=crCourseMeta(e);
   const fmt=window.FailtushReminders.fmtDur;
   if(ni.status==="ongoing"){
    nextLive=true;
    nextChip=`LIVE · ${m.code}${e.r?" ("+e.r+")":""} · ${fmt(ni.minsLeft)} left`;
   }else if(ni.day===dhakaWeekday()){
    nextChip=`Next · ${m.code}${e.r?" · "+e.r:""} · in ${fmt(ni.minsUntil)}`;
   }else{
    nextChip=`Next · ${ni.day.slice(0,3)} ${m.code}${e.r?" · "+e.r:""}`;
   }
  }
 }catch(_){}

 let hwPend=0;
 try{
  const cpMap=load(HW_CP_KEY,{});
  const cust=load(HW_CUST_KEY,[]);
  for(const c of DATA.courses){
   (DATA.assessSuggest[c.id]||[]).forEach((_,i)=>{if(!cpMap[c.id+"_"+i])hwPend++;});
  }
  cust.forEach(x=>{if(x&&!x.done)hwPend++;});
 }catch(_){}

 const allSt=topicStatus();
 const totalTopics=DATA.topics.length;
 const revDone=DATA.topics.filter(t=>(allSt[t.id]||{}).status==="Revised").length;
 const pyqCnt=(window.PYQ_BANK_DATA||[]).length;

 const tabs=[
  {id:"classroutine",label:"Class Routine"},
  {id:"homework",label:`Homework${hwPend?` <span class="tl-tab-cnt">${hwPend}</span>`:""}`},
  {id:"qbank",label:`Question Bank${pyqCnt?` <span class="tl-tab-cnt">${pyqCnt}</span>`:""}`},
  {id:"studynotes",label:`Study Notes <span class="tl-tab-cnt">${revDone}/${totalTopics}</span>`}
 ];

 const wrap=document.createElement("div");
 wrap.className="tl-cmd-wrap";
 wrap.innerHTML=`<div class="tl-live-strip">
  <button type="button" class="tl-chip${nextLive?" is-live":""}" onclick="navigate('classroutine')">
   <span class="tl-dot${nextLive?" is-live":""}"></span>
   <span>${esc(nextChip)}</span>
  </button>
  <button type="button" class="tl-chip" onclick="navigate('homework')">
   <span class="tl-chip-k">HW</span>
   <span>${hwPend?hwPend+" pending":"All done"}</span>
  </button>
  <button type="button" class="tl-chip" onclick="navigate('studynotes')">
   <span class="tl-chip-k">Revised</span>
   <span>${revDone} / ${totalTopics}</span>
  </button>
 </div>
 <div class="hub-subbar tl-subbar" role="tablist">
  ${tabs.map(t=>`<button type="button" role="tab" class="hub-tab ${active===t.id?"active":""}" aria-selected="${active===t.id?"true":"false"}" onclick="navigate('${t.id}')">${t.label}</button>`).join("")}
 </div>`;
 app.prepend(wrap);
}

// ---------- Student Analytics (#analytics) ----------
function saDonutSvg(segments,centerTop,centerSub){
 const r=64,cx=90,cy=90,circ=2*Math.PI*r;
 const total=segments.reduce((a,s)=>a+Math.max(0,s.v),0);
 let offset=0;
 const arcs=total>0?segments.filter(s=>s.v>0).map(s=>{
  const len=(s.v/total)*circ;
  const el=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="22" stroke-dasharray="${len.toFixed(2)} ${(circ-len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>`;
  offset+=len;
  return el;
 }).join(""):`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e5e7eb" stroke-width="22"/>`;
 return `<svg class="sa-donut" viewBox="0 0 180 180" role="img" aria-label="${esc(centerTop)}">
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--sa-track,#e5e7eb)" stroke-width="22"/>
  ${arcs}
  <text x="${cx}" y="${centerSub?86:96}" text-anchor="middle" class="sa-donut-val">${esc(centerTop)}</text>
  ${centerSub?`<text x="${cx}" y="106" text-anchor="middle" class="sa-donut-sub">${esc(centerSub)}</text>`:""}
 </svg>`;
}
function vAnalytics(){
 const cid=state.anCourse||"";
 const ts=cid?topicsOf(cid):DATA.topics;
 const stMap=topicStatus();
 const bmMap=bookmarks();
 const notesMap=topicNotes();
 const allLogs=load(K.logs,[]);
 const allRes=load(K.res,[]);
 const allMist=load(K.mist,[]);
 const logs=cid?allLogs.filter(l=>l.subject===cid):allLogs;
 const mist=cid?allMist.filter(m=>m.course===cid):allMist;
 const qs=cid?qsOf(cid):DATA.questions;

 const totalT=ts.length||1;
 const revisedN=ts.filter(t=>(stMap[t.id]||{}).status==="Revised").length;
 const inProgN=ts.filter(t=>["Learning","Practiced"].includes((stMap[t.id]||{}).status)).length;
 const notStartN=Math.max(0,ts.length-revisedN-inProgN);
 const savedN=ts.filter(t=>bmMap[t.id]||(notesMap[t.id]&&notesMap[t.id].trim())).length;

 const scoredRes=allRes.filter(r=>r.autoMax>0);
 const sumScore=scoredRes.reduce((a,r)=>a+(Number(r.autoScore)||0),0);
 const sumMax=scoredRes.reduce((a,r)=>a+(Number(r.autoMax)||0),0);
 const quizAvg=sumMax>0?Math.round((sumScore/sumMax)*1000)/10:0;
 const openMist=mist.filter(m=>!m.done).length;

 // Weighted study health score from real tracked metrics
 const revRatio=revisedN/totalT;
 const progRatio=inProgN/totalT;
 const quizRatio=quizAvg/100;
 const noteRatio=Math.min(1,savedN/Math.max(1,Math.min(10,totalT)));
 const healthPct=Math.round((revRatio*50+progRatio*15+quizRatio*25+noteRatio*10)*100)/100;
 const healthRem=Math.max(0,100-healthPct);

 const healthSvg=saDonutSvg([
  {v:revRatio*50,color:"#1d4ed8"},
  {v:progRatio*15,color:"#eab308"},
  {v:quizRatio*25,color:"#7c3aed"},
  {v:noteRatio*10,color:"#10b981"},
  {v:healthRem,color:"var(--sa-track,#e5e7eb)"}
 ],healthPct.toFixed(1)+"%","");

 const quizSvg=saDonutSvg([
  {v:quizAvg,color:"#0a58ca"},
  {v:Math.max(0,100-quizAvg),color:"var(--sa-track,#e5e7eb)"}
 ],quizAvg.toFixed(1)+"%","Avg mark%");

 // Month activity calendar
 const todayIso=dhakaDate();
 const curYM=state.anMonth||todayIso.slice(0,7);
 const [yr,mo]=curYM.split("-").map(Number);
 const daysInMo=new Date(yr,mo,0).getDate();
 const dayMins={};
 logs.forEach(l=>{if(l.date&&l.date.startsWith(curYM)){const d=Number(l.date.slice(8,10));dayMins[d]=(dayMins[d]||0)+(Number(l.minutes)||0);}});
 allRes.forEach(r=>{if(r.date&&r.date.startsWith(curYM)){const d=Number(r.date.slice(8,10));dayMins[d]=(dayMins[d]||0)+1;}});
 const monthOpts=[];
 for(let off=-3;off<=2;off++){
  const dt=new Date(Number(todayIso.slice(0,4)),Number(todayIso.slice(5,7))-1+off,1);
  const ym=dt.getFullYear()+"-"+String(dt.getMonth()+1).padStart(2,"0");
  const lbl=dt.toLocaleString("en-US",{month:"short",year:"numeric"});
  monthOpts.push({ym,lbl});
 }
 let calHtml="";
 for(let d=1;d<=daysInMo;d++){
  const iso=`${curYM}-${String(d).padStart(2,"0")}`;
  const active=(dayMins[d]||0)>0;
  const isToday=iso===todayIso;
  const tip=active?`${iso}: ${dayMins[d]} min logged`:iso;
  calHtml+=`<span class="sa-day${active?" is-active":""}${isToday?" is-today":""}" title="${esc(tip)}">${d}</span>`;
 }

 // Study duration chart (last 7 or 14 days)
 const range=state.anRange===14?14:7;
 const pts=[];
 let totalRangeMins=0;
 for(let i=range-1;i>=0;i--){
  const iso=dhakaPlus(-i);
  const mins=logs.filter(l=>l.date===iso).reduce((a,l)=>a+(Number(l.minutes)||0),0);
  totalRangeMins+=mins;
  const dt=new Date(iso+"T12:00:00");
  const lbl=dt.getDate()+" "+dt.toLocaleString("en-US",{month:"short"});
  pts.push({iso,lbl,mins});
 }
 const totH=Math.floor(totalRangeMins/60), totM=totalRangeMins%60;
 const maxMin=Math.max(30,...pts.map(p=>p.mins));
 const chartW=420,chartH=165,padL=36,padR=10,padT=14,padB=28;
 const plotW=chartW-padL-padR, plotH=chartH-padT-padB;
 const ySteps=4;
 let gridLines="";
 for(let i=0;i<=ySteps;i++){
  const val=Math.round((maxMin/ySteps)*i);
  const y=padT+plotH-(i/ySteps)*plotH;
  gridLines+=`<line x1="${padL}" y1="${y.toFixed(1)}" x2="${chartW-padR}" y2="${y.toFixed(1)}" stroke="var(--sa-grid,#e5e7eb)" stroke-width="1"/>
   <text x="${padL-6}" y="${(y+3).toFixed(1)}" text-anchor="end" class="sa-ax">${val}m</text>`;
 }
 const barSlot=plotW/pts.length;
 const barW=Math.max(10,Math.min(28,barSlot*0.52));
 const barsSvg=pts.map((p,i)=>{
  const h=p.mins>0?Math.max(4,(p.mins/maxMin)*plotH):0;
  const x=padL+i*barSlot+(barSlot-barW)/2;
  const y=padT+plotH-h;
  const showLbl=range<=7||i%2===0||i===pts.length-1;
  return `<g>
   <title>${esc(p.lbl)}: ${p.mins} min</title>
   ${h>0?`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="5" fill="#2563eb"/>`:`<rect x="${x.toFixed(1)}" y="${(padT+plotH-2).toFixed(1)}" width="${barW.toFixed(1)}" height="2" rx="1" fill="var(--sa-grid,#e5e7eb)"/>`}
   ${showLbl?`<text x="${(x+barW/2).toFixed(1)}" y="${chartH-8}" text-anchor="middle" class="sa-ax">${esc(p.lbl)}</text>`:""}
  </g>`;
 }).join("");

 const infoIc=`<svg class="sa-info-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>`;
 $("#app").innerHTML=`<section class="sa-page">
  <div class="sa-top">
   <div class="sa-top-l">
    <label class="sa-sel-lbl" for="saCourseSel">Select Course:</label>
    <select id="saCourseSel" class="sa-sel">
     <option value="">All Courses (${DATA.courses.length})</option>
     ${DATA.courses.map(c=>`<option value="${esc(c.id)}" ${cid===c.id?"selected":""}>${esc(c.name)} (${esc(c.code)})</option>`).join("")}
    </select>
   </div>
  </div>

  <div class="sa-grid">
   <article class="sa-card">
    <div class="sa-card-h">
     <h2>Study Health Check</h2>
     <span class="sa-tip" title="Based on revised topics, in-progress lectures, practice quiz accuracy, and saved notes/bookmarks">${infoIc}</span>
    </div>
    <div class="sa-card-body sa-split">
     <div class="sa-donut-wrap">${healthSvg}</div>
     <ul class="sa-legend">
      <li><span class="sa-ic sa-ic-blue">✓</span><span class="sa-leg-t">Revised Topics</span><strong>${revisedN}/${ts.length}</strong></li>
      <li><span class="sa-ic sa-ic-amber">◷</span><span class="sa-leg-t">In Progress</span><strong>${inProgN}</strong></li>
      <li><span class="sa-ic sa-ic-violet">✎</span><span class="sa-leg-t">Practice &amp; Mock Avg</span><strong>${quizAvg}%</strong></li>
      <li><span class="sa-ic sa-ic-green">★</span><span class="sa-leg-t">Saved Notes &amp; Bookmarks</span><strong>${savedN}</strong></li>
      <li><span class="sa-ic sa-ic-muted">○</span><span class="sa-leg-t">Remaining Topics</span><strong>${notStartN}</strong></li>
     </ul>
    </div>
   </article>

   <article class="sa-card">
    <div class="sa-card-h">
     <h2>Practice &amp; Quiz Mark</h2>
     <span class="sa-tip" title="Average auto-graded score across your completed practice and mock exam sessions">${infoIc}</span>
    </div>
    <div class="sa-card-body sa-split">
     <div class="sa-donut-wrap">${quizSvg}</div>
     <div class="sa-stat-col">
      <div class="sa-stat-item"><span class="sa-dot sa-dot-blue"></span><div><span>Completed Sessions</span><strong>${allRes.length}</strong></div></div>
      <div class="sa-stat-item"><span class="sa-dot sa-dot-amber"></span><div><span>Pending Mistakes</span><strong>${openMist}</strong></div></div>
      <div class="sa-stat-item"><span class="sa-dot sa-dot-muted"></span><div><span>Total Practice Qs</span><strong>${qs.length}</strong></div></div>
     </div>
    </div>
   </article>

   <article class="sa-card">
    <div class="sa-card-h">
     <h2>Study Activity Track</h2>
     <div class="sa-card-tools">
      <select id="saMonthSel" class="sa-sel sa-sel-sm" aria-label="Select month">
       ${monthOpts.map(m=>`<option value="${m.ym}" ${curYM===m.ym?"selected":""}>${esc(m.lbl)}</option>`).join("")}
      </select>
      <span class="sa-tip" title="Highlighted dates show days with logged study sessions or practice quizzes">${infoIc}</span>
     </div>
    </div>
    <div class="sa-cal-grid">${calHtml}</div>
   </article>

   <article class="sa-card">
    <div class="sa-card-h">
     <h2>Study Duration</h2>
     <div class="sa-card-tools">
      <select id="saRangeSel" class="sa-sel sa-sel-sm" aria-label="Select range">
       <option value="7" ${range===7?"selected":""}>Weekly</option>
       <option value="14" ${range===14?"selected":""}>14 Days</option>
      </select>
      <span class="sa-tip" title="Daily study minutes logged from Study Timer or Routine logs">${infoIc}</span>
     </div>
    </div>
    <div class="sa-dur-pill">⏱ Total: <strong>${totH} Hours and ${totM} Minutes.</strong></div>
    <div class="sa-chart-wrap">
     <svg class="sa-chart" viewBox="0 0 ${chartW} ${chartH}" role="img" aria-label="Study duration bar chart">
      ${gridLines}
      ${barsSvg}
     </svg>
    </div>
   </article>
  </div>
 </section>`;

 const cSel=$("#saCourseSel"); if(cSel)cSel.onchange=()=>{state.anCourse=cSel.value;render();};
 const mSel=$("#saMonthSel"); if(mSel)mSel.onchange=()=>{state.anMonth=mSel.value;render();};
 const rSel=$("#saRangeSel"); if(rSel)rSel.onchange=()=>{state.anRange=Number(rSel.value)||7;render();};
}

// ---------- Bookmark History (#bookmarks) ----------
function vBookmarks(){
 const bmMap=bookmarks();
 const stMap=topicStatus();
 const q=(state.bmSearch||"").toLowerCase().trim();
 const cid=state.bmCourse||"";
 const allBm=DATA.topics.filter(t=>bmMap[t.id]);
 const filtered=allBm.filter(t=>{
  if(cid&&t.course!==cid)return false;
  if(!q)return true;
  const c=courseById(t.course);
  return (t.shortTitle+" "+t.title+" "+(c?c.name+" "+c.code:"")).toLowerCase().includes(q);
 });
 let userName="";
 try{const u=window.FailtushSync&&window.FailtushSync.getUser&&window.FailtushSync.getUser();if(u)userName=u.displayName||"";}catch(e){}
 const greet=userName?`Hello ${userName} — organize and revisit your saved lectures and exam topics here.`:"Organize and revisit your saved lectures, reading notes, and exam topics in one clean place.";

 $("#app").innerHTML=`<section class="bm-page">
  <header class="bm-head">
   <span class="bm-kicker">Saved Collection</span>
   <h1 class="bm-title">Bookmark History</h1>
   <p class="bm-sub">${esc(greet)}</p>
   <div class="bm-bar">
    <div class="bm-search-box">
     <svg class="bm-search-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
     <input type="search" id="bmSearchInp" class="bm-search-inp" placeholder="Search bookmarked topics…" value="${esc(state.bmSearch||"")}" aria-label="Search bookmarks">
    </div>
    <span class="bm-bar-sep" aria-hidden="true"></span>
    <select id="bmCourseSel" class="bm-course-sel" aria-label="Filter by course">
     <option value="">All Courses</option>
     ${DATA.courses.map(c=>`<option value="${esc(c.id)}" ${cid===c.id?"selected":""}>${esc(c.code)} · ${esc(c.name)}</option>`).join("")}
    </select>
   </div>
  </header>

  ${filtered.length?`<div class="bm-meta-row"><span>${filtered.length} bookmarked ${filtered.length===1?"topic":"topics"}</span></div>
  <div class="bm-grid">${filtered.map(t=>{
   const c=courseById(t.course);
   const st=(stMap[t.id]||{}).status||"Not Started";
   return `<article class="bm-card">
    <div class="bm-card-top">
     <span class="bm-course-tag">${esc(c?c.code:t.course)}</span>
     <span class="bm-phase-tag">${esc(t.phase)}</span>
     <button type="button" class="bm-unstar" title="Remove bookmark" aria-label="Remove bookmark" onclick="toggleBookmark('${t.id}')">★</button>
    </div>
    <h3 class="bm-card-title">${esc(t.shortTitle)}</h3>
    <p class="bm-card-desc">${esc(t.title)}</p>
    <div class="bm-card-foot">
     <span class="bm-status">${esc(st)}</span>
     <div class="bm-card-acts">
      <button type="button" class="bm-act-link" onclick="openBlogPost('${t.id}')">Blog</button>
      <button type="button" class="bm-act-main" onclick="openTopic('${t.id}')">Open Notes ›</button>
     </div>
    </div>
   </article>`;
  }).join("")}</div>`:`<div class="bm-empty">
   <div class="bm-empty-ic" aria-hidden="true">☆</div>
   <h3>${allBm.length?"No matching bookmarks":"No Bookmark!"}</h3>
   <p>${allBm.length?"Try clearing your search or switching the course filter.":"Tap the Bookmark button on any lecture or blog post to save it here for quick exam revision."}</p>
   <button type="button" class="ph-doc-pdf-btn" onclick="navigate('home')">Browse Subjects ›</button>
  </div>`}
 </section>`;

 const sEl=$("#bmSearchInp"); if(sEl)sEl.oninput=()=>{state.bmSearch=sEl.value;vBookmarks();const ni=$("#bmSearchInp");if(ni){ni.focus();ni.setSelectionRange(ni.value.length,ni.value.length);}};
 const cEl=$("#bmCourseSel"); if(cEl)cEl.onchange=()=>{state.bmCourse=cEl.value;vBookmarks();};
}

function fmtPyqRich(txt){
 const parts=String(txt||"").split(/```(\w*)\n([\s\S]*?)```/g);
 let out="";
 for(let i=0;i<parts.length;i+=3){
  const seg=(parts[i]||"").trim();
  if(seg){
   out+=seg.split(/\n+/).map(ln=>`<p class="rn-pyq-p">${rnInline(ln)}</p>`).join("");
  }
  if(i+2<parts.length){
   const lang=parts[i+1]||"java";
   const code=parts[i+2]||"";
   out+=rnRenderCodeBlock(code,lang);
  }
 }
 return out;
}
function renderPyqCard(pq,showTopicLink){
 const c=courseById(pq.course);
 const cCode=(c&&c.code)||(window.PYQ_SUBJECT_META&&window.PYQ_SUBJECT_META[pq.course]&&window.PYQ_SUBJECT_META[pq.course].code)||"";
 const t=DATA.topics.find(x=>x.id===pq.topicId);
 return `<article class="rn-pyq-card">
  <div class="rn-pyq-meta">
   <span class="rn-pyq-sem">${esc(pq.semester)} · ${esc(pq.examType)}</span>
   ${pq.qNo?`<span class="rn-pyq-qno">${esc(pq.qNo)}</span>`:""}
   ${pq.marks?`<span class="rn-pyq-marks">${esc(pq.marks)} Marks</span>`:""}
   ${showTopicLink&&cCode?`<span class="rn-pyq-course">${esc(cCode)}</span>`:""}
  </div>
  <div class="rn-pyq-q">${fmtPyqRich(pq.q)}</div>
  <details class="rn-pyq-ans-wrap">
   <summary class="rn-pyq-ans-sum"><span>Verified Exam Answer দেখো</span><span class="rn-rev-hint">Toggle</span></summary>
   <div class="rn-pyq-ans-body">
    ${pq.code?rnRenderCodeBlock(pq.code,"java"):""}
    ${fmtPyqRich(pq.a)}
   </div>
  </details>
  <div class="rn-pyq-foot">
   <span class="rn-pyq-src">Source: ${esc(pq.sourcePdf||"Verified PYQ PDF")}</span>
   ${showTopicLink&&t?`<button type="button" class="rn-pyq-topic-btn" onclick="openTopic('${t.id}')">${esc(t.shortTitle)} Note →</button>`:""}
  </div>
 </article>`;
}
function vQuestionBank(){
 const meta=window.PYQ_SUBJECT_META||{};
 if(state.arg&&typeof state.arg==="string"&&(DATA.courses.some(c=>c.id===state.arg)||meta[state.arg])){state.qbCourse=state.arg;state.arg=null;}
 const allPyqs=window.PYQ_BANK_DATA||[];
 const semesters=[...new Set(allPyqs.map(x=>x.semester))];
 const curC=state.qbCourse||"";
 const curE=state.qbExam||"";
 const curS=state.qbSem||"";
 const qStr=(state.qbSearch||"").trim().toLowerCase();
 const filtered=allPyqs.filter(p=>{
  if(curC&&p.course!==curC)return false;
  if(curE&&p.examType!==curE)return false;
  if(curS&&p.semester!==curS)return false;
  if(qStr&&!(p.q+" "+p.a+" "+p.semester+" "+(p.qNo||"")).toLowerCase().includes(qStr))return false;
  return true;
 });
 const subjMeta=curC?meta[curC]:null;
 const extraMetaTabs=Object.entries(meta).filter(([k,m])=>!DATA.courses.some(c=>c.id===k)&&allPyqs.some(p=>p.course===k)).map(([k,m])=>({id:k,code:m.code}));
 let html=`<div class="tl-qb-panel">
  <div class="tl-pill-scroll" role="tablist" aria-label="Filter by subject">
   <button type="button" class="tl-pill ${!curC?"is-active":""}" data-qbc="">All (${allPyqs.length})</button>
   ${DATA.courses.concat(extraMetaTabs).map(c=>{const cnt=allPyqs.filter(p=>p.course===c.id).length;return `<button type="button" class="tl-pill ${curC===c.id?"is-active":""}" data-qbc="${c.id}">${esc(c.code)} <span class="tl-pill-n">${cnt}</span></button>`;}).join("")}
  </div>
  <div class="tl-bar tl-qb-row">
   <div class="tl-seg" role="group" aria-label="Exam type">
    <button type="button" class="tl-seg-btn ${!curE?"is-active":""}" data-qbe="">All</button>
    <button type="button" class="tl-seg-btn ${curE==="Mid"?"is-active":""}" data-qbe="Mid">Mid</button>
    <button type="button" class="tl-seg-btn ${curE==="Final"?"is-active":""}" data-qbe="Final">Final</button>
   </div>
   <select id="qbSemSel" class="tl-sel" aria-label="Filter by semester">
    <option value="">All Semesters</option>
    ${semesters.map(s=>`<option value="${esc(s)}" ${curS===s?"selected":""}>${esc(s)}</option>`).join("")}
   </select>
   <input type="search" id="qbSearchInp" class="tl-search" placeholder="Search questions, topics, semester…" value="${esc(state.qbSearch)}">
   ${(curC||curE||curS||qStr)?`<button type="button" class="tl-btn" id="qbResetBtn">Reset</button>`:""}
  </div>
 </div>`;
 if(subjMeta&&subjMeta.status==="no_file"){
  html+=`<div class="qb-notice qb-notice-warn mt"><strong>কোনো Verified PYQ ফাইল নেই (${esc(subjMeta.code)})</strong><p>${esc(subjMeta.note)}</p></div>`;
 }else if(subjMeta&&subjMeta.status==="pending"){
  html+=`<div class="qb-notice qb-notice-info mt"><strong>PYQ Extraction Pending (${esc(subjMeta.code)})</strong><p>${esc(subjMeta.note)}</p></div>`;
 }
 if(filtered.length){
  html+=`<div class="rn-pyq-list mt">${filtered.map(pq=>renderPyqCard(pq,true)).join("")}</div>`;
 }else if(!subjMeta||subjMeta.status==="verified"){
  html+=`<div class="qb-notice mt"><p>এই ফিল্টারে কোনো verified PYQ পাওয়া যায়নি। অন্য সেমিস্টার বা সাবজেক্ট সিলেক্ট করো।</p></div>`;
 }
 $("#app").innerHTML=html;
 $$("[data-qbc]").forEach(b=>b.onclick=()=>{state.qbCourse=b.dataset.qbc;render();});
 $$("[data-qbe]").forEach(b=>b.onclick=()=>{state.qbExam=b.dataset.qbe;render();});
 const semEl=$("#qbSemSel"); if(semEl)semEl.onchange=()=>{state.qbSem=semEl.value;render();};
 const inp=$("#qbSearchInp"); if(inp)inp.oninput=e=>{state.qbSearch=e.target.value;const pos=inp.selectionStart;render();const ni=$("#qbSearchInp");if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch{}}};
 const rst=$("#qbResetBtn"); if(rst)rst.onclick=()=>{state.qbCourse="";state.qbExam="";state.qbSem="";state.qbSearch="";render();};
 bindBlogQuizAndCopy($("#app"));
}

function vStudyNotes(){
 const curC=state.snCourse||DATA.courses[0].id;
 const ts=topicsOf(curC);
 const allSt=topicStatus();
 const allNotes=topicNotes();
 const revCnt=ts.filter(t=>(allSt[t.id]||{}).status==="Revised").length;
 let html=`<div class="tl-bar tl-sn-bar">
  <div class="tl-pill-scroll" role="tablist" aria-label="Select course">
   ${DATA.courses.map(c=>`<button type="button" class="tl-pill ${curC===c.id?"is-active":""}" data-snc="${c.id}">${esc(c.code)}</button>`).join("")}
  </div>
  <span class="tl-meta-chip">${revCnt} / ${ts.length} revised</span>
 </div>
 <div class="sn-grid">${ts.map((t,i)=>{
  const st=allSt[t.id]||{status:"Not Started",withoutNotes:false};
  const note=allNotes[t.id]||"";
  return `<article class="sn-card">
   <div class="sn-card-head">
    <div class="sn-card-title"><span class="rn-lec-num">${String(i+1).padStart(2,"0")}</span> <strong>${esc(t.shortTitle)}</strong></div>
    <button type="button" class="tl-btn sn-open-btn" onclick="openTopic('${t.id}')">Open →</button>
   </div>
   <div class="sn-status-row">
    ${["Not Started","Learning","Practiced","Revised"].map(s=>`<button type="button" class="sn-st-btn ${st.status===s?"is-active":""}" onclick="markTopic('${t.id}','status','${s}')">${s}</button>`).join("")}
    <label class="sn-chk"><input type="checkbox" ${st.withoutNotes?"checked":""} onchange="markTopic('${t.id}','withoutNotes',this.checked)"> Note chara pari</label>
   </div>
   <textarea class="sn-textarea sn-compact-ta" rows="1" data-snt="${t.id}" placeholder="Quick personal note or formula…">${esc(note)}</textarea>
  </article>`;
 }).join("")}</div>`;
 $("#app").innerHTML=html;
 $$("[data-snc]").forEach(b=>b.onclick=()=>{state.snCourse=b.dataset.snc;render();});
 $$("[data-snt]").forEach(ta=>ta.addEventListener("input",()=>saveTopicNote(ta.dataset.snt,ta.value)));
}

let _lastRenderedKey="";
function render(){
 if(state.view==="coverpage"||state.view==="whiteboard"||state.view==="today"){state.view="home";state.arg=null;}
 if(state.view==="practice"){state.view="flashcards";}
 if(state.view==="routineTools"||state.view==="routine"){state.view="classroutine";}
 const practiceViews=["flashcards","mistakes","mocks","session","results"];
 const routineViews=["classroutine","homework","qbank","studynotes"];
 $$("[data-nav]").forEach(b=>b.classList.toggle("btn-p",b.dataset.nav===state.view||(state.view==="course"&&b.dataset.nav==="home")||(state.view==="sessioncourse"&&b.dataset.nav==="home")||(state.view==="blogpost"&&b.dataset.nav==="blog")||(practiceViews.includes(state.view)&&b.dataset.nav==="practice")||(routineViews.includes(state.view)&&b.dataset.nav==="routineTools")));
 $$("[data-bnav]").forEach(b=>b.classList.toggle("is-active",b.dataset.bnav===state.view||((state.view==="course"||state.view==="topic"||state.view==="sessioncourse")&&b.dataset.bnav==="home")||(state.view==="blogpost"&&b.dataset.bnav==="blog")||(practiceViews.includes(state.view)&&b.dataset.bnav==="practice")));
 const titles={home:"Home",resources:"Resources & PYQs",qbank:"Question Bank",studynotes:"Study Notes",practice:"Practice",flashcards:"Flashcards",mistakes:"Mistakes",mocks:"Mock Exams",routineTools:"Routine & Tools",classroutine:"Class Routine",homework:"Homework",sessions:"Sessions",sessioncourse:"Course Outline",blog:"Study Blog",blogpost:"Study Blog",auth:"Sign In",admin:"Admin Panel",analytics:"Student Analytics",bookmarks:"Bookmark History",session:state.session?.mode==="exam"?"Exam":"Practice",results:"Results"};
 let pt=titles[state.view]||"Study Hub";
 if(state.view==="course"&&courseById(state.arg))pt=courseById(state.arg).name;
 if(state.view==="topic"||state.view==="blogpost"){const tt=DATA.topics.find(x=>x.id===state.arg);if(tt)pt=(state.view==="blogpost"?"Blog: ":"")+tt.shortTitle}
 const ptEl=$("#pageTitle"); if(ptEl)ptEl.textContent=pt;
 const thBtn=$("#topHomeBtn"); if(thBtn)thBtn.classList.toggle("hide",state.view==="home");
 document.title="FAILTUSH";
 const due=load(K.mist,[]).filter(m=>m.retryDate<=dhakaDate()&&!m.done).length;
 const bd=$("#mistakeBadge");if(bd){bd.textContent=due;bd.classList.toggle("hide",!due);}
 renderNavCountdown();
 if(state.view==="home")vHome();
 else if(state.view==="course")vCourse();
 else if(state.view==="topic")vTopic();
 else if(state.view==="resources")vResources();
 else if(state.view==="qbank")vQuestionBank();
 else if(state.view==="studynotes")vStudyNotes();
 else if(state.view==="session")renderSession();
 else if(state.view==="results")vResults();
 else if(state.view==="flashcards")vFlashcards();
 else if(state.view==="homework")vHomework();
 else if(state.view==="sessions")vSessions();
 else if(state.view==="blog")vBlog();
 else if(state.view==="blogpost")vBlogPost();
 else if(state.view==="sessioncourse")vSessionCourse();
 else if(state.view==="classroutine")vClassRoutine();
 else if(state.view==="mistakes")vMistakes();
 else if(state.view==="mocks")vMocks();
 else if(state.view==="analytics"){if(isUserLoggedIn())vAnalytics();else if(!isAuthReady())renderAuthCheckingView();else renderLoginRequiredView("Student Analytics","View your course progress, quiz scores, and study streak by logging into your account.");}
 else if(state.view==="bookmarks"){if(isUserLoggedIn())vBookmarks();else if(!isAuthReady())renderAuthCheckingView();else renderLoginRequiredView("Bookmark History","Access and sync your bookmarked lectures, notes, and exam topics across devices.");}
 else if(state.view==="auth"){
  if(window.FailtushSync&&window.FailtushSync.renderAuthPage)window.FailtushSync.renderAuthPage($("#app"),state.arg);
  else{$("#app").innerHTML='<div class="card" style="max-width:420px;margin:2rem auto;text-align:center;padding:24px">Loading account…</div>';setTimeout(()=>{if(state.view==="auth"&&window.FailtushSync&&window.FailtushSync.renderAuthPage)render();},180);}
 }
 else if(state.view==="admin"){
  if(window.FailtushSync&&window.FailtushSync.renderAdminPage)window.FailtushSync.renderAdminPage($("#app"));
  else{$("#app").innerHTML='<div class="card" style="max-width:420px;margin:2rem auto;text-align:center;padding:24px">Loading admin panel…</div>';setTimeout(()=>{if(state.view==="admin"&&window.FailtushSync&&window.FailtushSync.renderAdminPage)render();},180);}
 }
 else{state.view="home";state.arg=null;vHome();}
 if(["flashcards","mistakes","mocks"].includes(state.view))injectHubSubbar("practice",state.view);
 if(["classroutine","homework","qbank","studynotes"].includes(state.view))injectHubSubbar("routineTools",state.view);
 if(window.ExamWeapons&&state.view==="home"&&SHOW_HOME_EXAM_WEAPONS)window.ExamWeapons.mountHome($("#app"));
 const _rk=state.view+":"+(state.arg||"");
 if(_rk!==_lastRenderedKey){
  _lastRenderedKey=_rk;
  resetScrollTop();
 }
 const appEl=$("#app");
 if(appEl&&!appEl.innerHTML.trim()){state.view="home";state.arg=null;vHome();}
 enhanceResponsiveTables(appEl);
 bindReveal(); bindTilt(); renderMath(appEl);
}
function enhanceResponsiveTables(root){
 const box=root||$("#app");
 if(!box)return;
 box.querySelectorAll("table").forEach(tbl=>{
  if(tbl.classList.contains("cr-matrix")||tbl.dataset.rtDone==="1")return;
  const theadTr=tbl.querySelector("thead tr");
  const firstTr=theadTr||tbl.querySelector("tr");
  if(!firstTr)return;
  const ths=Array.from(firstTr.querySelectorAll("th"));
  if(ths.length<2)return;
  const headers=ths.map(th=>(th.textContent||"").trim());
  const bodyRows=theadTr?Array.from(tbl.querySelectorAll("tbody tr")):Array.from(tbl.querySelectorAll("tr")).slice(1);
  if(!bodyRows.length)return;
  tbl.classList.add("rt-card-table");
  tbl.dataset.rtDone="1";
  const wrap=tbl.closest(".scrollx,.blog-table-wrap,.adm-table-wrap");
  if(wrap)wrap.classList.add("rt-wrap");
  const useCardHead=headers.length>=3;
  bodyRows.forEach(tr=>{
   const cells=Array.from(tr.children).filter(el=>el.tagName==="TD"||el.tagName==="TH");
   cells.forEach((cell,idx)=>{
    const lbl=headers[idx]||"";
    if(lbl)cell.setAttribute("data-label",lbl);
    if(useCardHead&&idx===0)cell.setAttribute("data-rt-head","1");
   });
  });
 });
}
function renderMath(el){
 const target=el||$("#app");
 if(!target||typeof window.renderMathInElement!=="function")return;
 try{
  window.renderMathInElement(target,{
   delimiters:[
    {left:"$$",right:"$$",display:true},
    {left:"$",right:"$",display:false},
    {left:"\\(",right:"\\)",display:false},
    {left:"\\[",right:"\\]",display:true}
   ],
   throwOnError:false,
   strict:false,
   ignoredTags:["script","noscript","style","textarea","pre","code"]
  });
 }catch(e){}
}
window.addEventListener("load",()=>renderMath());
$$("[data-nav]").forEach(b=>b.onclick=()=>{
 const sb=document.querySelector(".sidebar")||$("#sideNav"), mt=$("#mobNavToggle");
 if(sb){sb.classList.remove("mob-open");}
 if(mt){mt.setAttribute("aria-expanded","false");}
 if(b.dataset.nav==="subjects"){state.view="home";state.arg=null;render();const el=document.getElementById("subjectsSection");if(el)el.scrollIntoView()}else navigate(b.dataset.nav)
});
window.closeAllHeaderPops=function(except){
 if(except!=="nav"){
  const sb=document.querySelector(".sidebar")||$("#sideNav"),mt=$("#mobNavToggle");
  if(sb)sb.classList.remove("mob-open");
  if(mt)mt.setAttribute("aria-expanded","false");
 }
 if(except!=="auth"){
  const ap=$("#phAuthPop"),ab=$("#phAuthAvBtn"),mab=$("#mobMenuAvBtn");
  if(ap)ap.classList.remove("is-open");
  if(ab)ab.setAttribute("aria-expanded","false");
  if(mab)mab.setAttribute("aria-expanded","false");
 }
 if(except!=="search"){
  const sp=$("#phSearchPop");
  if(sp)sp.classList.remove("is-open");
 }
 if(except!=="notif"){
  const np=$("#phNotifPop");
  if(np)np.classList.remove("is-open");
 }
};
const _mobBtn=$("#mobNavToggle");
if(_mobBtn){
 _mobBtn.onclick=(e)=>{e.stopPropagation();const sb=document.querySelector(".sidebar")||$("#sideNav");if(!sb)return;const willOpen=!sb.classList.contains("mob-open");if(willOpen)window.closeAllHeaderPops("nav");const open=sb.classList.toggle("mob-open");_mobBtn.setAttribute("aria-expanded",String(open));};
 document.addEventListener("click",(e)=>{const sb=document.querySelector(".sidebar")||$("#sideNav");if(!sb||!sb.classList.contains("mob-open"))return;if(!sb.contains(e.target)&&!_mobBtn.contains(e.target)){sb.classList.remove("mob-open");_mobBtn.setAttribute("aria-expanded","false");}});
 document.addEventListener("keydown",(e)=>{if(e.key==="Escape")window.closeAllHeaderPops();});
}
const _mobSearchBtn=$("#mobMenuSearchBtn");
if(_mobSearchBtn){
 _mobSearchBtn.onclick=(e)=>{e.stopPropagation();window.closeAllHeaderPops("search");const p=$("#phSearchPop");if(p){p.classList.add("is-open");const hs=$("#headSearch");if(hs)hs.focus();}};
}
// expose used by inline onclick
window.openCourse=openCourse;window.openCoursePhase=openCoursePhase;window.openTopic=openTopic;window.openBlogPost=openBlogPost;window.openBlogSubject=openBlogSubject;window.navigate=navigate;window.startMock=startMock;
window.openResByIdx=openResByIdx;window.closeResourceViewer=closeResourceViewer;
function renderLoginRequiredView(title,desc){
 $("#app").innerHTML=`<section class="ph-lg-inline"><div class="ph-lg-card">
  <div class="ph-lg-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
  <h2>${esc(title)}</h2>
  <p>${esc(desc)}</p>
  <div class="ph-lg-acts">
   <button type="button" class="ph-btn-primary" onclick="if(window.FailtushSync&&window.FailtushSync.signIn)window.FailtushSync.signIn();else navigate('auth','login')">Login</button>
   <button type="button" class="ph-btn-outline" onclick="if(window.FailtushSync&&window.FailtushSync.signUp)window.FailtushSync.signUp();else navigate('auth','register')">Create Account</button>
  </div>
  <button type="button" class="ph-lg-skip" onclick="navigate('home')">← Back to Courses</button>
 </div></section>`;
}
function renderAuthCheckingView(){
 $("#app").innerHTML=`<section class="ph-lg-inline" style="min-height:60vh"><div class="ph-lg-card"><p class="mut" style="margin:0">Loading page…</p></div></section>`;
}
function renderAdminLockedView(title,backView){
 const bv=backView||"home";
 const backLbl=bv==="blog"?"← Back to Blog":"← Back to Courses";
 const logged=isUserLoggedIn();
 const msg=logged?"This content is locked. Only approved emails can view it.":"This content is locked. Login with an approved email to unlock.";
 $("#app").innerHTML=`<section class="ph-lg-inline" style="min-height:60vh"><div class="ph-lg-card">
  <div class="ph-lg-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>
  <h2>🔒 ${esc(title||"Locked")}</h2>
  <p>${msg}</p>
  <div class="ph-lg-acts">
   ${logged?``:`<button type="button" class="ph-btn-primary" onclick="if(window.FailtushSync&&window.FailtushSync.signIn)window.FailtushSync.signIn();else navigate('auth','login')">Login</button>`}
   <button type="button" class="${logged?'ph-btn-primary':'ph-btn-outline'}" onclick="navigate('${bv}')">${backLbl}</button>
  </div>
 </div></section>`;
}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeLoginGate();});
window.closeLoginGate=closeLoginGate;window.showLoginGate=showLoginGate;window.showAdminLockModal=showAdminLockModal;window.requireLogin=requireLogin;window.downloadResByIdx=downloadResByIdx;
window.retryMistake=retryMistake;window.mistDone=mistDone;window.markTopic=markTopic;window.startTopicPractice=startTopicPractice;window.logTopicQuick=logTopicQuick;
window.toggleBookmark=toggleBookmark;window.saveTopicNote=saveTopicNote;window.jumpMarksCalc=jumpMarksCalc;window.render=render;
window.jumpQ=jumpQ;window.nextQ=nextQ;window.prevQ=prevQ;window.saveShort=saveShort;window.submitSession=submitSession;window.selfGrade=selfGrade;window.finishSession=finishSession;
try{if(!applyHash()){render();resetScrollTop();}}catch(e){console.error("Init render error:",e);state.view="home";state.arg=null;render();resetScrollTop();}
window.addEventListener("pageshow",e=>{const a=$("#app");if(e.persisted||!a||!a.innerHTML.trim()){try{if(!applyHash()){render();resetScrollTop();}}catch(err){state.view="home";state.arg=null;render();resetScrollTop();}}});

const _stb=$("#scrollTopBtn");
const _rpb=$("#readProgressBar"),_rpf=$("#readProgressFill");
function updateReadProgress(){
 if(!_rpb||!_rpf)return;
 const show=state.view==="blogpost"||state.view==="topic";
 _rpb.classList.toggle("hide",!show);
 if(!show){_rpf.style.width="0%";return;}
 const docH=document.documentElement.scrollHeight-window.innerHeight;
 const pct=docH>10?Math.min(100,Math.max(0,(window.scrollY/docH)*100)):0;
 _rpf.style.width=pct.toFixed(1)+"%";
}
const _origRender=render;
render=function(){_origRender();updateReadProgress();};
window.render=render;
if(_stb||_rpb){
 if(_stb)_stb.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
 let _stbRaf=0;
 window.addEventListener("scroll",()=>{if(!_stbRaf)_stbRaf=requestAnimationFrame(()=>{_stbRaf=0;if(_stb)_stb.classList.toggle("hide",window.scrollY<260);updateReadProgress();});},{passive:true});
 updateReadProgress();
}
/* Offline shell: register service worker and auto-refresh once when an updated SW takes control. */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  const _hadController = !!navigator.serviceWorker.controller;
  let _swReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (_hadController && !_swReloaded) {
      _swReloaded = true;
      window.location.reload();
    }
  });
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" })
      .then(function (reg) { if (reg && reg.update) reg.update(); })
      .catch(function () {});
  });
}

/* 1-Click PWA Install Handler (Chrome/Edge/Android + iOS Safari fallback) */
(function initPwaInstall() {
  const btn = $("#pwaInstallBtn");
  if (!btn) return;
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (isStandalone) {
    btn.classList.add("hide");
    return;
  }
  let deferredPrompt = null;
  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|Chrome|Android/.test(ua);

  if (isIOS && isSafari) {
    btn.classList.remove("hide");
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    btn.classList.remove("hide");
  });

  btn.addEventListener("click", async function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          btn.classList.add("hide");
        }
      } catch (_) {}
      deferredPrompt = null;
      return;
    }
    if (isIOS) {
      toast("Safari-তে Share আইকন ট্যাপ করে 'Add to Home Screen' সিলেক্ট করো");
    } else {
      toast("Browser menu (⋮) থেকে 'Install app' বা 'Add to Home screen' সিলেক্ট করো");
    }
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    btn.classList.add("hide");
    toast("Failtush5 অ্যাপ হিসেবে ইনস্টল হয়ে গেছে!");
  });
})();
