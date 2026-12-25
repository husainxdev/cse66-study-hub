/* Failtush5 Exam Weapons Module:
   1. Exam Panic Mode (3h / 6h / 12h High-Yield Survival Playlist)
   2. Front-Page LU Target Marks & Grade Calculator
   3. 1-Click Mid / Final Starter Pack
   4. Zero-Friction 3-Button Spaced Repetition (😵 / 🤔 / 😎)
*/
(function(){
 "use strict";
 const SR_KEY = "sem5hub_v1_sr";
 const GRADE_KEY = "sem5hub_v1_grade_quick";

 function loadJSON(k, fb){ try{ const v=JSON.parse(localStorage.getItem(k)); return v??fb; }catch(e){ return fb; } }
 function saveJSON(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
 function escH(s){ return String(s??"").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
 function todayISO(){
  try{ return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()); }
  catch(e){ return new Date().toISOString().slice(0,10); }
 }
 function addDaysISO(days){
  const base = new Date(todayISO()+"T12:00:00");
  base.setDate(base.getDate()+days);
  return base.toISOString().slice(0,10);
 }

 // ---------- 1. SPACED REPETITION ENGINE ----------
 function getSR(){ return loadJSON(SR_KEY, {}); }
 function getDueTopics(){
  const sr = getSR(), today = todayISO();
  const list = [];
  for(const [tid, rec] of Object.entries(sr)){
   if(rec && rec.nextDate && rec.nextDate <= today){
    const t = (typeof DATA!=="undefined" && DATA.topics) ? DATA.topics.find(x=>x.id===tid) : null;
    if(t) list.push({ tid, topic: t, rec });
   }
  }
  return list.sort((a,b)=>a.rec.nextDate.localeCompare(b.rec.nextDate));
 }
 function rateTopicSR(tid, level){
  const sr = getSR();
  const prev = sr[tid] || { streak: 0 };
  let days = 1, label = "😵 ভুলে গেছি", status = "Needs Review", streak = 0;
  if(level === "mid"){ days = 3; label = "🤔 মোটামুটি"; status = "In Progress"; streak = Math.max(1, prev.streak); }
  else if(level === "clear"){ streak = (prev.streak||0) + 1; days = streak >= 2 ? 14 : 7; label = "😎 ক্লিয়ার"; status = "Revised"; }
  const nextDate = addDaysISO(days);
  sr[tid] = { level, label, streak, nextDate, ratedAt: todayISO() };
  saveJSON(SR_KEY, sr);
  if(typeof window.markTopic === "function"){
   try{
    const m = loadJSON("sem5hub_v1_topicStatus", {});
    m[tid] = { ...(m[tid]||{}), status };
    saveJSON("sem5hub_v1_topicStatus", m);
   }catch(e){}
  }
  return { days, nextDate, label };
 }

 function mountSpacedRep(container, tid){
  if(!container || !tid) return;
  const old = container.querySelector(".ew-sr-card");
  if(old) old.remove();
  const rec = getSR()[tid];
  const card = document.createElement("div");
  card.className = "card mt ew-sr-card";
  const statusLine = rec
   ? `Last rated: <strong>${escH(rec.label)}</strong> · Next review: <strong>${escH(rec.nextDate)}</strong>`
   : `এক ট্যাপে রেট করো — ব্যাকগ্রাউন্ডে অটো রিভিশন শিডিউল হয়ে যাবে।`;
  card.innerHTML = `
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem">
    <div><h3 style="margin:0">🧠 Spaced Repetition — কতটুকু মনে রইল?</h3><p class="small mut ew-sr-msg" style="margin:.2rem 0 0">${statusLine}</p></div>
   </div>
   <div class="ew-sr-btns mt">
    <button type="button" class="ew-sr-btn ew-sr-hard ${rec?.level==="hard"?"active":""}" data-sr="hard">😵 ভুলে গেছি <small>+1 দিন</small></button>
    <button type="button" class="ew-sr-btn ew-sr-mid ${rec?.level==="mid"?"active":""}" data-sr="mid">🤔 মোটামুটি <small>+3 দিন</small></button>
    <button type="button" class="ew-sr-btn ew-sr-clear ${rec?.level==="clear"?"active":""}" data-sr="clear">😎 ক্লিয়ার <small>${(rec?.streak||0)>=1?"+14 দিন":"+7 দিন"}</small></button>
   </div>`;
  container.appendChild(card);
  card.querySelectorAll("[data-sr]").forEach(btn=>{
   btn.onclick = ()=>{
    const res = rateTopicSR(tid, btn.dataset.sr);
    card.querySelectorAll("[data-sr]").forEach(b=>b.classList.toggle("active", b===btn));
    const msg = card.querySelector(".ew-sr-msg");
    if(msg) msg.innerHTML = `Scheduled! <strong>${escH(res.label)}</strong> → Next review: <strong>${escH(res.nextDate)}</strong> (+${res.days} দিন)`;
    if(typeof toast === "function") toast(`Revision scheduled: ${res.nextDate} (+${res.days}d)`);
   };
  });
 }

 // ---------- 2. HELPERS FOR RESOURCES & COURSES ----------
 function pickBucketFiles(cid, bucketName, limit){
  if(typeof DATA==="undefined" || !DATA.resources) return [];
  const list = (DATA.resources[cid]||[]).filter(r=>r.href && !/\.html?$/i.test(r.href));
  const matched = typeof resGroup === "function" ? list.filter(r=>resGroup(r)===bucketName) : list;
  return matched.slice(0, limit);
 }
 function makeResBtn(r, sub){
  if(typeof regResItem !== "function") return "";
  const idx = regResItem({ name:r.name, href:r.href, kind:r.kind||"PDF", folder:r.folder||"", sub:sub||"" });
  return `<button type="button" class="ew-file-chip" onclick="openResByIdx(${idx})">📄 ${escH(r.name)}</button>`;
 }

 // ---------- 3. HOME EXAM WEAPONS HUB ----------
 function mountHome(container){
  if(!container || typeof DATA==="undefined") return;
  const old = container.querySelector(".ew-home-wrap");
  if(old) old.remove();

  const due = getDueTopics();
  const savedGrade = loadJSON(GRADE_KEY, { mid: 22, ca: 25 });
  const courses = DATA.courses || [];
  const defaultCid = courses[0]?.id || "oop";

  const wrap = document.createElement("section");
  wrap.className = "ew-home-wrap mt";

  // Due for Revision banner (only when user has due SR topics)
  let dueHTML = "";
  if(due.length){
   dueHTML = `<div class="card ew-due-card">
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem">
     <div><h3 style="margin:0">🧠 Due for Revision Today (${due.length})</h3><p class="small mut" style="margin:.15rem 0 0">Spaced Repetition অনুযায়ী আজ এই টপিকগুলো রিভাইজ করা দরকার:</p></div>
    </div>
    <div class="ew-due-list mt">${due.slice(0,6).map(x=>`<button type="button" class="ew-file-chip" onclick="openBlogPost('${escH(x.tid)}')">${escH(x.topic.code)} · ${escH(x.topic.shortTitle)} <span class="badge b-mid">${escH(x.rec.label)}</span></button>`).join("")}</div>
   </div>`;
  }

  wrap.innerHTML = `${dueHTML}
  <div class="ew-grid mt">
   <!-- CARD A: FRONT-PAGE LU GRADE CALCULATOR -->
   <div class="card ew-card">
    <div class="row" style="justify-content:space-between;gap:.4rem">
     <h3 style="margin:0">🎯 LU Grade Calculator</h3>
     <span class="badge b-done">Mid 30 + CA 30 + Final 40</span>
    </div>
    <p class="small mut" style="margin:.25rem 0 .6rem">Mid ও CA নম্বর বসাও — ফাইনালে A+ / A / A- পেতে ঠিক কত লাগবে সাথে সাথে দেখো।</p>
    <div class="ew-grade-inputs">
     <label>Mid (/30)<input type="number" id="ewMidInp" min="0" max="30" step="0.5" value="${savedGrade.mid}"></label>
     <label>CA / Quiz / Att (/30)<input type="number" id="ewCaInp" min="0" max="30" step="0.5" value="${savedGrade.ca}"></label>
    </div>
    <div id="ewGradeOut" class="ew-grade-out mt"></div>
   </div>

   <!-- CARD B: 1-CLICK MID / FINAL STARTER PACK -->
   <div class="card ew-card">
    <div class="row" style="justify-content:space-between;gap:.4rem">
     <h3 style="margin:0">📦 1-Click Starter Pack</h3>
     <span class="badge b-prac">Notes + PYQ + Mock</span>
    </div>
    <p class="small mut" style="margin:.25rem 0 .6rem">সাবজেক্ট আর Mid/Final বেছে নাও — সেরা নোট, PYQ আর কুইক মক এক জায়গায়।</p>
    <div class="row" style="gap:.4rem;flex-wrap:wrap">
     <select id="ewSpCourse" style="flex:1;min-width:11rem">${courses.map(c=>`<option value="${escH(c.id)}">${escH(c.code)} — ${escH(c.name)}</option>`).join("")}</select>
     <select id="ewSpPhase"><option value="Mid">Mid Term</option><option value="Final">Final Term</option></select>
    </div>
    <div id="ewSpOut" class="mt"></div>
   </div>
  </div>

  <!-- CARD C: EXAM PANIC MODE -->
  <div class="card mt ew-panic-card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem">
    <div>
     <h3 style="margin:0">⏱️ Exam Panic Mode — Survival Playlist Generator</h3>
     <p class="small mut" style="margin:.2rem 0 0">পরীক্ষার ৩–১২ ঘণ্টা আগে সময় আর প্রস্তুতি বললেই অটো হাই-ইয়েল্ড রিভিশন প্ল্যান বানিয়ে দেবে।</p>
    </div>
    <span class="badge b-final">Emergency Rescue</span>
   </div>
   <div class="ew-panic-controls mt">
    <select id="ewPanCourse">${courses.map(c=>`<option value="${escH(c.id)}">${escH(c.code)} — ${escH(c.name)}</option>`).join("")}</select>
    <select id="ewPanPhase"><option value="Mid">Mid Term</option><option value="Final">Final Term</option></select>
    <select id="ewPanHours"><option value="3">⏱️ 3 Hours Left (Emergency)</option><option value="6" selected>🌙 6 Hours Left (Night Before)</option><option value="12">📅 12 Hours Left (1 Day)</option></select>
    <select id="ewPanPrep"><option value="zero">😵 Zero / Panic</option><option value="half" selected>🤔 Half Done</option><option value="rev">😎 Revision Only</option></select>
    <button type="button" class="btn-p" id="ewPanGo">Generate Plan ⚡</button>
   </div>
   <div id="ewPanOut" class="mt"></div>
  </div>`;

  // Insert after the first hero/header card or at the end of #app
  const subjSec = container.querySelector("#subjectsSection");
  if(subjSec && subjSec.parentNode === container){
   subjSec.after(wrap);
  } else {
   container.appendChild(wrap);
  }

  // Bind LU Grade Calculator
  const midInp = wrap.querySelector("#ewMidInp");
  const caInp = wrap.querySelector("#ewCaInp");
  const gradeOut = wrap.querySelector("#ewGradeOut");
  function renderGrade(){
   const mid = Math.max(0, Math.min(30, parseFloat(midInp.value)||0));
   const ca = Math.max(0, Math.min(30, parseFloat(caInp.value)||0));
   saveJSON(GRADE_KEY, { mid, ca });
   const cur = +(mid + ca).toFixed(1);
   const targets = [
    { g:"A+ (4.00)", min:80 },
    { g:"A (3.75)",  min:75 },
    { g:"A- (3.50)", min:70 },
    { g:"B+ (3.25)", min:65 },
    { g:"Pass (D)",  min:40 }
   ];
   gradeOut.innerHTML = `<div class="small" style="margin-bottom:.45rem">Current Total: <strong>${cur} / 60</strong> (Final বাকি 40 নম্বর)</div>
   <div class="ew-grade-pills">${targets.map(t=>{
    const need = +(t.min - cur).toFixed(1);
    let txt = "", cls = "b-prac";
    if(need <= 0){ txt = "Secured 🎉"; cls = "b-done"; }
    else if(need > 40){ txt = `Need ${need} (Impossible)`; cls = "b-final"; }
    else { txt = `Need ${need}/40`; cls = need<=25?"b-done":"b-mid"; }
    return `<div class="ew-grade-row"><strong>${t.g}</strong><span class="badge ${cls}">${txt}</span></div>`;
   }).join("")}</div>`;
  }
  midInp.oninput = renderGrade;
  caInp.oninput = renderGrade;
  renderGrade();

  // Bind 1-Click Starter Pack
  const spCourse = wrap.querySelector("#ewSpCourse");
  const spPhase = wrap.querySelector("#ewSpPhase");
  const spOut = wrap.querySelector("#ewSpOut");
  function renderStarterPack(){
   const cid = spCourse.value || defaultCid;
   const phase = spPhase.value || "Mid";
   const c = courses.find(x=>x.id===cid);
   const notes = pickBucketFiles(cid, "Best Notes", 2);
   const pyqs = pickBucketFiles(cid, "Past Questions (PYQ)", 2);
   const slides = pickBucketFiles(cid, "Lecture Slides", 2);
   const topics = (DATA.topics||[]).filter(t=>t.course===cid && t.phase===phase).slice(0,3);
   const qCount = (DATA.questions||[]).filter(q=>q.course===cid && q.phase===phase).length;
   const files = [...notes, ...pyqs, ...(notes.length+pyqs.length<2?slides:[])].slice(0,4);

   spOut.innerHTML = `
    <div class="ew-sp-files">${files.length ? files.map(r=>makeResBtn(r, c.code)).join("") : `<span class="small mut">Resources tab-e file dekho</span>`}</div>
    <div class="ew-sp-topics mt">${topics.map(t=>`<button type="button" class="ew-topic-pill" onclick="openBlogPost('${escH(t.id)}')">📖 ${escH(t.shortTitle)}</button>`).join("")}</div>
    <div class="row mt" style="gap:.4rem;flex-wrap:wrap">
     <button type="button" class="btn-p" onclick="openCoursePhase('${escH(cid)}','${escH(phase)}')">Open ${escH(phase)} Syllabus →</button>
     ${qCount?`<button type="button" class="btn-outline" onclick="startMock('${escH(cid)}','${escH(phase)}')">📝 ${escH(phase)} Mock (${qCount})</button>`:""}
     <button type="button" class="btn-outline" onclick="state.fcCourse='${escH(c.code)}';navigate('flashcards')">🃏 Flashcards</button>
    </div>`;
  }
  spCourse.onchange = renderStarterPack;
  spPhase.onchange = renderStarterPack;
  renderStarterPack();

  // Bind Exam Panic Mode
  const panBtn = wrap.querySelector("#ewPanGo");
  const panOut = wrap.querySelector("#ewPanOut");
  panBtn.onclick = ()=>{
   const cid = wrap.querySelector("#ewPanCourse").value;
   const phase = wrap.querySelector("#ewPanPhase").value;
   const hrs = parseInt(wrap.querySelector("#ewPanHours").value, 10) || 6;
   const prep = wrap.querySelector("#ewPanPrep").value;
   const c = courses.find(x=>x.id===cid);
   const phaseTopics = (DATA.topics||[]).filter(t=>t.course===cid && t.phase===phase);
   const pickCount = hrs===3 ? 4 : hrs===6 ? 7 : 10;
   // Pick evenly spread high-yield lectures (always include first + last revision lecture)
   const picked = [];
   if(phaseTopics.length <= pickCount){ picked.push(...phaseTopics); }
   else {
    const step = (phaseTopics.length - 1) / (pickCount - 1);
    for(let i=0;i<pickCount;i++) picked.push(phaseTopics[Math.round(i*step)]);
   }
   const bestNote = pickBucketFiles(cid, "Best Notes", 1)[0];
   const bestPyq = pickBucketFiles(cid, "Past Questions (PYQ)", 1)[0];
   const qCount = (DATA.questions||[]).filter(q=>q.course===cid && q.phase===phase).length;
   const totalMin = hrs * 60;
   const lecMin = Math.round((totalMin * (prep==="rev"?0.45:0.60)) / Math.max(1, picked.length));
   const pyqMin = Math.round(totalMin * 0.25);
   const mockMin = Math.max(15, totalMin - lecMin*picked.length - pyqMin);

   panOut.innerHTML = `<div class="ew-panic-plan">
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem;margin-bottom:.6rem">
     <strong>⚡ ${escH(c.code)} ${escH(phase)} — ${hrs}-Hour Survival Plan (${prep==="zero"?"Zero → Pass+":prep==="half"?"Half → A/A+":"Fast Revision"})</strong>
     <span class="badge b-mid">${picked.length} Core Lectures + PYQ + Mock</span>
    </div>
    <ol class="ew-panic-steps">
     ${picked.map((t,i)=>`<li><label class="ew-chk"><input type="checkbox"> <span><strong>Step ${i+1} (${lecMin} min):</strong> ${escH(t.shortTitle)}</span></label> <button type="button" class="btn-outline" style="padding:.2rem .55rem;font-size:.78rem" onclick="openBlogPost('${escH(t.id)}')">Read Blog →</button></li>`).join("")}
     <li><label class="ew-chk"><input type="checkbox"> <span><strong>PYQ &amp; Best Note Sprint (${pyqMin} min):</strong> শুধু বারবার আসা প্রশ্ন ও ফর্মুলা দেখো</span></label>
      <div class="row" style="gap:.35rem;flex-wrap:wrap;margin-top:.3rem">
       ${bestNote?makeResBtn(bestNote, c.code):""}
       ${bestPyq?makeResBtn(bestPyq, c.code):""}
      </div>
     </li>
     <li><label class="ew-chk"><input type="checkbox"> <span><strong>Final Self-Test (${mockMin} min):</strong> Flashcards + Timed Mock দিয়ে কনফিডেন্স লক করো</span></label>
      <div class="row" style="gap:.35rem;flex-wrap:wrap;margin-top:.3rem">
       ${qCount?`<button type="button" class="btn-p" onclick="startMock('${escH(cid)}','${escH(phase)}')">Start ${escH(phase)} Mock (${qCount} Qs)</button>`:""}
       <button type="button" class="btn-outline" onclick="state.fcCourse='${escH(c.code)}';navigate('flashcards')">Open Flashcards</button>
      </div>
     </li>
    </ol>
   </div>`;
  };
 }

 window.ExamWeapons = { mountHome, mountSpacedRep, getDueTopics };
})();
