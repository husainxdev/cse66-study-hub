/* CSE-66 Semester 5 Study Hub — application logic.
   All progress is stored in this browser's localStorage (keys sem5hub_v1_*).
   No network calls, no backend, no analytics. */
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const K={ts:"sem5hub_v1_topicStatus",logs:"sem5hub_v1_logs",mist:"sem5hub_v1_mistakes",plan:"sem5hub_v1_planner",rout:"sem5hub_v1_routine",targ:"sem5hub_v1_targets",last:"sem5hub_v1_lastTopic",res:"sem5hub_v1_results",assess:"sem5hub_v1_assessChecks",hw:"sem5hub_v1_homework",cr:"sem5hub_v1_classRoutine",notes:"sem5hub_v1_topicNotes",bm:"sem5hub_v1_bookmarks",marks:"sem5hub_v1_marks",fc:"sem5hub_v1_flashcards"};
const load=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??f}catch(e){return f}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const THEME_KEY="sem5hub_v1_theme";
if(document.fonts&&document.fonts.load){["400","600","700"].forEach(function(w){try{document.fonts.load(w+' 16px "Hind Siliguri"');document.fonts.load(w+' 16px "JetBrains Mono"')}catch(e){}})}
function applyTheme(t){document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem(THEME_KEY,t)}catch(e){}const b=document.getElementById("themeToggle");if(b)b.innerHTML=t==="dark"?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg> Light':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg> Dark'}
applyTheme(localStorage.getItem(THEME_KEY)==="dark"?"dark":"light");
function dhakaDate(d=new Date()){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(d)}
function dhakaPlus(days){const base=new Date(dhakaDate()+"T12:00:00");base.setDate(base.getDate()+days);return dhakaDate(base)}
function daysUntil(iso){const a=new Date(dhakaDate()+"T12:00:00"),b=new Date(iso+"T12:00:00");return Math.round((b-a)/86400000)}
const courseById=id=>DATA.courses.find(c=>c.id===id);
const topicsOf=id=>DATA.topics.filter(t=>t.course===id);
const qsOf=(id,phase)=>DATA.questions.filter(q=>q.course===id&&(!phase||q.phase===phase));
const topicStatus=()=>load(K.ts,{});
const bookmarks=()=>load(K.bm,{});
function toggleBookmark(tid){const m=bookmarks();if(m[tid])delete m[tid];else m[tid]=true;save(K.bm,m);render()}
const topicNotes=()=>load(K.notes,{});
function saveTopicNote(tid,text){const m=topicNotes();if(text&&text.trim())m[tid]=text;else delete m[tid];save(K.notes,m)}
function setTopicStatus(tid,patch){const m=topicStatus();m[tid]={...(m[tid]||{}),...patch};save(K.ts,m)}
function courseProgress(id){const ts=topicsOf(id);if(!ts.length)return 0;const m=topicStatus();const done=ts.filter(t=>["Practiced","Revised"].includes((m[t.id]||{}).status)).length;return Math.round(done/ts.length*100)}
function luGradeFromTotal(t){if(t>=80)return{g:"A+",gpa:"4.00"};if(t>=75)return{g:"A",gpa:"3.75"};if(t>=70)return{g:"A-",gpa:"3.50"};if(t>=65)return{g:"B+",gpa:"3.25"};if(t>=60)return{g:"B",gpa:"3.00"};if(t>=55)return{g:"B-",gpa:"2.75"};if(t>=50)return{g:"C+",gpa:"2.50"};if(t>=45)return{g:"C",gpa:"2.25"};if(t>=40)return{g:"D",gpa:"2.00"};return{g:"F",gpa:"0.00"};}
function toast(msg){const box=$("#toastBox");if(!box)return;const d=document.createElement("div");d.className="toast";d.textContent=msg;box.appendChild(d);setTimeout(()=>{d.style.opacity="0";d.style.transition="opacity .25s";setTimeout(()=>d.remove(),260)},3000)}
function jumpMarksCalc(){navigate("home")}
function navigate(view,arg,skipHash){state.view=view;state.arg=arg||null;if(!skipHash&&view!=="session"&&view!=="results"){const h="#"+view+(arg?"/"+encodeURIComponent(arg):"");if(location.hash!==h)try{history.pushState(null,"",h)}catch(e){location.hash=h}}render();window.scrollTo(0,0)}
function applyHash(){const raw=(location.hash||"").replace(/^#/,"");if(!raw)return false;const parts=raw.split("/");const v=parts[0];const a=parts.slice(1).join("/")?decodeURIComponent(parts.slice(1).join("/")):null;const valid=["home","course","topic","resources","coverpage","today","flashcards","homework","sessions","sessioncourse","blog","blogpost","classroutine","mistakes","routine","whiteboard"];if(valid.includes(v)){state.view=v;state.arg=a;render();return true}return false}
window.addEventListener("hashchange",()=>{applyHash()});
const state={view:"home",arg:null,session:null,timer:{run:false,sec:0,id:null},courseTab:"reading",phase:"",search:"",hwCourse:"",bookmarkedOnly:false,fcCourse:"",fcPhase:"",fcUnmastered:false,fcImpOnly:false,fcIdx:0,fcFlip:false,mistCourse:"",mistHideDone:true,resCourse:"",resType:"",resSearch:"",marksCourse:"oop"};

// ---------- shared renders ----------
function statusBadge(tid){const s=(topicStatus()[tid]||{}).status;if(!s||s==="Not Started")return `<span class="badge">Not Started</span>`;
 const cls=s==="Revised"?"b-done":s==="Practiced"?"b-prac":"b-learn";return `<span class="badge ${cls}">${esc(s)}</span>`}
function flagsHTML(){return DATA.meta.flags.map(f=>`<div class="flag">${esc(f)}</div>`).join("")}
function tagFor(q){const l=q.label||"";const cls=l.startsWith("Past")?"tag-past":l.startsWith("Adapted")?"tag-ad":"tag-orig";return `<span class="tag ${cls}">${esc(l)}</span>`}

// ---------- HOME ----------
function vHome(){
 const last=load(K.last,null); const lastTopic=last?DATA.topics.find(t=>t.id===last):null;
 const mist=load(K.mist,[]); const today=dhakaDate();
 const due=mist.filter(m=>m.retryDate<=today&&!m.done);
 const allLogs=load(K.logs,[]);
 const logs=allLogs.filter(l=>l.date===today); const mins=logs.reduce((a,l)=>a+(+l.minutes||0),0);
 const tg=load(K.targ,{min:60,target:90});
 const contTopic=lastTopic||DATA.topics.find(t=>!["Practiced","Revised"].includes((topicStatus()[t.id]||{}).status))||DATA.topics[0];
 const contCourse=contTopic?courseById(contTopic.course):DATA.courses[0];
 const stMap=topicStatus();
 const contTs=contCourse?topicsOf(contCourse.id):[];
 const contDone=contTs.filter(t=>["Practiced","Revised"].includes((stMap[t.id]||{}).status)).length;
 const contLearn=contTs.filter(t=>(stMap[t.id]||{}).status==="Learning").length;
 const contPct=contCourse?courseProgress(contCourse.id):0;
 const allDone=DATA.topics.filter(t=>["Practiced","Revised"].includes((stMap[t.id]||{}).status)).length;
 const allLearn=DATA.topics.filter(t=>(stMap[t.id]||{}).status==="Learning").length;
 const allPct=DATA.topics.length?Math.round(allDone/DATA.topics.length*100):0;
 // analytics: last 7 days minutes
 const week=[]; let weekTotal=0;
 for(let i=6;i>=0;i--){const d=dhakaPlus(-i);const mm=allLogs.filter(l=>l.date===d).reduce((a,l)=>a+(+l.minutes||0),0);weekTotal+=mm;const dt=new Date(d+"T12:00:00");week.push({d,mm,label:new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short"}).format(dt)});}
 const chartMax=Math.max(5,...week.map(w=>w.mm));
 const totalTxt=weekTotal>=60?Math.floor(weekTotal/60)+" Hours and "+(weekTotal%60)+" Minutes":(weekTotal+" Minutes");
 // calendar (module finish track) for displayed month
 const calOff=window._calOff||0;
 const baseD=new Date(today+"T12:00:00");
 const calBase=new Date(baseD.getFullYear(),baseD.getMonth()+calOff,1);
 const cy=calBase.getFullYear(), cm=calBase.getMonth();
 const dim=new Date(cy,cm+1,0).getDate();
 const leadBlanks=(new Date(cy,cm,1).getDay()+6)%7;
 const loggedSet=new Set(allLogs.map(l=>l.date));
 const calLabel=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric"}).format(calBase);
 let calCells=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(w=>`<span class="cal-dow">${w}</span>`).join("");
 for(let i=0;i<leadBlanks;i++)calCells+=`<span></span>`;
 for(let dnum=1;dnum<=dim;dnum++){
  const ds=cy+"-"+String(cm+1).padStart(2,"0")+"-"+String(dnum).padStart(2,"0");
  const isToday=ds===today;
  calCells+=`<span class="cal-day ${loggedSet.has(ds)?"done":""} ${isToday?"today":""}" title="${ds}">${dnum}</span>`;
 }
 // next-up (announcements analog: user's next routine item)
 const nextRout=(load(K.rout,[]).filter(x=>x.date&&x.date>=today).sort((a,b)=>a.date.localeCompare(b.date))[0]);
 // class routine: next 7 days with entries
 const cr=load(K.cr,{});
 const upRows=[];
 for(let i=0;i<7&&upRows.length<5;i++){
  const d=dhakaPlus(i); const dt=new Date(d+"T12:00:00");
  const wd=new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(dt);
  const ents=Array.isArray(cr[wd])?cr[wd]:[];
  if(ents.length)upRows.push({d,wd:"Today ("+wd+")"===("Today ("+wd+")")&&i===0?"Today":wd,when:i===0?"Today":(i===1?"Tomorrow":wd),label:new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short"}).format(dt),times:ents.map(e=>esc(e.t||"—")).join(" · ")});
 }
 let html=``;
 if(contCourse&&contTopic){
  html+=`<div class="dash-top">
   <div class="card feat-course has-wm">${wmImg(courseWmSrc(contCourse.id))}
    <div class="sess-thumb" style="cursor:pointer" onclick="openCourse('${contCourse.id}')"><img src="${esc(contCourse.banner||"")}" alt="${esc(contCourse.bannerAlt||"")}" loading="lazy"></div>
    <div class="sess-mid" style="flex:1;min-width:0">
     <div class="row" style="gap:.45rem"><span class="badge b-mid">${lastTopic?"Continue Studying":"Start Studying"}</span><span class="badge b-done">${contPct}% Completed</span>${contLearn?`<span class="badge b-learn">${contLearn} Learning</span>`:""}</div>
     <h3 style="cursor:pointer" onclick="openCourse('${contCourse.id}')">${esc(contCourse.code)} — ${esc(contCourse.name)}</h3>
     <p class="small" style="margin:.2rem 0 .55rem"><strong>Current Class:</strong> ${esc(contTopic.shortTitle)} ${statusBadge(contTopic.id)}</p>
     <div class="row small dash-prog"><span class="bar"><i style="width:${contPct}%;background:#22c55e;background-image:none"></i></span><strong>${contPct}%</strong><span class="mut">(${contDone}/${contTs.length} topics)</span></div>
     <div class="row mt" style="gap:.5rem"><button type="button" class="btn-p" onclick="openTopic('${contTopic.id}')">Continue Class →</button><button type="button" class="btn-outline" onclick="openBlogPost('${contTopic.id}')">Easy-Bangla Blog</button><button type="button" class="btn-outline" onclick="openCourse('${contCourse.id}')">Open Course</button></div>
    </div>
   </div>
   <div class="card nextup has-wm">${wmImg("assets/banners/topics-wm/regression.svg")}
    <div class="row"><h3 style="margin:0" class="sp">Semester Progress</h3><span class="badge b-done">${allDone}/${DATA.topics.length}</span></div>
    <div class="row small dash-prog mt"><span class="bar"><i style="width:${allPct}%;background:#22c55e;background-image:none"></i></span><strong>${allPct}%</strong></div>
    <p class="small mut" style="margin:.45rem 0 .75rem">${allDone} / ${DATA.topics.length} topics done${allLearn?` • ${allLearn} learning`:""}</p>
    ${nextRout?`<p class="small" style="margin:0 0 .55rem"><strong>Next Up (${esc(nextRout.date)}):</strong> ${esc(nextRout.item)}</p>`:`<p class="small mut" style="margin:0 0 .55rem">Routine &amp; PL-e upcoming task add koro.</p>`}
    <div class="row" style="gap:.45rem"><button type="button" class="btn-outline" onclick="navigate('resources')">Resources</button><button type="button" class="btn-outline" onclick="navigate('routine')">Routine &amp; PL</button></div>
   </div>
  </div>`;
 }
 html+=`<div class="card has-wm sup-card mt">${wmImg("assets/banners/topics-wm/class.svg")}
  <div class="row" style="margin-bottom:.5rem"><h3 style="margin:0" class="sp">Class Routine</h3><button type="button" class="btn-outline" onclick="navigate('classroutine')">Open Class Routine</button></div>
  ${upRows.length?upRows.map(r=>`<div class="sup-row ${r.when==="Today"?"today":""}"><strong>${esc(r.when)} · ${esc(r.label)}</strong><span>${r.times}</span></div>`).join(""):`<p class="small mut" style="margin:0">Next 7 days e kono class entry nai.</p>`}
 </div>`;
 const homeTab=state.homeTab||"all";
 const totalFinalTopics=DATA.topics.filter(t=>t.phase==="Final").length;
 html+=`<h2 id="subjectsSection">My Courses</h2><div class="dash-tabs" role="tablist">${[["progress","In Progress"],["upcoming",`Upcoming · Final (${totalFinalTopics})`],["completed","Completed"],["all","All Courses"]].map(([k,l])=>`<button type="button" role="tab" aria-selected="${homeTab===k}" class="${homeTab===k?"active":""}" onclick="state.homeTab='${k}';render()">${l}</button>`).join("")}</div>`;
 if(homeTab==="upcoming"){
  html+=`<div class="up-banner"><span class="badge b-final">UPCOMING • FINAL TERM</span><span class="small">Final exam-er shob topic ekhane Upcoming akare sajano ache — Mid shesh holei egulo start korte parbe.</span></div><div class="sess-list">`;
  let upShown=0;
  for(const c of DATA.courses){
   const finTs=topicsOf(c.id).filter(t=>t.phase==="Final");
   if(!finTs.length)continue;
   upShown++;
   const stM=topicStatus();
   const finDone=finTs.filter(t=>["Practiced","Revised"].includes((stM[t.id]||{}).status)).length;
   const finPct=Math.round((finDone/finTs.length)*100);
   const nxFin=finTs.find(t=>!["Practiced","Revised"].includes((stM[t.id]||{}).status))||finTs[0];
   const previewChips=finTs.slice(0,5).map(t=>`<button type="button" class="up-topic-chip" onclick="openTopic('${t.id}')">${esc(t.shortTitle)}</button>`).join("");
   const moreCnt=finTs.length-5;
   html+=`<div class="card sess-row dash-row up-final-card has-wm">${wmImg(courseWmSrc(c.id))}<div class="sess-thumb" style="cursor:pointer" onclick="openCoursePhase('${c.id}','reading','Final')"><img src="${esc(c.banner||"")}" alt="${esc(c.bannerAlt||"")}" loading="lazy"></div><div class="sess-mid"><div class="row" style="gap:.4rem;margin-bottom:.15rem"><span class="sess-track">${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</span><span class="badge b-final">Upcoming · Final</span></div><h3 style="cursor:pointer" onclick="openCoursePhase('${c.id}','reading','Final')">${esc(c.name)}</h3><div class="row small dash-prog"><span class="mut">Final Progress</span><span class="bar"><i style="width:${finPct}%;background:#be185d;background-image:none"></i></span><strong>${finDone}/${finTs.length}</strong></div><div class="up-topic-chips">${previewChips}${moreCnt>0?`<button type="button" class="up-topic-chip up-more" onclick="openCoursePhase('${c.id}','reading','Final')">+${moreCnt} more →</button>`:``}</div></div><div class="sess-side sc-side-box"><div class="sc-next-head"><span class="badge b-final">Upcoming Final</span><span class="sc-next-title">${IC_PLAY} ${esc(nxFin.shortTitle)}</span></div><div class="sc-btn-row"><button type="button" class="btn-p" onclick="openCoursePhase('${c.id}','reading','Final')">Final Topics</button><button type="button" class="btn-outline" onclick="openCoursePhase('${c.id}','resources','Final')">PDFs</button></div><div class="sc-link-bar">${c.type==="theory"?`<button type="button" class="sc-pill-link" onclick="startMock('${c.id}','Final')">Final mock →</button>`:``}<button type="button" class="sc-pill-link sc-outline-pill" onclick="navigate('sessioncourse','${c.id}')">Outline →</button></div></div></div>`;
  }
  if(!upShown)html+=`<p class="mut">Kono upcoming Final topic pawa jayni.</p>`;
  html+=`</div>`;
 } else {
  html+=`<div class="sess-list">`;
  let shown=0;
  for(const c of DATA.courses){
    const ts=topicsOf(c.id), qs=qsOf(c.id), res=(DATA.resources[c.id]||[]).filter(r=>r.href&&!isHtmlRes(r));
    const midTs=ts.filter(t=>t.phase==="Mid");
    const finTs=ts.filter(t=>t.phase==="Final");
    const stM=topicStatus();
    const nx=(midTs.find(t=>!["Practiced","Revised"].includes((stM[t.id]||{}).status)))||ts.find(t=>!["Practiced","Revised"].includes((stM[t.id]||{}).status));
    const pct=courseProgress(c.id); const learnCnt=ts.filter(t=>(stM[t.id]||{}).status==="Learning").length;
    const vc=ts.reduce((a,t)=>a+((t.videos&&t.videos.length)||0),0);
    if(homeTab==="progress"&&!(pct>0&&pct<100)&&!learnCnt)continue;
    if(homeTab==="completed"&&pct!==100)continue;
    shown++;
    const sideMsg=pct>=100?`<div class="sc-next-head"><span class="badge b-done">Completed</span><p class="dash-done" style="margin:.25rem 0 0">Finished all lessons!</p></div>`:`<div class="sc-next-head"><span class="badge sess-badge">Next Unit</span><span class="sc-next-title">${IC_PLAY} ${esc(nx.shortTitle)}</span></div>`;
    const secBtn=res.length?`<button type="button" class="btn-outline" onclick="openCourse('${c.id}','resources')">PDFs</button>`:`<button type="button" class="btn-outline" onclick="openCourse('${c.id}','flashcards')">Cards</button>`;
    html+=`<div class="card sess-row dash-row has-wm">${wmImg(courseWmSrc(c.id))}<div class="sess-thumb" style="cursor:pointer" onclick="openCourse('${c.id}')"><img src="${esc(c.banner||"")}" alt="${esc(c.bannerAlt||"")}" loading="lazy"></div><div class="sess-mid"><div class="row" style="gap:.4rem;margin-bottom:.15rem"><span class="sess-track">${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</span>${midTs.length?`<span class="sc-meta-pill mid">Mid ${midTs.length}</span>`:``}${finTs.length?`<span class="sc-meta-pill fin">Final ${finTs.length}</span>`:``}</div><h3 style="cursor:pointer" onclick="openCourse('${c.id}')">${esc(c.name)}</h3><div class="row small dash-prog"><span class="mut">Progress</span><span class="bar"><i style="width:${pct}%;background:#22c55e;background-image:none"></i></span><strong>${pct}%</strong>${learnCnt?`<span class="badge b-learn">${learnCnt} learning</span>`:``}</div><p class="small mut">${IC_PLAY} ${ts.length} Lectures • ${qs.length} Questions • ${res.length} Files • ${vc} Videos</p></div><div class="sess-side sc-side-box">${sideMsg}<div class="sc-btn-row">${nx?`<button type="button" class="btn-p" onclick="openTopic('${nx.id}')">Continue</button>`:`<button type="button" class="btn-p" onclick="openCourse('${c.id}')">Open</button>`}${secBtn}</div><div class="sc-link-bar">${c.type==="theory"?`<button type="button" class="sc-pill-link" onclick="startMock('${c.id}','Mid')">Mid mock</button><button type="button" class="sc-pill-link" onclick="startMock('${c.id}','Final')">Final mock</button>`:`<button type="button" class="sc-pill-link" onclick="openCourse('${c.id}','reading')">Experiments</button>`}<button type="button" class="sc-pill-link sc-outline-pill" onclick="navigate('sessioncourse','${c.id}')">Outline →</button></div></div></div>`;
  }
  if(!shown)html+=`<div class="card"><p class="mut" style="margin:0">Ei tab e kono course nai.</p></div>`;
  html+=`</div>`;
 }
 const bmMap=bookmarks(); const bmTopics=DATA.topics.filter(t=>bmMap[t.id]);
 html+=`<div class="card mt"><div class="row"><h3 style="margin:0" class="sp">Bookmarked for Exam (${bmTopics.length})</h3><span class="small mut">Any topic page theke Bookmark toggle koro</span></div>${bmTopics.length?`<div class="chips mt">${bmTopics.slice(0,12).map(t=>`<button type="button" onclick="openTopic('${t.id}')">${esc(courseById(t.course)?.code||"")} · ${esc(t.shortTitle)}</button>`).join("")}</div>`:`<p class="small mut" style="margin:.5rem 0 0">Ekono kono topic bookmarked hoyni — exam er important topic gulo mark kore rakhle ekhane shortcut pabe.</p>`}</div>`;
 html+=`<div class="card mt"><div class="row"><h3 style="margin:0" class="sp">Mixed &amp; Extra Resources</h3><button type="button" class="btn-outline" onclick="navigate('resources')">All Resources →</button></div><div class="res-card-grid mt">${EXTRA_RESOURCES.map(r=>resCardHTML(r,"assets/banners/topics/file.svg","08 - Mixed & Extra")).join("")}</div></div>`;
 html+=`<h2 class="mt">Analytics</h2>
 <div class="analytics-grid">
  <div class="card has-wm">${wmImg("assets/banners/topics-wm/normal.svg")}<div class="row"><h3 style="margin:0" class="sp">Module Finish Track</h3><button type="button" onclick="window._calOff=(window._calOff||0)-1;render()" aria-label="Previous month">‹</button><span class="small" style="font-weight:700">${calLabel}</span><button type="button" onclick="window._calOff=(window._calOff||0)+1;render()" aria-label="Next month">›</button></div><div class="cal-grid">${calCells}</div><p class="small mut" style="margin:.7rem 0 0">Green = study logged that day (from Today logs).</p></div>
  <div class="card has-wm">${wmImg("assets/banners/topics-wm/regression.svg")}<div class="row"><h3 style="margin:0" class="sp">Study Duration</h3><span class="badge sess-badge">Last 7 days</span></div><p class="small" style="margin:.6rem 0 0;color:#1450c8;font-weight:700">Total: ${totalTxt} (last 7 days, Asia/Dhaka)</p><div class="chart">${week.map(w=>`<div class="chart-col"><span class="chart-val">${w.mm? w.mm+"m":""}</span><div class="chart-bar" style="height:${Math.max(2,Math.round(w.mm/chartMax*100))}%" title="${w.d}: ${w.mm} minutes"></div><span class="chart-lab">${w.label}</span></div>`).join("")}</div></div>
 </div>`;
 $("#app").innerHTML=html;
}
function marksCalcHTML(){
 const saved=load(K.marks,{}); const cid=state.marksCourse||"oop"; const m=saved[cid]||{mid:24,ca:25,fin:32};
 const mid=Number(m.mid)||0, ca=Number(m.ca)||0, fin=Number(m.fin)||0;
 const total=mid+ca+fin; const gr=luGradeFromTotal(total);
 const needFor=target=>{const n=Math.ceil(target-(mid+ca)); if(n<=0)return "Already secured"; if(n>40)return "Not possible (>40)"; return n+" / 40 needed";};
 return `<div class="card mt" id="marksCalc"><div class="row"><h2 style="margin:0" class="sp">LU Target Marks &amp; Grade Calculator</h2><span class="badge b-mid">30 Mid + 30 CA + 40 Final</span></div>
 <p class="small mut">Leading University marking scale onujayi Mid + CA bosao — Final e koto pele A+, A, A-, B+ ashbe ta auto calculate hobe (browser e save thake).</p>
 <div class="row mt"><label>Course <select id="mcCourse">${DATA.courses.filter(c=>c.type==="theory").map(c=>`<option value="${c.id}" ${c.id===cid?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("")}</select></label>
 <label>Mid (/30) <input type="number" id="mcMid" min="0" max="30" step="0.5" value="${mid}" style="width:5rem"></label>
 <label>CA (/30) <input type="number" id="mcCa" min="0" max="30" step="0.5" value="${ca}" style="width:5rem"></label>
 <label>Est. Final (/40) <input type="number" id="mcFin" min="0" max="40" step="0.5" value="${fin}" style="width:5rem"></label></div>
 <div class="row mt" id="mcResult"><span class="badge b-done">Projected Total: ${total.toFixed(1)} / 100 (${gr.g} · GPA ${gr.gpa})</span>
 <span class="chip">A+ (80): ${needFor(80)}</span><span class="chip">A (75): ${needFor(75)}</span><span class="chip">A- (70): ${needFor(70)}</span><span class="chip">B+ (65): ${needFor(65)}</span></div></div>`;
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
function openCourse(id,tab){state.courseTab=tab||state.courseTab||"reading";state.phase="";navigate("course",id)}
function openCoursePhase(id,tab,phase){state.courseTab=tab||"reading";state.phase=phase||"";navigate("course",id)}
function vCourse(){
 const c=courseById(state.arg); if(!c){navigate("home");return}
 const ts=topicsOf(c.id);
 let html=`<button onclick="navigate('home')">← All subjects</button>
 <div class="code mt" style="color:var(--acc2);font-weight:700">${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</div>
 <h1>${esc(c.name)}</h1>
 <p class="mut">${ts.length} reading topics • ${qsOf(c.id).length} questions • ${courseProgress(c.id)}% practiced/revised</p>`;
 if(c.id==="eee"){const eIdx=regResItem({name:"FAILTUSH_Chapter_Notes.pdf — EEE Chapter Notes (18 pages)",href:"../03%20-%20EEE%20(EEE-2121)/FAILTUSH_Chapter_Notes.pdf",kind:"PDF",folder:"03 - EEE (EEE-2121)",sub:"EEE-2121"}); html+=`<div class="card mt" style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap"><div><span class="badge b-mid">Featured Note • Curated by Failtush</span><h3 style="margin:.35rem 0 .2rem">FAILTUSH_Chapter_Notes.pdf</h3><p class="small mut" style="margin:0">18-page LaTeX compiled EEE chapter notes (View Only)</p></div><button type="button" class="btn-p" onclick="openResByIdx(${eIdx})">View PDF →</button></div>`;}
 const tabs=[["reading","Reading"],["practice","Practice"],["flashcards","Flashcards"],["resources","Resources"],["assess","Assessment & Planner"]];
 html+=`<div class="row mt" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${state.courseTab===k}" class="${state.courseTab===k?"btn-p":""}" onclick="state.courseTab='${k}';render()">${l}</button>`).join("")}</div>`;
 if(state.courseTab!=="assess"){
  html+=`<div class="row mt"><label>Phase <select id="phaseSel" onchange="state.phase=this.value;render()"><option value="">All</option><option ${state.phase==="Mid"?"selected":""}>Mid</option><option ${state.phase==="Final"?"selected":""}>Final</option></select></label>${state.courseTab==="reading"?`<input type="search" id="topicSearch" placeholder="Search topics in this course…" value="${esc(state.search||"")}" aria-label="Search topics in course"><label class="row small"><input type="checkbox" id="bmOnly" ${state.bookmarkedOnly?"checked":""}> Bookmarked only</label>`:""}</div>`;
 }
 html+=`<div id="courseBody" class="mt"></div>`;
 $("#app").innerHTML=html;
 const body=$("#courseBody");
 const tsEl=$("#topicSearch"); if(tsEl)tsEl.addEventListener("input",e=>{state.search=e.target.value;renderCourseBody(body,c)});
 const bmEl=$("#bmOnly"); if(bmEl)bmEl.onchange=()=>{state.bookmarkedOnly=bmEl.checked;renderCourseBody(body,c)};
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
 if(state.courseTab==="reading") body.innerHTML=readingHTML(c);
 else if(state.courseTab==="practice") body.innerHTML=practiceHTML(c);
 else if(state.courseTab==="flashcards") body.innerHTML=flashcardsHTML(c.code);
 else if(state.courseTab==="resources") body.innerHTML=resourcesHTML(c);
 else body.innerHTML=assessHTML(c);
 if(state.courseTab==="reading"){const si=$("#topicSearch"); if(si&&document.activeElement!==si){si.focus();si.setSelectionRange(si.value.length,si.value.length)}}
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
const COURSE_WM={oop:"class",cad:"pipeline",eee:"diode",stat:"normal",sd:"sdg",oopLab:"gui",eeeLab:"diode"};
function lecWmSrc(t){const s=(t.shortTitle+" "+t.title).toLowerCase();for(const [kws,file] of LEC_WM_RULES){if(kws.some(k=>s.includes(k)))return "assets/banners/topics-wm/"+file;}return "assets/banners/topics-wm/"+(COURSE_WM[t.course]||"class")+".svg";}
function courseWmSrc(cid){return "assets/banners/topics-wm/"+(COURSE_WM[cid]||"class")+".svg";}
function wmImg(src,cls){return `<img class="card-wm ${cls||""}" src="${src}" alt="" aria-hidden="true" loading="lazy">`;}
function phaseCls(ph){return ph==="Mid"?"phase-mid":ph==="Final"?"phase-final":"phase-lab";}
function phaseLabel(ph){return ph==="Mid"?"MID TERM":ph==="Final"?"FINAL TERM":ph;}
function readingHTML(c){
 const ts=filteredTopics(c);
 const bm=bookmarks();
 if(!ts.length) return `<p class="mut">Ei filter e kono topic nai. Lab hole: folder e je experiment guide ache sudhu setai dekhano hocche — missing experiment invent kora hoyni.</p>`;
 return `<div class="lec-wrap"><div class="lec-grid">${ts.map(t=>`<article class="lec-card wm-lec ${phaseCls(t.phase)}" tabindex="0" role="button" aria-label="Open ${esc(t.shortTitle)}" onclick="openTopic('${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTopic('${t.id}')}"><img class="lec-wm" src="${lecWmSrc(t)}" alt="" aria-hidden="true" loading="lazy"><div class="lec-inner"><div class="lec-badges"><span class="badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(phaseLabel(t.phase))}</span>${statusBadge(t.id)}${bm[t.id]?'<span class="badge b-imp">Important</span>':''}</div><div class="lec-text"><h3 class="lec-title">${esc(t.shortTitle)}</h3><p class="lec-sub">${esc(t.title)} • ${esc(t.guideFile)}</p></div><span class="lec-open">Open ›</span></div></article>`).join("")}</div></div>`;
}

// ---------- TOPIC ----------
function openTopic(tid){save(K.last,tid);navigate("topic",tid)}
function vTopic(){
 const t=DATA.topics.find(x=>x.id===state.arg); if(!t){navigate("home");return}
 const c=courseById(t.course); const st=topicStatus()[t.id]||{};
 const concept=t.sections.find(s=>s.heading.includes("মূল কনসেপ্ট")||s.heading.includes("মূল সূত্র"));
 const worked=t.sections.find(s=>s.heading.includes("Worked Example"));
 const rest=t.sections.filter(s=>s!==concept&&s!==worked&&!s.supplemental&&s.level>=2);
 const sup=t.sections.filter(s=>s.supplemental);
 const renderSec=s=>s?`<h3>${esc(s.heading)}</h3>${s.blocks.map(b=>b.t==="pre"?`<pre>${b.h}</pre>`:b.t==="li"?`<li>${b.h}</li>`:b.t==="table"?`<div class="scrollx">${b.h}</div>`:`<p>${b.h}</p>`).join("")}`:"";
 const closedPrompt=t.conceptBullets[0]||"";
 const steps=["Read the concept",...(worked?["Study the worked example"]:[]),...((t.videos&&t.videos.length)?["Watch the lecture video"]:[]),"Closed-book recall","Practice this topic"];
 const isBm=!!bookmarks()[t.id];
 const myNote=topicNotes()[t.id]||"";
 const starSvg=`<svg class="ic" viewBox="0 0 24 24" fill="${isBm?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
 const tsList=topicsOf(c.id); const curIdx=tsList.findIndex(x=>x.id===t.id);
 const prevT=curIdx>0?tsList[curIdx-1]:null; const nextT=curIdx>=0&&curIdx<tsList.length-1?tsList[curIdx+1]:null;
 let html=`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem"><button onclick="openCourse('${c.id}','reading')">← ${esc(c.name)}</button><div class="row" style="gap:.4rem"><button type="button" class="btn-outline" onclick="openBlogPost('${t.id}')">Easy-Bangla Blog</button><button type="button" class="${isBm?'btn-p':'btn-outline'}" onclick="toggleBookmark('${t.id}')">${starSvg} ${isBm?'Bookmarked':'Bookmark'}</button><button type="button" class="btn-p" onclick="startTopicPractice('${t.id}')">Practice →</button></div></div>
 <h1 class="topic-title">${esc(t.title)}</h1>
 <div class="chips"><span class="chip">${esc(c.code)}</span><span class="badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(t.phase)}</span>${statusBadge(t.id)}<span class="chip">${curIdx+1} / ${tsList.length}</span></div>
 ${t.firstToStudy.length?`<div class="firstbox mt"><h3 style="margin-top:0">Key points to focus on</h3><ul>${t.firstToStudy.map(b=>`<li>${esc(b)}</li>`).join("")}</ul></div>`:""}
 ${(t.videos&&t.videos.length)?`<details class="yt-embed mt" open><summary>YouTube Lectures (${t.videos.length} · Bangla-first) <span class="badge b-mid" style="margin-left:.4rem">Curated by ${esc(window.STUDY_HUB_CREDIT||"Failtush")}</span></summary>
 <div class="yt-grid">${t.videos.map((v,i)=>`<div class="yt-card"><div class="yt-frame"><button type="button" class="yt-facade" data-yt="${esc(v.id)}" aria-label="Play video: ${esc(v.title||t.shortTitle)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.parentElement.querySelector('.yt-fallback').classList.add('show');this.remove()"><span class="yt-play" aria-hidden="true"></span><span class="yt-fallback">Preview load hoy ni — niche YouTube link use koro.</span></button></div>
 <div class="yt-meta"><strong>${esc(v.title||("Video "+(i+1)))}</strong><span class="small mut">${esc(v.ch||"—")}${v.dur?` · ${esc(v.dur)}`:""}${v.lang?` · ${esc(v.lang)}`:""}</span>${v.note?`<span class="small mut">${esc(v.note)}</span>`:""}<a href="${esc(v.url)}" target="_blank" rel="noopener">Watch on YouTube ↗</a></div></div>`).join("")}</div></details>`:""}
 <div class="article mt has-wm">${wmImg(lecWmSrc(t),"card-wm-lg")}`;
 html+=renderSec(concept);
 if(worked) html+=`<section class="worked"><h2>Worked Example</h2>${renderSec(worked)}</section>`;
 for(const s of rest){ if(s.heading===t.title) continue; html+=`<h2>${esc(s.heading)}</h2>${s.blocks.map(b=>b.t==="pre"?`<pre>${b.h}</pre>`:b.t==="li"?`<li>${b.h}</li>`:b.t==="table"?`<div class="scrollx">${b.h}</div>`:`<p>${b.h}</p>`).join("")}` }
 html+=`</div>`;
 if(prevT||nextT){
  html+=`<div class="row mt" style="justify-content:space-between;flex-wrap:wrap;gap:.6rem">${prevT?`<button type="button" class="btn-outline" onclick="openTopic('${prevT.id}')">← ${esc(prevT.shortTitle)}</button>`:"<span></span>"}${nextT?`<button type="button" class="btn-p" onclick="openTopic('${nextT.id}')">${esc(nextT.shortTitle)} →</button>`:"<span></span>"}</div>`;
 }
 html+=`<div class="card mt">
 <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem"><h3 style="margin:0">Progress &amp; Self-Check</h3><div class="row" style="gap:.4rem"><button class="btn-p" onclick="startTopicPractice('${t.id}')">Practice →</button><button onclick="logTopicQuick('${t.id}')">Log Time</button></div></div>
 <div class="row mt" role="group" aria-label="Topic status">${["Not Started","Learning","Practiced","Revised"].map(s=>`<button class="${st.status===s?"btn-p":""}" onclick="markTopic('${t.id}','status','${s}')">${s}</button>`).join("")}<label class="row small"><input type="checkbox" ${st.withoutNotes?"checked":""} onchange="markTopic('${t.id}','withoutNotes',this.checked)"> Note chara pari</label></div>
 ${closedPrompt?`<div class="mt" style="padding-top:.75rem;border-top:1px solid var(--line)"><p class="small mut" style="margin:0 0 .4rem"><strong>Quick Recall:</strong> না দেখে মনে করে বলো — <strong>${esc(t.shortTitle)}</strong>-এর মূল সূত্র বা ধারণা কী?</p><button type="button" class="btn-outline" onclick="this.nextElementSibling.classList.toggle('hide')">Show Answer</button><p class="hide ansbox ans-ok mt">${esc(closedPrompt)}</p></div>`:""}
 <div class="mt" style="padding-top:.75rem;border-top:1px solid var(--line)"><div class="row"><strong class="sp small">My Quick Notes</strong><span id="noteSavedMsg" class="small mut">Auto-saved</span></div>
 <textarea id="topicQuickNote" rows="3" style="width:100%;margin-top:.45rem" placeholder="Formula, exam hint, ba shortcut ekhane likhe rakho…">${esc(myNote)}</textarea></div>
 </div>
 <details class="card mt"><summary><strong>Topic Metadata &amp; References</strong> <span class="small mut">— Objective, source file${t.pyqRef?", PYQ ref":""}${t.companions.length?", companion files":""}</span></summary>
 <div class="mt small" style="display:grid;gap:.55rem">
 ${t.objective?`<div><strong>Learning Objective:</strong> ${esc(t.objective)}</div>`:""}
 <div><strong>Source Guide:</strong> <a href="${esc(t.guideHref)}" target="_blank" rel="noopener">${esc(t.guideFile)}</a> <span class="mut">(<code>${esc(t.folder)}/</code>)</span></div>
 ${t.pyqRef?`<div><strong>Past-Paper Reference:</strong> ${esc(t.pyqRef)}</div>`:""}
 ${t.companions.length?`<div><strong>Companion Files:</strong> ${t.companions.map(x=>esc(x)).join(", ")}</div>`:""}
 ${sup.length?`<div><strong>Supplemental Links:</strong>${sup.map(s=>`<div class="mt"><strong>${esc(s.heading)}</strong>${s.blocks.map(b=>`<p style="margin:.25rem 0">${b.h}</p>`).join("")}</div>`).join("")}</div>`:""}
 </div></details>`;
 $("#app").innerHTML=html;
 const nEl=$("#topicQuickNote");
 if(nEl)nEl.addEventListener("input",()=>{saveTopicNote(t.id,nEl.value);const sm=$("#noteSavedMsg");if(sm)sm.textContent="Saved";});
}
function markTopic(tid,key,val){const patch={};patch[key]=val;setTopicStatus(tid,patch);render()}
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
 const byId=id=>DATA.questions.find(q=>q.id===id);
 let html=`<h1>Checked results</h1><p>MCQ auto-checked: <strong>${s.autoScore}/${s.autoMax}</strong>. Short/Recall/Tracing: model answer dekhe nijeke mark koro (honest self-check — app free-text grade kore na).</p>`;
 html+=s.qs.map((q,i)=>{
   const r=s.results[i];
   let head="";
   if(q.kind==="MCQ") head=`<span class="badge ${r.verdict==="correct"?"b-done":"b-final"}">${r.verdict==="correct"?"Correct":"Wrong"} (${r.score}/${q.marks})</span>`;
   else head=`<span class="row small">Tomar mark: ${["correct","partial","wrong"].map(v=>`<button class="${r.self===v?"btn-p":""}" onclick="selfGrade('${q.id}','${v}')">${v}</button>`).join("")}</span>`;
   return `<div class="qcard has-wm">${wmImg(lecWmSrc({shortTitle:q.topic,title:q.q,course:q.course}))}<div class="row">${tagFor(q)}<span class="tag">${esc(q.kind)} • ${q.marks}</span>${head}</div>
   <p style="white-space:pre-wrap"><strong>${esc(q.q)}</strong></p>
   ${q.kind!=="MCQ"&&s.answers[q.id]?`<p class="small"><strong>Tomar answer:</strong> ${esc(s.answers[q.id])}</p>`:""}
   ${answerBox(q)}</div>`;
 }).join("");
 html+=`<div class="row mt"><button class="btn-p" onclick="finishSession()">Save mistakes &amp; finish</button><button onclick="state.session=null;navigate('home')">Skip saving</button></div>`;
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
function resGroup(r){
 const s=(r.name+" "+r.folder).toLowerCase();
 if(/pyq|prev|question|tutorial|_qs\.|qs\.pdf|set-|\(set [ab]\)|camspinner|camscanner/.test(s)) return "Past papers (PYQ)";
 if(r.kind==="Slides (PPTX)") return "Slides";
 if(r.kind==="Guide / HTML") return "Guides (HTML)";
 if(r.kind==="PDF") return /book/i.test(s)?"Books":"Notes / PDFs";
 if(r.kind==="Image") return "Images";
 return "Other files";
}
const _resRegistry=[];
const _resIndexMap=new Map();
function regResItem(item){const k=(item.href||"")+"|"+(item.name||"");if(_resIndexMap.has(k))return _resIndexMap.get(k);const i=_resRegistry.length;_resRegistry.push(item);_resIndexMap.set(k,i);return i}
function isImgRes(r){return r.kind==="Image"||/\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(r.href||r.name||"")}
function isPdfRes(r){return r.kind==="PDF"||/\.pdf$/i.test(r.href||r.name||"")}
function isHtmlRes(r){return r.kind==="Guide / HTML"||/\.html?$/i.test(r.href||r.name||"")}
function resCardHTML(r,bannerSrc,subLabel){
 if(!r.href)return `<div class="res-card"><div class="res-body"><strong>${esc(r.note||r.name)}</strong></div></div>`;
 const idx=regResItem({name:r.name,href:r.href,kind:r.kind||"File",folder:r.folder||"course root",sub:subLabel||""});
 const imgMode=isImgRes(r);
 const thumbSrc=imgMode?r.href:(bannerSrc||"assets/banners/topics/file.svg");
 const grp=resGroup(r);
 const badgeCls=grp==="Past papers (PYQ)"?"b-mid":imgMode?"b-done":isPdfRes(r)?"b-prac":"b-lab";
 return `<div class="res-card" role="button" tabindex="0" onclick="openResByIdx(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openResByIdx(${idx})}" oncontextmenu="return false">
  <div class="res-thumb ${imgMode?"is-photo":""}">
   <img src="${esc(thumbSrc)}" alt="${esc(r.name)}" loading="lazy" draggable="false">
   <div class="res-shield" aria-hidden="true"></div>
   <span class="badge ${badgeCls} res-kind-badge">${esc(r.kind||"File")}</span>
   <span class="res-lock-pill">View Only</span>
  </div>
  <div class="res-body">
   <strong class="res-title">${esc(r.name)}</strong>
   <span class="small mut res-folder">${esc(r.folder||subLabel||"course root")}</span>
   <div class="res-foot"><span class="small" style="color:var(--acc2);font-weight:700">Open Preview →</span></div>
  </div>
 </div>`;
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
 } else if(isHtmlRes(item)){
  bodyHTML=`<div class="res-view-frame-wrap" oncontextmenu="return false"><iframe src="${esc(item.href)}" title="${esc(item.name)}" sandbox="allow-same-origin allow-scripts"></iframe></div>`;
 } else {
  bodyHTML=`<div class="res-view-blocked"><span class="badge b-lab">View-Only Protected</span><h3>${esc(item.name)}</h3><p class="mut">Ei file type (<strong>${esc(item.kind)}</strong>) browser-e direct download chara preview kora jay na. Download off rakha hoyeche jate file protected thake.</p></div>`;
 }
 modal.innerHTML=`<div class="res-modal-box" oncontextmenu="return false">
  <div class="res-modal-head">
   <div class="sp" style="min-width:0"><strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(item.name)}</strong><span class="small mut">${esc(item.sub?item.sub+" · ":"")}${esc(item.folder)}</span></div>
   ${isPdfRes(item)?`<a class="btn-outline res-open-tab" href="${esc(item.href)}" target="_blank" rel="noopener">Open PDF ↗</a>`:``}
   <span class="badge b-done">View Only</span>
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
 let html=`<p class="small mut" style="margin:0 0 .8rem">View-Only Mode: shob PDF, image ebong note ekhane preview korte parbe — download disabled.</p>`;
 if(!Object.keys(groups).length){
  if(state.phase&&res.length) return html+`<div class="card"><p class="mut" style="margin:0 0 .6rem">Ei phase (${esc(state.phase)})-e kono separate file tag kora nai, tobe ei course-e mot ${res.length}ti file ache.</p><button type="button" class="btn-p" onclick="state.phase='';render()">Show All ${res.length} Files</button></div>`;
  return html+`<div class="card"><p class="mut" style="margin:0">Ei course folder-e ekhono kono PDF/Image/Slide file add kora hoyni.</p></div>`;
 }
 for(const [g,items] of Object.entries(groups).sort()){
   html+=`<h3 class="mt">${esc(g)} (${items.length})</h3><div class="res-card-grid">${items.map(r=>resCardHTML(r,c.banner,c.code)).join("")}</div>`;
 }
 return html;
}
const EXTRA_RESOURCES=[
 {name:"Summer 2025 Mid Questions (EEE, Stat, SD).pdf",folder:"08 - Mixed & Extra / Mixed Mid Questions",kind:"PDF",href:"../08%20-%20Mixed%20%26%20Extra/Mixed%20Mid%20Questions/Summer%202025%20Mid%20Questions%20(EEE%2C%20Stat%2C%20SD).pdf"},
 {name:"Fall-26 CSE-3111 Tutorial-1 & Statistics MCQs.jpeg",folder:"08 - Mixed & Extra / Other Course Photos",kind:"Image",href:"../08%20-%20Mixed%20%26%20Extra/Other%20Course%20Photos/WhatsApp%20Image%202026-12-14%20at%209.08.21%20PM.jpeg"},
 {name:"JIM Sir Tutorial-05 — Array Address Question.jpeg",folder:"08 - Mixed & Extra / Other Course Photos",kind:"Image",href:"../08%20-%20Mixed%20%26%20Extra/Other%20Course%20Photos/WhatsApp%20Image%202026-12-14%20at%209.08.25%20PM%20(1).jpeg"},
 {name:"JIM Sir Tutorial-06 — Array True-False Question.jpeg",folder:"08 - Mixed & Extra / Other Course Photos",kind:"Image",href:"../08%20-%20Mixed%20%26%20Extra/Other%20Course%20Photos/WhatsApp%20Image%202026-12-14%20at%209.08.26%20PM%20(1).jpeg"}
];
const FEATURED_RESOURCES=[
 {name:"FAILTUSH_Chapter_Notes.pdf — EEE Chapter Notes (18 pages)",folder:"03 - EEE (EEE-2121)",kind:"PDF",href:"../03%20-%20EEE%20(EEE-2121)/FAILTUSH_Chapter_Notes.pdf",banner:"assets/banners/eee.svg",sub:"EEE-2121"},
 {name:"Summer 2025 Mid Questions (EEE, Stat, SD).pdf",folder:"08 - Mixed & Extra / Mixed Mid Questions",kind:"PDF",href:"../08%20-%20Mixed%20%26%20Extra/Mixed%20Mid%20Questions/Summer%202025%20Mid%20Questions%20(EEE%2C%20Stat%2C%20SD).pdf",banner:"assets/banners/topics/file.svg",sub:"Mixed PYQ"}
];
function vResources(){
 const allBuckets=DATA.courses.map(c=>({id:c.id,code:c.code,name:c.name,type:c.type,banner:c.banner||"assets/banners/topics/file.svg",items:(DATA.resources[c.id]||[]).filter(r=>r.href&&!isHtmlRes(r))})).filter(b=>b.items.length);
 allBuckets.push({id:"extra",code:"EXTRA",name:"Mixed & Extra Resources",type:"extra",banner:"assets/banners/topics/file.svg",items:EXTRA_RESOURCES});
 const totalAll=allBuckets.reduce((a,b)=>a+b.items.length,0);
 const types=["Past papers (PYQ)","Notes / PDFs","Images","Slides","Books","Other files"];
 const q=(state.resSearch||"").trim().toLowerCase();
 const selectedBucket=state.resCourse?allBuckets.find(b=>b.id===state.resCourse):null;

 let html=`<div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem">
  <div><h1 style="margin:0">Resources Hub</h1><p class="mut small" style="margin:.2rem 0 0">Prottekta subject alada card-e sajano — click kore preview dekho (View-Only, download disabled).</p></div>
  <span class="badge b-done">View-Only Protected · ${totalAll} Files</span>
 </div>`;

 if(!selectedBucket&&!q&&!state.resType){
  html+=`<h2 class="mt">Featured Notes &amp; Quick Access</h2>
  <div class="res-card-grid">${FEATURED_RESOURCES.map(r=>resCardHTML(r,r.banner,r.sub)).join("")}</div>
  <h2 class="mt">Select a Subject (${allBuckets.length})</h2>
  <div class="res-subj-grid">${allBuckets.map(b=>{
    const imgCnt=b.items.filter(isImgRes).length;
    const pdfCnt=b.items.filter(isPdfRes).length;
    return `<div class="res-subj-card" role="button" tabindex="0" onclick="state.resCourse='${b.id}';vResources()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();state.resCourse='${b.id}';vResources()}">
     <div class="res-subj-thumb"><img src="${esc(b.banner)}" alt="${esc(b.name)}" loading="lazy" draggable="false"><span class="badge b-mid res-kind-badge">${esc(b.code)}</span></div>
     <div class="res-body">
      <strong class="res-title">${esc(b.name)}</strong>
      <span class="small mut">${b.items.length} files${pdfCnt?` · ${pdfCnt} PDF`:``}${imgCnt?` · ${imgCnt} Images`:``}</span>
      <div class="res-foot"><span class="small" style="color:var(--acc2);font-weight:700">Open Subject Files →</span></div>
     </div>
    </div>`;
   }).join("")}</div>`;
 }

 html+=`<div class="card mt"><div class="row">
  ${selectedBucket?`<button type="button" class="btn-p" id="resBackSubj">← All Subjects</button>`:``}
  <label>Subject <select id="resCourseSel"><option value="">All Subjects (${totalAll})</option>${allBuckets.map(b=>`<option value="${b.id}" ${state.resCourse===b.id?"selected":""}>${esc(b.code)} — ${esc(b.name)} (${b.items.length})</option>`).join("")}</select></label>
  <label>Type <select id="resTypeSel"><option value="">All types</option>${types.map(t=>`<option value="${esc(t)}" ${state.resType===t?"selected":""}>${esc(t)}</option>`).join("")}</select></label>
  <input type="search" id="resSearchInp" placeholder="Search PDFs, images, slides, PYQ…" value="${esc(state.resSearch)}" style="flex:1;min-width:12rem">
  ${(state.resCourse||state.resType||state.resSearch)?`<button type="button" id="resResetBtn">Reset</button>`:``}
 </div></div>`;

 if(selectedBucket||q||state.resType){
  const filteredBuckets=[];
  for(const b of allBuckets){
   if(state.resCourse&&b.id!==state.resCourse)continue;
   const items=b.items.filter(r=>{
    if(state.resType&&resGroup(r)!==state.resType)return false;
    if(q&&!(r.name+" "+(r.folder||"")+" "+r.kind+" "+b.code+" "+b.name).toLowerCase().includes(q))return false;
    return true;
   });
   if(items.length)filteredBuckets.push({...b,items});
  }
  if(!filteredBuckets.length){
   html+=`<div class="card mt"><p class="mut" style="margin:0">Ei filter-e kono file pawa jayni. Filter reset kore dekho.</p></div>`;
  } else {
   for(const b of filteredBuckets){
    const groups={};
    for(const r of b.items){const g=resGroup(r);(groups[g]=groups[g]||[]).push(r)}
    html+=`<div class="card mt"><div class="row"><div class="sp"><span class="code" style="color:var(--acc2);font-weight:700">${esc(b.code)}</span><h2 style="margin:.15rem 0 0">${esc(b.name)} <span class="mut small">(${b.items.length} files)</span></h2></div>${b.id!=="extra"?`<button type="button" class="btn-outline" onclick="openCourse('${b.id}','reading')">Open Course →</button>`:``}</div>`;
    for(const [g,items] of Object.entries(groups).sort()){
     html+=`<h3 class="mt" style="font-size:.95rem">${esc(g)} (${items.length})</h3><div class="res-card-grid">${items.map(r=>resCardHTML(r,b.banner,b.code)).join("")}</div>`;
    }
    html+=`</div>`;
   }
  }
 }
 $("#app").innerHTML=html;
 const backBtn=$("#resBackSubj"); if(backBtn)backBtn.onclick=()=>{state.resCourse="";state.resType="";state.resSearch="";vResources()};
 $("#resCourseSel").onchange=e=>{state.resCourse=e.target.value;vResources()};
 $("#resTypeSel").onchange=e=>{state.resType=e.target.value;vResources()};
 const inp=$("#resSearchInp");
 inp.oninput=e=>{state.resSearch=e.target.value;const pos=inp.selectionStart;vResources();const ni=$("#resSearchInp");if(ni){ni.focus();try{ni.setSelectionRange(pos,pos)}catch(err){}}};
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
 if(c.type==="theory"){
   const pl=DATA.planner[c.id];
   html+=`<div class="card has-wm mt">${wmImg(courseWmSrc(c.id))}<h3>14-slot plan (editable — save auto)</h3>
   
   ${slots(pl.pre,"pre","Pre-Mid slots (Tutorial/Assignment shurur dike; viva nai)")}
   ${slots(pl.post,"post","Post-Mid slots (Tutorial/Quiz/Presentation/Viva/Assignment — course onujayi applicable hole)")}
   </div>`;
 } else {
   html+=`<div class="card has-wm mt">${wmImg(courseWmSrc(c.id))}<h3>Experiment sequence (from current folder)</h3>${topicsOf(c.id).map((t,i)=>`<p>${i+1}. ${esc(t.shortTitle)} <span class="mut small">(${esc(t.phase)})</span></p>`).join("")||'<p class="mut">Folder e experiment guide pai ni.</p>'}</div>`;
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

// ---------- CLASS ROUTINE ----------
// No official CSE-66 class-routine PDF exists in the local folders (Master Report
// states this explicitly), so NO timetable is invented here. This section is an
// editable weekly grid: the student fills in their own class times/courses/rooms,
// saved in localStorage (sem5hub_v1_classRoutine) and included in Export/Import.
const CR_DAYS=["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"];
function dhakaWeekday(){try{return new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",weekday:"long"}).format(new Date())}catch(e){return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()]}}
const CR_COLORS={oop:"#4f46e5",cad:"#7c3aed",eee:"#059669",stat:"#d97706",sd:"#0284c7",oopLab:"#db2777",eeeLab:"#ca8a04"};
function vClassRoutine(){
 const routine=load(K.cr,{});
 const todayName=dhakaWeekday();
 const dayEntries=d=>Array.isArray(routine[d])?routine[d]:[];
 const total=CR_DAYS.reduce((a,d)=>a+dayEntries(d).length,0);
 const activeDays=CR_DAYS.filter(d=>dayEntries(d).length>0).length;
 const busiest=CR_DAYS.reduce((best,d)=>dayEntries(d).length>dayEntries(best).length?d:best,CR_DAYS[0]);
 const courseOpts=(sel)=>DATA.courses.map(c=>`<option value="${c.id}" ${c.id===sel?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("");
 const todayList=dayEntries(todayName);
 const quickDay=state.crAddDay||todayName;
 const presets=["9:00–10:30 AM","10:45–12:15 PM","12:30–2:00 PM","2:00–3:30 PM","3:45–5:15 PM"];

 let html=`<div class="cr-hero">
  <div class="cr-hero-left">
   <span class="cr-kicker">CSE-66 Weekly Schedule · Asia/Dhaka</span>
   <h1>Smart Class Routine</h1>
   <p class="mut small" style="margin:.2rem 0 0">Today is <strong>${esc(todayName)}</strong> (${dhakaDate()}) — ${todayList.length?`${todayList.length} class${todayList.length>1?"es":""} scheduled today`:`No classes scheduled today`}.</p>
  </div>
  <div class="cr-hero-stats">
   <div class="cr-stat"><b>${todayList.length}</b><span>Today</span></div>
   <div class="cr-stat"><b>${total}</b><span>Weekly</span></div>
   <div class="cr-stat"><b>${activeDays}d</b><span>Active</span></div>
  </div>
  <div class="cr-hero-acts">
   <button type="button" class="btn-outline" onclick="navigate('routine')">Deadlines &amp; PL →</button>
   <button type="button" class="btn-p" onclick="window.print()">Print Routine</button>
  </div>
 </div>`;

 if(todayList.length){
  html+=`<div class="card cr-today-strip mt"><div class="row" style="margin-bottom:.65rem"><strong class="sp">Today's Classes (${esc(todayName)})</strong><span class="badge b-mid">${todayList.length} scheduled</span></div><div class="cr-today-pills">${todayList.map(e=>{const co=courseById(e.c);const col=CR_COLORS[e.c]||"#0284c7";return `<div class="cr-tpill" style="--cc:${col}"><span class="cr-t-time">${esc(e.t||"TBA")}</span><div class="cr-t-main"><strong>${esc(co?co.code+" · "+co.name:(e.c||"Class"))}</strong>${e.r?`<span class="small mut">Room: ${esc(e.r)}</span>`:``}</div><button type="button" class="btn-outline" style="min-height:30px;padding:.2rem .65rem;font-size:.78rem" onclick="openCourse('${esc(e.c||"oop")}')">Open →</button></div>`}).join("")}</div></div>`;
 }

 html+=`<div class="card cr-add-card mt">
  <div class="row" style="margin-bottom:.65rem"><h3 style="margin:0" class="sp">Quick Add Class</h3><div class="cr-slot-presets">${presets.map(p=>`<button type="button" class="cr-preset-chip" data-cr-preset="${esc(p)}">${esc(p)}</button>`).join("")}</div></div>
  <div class="cr-add-grid">
   <label class="cr-field"><span>Day</span><select id="crNewDay">${CR_DAYS.map(d=>`<option value="${d}" ${d===quickDay?"selected":""}>${d}${d===todayName?" (Today)":""}</option>`).join("")}</select></label>
   <label class="cr-field"><span>Course</span><select id="crNewCourse">${courseOpts("oop")}</select></label>
   <label class="cr-field"><span>Time Slot</span><input type="text" id="crNewTime" placeholder="e.g. 9:00–10:30 AM"></label>
   <label class="cr-field"><span>Room / Lab</span><input type="text" id="crNewRoom" placeholder="e.g. R-304 / Lab-2"></label>
   <button type="button" class="btn-p cr-add-btn" id="crQuickAdd">+ Add Class</button>
  </div>
 </div>`;

 html+=`<div class="cr-week-grid mt">${CR_DAYS.map((d,di)=>{const list=dayEntries(d);const isToday=d===todayName;return `<section class="cr-day-card ${isToday?"is-today":""} cr-d-${di}">
  <div class="cr-day-head">
   <div class="cr-day-title"><strong>${esc(d)}</strong>${isToday?`<span class="cr-today-tag">TODAY</span>`:``}</div>
   <span class="cr-day-cnt">${list.length} ${list.length===1?"class":"classes"}</span>
  </div>
  <div class="cr-day-body">
   ${list.length?list.map((e,i)=>{const co=courseById(e.c);const col=CR_COLORS[e.c]||"#0284c7";return `<div class="cr-slot-card" style="--cc:${col}">
    <div class="cr-slot-top"><span class="cr-slot-time">${esc(e.t||"Time TBA")}</span><button type="button" class="cr-slot-del" data-crdel-day="${d}" data-crdel-idx="${i}" title="Remove class" aria-label="Remove">×</button></div>
    <div class="cr-slot-name" onclick="openCourse('${esc(e.c||"oop")}')"><strong>${esc(co?co.code:"CSE")}</strong> · ${esc(co?co.name:(e.c||""))}</div>
    ${e.r?`<div class="cr-slot-room">Room: ${esc(e.r)}</div>`:``}
   </div>`}).join(""):`<div class="cr-empty-day">Free day — kono class add kora hoyni</div>`}
  </div>
  <button type="button" class="cr-day-add" data-crfocus="${d}">+ Add to ${esc(d.slice(0,3))}</button>
 </section>`}).join("")}</div>`;

 html+=`<div class="row mt" style="justify-content:space-between;flex-wrap:wrap"><span class="small mut">${total?`Busiest day: <strong>${esc(busiest)}</strong> (${dayEntries(busiest).length} classes) · `:``}Auto-saved on this device.</span>${total?`<button type="button" id="crClear" class="btn-outline">Clear all routine</button>`:``}</div>`;
 $("#app").innerHTML=html;

 $$("[data-cr-preset]").forEach(b=>b.onclick=()=>{const inp=$("#crNewTime");if(inp){inp.value=b.dataset.crPreset;inp.focus();}});
 $$("[data-crfocus]").forEach(b=>b.onclick=()=>{state.crAddDay=b.dataset.crfocus;const sel=$("#crNewDay");if(sel)sel.value=b.dataset.crfocus;const inp=$("#crNewTime");if(inp){inp.scrollIntoView({behavior:"smooth",block:"center"});inp.focus();}});
 const addBtn=$("#crQuickAdd");
 if(addBtn)addBtn.onclick=()=>{
  const d=$("#crNewDay").value, c=$("#crNewCourse").value, t=$("#crNewTime").value.trim(), rm=$("#crNewRoom").value.trim();
  state.crAddDay=d;
  const r=load(K.cr,{}); if(!Array.isArray(r[d]))r[d]=[];
  r[d].push({t:t||"TBA",c,r:rm}); save(K.cr,r);
  toast(`Added to ${d}!`);
  const y=window.scrollY; render(); window.scrollTo(0,y);
 };
 $$("#app [data-crdel-day]").forEach(b=>b.onclick=()=>{
  const r=load(K.cr,{}); const d=b.dataset.crdelDay, i=+b.dataset.crdelIdx;
  if(Array.isArray(r[d]))r[d].splice(i,1); save(K.cr,r);
  toast("Class removed.");
  const y=window.scrollY; render(); window.scrollTo(0,y);
 });
 const clr=$("#crClear"); if(clr)clr.onclick=()=>{if(confirm("Shob class routine entry muche diba?")){save(K.cr,{});toast("Routine cleared.");render()}};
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
 return esc(str)
  .replace(/`([^`]+)`/g,"<code class='blog-inline-code'>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g,"<em>$1</em>");
}
function speakerClass(sp){
 if(!sp)return "sp-default";
 if(/ফেইলতুশ|failtush/i.test(sp))return "sp-failtush";
 if(/আব্দুল্লাহ|abdullah/i.test(sp))return "sp-abdullah";
 if(/রাশেদ|rashed/i.test(sp))return "sp-rashed";
 return "sp-default";
}
function openBlogPost(tid){save(K.last,tid);navigate("blogpost",tid)}
function openBlogSubject(cid){state.blogCourse=cid;state.blogPhase="";state.blogQ="";vBlog();window.scrollTo({top:0,behavior:"smooth"})}
function vBlog(){
 const st=topicStatus();
 const selCourse=state.blogCourse?courseById(state.blogCourse):null;
 const q=(state.blogQ||"").trim();

 // --- MODE 1: SUBJECT-WISE CARDS FIRST ---
 if(!selCourse&&!q){
  let html=`<div class="row" style="flex-wrap:wrap;gap:.5rem"><div class="sp"><h1 style="margin:0">Easy-Bangla Study Blog</h1><p class="mut small" style="margin:.25rem 0 0">আগে সাবজেক্ট বেছে নাও — তারপর সেই সাবজেক্টের সব সহজ বাংলা টপিক আর্টিকেল পড়ো (${DATA.topics.length}টি লেকচার)।</p></div><span class="badge b-mid">Curated by ${esc(window.STUDY_HUB_CREDIT||"Failtush")}</span></div>
  <div class="card mt" style="padding:.75rem 1rem"><div class="row"><input type="search" id="blogGlobalSearch" placeholder="যেকোনো টপিক খুঁজো — যেমন: polymorphism, Bayes, BJT, Op-Amp, BREEAM…" value="" style="flex:1;min-width:12rem"></div></div>
  <div class="blog-subj-grid mt">${DATA.courses.map(c=>{
   const ts=topicsOf(c.id);
   const midN=ts.filter(t=>t.phase==="Mid").length;
   const finN=ts.filter(t=>t.phase==="Final").length;
   const doneN=ts.filter(t=>["Practiced","Revised"].includes((st[t.id]||{}).status)).length;
   const pct=ts.length?Math.round((doneN/ts.length)*100):0;
   const m=fcDeckMeta(c.code);
   return `<button type="button" class="blog-subj-card ${m.theme}" onclick="openBlogSubject('${c.id}')">
    <div class="blog-subj-banner"><img src="${esc(c.banner||"")}" alt="${esc(c.name)}" loading="lazy"><span class="badge b-mid blog-subj-code">${esc(c.code)}</span></div>
    <div class="blog-subj-body">
     <h3>${esc(c.name)}</h3>
     <p class="small mut" style="margin:0 0 .65rem">${esc(m.vibe)}</p>
     <div class="blog-subj-pills">
      <span class="fc-dpill">${ts.length} articles</span>
      ${midN?`<span class="fc-dpill fc-dp-mid">Mid ${midN}</span>`:``}
      ${finN?`<span class="fc-dpill fc-dp-fin">Final ${finN}</span>`:``}
     </div>
     <div class="blog-subj-prog"><div class="fc-deck-prog-row"><span>Read ${doneN}/${ts.length}</span><b>${pct}%</b></div><div class="fc-deck-bar"><span style="width:${pct}%"></span></div></div>
     <div class="blog-subj-cta">Open Subject Topics →</div>
    </div>
   </button>`;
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
 let html=`<div class="row" style="gap:.6rem;flex-wrap:wrap;align-items:center">
  <button type="button" class="fc-back-btn" id="blogBackSubj">← All Subjects</button>
  <div class="sp"><h1 style="margin:0;font-size:1.4rem">${selCourse?`${esc(selCourse.code)} — ${esc(selCourse.name)}`:`Search Results`}</h1><p class="small mut" style="margin:.15rem 0 0">${selCourse?`${subjTs.length}টি সহজ বাংলা ব্লগ আর্টিকেল (${midCnt} Mid · ${finCnt} Final)`:`সব কোর্স থেকে সার্চ রেজাল্ট`}</p></div>
  <select id="blogCourse" aria-label="Switch subject" style="min-width:12rem"><option value="">All Subjects</option>${DATA.courses.map(c=>`<option value="${c.id}" ${state.blogCourse===c.id?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("")}</select>
 </div>
 <div class="card mt" style="padding:.7rem .95rem"><div class="row" style="gap:.6rem;flex-wrap:wrap">
  <div class="fc-seg" role="group" aria-label="Phase filter">
   <button type="button" class="fc-seg-btn ${!state.blogPhase?"on":""}" data-bph="">All (${subjTs.length})</button>
   ${midCnt?`<button type="button" class="fc-seg-btn ${state.blogPhase==="Mid"?"on":""}" data-bph="Mid">Mid Term (${midCnt})</button>`:``}
   ${finCnt?`<button type="button" class="fc-seg-btn ${state.blogPhase==="Final"?"on":""}" data-bph="Final">Final Term (${finCnt})</button>`:``}
  </div>
  <input type="search" id="blogSearch" placeholder="এই সাবজেক্টে টপিক খুঁজো…" value="${esc(state.blogQ||"")}" aria-label="Search blog posts" style="flex:1;min-width:12rem">
 </div></div>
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
  $("#blogGrid").innerHTML=ts.length?ts.map(t=>{const c=courseById(t.course);const s=window.getBlogStory?window.getBlogStory(t):null;return `<article class="card blog-card ${phaseCls(t.phase)}" tabindex="0" role="button" aria-label="Read ${esc(t.shortTitle)}" onclick="openBlogPost('${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openBlogPost('${t.id}')}"><div class="blog-thumb"><img src="${blogBannerSrc(t)}" alt="" loading="lazy"><span class="badge blog-phase ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(phaseLabel(t.phase))}</span></div><div class="blog-body"><span class="sess-track">${esc(c?c.code:"")}${s?` • ${esc(s.tag)}`:``}</span><h3>${esc(t.shortTitle)}</h3>${s&&s.subtitle?`<p class="blog-card-sub">${esc(s.subtitle)}</p>`:``}<p class="blog-ex">${esc(s?s.hook:(t.objective||"").slice(0,140))}</p><p class="small mut">${readMins(t)} min read • সহজ বাংলা গাইড</p><span class="lec-open">আর্টিকেল পড়ো ›</span></div></article>`}).join(""):`<div class="card"><p class="mut" style="margin:0">এই ফিল্টারে কোনো ব্লগ আর্টিকেল পাওয়া যায়নি।</p></div>`;
  renderMath($("#blogGrid"));
 };
 renderBlog();
 const bk=$("#blogBackSubj"); if(bk)bk.onclick=()=>{state.blogCourse="";state.blogPhase="";state.blogQ="";vBlog();};
 const bc=$("#blogCourse"); if(bc)bc.onchange=()=>{state.blogCourse=bc.value;state.blogPhase="";vBlog();};
 $$("[data-bph]").forEach(b=>b.onclick=()=>{state.blogPhase=b.dataset.bph||"";vBlog();});
 const bs=$("#blogSearch"); if(bs)bs.addEventListener("input",()=>{state.blogQ=bs.value;if(!state.blogCourse&&!state.blogQ.trim()){vBlog();return;}renderBlog();});
}
function vBlogPost(){
 const t=DATA.topics.find(x=>x.id===state.arg); if(!t){navigate("blog");return}
 const c=courseById(t.course);
 const s=window.getBlogStory?window.getBlogStory(t):null;
 const isBm=!!bookmarks()[t.id];
 const cTopics=topicsOf(t.course);
 const idx=cTopics.findIndex(x=>x.id===t.id);
 const prevT=idx>0?cTopics[idx-1]:null;
 const nextT=idx>=0&&idx<cTopics.length-1?cTopics[idx+1]:null;
 const taskKey="sem5_blog_tasks_v1";
 const savedTasks=load(taskKey,{});
 const renderSec=sec=>sec?`<h3>${esc(sec.heading)}</h3>${sec.blocks.map(b=>b.t==="pre"?`<pre>${b.h}</pre>`:b.t==="li"?`<li>${b.h}</li>`:b.t==="table"?`<div class="scrollx">${b.h}</div>`:`<p>${b.h}</p>`).join("")}`:"";

 let html=`<div class="row"><button type="button" onclick="navigate('blog')">← সব স্টাডি ব্লগ</button><button type="button" class="btn-outline" onclick="openTopic('${t.id}')">মূল টপিক ভিউ</button><button type="button" class="${isBm?'btn-p':'btn-outline'}" onclick="toggleBookmark('${t.id}')">${isBm?'বুকমার্ক করা আছে':'পরীক্ষার জন্য বুকমার্ক'}</button></div>
 <div class="blog-post-head mt">
   <div class="chips"><span class="chip">${esc(c.code)} — ${esc(c.name)}</span><span class="badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(t.phase)}</span>${idx>=0?`<span class="chip">Lesson ${idx+1} of ${cTopics.length}</span>`:""}${s?`<span class="badge b-done">${esc(s.tag)}</span>`:""}<span class="small mut">${readMins(t)} min read</span></div>
   <h1 class="topic-title" style="margin:.45rem 0 .25rem">${esc(t.title)}</h1>
   ${s&&s.subtitle?`<p class="blog-subtitle">${esc(s.subtitle)}</p>`:""}
   <p class="small mut" style="margin:.25rem 0 0">Written &amp; Curated by ${esc(window.STUDY_HUB_CREDIT||"Failtush")}</p>
 </div>`;

 if(s){
  // 1. Roadmap ("এই পর্বে যা শিখবে")
  if(s.roadmap&&s.roadmap.length){
   html+=`<section class="card blog-roadmap mt"><h2 class="blog-sec-h">এই পর্বে যা শিখবে</h2><ol class="blog-roadmap-list">${s.roadmap.map((r,i)=>`<li><span class="rm-num">${i+1}</span><span>${fmtBlog(r)}</span></li>`).join("")}</ol></section>`;
  }

  // 2. Story Dialogue (Failtush, Abdullah & Rashed)
  if(s.dialogue&&s.dialogue.length){
   html+=`<section class="card blog-dialogue-card mt"><h2 class="blog-sec-h">১. শুরুর গল্প — ফেইলতুশ, আব্দুল্লাহ ও রাশেদ</h2><div class="blog-dialogue">${s.dialogue.map(d=>{
    if(d.speaker==="Narrator")return `<p class="dlg-narrator">${fmtBlog(d.text)}</p>`;
    return `<div class="dlg-row"><span class="dlg-speaker ${speakerClass(d.speaker)}">${esc(d.speaker)}</span><div class="dlg-text">${fmtBlog(d.text)}</div></div>`;
   }).join("")}</div>${s.insight?`<div class="blog-insight"><strong>মূল কথা (Core Intuition):</strong> ${fmtBlog(s.insight)}</div>`:""}</section>`;
  }else if(s.story){
   html+=`<div class="firstbox mt"><h2 class="blog-sec-h">১. সহজ ভাষায় বাস্তব গল্প</h2><p style="font-size:1.02rem;line-height:1.78">${fmtBlog(s.story)}</p></div>`;
  }

  // 3. Step-by-step Detailed Breakdown
  if(s.steps&&s.steps.length){
   html+=`<section class="card mt"><h2 class="blog-sec-h">২. ধাপে ধাপে বিস্তারিত ব্যাখ্যা</h2><ol class="blog-steps-list">${s.steps.map(st=>`<li>${fmtBlog(st)}</li>`).join("")}</ol></section>`;
  }

  // 4. Clean Comparison / Trace Table
  if(s.table&&s.table.headers&&s.table.rows){
   html+=`<section class="card mt"><h2 class="blog-sec-h">৩. ${esc(s.table.title||"তুলনা ও ট্রেস টেবিল")}</h2><div class="scrollx blog-table-wrap"><table class="blog-table"><thead><tr>${s.table.headers.map(h=>`<th>${fmtBlog(h)}</th>`).join("")}</tr></thead><tbody>${s.table.rows.map(row=>`<tr>${row.map(cell=>`<td>${fmtBlog(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`;
  }

  // 5. Worked Example
  if(s.exampleCode){
   html+=`<section class="card mt"><h2 class="blog-sec-h">৪. ${esc(s.exampleTitle||"হাতে-কলমে উদাহরণ")}</h2><pre class="blog-code">${esc(s.exampleCode)}</pre></section>`;
  }

  // 6. Common Mistakes (ভুল বনাম ঠিক)
  if(s.mistakes&&s.mistakes.length){
   html+=`<section class="card mt"><h2 class="blog-sec-h">৫. সাধারণ ভুল বনাম সঠিক নিয়ম (Exam Traps)</h2><div class="blog-mistakes-grid">${s.mistakes.map(m=>`<div class="mistake-card"><h3 class="mistake-title">${fmtBlog(m.title)}</h3><div class="mistake-cols"><div class="mistake-wrong"><span class="m-badge m-wrong">ভুল</span><p>${fmtBlog(m.wrong)}</p></div><div class="mistake-right"><span class="m-badge m-right">সঠিক</span><p>${fmtBlog(m.right)}</p></div></div><p class="mistake-why"><strong>কেন:</strong> ${fmtBlog(m.why)}</p></div>`).join("")}</div></section>`;
  }else if(s.trap){
   html+=`<div class="flag mt"><strong>Exam Trap (এই ভুল করো না):</strong> ${fmtBlog(s.trap)}</div>`;
  }

  // 7. Quick Recap ("এক নজরে সারসংক্ষেপ")
  if(Array.isArray(s.recap)&&s.recap.length){
   html+=`<section class="objbox mt"><span class="lab">৬. এক নজরে সারসংক্ষেপ (১-মিনিট রিভিশন)</span><ul class="blog-recap-list">${s.recap.map(r=>`<li>${fmtBlog(r)}</li>`).join("")}</ul></section>`;
  }else if(s.recap){
   html+=`<div class="objbox mt"><span class="lab">এক নজরে সারসংক্ষেপ</span><p style="font-weight:600;margin:.3rem 0 0">${fmtBlog(s.recap)}</p></div>`;
  }

  // 8. Interactive Self-Check Tasks ("তোমার জন্য ছোট্ট Task")
  if(s.tasks&&s.tasks.length){
   html+=`<section class="card mt"><h2 class="blog-sec-h">৭. তোমার জন্য ছোট্ট অনুশীলন (Self-Check Task)</h2><p class="small mut" style="margin-top:-.2rem">নিজে খাতায় সমাধান করে নিচের বক্সে টিক দাও:</p><div class="blog-tasks-list">${s.tasks.map((tk,i)=>{
    const k=t.id+"_"+i; const chk=!!savedTasks[k];
    return `<label class="blog-task-item ${chk?"done":""}"><input type="checkbox" data-btask="${esc(k)}" ${chk?"checked":""}><span>${fmtBlog(tk)}</span></label>`;
   }).join("")}</div></section>`;
  }
 }

 html+=`<div class="article mt has-wm">${wmImg(lecWmSrc(t),"card-wm-lg")}<h2>সম্পূর্ণ সিলেবাস ও লেকচার নোট (${esc(t.shortTitle)})</h2>
 ${t.firstToStudy.length?`<h3>নোট থেকে পরীক্ষার গুরুত্বপূর্ণ পয়েন্ট</h3><ul>${t.firstToStudy.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>`:""}
 ${(t.sections||[]).filter(sec=>!sec.supplemental&&sec.heading!==t.title).map(sec=>renderSec(sec)).join("")}
 </div>`;

 if(t.videos&&t.videos.length){
  html+=`<details class="yt-embed mt" open><summary>এই টপিকের ভিডিও লেকচার (${t.videos.length}টি ভিডিও) <span class="badge b-mid" style="margin-left:.4rem">Curated by ${esc(window.STUDY_HUB_CREDIT||"Failtush")}</span></summary>
  <div class="yt-grid">${t.videos.map((v,i)=>`<div class="yt-card"><div class="yt-frame"><button type="button" class="yt-facade" data-yt="${esc(v.id)}" aria-label="Play video: ${esc(v.title||t.shortTitle)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.parentElement.querySelector('.yt-fallback').classList.add('show');this.remove()"><span class="yt-play" aria-hidden="true"></span><span class="yt-fallback">Preview load hoy ni — niche YouTube te kholo link use koro.</span></button></div>
  <div class="yt-meta"><strong>${esc(v.title||("Video "+(i+1)))}</strong><span class="small mut">${esc(v.ch||"—")}${v.dur?` · ${esc(v.dur)}`:""}${v.lang?` · ${esc(v.lang)}`:""}</span>${v.note?`<span class="small mut">${esc(v.note)}</span>`:""}<a href="${esc(v.url)}" target="_blank" rel="noopener">YouTube তে খোলো ↗</a></div></div>`).join("")}</div></details>`;
 }

 html+=`<div class="row mt" style="margin-top:1.5rem">${prevT?`<button type="button" onclick="openBlogPost('${prevT.id}')">← আগের পর্ব: ${esc(prevT.shortTitle)}</button>`:""}<span class="sp"></span><button type="button" class="btn-p" onclick="startTopicPractice('${t.id}')">এই টপিক প্র্যাকটিস করো →</button>${nextT?`<button type="button" class="btn-outline" onclick="openBlogPost('${nextT.id}')">পরের পর্ব: ${esc(nextT.shortTitle)} →</button>`:""}</div>`;
 $("#app").innerHTML=html;

 $$("#app [data-btask]").forEach(el=>el.addEventListener("change",()=>{
  const m=load(taskKey,{}); m[el.dataset.btask]=el.checked; save(taskKey,m);
  el.closest(".blog-task-item")?.classList.toggle("done",el.checked);
 }));
 renderMath($("#app"));
}

// ---------- HOMEWORK ----------
// HW tasks are taken from each guide's own "What to study first" bullet +
// closed-book prompt (labelled as such). No due dates are invented; the only
// original assignment file found locally is Statistics Assignment-1 (PDF).
// Master Report §5 checkpoints are labelled "suggested", not section instructions.
const HW_CP_KEY="sem5_hw_cp_v1", HW_CUST_KEY="sem5_hw_custom_v1";
function vHomework(){
 const doneMap=load(K.hw,{});
 const cpMap=load(HW_CP_KEY,{});
 const customHw=load(HW_CUST_KEY,[]);
 const asg=(DATA.resources.stat||[]).find(r=>/aasihnment|assignment/i.test(r.name));
 const l1=DATA.topics.find(t=>t.course==="stat"&&t.shortTitle.startsWith("L-1 "));
 const totalAll=DATA.topics.length;
 const doneAll=DATA.topics.filter(t=>doneMap[t.id]).length;
 const pctAll=totalAll?Math.round((doneAll/totalAll)*100):0;
 const hwStatus=state.hwStatus||"all";
 const hwPhase=state.hwPhase||"";

 let html=`<div class="hw-hero">
  <div class="hw-hero-main">
   <span class="cr-kicker">Smart Homework &amp; Study Tasks</span>
   <h1>Class Homework Hub</h1>
   <p class="mut small" style="margin:.2rem 0 .7rem">Track assignments, interactive checkpoints, custom deadlines, and cute topic-wise micro-tasks.</p>
   <div class="row small dash-prog"><span class="bar"><i style="width:${pctAll}%;background:#0284c7;background-image:none"></i></span><strong>${pctAll}%</strong><span class="mut">(${doneAll}/${totalAll} tasks done)</span></div>
  </div>
  <div class="hw-hero-stats">
   <div class="cr-stat"><b>${doneAll}</b><span>Done</span></div>
   <div class="cr-stat"><b>${totalAll-doneAll}</b><span>Pending</span></div>
   <div class="cr-stat"><b>${customHw.filter(x=>!x.done).length}</b><span>Custom HW</span></div>
  </div>
 </div>`;

 if(asg&&asg.href){
  const aIdx=regResItem({name:asg.name,href:asg.href,kind:"PDF",folder:"04 - Statistics (GED-2192)",sub:"GED-2192"});
  html+=`<div class="card hw-pin-card mt"><div class="row" style="gap:.75rem;flex-wrap:wrap"><span class="badge b-lab">Pinned Assignment</span><strong class="sp">${esc(asg.name)}</strong>${l1?`<button type="button" class="btn-outline" onclick="openTopic('${l1.id}')">Related Topic (L-1)</button>`:``}<button type="button" class="btn-p" onclick="openResByIdx(${aIdx})">Preview PDF →</button></div></div>`;
 }

 html+=`<div class="card hw-cust-card mt">
  <div class="row" style="margin-bottom:.65rem"><h3 style="margin:0" class="sp">My Custom Homework &amp; Deadlines</h3><span class="small mut">${customHw.length} saved</span></div>
  <div class="hw-cust-form">
   <select id="hwNewCourse" aria-label="Homework course">${DATA.courses.map(c=>`<option value="${c.id}">${esc(c.code)} — ${esc(c.name)}</option>`).join("")}</select>
   <input type="text" id="hwNewTitle" placeholder="Add homework — e.g. OOP Lab Report 3, Stat Sheet…">
   <input type="date" id="hwNewDue" aria-label="Due date">
   <button type="button" class="btn-p" id="hwAddCustom">+ Add HW</button>
  </div>
  ${customHw.length?`<div class="hw-cust-list mt">${customHw.map((item,idx)=>{const co=courseById(item.course);return `<div class="hw-cust-item ${item.done?"is-done":""}"><label class="hw-cust-chk"><input type="checkbox" data-hwcust-chk="${idx}" ${item.done?"checked":""}><span><strong>${esc(co?co.code:"HW")}</strong> · ${esc(item.title)}</span></label>${item.due?`<span class="badge b-mid">Due ${esc(item.due)}</span>`:``}<button type="button" class="cr-slot-del" data-hwcust-del="${idx}" title="Delete">×</button></div>`}).join("")}</div>`:``}
 </div>`;

 html+=`<details class="card hw-cp-wrap mt" open><summary class="hw-cp-sum"><strong>Interactive Assignment Checkpoints</strong><span class="small mut">Tick off Tutorials, Assignments, Quizzes &amp; Lab Reports</span></summary>
  <div class="hw-cp-grid mt">${DATA.courses.map(c=>{const s=DATA.assessSuggest[c.id]||[];if(!s.length)return "";const cpDone=s.filter((_,i)=>cpMap[c.id+"_"+i]).length;return `<div class="hw-cp-card"><div class="hw-cp-head"><strong>${esc(c.code)}</strong><span class="small mut">${cpDone}/${s.length}</span></div><div class="hw-cp-cname">${esc(c.name)}</div><div class="hw-cp-items">${s.map((x,i)=>{const k=c.id+"_"+i;const ck=!!cpMap[k];return `<label class="hw-cp-pill ${ck?"is-done":""}"><input type="checkbox" data-hwcp="${esc(k)}" ${ck?"checked":""}><span>${esc(x)}</span></label>`}).join("")}</div></div>`}).join("")}</div>
 </details>`;

 html+=`<div class="hw-filter-bar mt">
  <div class="row" style="gap:.55rem;flex-wrap:wrap;align-items:center">
   <h2 style="margin:0" class="sp">Topic-wise Study Tasks</h2>
   <div class="fc-seg" role="group" aria-label="Task status">
    <button type="button" class="fc-seg-btn ${hwStatus==="all"?"on":""}" data-hwst="all">All</button>
    <button type="button" class="fc-seg-btn ${hwStatus==="pending"?"on":""}" data-hwst="pending">Pending</button>
    <button type="button" class="fc-seg-btn ${hwStatus==="done"?"on":""}" data-hwst="done">Done</button>
   </div>
   <div class="fc-seg" role="group" aria-label="Phase">
    <button type="button" class="fc-seg-btn ${!hwPhase?"on":""}" data-hwph="">All Terms</button>
    <button type="button" class="fc-seg-btn ${hwPhase==="Mid"?"on":""}" data-hwph="Mid">Mid</button>
    <button type="button" class="fc-seg-btn ${hwPhase==="Final"?"on":""}" data-hwph="Final">Final</button>
   </div>
   <select id="hwCourse" aria-label="Filter homework by course"><option value="">All courses</option>${DATA.courses.map(c=>`<option value="${c.id}" ${state.hwCourse===c.id?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("")}</select>
  </div>
  <div class="small mut" id="hwProg" style="margin-top:.35rem"></div>
 </div><div id="hwList" class="mt"></div>`;
 $("#app").innerHTML=html;

 const addCust=$("#hwAddCustom");
 if(addCust)addCust.onclick=()=>{
  const title=($("#hwNewTitle").value||"").trim(); if(!title){toast("Homework title likho age.");return}
  const list=load(HW_CUST_KEY,[]);
  list.unshift({id:uid(),course:$("#hwNewCourse").value,title,due:$("#hwNewDue").value||"",done:false});
  save(HW_CUST_KEY,list); toast("Homework added!"); vHomework();
 };
 $$("[data-hwcust-chk]").forEach(el=>el.onchange=()=>{const list=load(HW_CUST_KEY,[]);const i=+el.dataset.hwcustChk;if(list[i])list[i].done=el.checked;save(HW_CUST_KEY,list);vHomework();});
 $$("[data-hwcust-del]").forEach(b=>b.onclick=()=>{const list=load(HW_CUST_KEY,[]);list.splice(+b.dataset.hwcustDel,1);save(HW_CUST_KEY,list);vHomework();});
 $$("[data-hwcp]").forEach(el=>el.onchange=()=>{const cp=load(HW_CP_KEY,{});cp[el.dataset.hwcp]=el.checked;save(HW_CP_KEY,cp);vHomework();});
 $$("[data-hwst]").forEach(b=>b.onclick=()=>{state.hwStatus=b.dataset.hwst;vHomework();});
 $$("[data-hwph]").forEach(b=>b.onclick=()=>{state.hwPhase=b.dataset.hwph;vHomework();});

 const renderList=()=>{
  const m=load(K.hw,{}); const f=state.hwCourse||"";
  const courses=DATA.courses.filter(c=>!f||c.id===f);
  let h="",tot=0,dn=0;
  for(const c of courses){
   const allTs=topicsOf(c.id);
   const cdAll=allTs.filter(t=>m[t.id]).length;
   const ts=allTs.filter(t=>{
    if(hwPhase&&t.phase!==hwPhase)return false;
    if(hwStatus==="pending"&&m[t.id])return false;
    if(hwStatus==="done"&&!m[t.id])return false;
    return true;
   });
   tot+=allTs.length; dn+=cdAll;
   if(!ts.length)continue;
   const cpct=allTs.length?Math.round((cdAll/allTs.length)*100):0;
   h+=`<section class="hw-subj-sec"><div class="hw-subj-head"><div class="row" style="gap:.5rem"><span class="badge b-mid">${esc(c.code)}</span><h3 style="margin:0">${esc(c.name)}</h3></div><div class="hw-subj-meta"><span class="small mut">${cdAll}/${allTs.length} done</span><span class="hw-mini-bar"><i style="width:${cpct}%"></i></span></div></div>
   <div class="hw-cute-grid">${ts.map(t=>{const task=t.firstToStudy[0]||t.objective||"Guide er concept section dekho";const isDone=!!m[t.id];return `<div class="hw-cute-card ${phaseCls(t.phase)} ${isDone?"is-done":""}">
    <div class="hw-cute-top">
     <label class="hw-cute-chk"><input type="checkbox" data-hw="${t.id}" ${isDone?"checked":""} aria-label="Mark ${esc(t.shortTitle)} done"><span class="hw-cute-box"></span></label>
     <span class="hw-cute-badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${t.phase==="Mid"?"MID":t.phase==="Final"?"FINAL":esc(t.phase)}</span>
    </div>
    <div class="hw-cute-title">${esc(t.shortTitle)}</div>
    <p class="hw-cute-desc">${esc(task.length>115?task.slice(0,115)+"…":task)}</p>
    <div class="hw-cute-foot">
     <span class="hw-cute-st">${isDone?"Completed":"To study"}</span>
     <button type="button" class="hw-cute-open" onclick="openTopic('${t.id}')">Open Topic →</button>
    </div>
   </div>`}).join("")}</div></section>`;
  }
  $("#hwList").innerHTML=h||'<div class="card"><p class="mut" style="margin:0">Ei filter-e kono task nai.</p></div>';
  const pr=$("#hwProg"); if(pr)pr.textContent=`Showing ${dn}/${tot} completed tasks`;
  $$("#hwList [data-hw]").forEach(el=>el.addEventListener("change",()=>{const mm=load(K.hw,{});mm[el.dataset.hw]=el.checked;save(K.hw,mm);const y=window.scrollY;renderList();window.scrollTo(0,y)}));
  renderMath($("#hwList"));
 };
 renderList();
 const sel=$("#hwCourse"); if(sel)sel.onchange=()=>{state.hwCourse=sel.value;renderList()};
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
 let html=`<h1>Mistake Retry Queue</h1>
 <div class="row mt"><label>Course <select id="mistCourseSel"><option value="">All courses</option>${DATA.courses.map(c=>`<option value="${c.id}" ${state.mistCourse===c.id?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
 <label class="row small"><input type="checkbox" id="mistHideDone" ${state.mistHideDone?"checked":""}> Hide done</label>
 <span class="small mut sp">Showing ${mist.length} of ${all.length}</span></div><div class="mt">`;
 html+=(mist.length?mist.map(m=>`<div class="card has-wm mt">${wmImg(lecWmSrc({shortTitle:m.topic,title:m.qtext,course:m.courseId}))}<div class="row">${m.done?'<span class="badge b-done">Done</span>':`<span class="badge b-final">Due ${esc(m.retryDate)}</span>`}<span class="tag">${esc(courseById(m.courseId)?.name||m.courseId)}</span></div>
 <p style="white-space:pre-wrap">${esc(m.qtext)}</p><p class="small mut">Missed: ${esc(m.date)} • Topic: ${esc(m.topic)}</p>
 <div class="row"><button class="btn-p" onclick="retryMistake('${m.id}')">Retry similar →</button>${m.done?"":`<button onclick="mistDone('${m.id}')">Mark done</button>`}</div></div>`).join(""):'<p class="mut mt">Ei filter e kono active mistake nai.</p>')+"</div>";
 $("#app").innerHTML=html;
 const mc=$("#mistCourseSel"); if(mc)mc.onchange=()=>{state.mistCourse=mc.value;vMistakes();renderMath();};
 const mh=$("#mistHideDone"); if(mh)mh.onchange=()=>{state.mistHideDone=mh.checked;vMistakes();renderMath();};
}

// ---------- ROUTINE & PL ----------
function vRoutine(){
 const rows=load(K.rout,[]);
 const plCard=(title,cls,dates,note)=>`<div class="pl has-wm ${cls}">${wmImg("assets/banners/topics-wm/sdg.svg")}<h3 style="margin-top:0">${title}</h3><p><strong>${dates}</strong></p><p class="small">${note}</p></div>`;
 let html=`<h1>Routine &amp; Deadlines</h1>
 <div class="grid">
 ${plCard("Official Mid PL (5 days)","pl-off","Feb 28 – Mar 4, 2027","University preparatory leave window — official.")}
 ${plCard("Personal extra before Mid PL (2 days)","pl-per","Feb 26 – 27, 2027","Personal revision add-on — NOT official PL.")}
 ${plCard("Official Final PL (5 days)","pl-off","May 23 – 27, 2027","University preparatory leave window — official.")}
 ${plCard("Personal extra before Final PL (2 days)","pl-per","May 21 – 22, 2027","Personal revision add-on — NOT official PL.")}
 </div>
 <div class="card has-wm mt">${wmImg("assets/banners/topics-wm/class.svg")}<h3>Editable routine / deadlines</h3>
 <div class="row"><input type="date" id="rtDate"><select id="rtCourse">${DATA.courses.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select>
 <input id="rtItem" placeholder="Item — jemon: Tutorial-2 submit, Quiz, Lab report…" style="flex:1;min-width:12rem">
 <button class="btn-p" id="rtAdd" type="button">Add</button></div>
 <div class="mt" style="overflow-x:auto"><table><tr><th>Date</th><th>Course</th><th>Item</th><th></th></tr>
 ${rows.length?rows.map((r,i)=>`<tr><td>${esc(r.date||"—")}</td><td>${esc(courseById(r.course)?.name||r.course)}</td><td>${esc(r.item)}</td><td><button onclick="delRoutine(${i})">Delete</button></td></tr>`).join(""):'<tr><td colspan="4" class="mut">Ekono routine item nai — upore add koro.</td></tr>'}
 </table></div></div>`;
 html+=marksCalcHTML();
 $("#app").innerHTML=html;
 bindMarksCalc();
 $("#rtAdd").onclick=()=>{const item=$("#rtItem").value.trim();if(!item){toast("Item likho age.");return}const r=load(K.rout,[]);r.push({id:uid(),date:$("#rtDate").value,course:$("#rtCourse").value,item});save(K.rout,r);toast("Routine item added!");render()};
}
function delRoutine(i){const r=load(K.rout,[]);r.splice(i,1);save(K.rout,r);toast("Removed.");render()}

// ---------- FLASHCARDS (SUBJECT DECK HUB + POOKIE 3D FLIP PLAYER) ----------
const FC_DECK_META={
 "CSE-3111":{title:"Object Oriented Programming",short:"OOP (Java)",theme:"fc-t-oop",vibe:"Java pillars, memory & JDBC",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 6-5 6 5 6"/><path d="m16 6 5 6-5 6"/><path d="m14 4-4 16"/></svg>'},
 "CSE-3121":{title:"Computer Architecture & Design",short:"CAD",theme:"fc-t-cad",vibe:"Morris Mano, cache & pipelines",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>'},
 "EEE-2121":{title:"Electronics & Circuits",short:"EEE",theme:"fc-t-eee",vibe:"Diodes, BJT, JFET & Op-Amp",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 10-12h-7z"/></svg>'},
 "GED-2192":{title:"Statistics & Probability",short:"Statistics",theme:"fc-t-stat",vibe:"Formulas, Bayes & Markov chains",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20h18"/><path d="M5 17c3 0 3.5-11 7-11s4 11 7 11"/><circle cx="12" cy="6" r="1.4" fill="currentColor"/></svg>'},
 "GED-1261":{title:"Sustainable Development",short:"Sustainable Dev",theme:"fc-t-sd",vibe:"SDGs, EKC, BREEAM & governance",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'},
 "EEE-2122":{title:"Electronics Sessional",short:"EEE Lab",theme:"fc-t-eeelab",vibe:"Viva traps, scope & LM741 pins",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h4l2.5-6 4 12 2.5-6H22"/></svg>'},
 "CSE-3112":{title:"OOP Sessional",short:"OOP Lab",theme:"fc-t-ooplab",vibe:"Scanner traps, JDBC & viva ready",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2.5"/><path d="m8 10 2.5 2L8 14"/><path d="M13 14h3"/><path d="M8 21h8"/></svg>'}
};
const FC_SPARKLE_SVG='<svg class="fc-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 6.2L20 10l-5.9 1.8L12 18l-2.1-6.2L4 10l5.9-1.8L12 2z"/></svg>';
const FC_HEART_SVG='<svg class="fc-heart-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7-4.5-9.2-8.7C1.1 9 2.9 5.5 6.4 5.5c2 0 3.4 1.1 4.2 2.3.8-1.2 2.2-2.3 4.2-2.3 3.5 0 5.3 3.5 3.6 6.8C19 16.5 12 21 12 21z"/></svg>';
const FC_STAR_SVG='<svg class="fc-star-ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.8 5.7 6.3.9-4.5 4.4 1.1 6.2L12 16.8l-5.7 2.9 1.1-6.2-4.5-4.4 6.3-.9L12 2.5z"/></svg>';
function fcDeckMeta(code){return FC_DECK_META[code]||{title:code,short:code,theme:"fc-t-oop",vibe:"Quick active recall",svg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="16" height="16" rx="3"/></svg>'}}
function filteredFlashcards(forcedCode){
 const all=Array.isArray(window.FLASHCARDS_DATA)?window.FLASHCARDS_DATA:[];
 const rawCode=forcedCode||state.fcCourse||"";
 const cCode=rawCode==="__ALL__"?"":rawCode;
 const ph=forcedCode?(state.phase||""):(state.fcPhase||"");
 const mastered=load(K.fc,{});
 return all.filter(x=>(!cCode||x.course===cCode)&&(!ph||x.phase===ph)&&(!state.fcUnmastered||!mastered[x.id])&&(!state.fcImpOnly||!!x.imp));
}
function flashcardsHTML(forcedCode){
 const cards=filteredFlashcards(forcedCode);
 const mastered=load(K.fc,{});
 const doneCount=cards.filter(x=>mastered[x.id]).length;
 if(!cards.length) return `<div class="fc-empty-card"><div class="fc-empty-icon">${FC_SPARKLE_SVG}</div><h3>Ei filter-e kono card baki nai!</h3><p class="mut">Filter reset koro ba onno phase/subject dekho — shob mastered hoye gele দারুণ!</p></div>`;
 if(state.fcIdx>=cards.length) state.fcIdx=0;
 if(state.fcIdx<0) state.fcIdx=cards.length-1;
 const card=cards[state.fcIdx];
 const isMastered=!!mastered[card.id];
 const meta=fcDeckMeta(card.course);
 const pct=Math.round((doneCount/cards.length)*100);
 const posPct=Math.round(((state.fcIdx+1)/cards.length)*100);
 return `<div class="fc-player ${meta.theme}">
  <div class="fc-p-top">
   <div class="fc-p-pills">
    <span class="fc-pill fc-pill-code">${esc(card.course)}</span>
    <span class="fc-pill ${card.phase==="Mid"?"fc-pill-mid":"fc-pill-final"}">${esc(card.phase)} Term</span>
    ${card.imp?`<span class="fc-pill fc-pill-imp">${FC_STAR_SVG} Important</span>`:""}
    ${card.tag?`<span class="fc-pill fc-pill-tag">${esc(card.tag)}</span>`:""}
    ${isMastered?`<span class="fc-pill fc-pill-done">${FC_HEART_SVG} Mastered</span>`:""}
   </div>
   <div class="fc-p-counter">Card <b>${state.fcIdx+1}</b> / ${cards.length} · Mastered <b>${doneCount}</b>/${cards.length} (${pct}%)</div>
  </div>
  <div class="fc-p-track" aria-hidden="true"><span style="width:${posPct}%"></span></div>

  <div class="fc-stage">
   <div id="fcCardBox" class="fc-card3d ${state.fcFlip?"is-flipped":""}" tabindex="0" role="button" aria-label="Flip flashcard">
    <div class="fc-face fc-front">
     <div class="fc-deco-tl" aria-hidden="true">${FC_SPARKLE_SVG}</div>
     <div class="fc-deco-br" aria-hidden="true">${FC_HEART_SVG}</div>
     <div class="fc-face-kicker"><span class="fc-kdot"></span> QUESTION · ${esc(meta.short)}</div>
     <div class="fc-face-body"><p class="fc-q-text">${esc(card.q)}</p></div>
     <div class="fc-face-foot">
      <span class="fc-tap-hint">Tap card or press <kbd>Space</kbd> to flip</span>
     </div>
    </div>
    <div class="fc-face fc-back">
     <div class="fc-deco-tl" aria-hidden="true">${FC_HEART_SVG}</div>
     <div class="fc-deco-br" aria-hidden="true">${FC_SPARKLE_SVG}</div>
     <div class="fc-face-kicker fc-kicker-ans"><span class="fc-kdot"></span> ANSWER · QUICK RECALL</div>
     <div class="fc-face-body"><p class="fc-a-text">${esc(card.a)}</p></div>
     <div class="fc-face-foot">
      <span class="fc-tap-hint">Got it? Mark Mastered or tap to flip back</span>
     </div>
    </div>
   </div>
  </div>

  <div class="fc-controls">
   <div class="fc-ctrl-left">
    <button type="button" class="fc-btn" id="fcPrev">← Prev</button>
    <button type="button" class="fc-btn fc-btn-flip" id="fcFlipBtn">${state.fcFlip?"Show Question":"Reveal Answer"}</button>
    <button type="button" class="fc-btn" id="fcNext">Next →</button>
    <button type="button" class="fc-btn fc-btn-soft" id="fcShuf">Shuffle</button>
   </div>
   <button type="button" id="fcMaster" class="fc-btn ${isMastered?"fc-btn-mastered":"fc-btn-save"}">${FC_HEART_SVG} ${isMastered?"Mastered":"Mark Mastered"}</button>
  </div>
 </div>`;
}
function bindFlashcards(forcedCode){
 const cards=filteredFlashcards(forcedCode); if(!cards.length)return;
 const card=cards[state.fcIdx]||cards[0];
 const reRender=()=>{if(forcedCode){const b=$("#courseBody");const c=courseById(state.arg);if(b&&c){b.innerHTML=flashcardsHTML(c.code);bindFlashcards(c.code);renderMath(b);}}else{vFlashcards();renderMath();}};
 const doFlip=()=>{
  state.fcFlip=!state.fcFlip;
  const box=$("#fcCardBox");
  const fb=$("#fcFlipBtn");
  if(box){
   box.classList.toggle("is-flipped",state.fcFlip);
   if(fb)fb.textContent=state.fcFlip?"Show Question":"Reveal Answer";
  }else{reRender();}
 };
 const box=$("#fcCardBox"); if(box){box.onclick=doFlip;box.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();doFlip();}};}
 const fb=$("#fcFlipBtn"); if(fb)fb.onclick=doFlip;
 const pv=$("#fcPrev"); if(pv)pv.onclick=()=>{state.fcIdx=(state.fcIdx-1+cards.length)%cards.length;state.fcFlip=false;reRender();};
 const nx=$("#fcNext"); if(nx)nx.onclick=()=>{state.fcIdx=(state.fcIdx+1)%cards.length;state.fcFlip=false;reRender();};
 const sh=$("#fcShuf"); if(sh)sh.onclick=()=>{if(cards.length>1){let n=state.fcIdx;while(n===state.fcIdx)n=Math.floor(Math.random()*cards.length);state.fcIdx=n;}state.fcFlip=false;reRender();};
 const ms=$("#fcMaster"); if(ms)ms.onclick=()=>{const m=load(K.fc,{});if(m[card.id])delete m[card.id];else{m[card.id]=true;toast("Sweet! Card mastered.");}save(K.fc,m);reRender();};
}
function openFcDeck(code,opts){
 state.fcCourse=code;
 state.fcIdx=0;
 state.fcFlip=false;
 if(opts&&typeof opts.imp==="boolean")state.fcImpOnly=opts.imp;
 if(opts&&typeof opts.phase==="string")state.fcPhase=opts.phase;
 vFlashcards();
 renderMath();
 window.scrollTo({top:0,behavior:"smooth"});
}
function vFlashcards(){
 const all=Array.isArray(window.FLASHCARDS_DATA)?window.FLASHCARDS_DATA:[];
 const mastered=load(K.fc,{});
 const totalDone=all.filter(x=>mastered[x.id]).length;
 const totalImp=all.filter(x=>x.imp).length;
 const totalPct=all.length?Math.round((totalDone/all.length)*100):0;
 const orderedCodes=["CSE-3111","CSE-3121","EEE-2121","GED-2192","GED-1261","EEE-2122","CSE-3112"];
 const extraCodes=[...new Set(all.map(x=>x.course))].filter(c=>!orderedCodes.includes(c));
 const codes=[...orderedCodes.filter(c=>all.some(x=>x.course===c)),...extraCodes];

 // --- MODE 1: SUBJECT-WISE DECK HUB (when no deck is selected) ---
 if(!state.fcCourse){
  const decksHTML=codes.map(cd=>{
   const list=all.filter(x=>x.course===cd);
   const m=fcDeckMeta(cd);
   const done=list.filter(x=>mastered[x.id]).length;
   const midN=list.filter(x=>x.phase==="Mid").length;
   const finN=list.filter(x=>x.phase==="Final").length;
   const impN=list.filter(x=>x.imp).length;
   const pct=list.length?Math.round((done/list.length)*100):0;
   return `<button type="button" class="fc-deck ${m.theme}" onclick="openFcDeck('${esc(cd)}',{imp:false,phase:''})">
    <span class="fc-deck-ribbon" aria-hidden="true">${FC_SPARKLE_SVG}</span>
    <div class="fc-deck-head">
     <span class="fc-deck-icon">${m.svg}</span>
     <span class="fc-deck-code">${esc(cd)}</span>
    </div>
    <h3 class="fc-deck-title">${esc(m.title)}</h3>
    <p class="fc-deck-vibe">${esc(m.vibe)}</p>
    <div class="fc-deck-pills">
     <span class="fc-dpill">${list.length} cards</span>
     ${midN?`<span class="fc-dpill fc-dp-mid">Mid ${midN}</span>`:""}
     ${finN?`<span class="fc-dpill fc-dp-fin">Final ${finN}</span>`:""}
     ${impN?`<span class="fc-dpill fc-dp-imp">${FC_STAR_SVG} ${impN} Imp</span>`:""}
    </div>
    <div class="fc-deck-prog">
     <div class="fc-deck-prog-row"><span>Mastered ${done}/${list.length}</span><b>${pct}%</b></div>
     <div class="fc-deck-bar"><span style="width:${pct}%"></span></div>
    </div>
    <div class="fc-deck-cta">Open Deck →</div>
   </button>`;
  }).join("");

  $("#app").innerHTML=`<div class="fc-hub">
   <div class="fc-hero">
    <div class="fc-hero-deco" aria-hidden="true">${FC_SPARKLE_SVG}</div>
    <div class="fc-hero-text">
     <span class="fc-hero-kicker">${FC_HEART_SVG} CSE-66 Cozy Active Recall</span>
     <h1>Subject-Wise Flashcard Decks</h1>
     <p class="mut">আগে তোমার সাবজেক্ট বেছে নাও — ${all.length}টি গুরুত্বপূর্ণ বাংলা + ইংলিশ exam-focused কার্ড (${totalImp}টি High-Yield Starred)।</p>
     <div class="fc-hero-actions">
      <button type="button" class="fc-btn fc-btn-flip" onclick="openFcDeck('__ALL__',{imp:true,phase:''})">${FC_STAR_SVG} Study Important Only (${totalImp})</button>
      <button type="button" class="fc-btn fc-btn-soft" onclick="openFcDeck('__ALL__',{imp:false,phase:''})">Mix All Subjects (${all.length})</button>
     </div>
    </div>
    <div class="fc-hero-stat">
     <div class="fc-stat-ring"><b>${totalPct}%</b><span>Mastered</span></div>
     <div class="fc-stat-sub">${totalDone} of ${all.length} cards done</div>
    </div>
   </div>
   <div class="fc-deck-grid">${decksHTML}</div>
  </div>`;
  return;
 }

 // --- MODE 2: INSIDE A SUBJECT DECK (POOKIE 3D FLIP PLAYER) ---
 const isAll=state.fcCourse==="__ALL__";
 const curMeta=isAll?{title:"All Subjects Mix",short:"All Sem 5",theme:"fc-t-all",vibe:"Combined Semester 5 recall"}:fcDeckMeta(state.fcCourse);
 const html=`<div class="fc-session">
  <div class="fc-sess-bar">
   <button type="button" class="fc-back-btn" id="fcBackDecks">← All Subject Decks</button>
   <div class="fc-sess-title">
    <span class="fc-pill fc-pill-code ${curMeta.theme}">${isAll?"ALL":esc(state.fcCourse)}</span>
    <h2>${esc(curMeta.title)}</h2>
   </div>
   <select id="fcCourseSel" class="fc-jump-sel" aria-label="Switch subject deck">
    <option value="__ALL__" ${isAll?"selected":""}>All Subjects Mix</option>
    ${codes.map(cd=>`<option value="${esc(cd)}" ${state.fcCourse===cd?"selected":""}>${esc(cd)} — ${esc(fcDeckMeta(cd).short)}</option>`).join("")}
   </select>
  </div>

  <div class="fc-filter-bar">
   <div class="fc-seg" role="group" aria-label="Filter by term">
    <button type="button" class="fc-seg-btn ${!state.fcPhase?"on":""}" data-fc-phase="">All Terms</button>
    <button type="button" class="fc-seg-btn ${state.fcPhase==="Mid"?"on":""}" data-fc-phase="Mid">Mid Term</button>
    <button type="button" class="fc-seg-btn ${state.fcPhase==="Final"?"on":""}" data-fc-phase="Final">Final Term</button>
   </div>
   <div class="fc-toggles">
    <button type="button" id="fcImpBtn" class="fc-chip-toggle ${state.fcImpOnly?"on":""}">${FC_STAR_SVG} Important Only</button>
    <button type="button" id="fcUnmBtn" class="fc-chip-toggle ${state.fcUnmastered?"on":""}">Unmastered Only</button>
   </div>
  </div>

  <div class="mt">${flashcardsHTML("")}</div>
 </div>`;
 $("#app").innerHTML=html;
 const backBtn=$("#fcBackDecks"); if(backBtn)backBtn.onclick=()=>{state.fcCourse="";state.fcPhase="";state.fcImpOnly=false;state.fcUnmastered=false;state.fcIdx=0;state.fcFlip=false;vFlashcards();};
 const cs=$("#fcCourseSel"); if(cs)cs.onchange=()=>{state.fcCourse=cs.value;state.fcIdx=0;state.fcFlip=false;vFlashcards();renderMath();};
 $$("[data-fc-phase]").forEach(b=>b.onclick=()=>{state.fcPhase=b.dataset.fcPhase||"";state.fcIdx=0;state.fcFlip=false;vFlashcards();renderMath();});
 const ib=$("#fcImpBtn"); if(ib)ib.onclick=()=>{state.fcImpOnly=!state.fcImpOnly;state.fcIdx=0;state.fcFlip=false;vFlashcards();renderMath();};
 const ub=$("#fcUnmBtn"); if(ub)ub.onclick=()=>{state.fcUnmastered=!state.fcUnmastered;state.fcIdx=0;state.fcFlip=false;vFlashcards();renderMath();};
 bindFlashcards("");
}

// ---------- export/import & global search/shortcuts ----------
$("#themeToggle").onclick=()=>applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");
$("#headSearch").addEventListener("input",e=>{
 const s=e.target.value.trim().toLowerCase(); const box=$("#headResults");
 if(s.length<2){box.classList.add("hide");box.innerHTML="";return}
 const tHits=DATA.topics.filter(t=>(t.title+" "+t.shortTitle+" "+t.guideFile+" "+t.folder).toLowerCase().includes(s)).slice(0,5).map(t=>`<button type="button" onclick="document.getElementById('headResults').classList.add('hide');openTopic('${t.id}')"><span class="badge b-mid" style="margin-right:.4rem">Topic</span>${esc(t.shortTitle)} <span class="mut small">— ${esc(courseById(t.course).code)}</span></button>`);
 const bHits=DATA.topics.filter(t=>{const st=window.getBlogStory?window.getBlogStory(t):null;return st&&((st.hook||"")+" "+(st.tag||"")+" "+t.shortTitle).toLowerCase().includes(s)}).slice(0,3).map(t=>`<button type="button" onclick="document.getElementById('headResults').classList.add('hide');openBlogPost('${t.id}')"><span class="badge b-done" style="margin-right:.4rem">Blog</span>${esc(t.shortTitle)}</button>`);
 const rHits=[];
 for(const [cid,list] of [...Object.entries(DATA.resources||{}),["extra",EXTRA_RESOURCES]]){
  const subCode=cid==="extra"?"EXTRA":((courseById(cid)||{}).code||"");
  for(const r of list){if(r.href&&!isHtmlRes(r)&&(r.name+" "+(r.folder||"")+" "+subCode).toLowerCase().includes(s)){const rIdx=regResItem({name:r.name,href:r.href,kind:r.kind||"File",folder:r.folder||"course root",sub:subCode});rHits.push(`<button type="button" onclick="document.getElementById('headResults').classList.add('hide');openResByIdx(${rIdx})"><span class="badge b-lab" style="margin-right:.4rem">${esc(r.kind||"File")}</span>${esc(r.name)}</button>`);}}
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
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();const hs=$("#headSearch");if(hs){hs.focus();hs.select();}return}
 if(!typing&&e.key==="/"){e.preventDefault();const hs=$("#headSearch");if(hs){hs.focus();hs.select();}return}
 if(e.key==="Escape"){$("#headResults")?.classList.add("hide");return}
 if(!typing&&(state.view==="flashcards"||(state.view==="course"&&state.courseTab==="flashcards"))){
  if(e.key===" "){e.preventDefault();$("#fcFlipBtn")?.click();}
  else if(e.key==="ArrowRight"){$("#fcNext")?.click();}
  else if(e.key==="ArrowLeft"){$("#fcPrev")?.click();}
 }
});
document.addEventListener("click",e=>{if(!e.target.closest(".head-search"))$("#headResults").classList.add("hide")});
const _expBtn=$("#exportBtn");
if(_expBtn)_expBtn.onclick=()=>{
 const payload={app:"sem5-study-hub",version:3,exportedAt:new Date().toISOString(),todayDhaka:dhakaDate(),
  topicStatus:load(K.ts,{}),logs:load(K.logs,[]),mistakes:load(K.mist,[]),planner:load(K.plan,{}),routine:load(K.rout,[]),targets:load(K.targ,{min:60,target:90}),results:load(K.res,[]),assessChecks:load(K.assess,{}),homework:load(K.hw,{}),classRoutine:load(K.cr,{}),topicNotes:load(K.notes,{}),bookmarks:load(K.bm,{}),marks:load(K.marks,{}),flashcards:load(K.fc,{}),blogTasks:load("sem5_blog_tasks_v1",{}),hwCheckpoints:load(HW_CP_KEY,{}),customHomework:load(HW_CUST_KEY,[])};
 const blob=new Blob([JSON.stringify(payload,null,1)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="sem5-study-hub-backup.json";a.click();URL.revokeObjectURL(a.href);
 toast("Backup exported!");
};
const _impIn=$("#importInput");
if(_impIn)_impIn.addEventListener("change",async e=>{
 const f=e.target.files[0];if(!f)return;
 try{const d=JSON.parse(await f.text());
  if(!d||typeof d!=="object"||Array.isArray(d))throw new Error("Invalid backup file.");
  for(const k of ["logs","mistakes","routine","results","customHomework"])if(d[k]!==undefined&&!Array.isArray(d[k]))throw new Error("Invalid field '"+k+"'.");
  for(const k of ["topicStatus","planner","targets","assessChecks","homework","classRoutine","topicNotes","bookmarks","marks","flashcards","blogTasks","hwCheckpoints"])if(d[k]!==undefined&&(typeof d[k]!=="object"||d[k]===null||Array.isArray(d[k])))throw new Error("Invalid field '"+k+"'.");
  const logs=load(K.logs,[]);const lids=new Set(logs.map(x=>x.id));(d.logs||[]).forEach(x=>{if(x&&x.id&&!lids.has(x.id))logs.push(x)});save(K.logs,logs);
  const mist=load(K.mist,[]);const mids=new Set(mist.map(x=>x.id));(d.mistakes||[]).forEach(x=>{if(x&&x.id&&!mids.has(x.id))mist.push(x)});save(K.mist,mist);
  if(d.topicStatus)save(K.ts,{...load(K.ts,{}),...d.topicStatus});
  if(d.planner)save(K.plan,{...load(K.plan,{}),...d.planner});
  if(d.routine)save(K.rout,[...load(K.rout,[]),...d.routine]);
  if(d.targets)save(K.targ,d.targets);
  if(d.assessChecks)save(K.assess,{...load(K.assess,{}),...d.assessChecks});
  if(d.homework)save(K.hw,{...load(K.hw,{}),...d.homework});
  if(d.classRoutine)save(K.cr,{...load(K.cr,{}),...d.classRoutine});
  if(d.topicNotes)save(K.notes,{...load(K.notes,{}),...d.topicNotes});
  if(d.bookmarks)save(K.bm,{...load(K.bm,{}),...d.bookmarks});
  if(d.marks)save(K.marks,{...load(K.marks,{}),...d.marks});
  if(d.flashcards)save(K.fc,{...load(K.fc,{}),...d.flashcards});
  if(d.blogTasks)save("sem5_blog_tasks_v1",{...load("sem5_blog_tasks_v1",{}),...d.blogTasks});
  if(d.hwCheckpoints)save(HW_CP_KEY,{...load(HW_CP_KEY,{}),...d.hwCheckpoints});
  if(d.customHomework){const ch=load(HW_CUST_KEY,[]);const cids=new Set(ch.map(x=>x.id));d.customHomework.forEach(x=>{if(x&&x.id&&!cids.has(x.id))ch.push(x)});save(HW_CUST_KEY,ch);}
  toast("Import done — logs merged!");
  render();
 }catch(err){toast("Import fail: "+err.message)}finally{e.target.value=""}
});

// ---------- motion: scroll reveal + subtle tilt ----------
const REDUCED=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function bindReveal(){
 const els=$$("#app .card,#app .topic-item,#app .lec-card,#app .yt-card,#app .qcard,#app .article,#app .flag,#app .sourcebox,#app .firstbox,#app .objbox,#app .steps li,#app .pl");
 if(!els.length)return;
 if(REDUCED()||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
 const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:.06,rootMargin:"0px 0px -30px 0px"});
 els.forEach(e=>{e.classList.add("reveal");io.observe(e)});
}
function bindTilt(){
 if(REDUCED()||!matchMedia("(pointer: fine)").matches)return;
 $$("#app .tilt").forEach(el=>{
  el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateX(${(-py*5).toFixed(2)}deg) rotateY(${(px*6).toFixed(2)}deg) translateY(-2px)`});
  el.addEventListener("mouseleave",()=>{el.style.transform=""});
 });
}

// ---------- router ----------
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest(".yt-facade"); if(!b)return;
 const vid=b.dataset.yt; if(!vid)return;
 const f=document.createElement("iframe");
 f.src="https://www.youtube.com/embed/"+encodeURIComponent(vid)+"?autoplay=1&rel=0";
 f.title=b.getAttribute("aria-label")||"YouTube video";
 f.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
 f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
 f.allowFullscreen=true;
 b.replaceWith(f);
});
function renderNavCountdown(){
 const el=$("#navCountdown"); if(!el)return;
 const midD=Math.max(0,daysUntil("2027-02-28"));
 el.innerHTML=`<span class="nc-pill nc-mid"><svg class="nc-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span class="nc-lab">Mid PL</span><span class="nc-dot" aria-hidden="true"></span><span class="nc-days">${midD} days left</span></span>`;
}
function render(){
 if(state.view==="coverpage"){state.view="home";state.arg=null;}
 $$("[data-nav]").forEach(b=>b.classList.toggle("btn-p",b.dataset.nav===state.view||(state.view==="course"&&b.dataset.nav==="home")||(state.view==="sessioncourse"&&b.dataset.nav==="home")||(state.view==="blogpost"&&b.dataset.nav==="blog")));
 const titles={home:"Home",resources:"Resources",today:"Today",flashcards:"Flashcards",homework:"Homework",classroutine:"Class Routine",sessions:"Sessions",sessioncourse:"Course Outline",blog:"Study Blog",blogpost:"Study Blog",mistakes:"Mistakes",routine:"Routine & PL",whiteboard:"Whiteboard",session:state.session?.mode==="exam"?"Exam":"Practice",results:"Results"};
 let pt=titles[state.view]||"Study Hub";
 if(state.view==="course"&&courseById(state.arg))pt=courseById(state.arg).name;
 if(state.view==="topic"||state.view==="blogpost"){const tt=DATA.topics.find(x=>x.id===state.arg);if(tt)pt=(state.view==="blogpost"?"Blog: ":"")+tt.shortTitle}
 const ptEl=$("#pageTitle"); if(ptEl)ptEl.textContent=pt;
 document.title="CSE-66 • Semester 5 Study Hub — "+pt;
 const due=load(K.mist,[]).filter(m=>m.retryDate<=dhakaDate()&&!m.done).length;
 const bd=$("#mistakeBadge");bd.textContent=due;bd.classList.toggle("hide",!due);
 renderNavCountdown();
 if(state.view==="home")vHome();
 else if(state.view==="course")vCourse();
 else if(state.view==="topic")vTopic();
 else if(state.view==="resources")vResources();
 else if(state.view==="session")renderSession();
 else if(state.view==="results")vResults();
 else if(state.view==="today")vToday();
 else if(state.view==="flashcards")vFlashcards();
 else if(state.view==="homework")vHomework();
 else if(state.view==="sessions")vSessions();
 else if(state.view==="blog")vBlog();
 else if(state.view==="blogpost")vBlogPost();
 else if(state.view==="sessioncourse")vSessionCourse();
 else if(state.view==="classroutine")vClassRoutine();
 else if(state.view==="mistakes")vMistakes();
 else if(state.view==="routine")vRoutine();
 else if(state.view==="whiteboard"&&window.vWhiteboard)window.vWhiteboard();
 const appEl=$("#app"); if(appEl){appEl.classList.remove("view-enter");void appEl.offsetWidth;appEl.classList.add("view-enter")}
 bindReveal(); bindTilt(); renderMath(appEl);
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
 const sb=document.querySelector(".sidebar"), mt=$("#mobNavToggle");
 if(sb){sb.classList.remove("mob-open");}
 if(mt){mt.setAttribute("aria-expanded","false");}
 if(b.dataset.nav==="subjects"){state.view="home";state.arg=null;render();const el=document.getElementById("subjectsSection");if(el)el.scrollIntoView()}else navigate(b.dataset.nav)
});
const _mobBtn=$("#mobNavToggle");
if(_mobBtn)_mobBtn.onclick=()=>{const sb=document.querySelector(".sidebar");if(!sb)return;const open=sb.classList.toggle("mob-open");_mobBtn.setAttribute("aria-expanded",String(open));};
// expose used by inline onclick
window.openCourse=openCourse;window.openCoursePhase=openCoursePhase;window.openTopic=openTopic;window.openBlogPost=openBlogPost;window.openBlogSubject=openBlogSubject;window.navigate=navigate;window.startMock=startMock;
window.openResByIdx=openResByIdx;window.closeResourceViewer=closeResourceViewer;
window.retryMistake=retryMistake;window.mistDone=mistDone;window.markTopic=markTopic;window.startTopicPractice=startTopicPractice;window.logTopicQuick=logTopicQuick;
window.toggleBookmark=toggleBookmark;window.saveTopicNote=saveTopicNote;window.jumpMarksCalc=jumpMarksCalc;
window.jumpQ=jumpQ;window.nextQ=nextQ;window.prevQ=prevQ;window.saveShort=saveShort;window.submitSession=submitSession;window.selfGrade=selfGrade;window.finishSession=finishSession;window.delRoutine=delRoutine;
if(!applyHash())render();

/* Offline shell: register the service worker (only on http/https, never file://). */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  });
}
