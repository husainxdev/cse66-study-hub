/* FAILTUSH Smart Hub (v238) — Pillars 1, 2 & 4
   1. Daily Focus & Live Class Intelligence (Smart Today Strip, Next Class, Exam Target Countdown)
   2. Smarter Study & Exam Prep (Need Revision Today weak queue, Lab/Viva & Flashcard quick access)
   4. Collaboration & Discovery (Global Command Palette Ctrl+K, Section Shared Notes) */
(function () {
  "use strict";

  const EXAM_DATE_KEY = "sem5hub_v1_examDate";
  const SHARED_NOTES_KEY_PREFIX = "sem5hub_v1_sharedNotes_";

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  const readJSON = (k, fb) => {
    try {
      const r = localStorage.getItem(k);
      return r ? JSON.parse(r) : fb;
    } catch (_) { return fb; }
  };

  function getUserSec() {
    try {
      if (window.FailtushReminders && typeof window.FailtushReminders.getUserSection === "function") {
        return window.FailtushReminders.getUserSection() || "H";
      }
    } catch (_) {}
    const p = readJSON("sem5hub_v1_profile", {});
    return (p && p.section) || "H";
  }

  function getNextClass() {
    try {
      const r = window.FailtushReminders;
      if (!r || typeof r.getNextClassInfo !== "function") return null;
      const sec = getUserSec();
      const secObj = window.BATCH66_SECTIONS && window.BATCH66_SECTIONS[sec];
      const routine = readJSON("sem5hub_v1_classRoutine", null) || (secObj && secObj.routine) || null;
      if (!routine) return null;
      return r.getNextClassInfo(routine);
    } catch (_) { return null; }
  }

  function getData() {
    try { if (typeof DATA !== "undefined" && DATA) return DATA; } catch (_) {}
    return window.DATA || {};
  }

  function getPendingHwCount() {
    try {
      const custom = readJSON("sem5_hw_custom_v1", []);
      const cp = readJSON("sem5_hw_cp_v1", {});
      let count = 0;
      if (Array.isArray(custom)) {
        for (const h of custom) {
          if (h && !h.done && h.status !== "done") count++;
        }
      }
      const d = getData();
      const hwData = Array.isArray(d.homework) ? d.homework : [];
      if (hwData.length && cp && typeof cp === "object") {
        for (const h of hwData) {
          if (h && h.id && !cp[h.id]) count++;
        }
      }
      return count;
    } catch (_) { return 0; }
  }

  function getProgressStats() {
    const d = getData();
    const topics = Array.isArray(d.topics) ? d.topics : [];
    const ts = readJSON("sem5hub_v1_topicStatus", {});
    let done = 0;
    for (const t of topics) {
      const st = ts[t.id];
      if (st && (st.status === "Revised" || st.status === "Practiced")) done++;
    }
    return { total: topics.length, done, left: Math.max(0, topics.length - done) };
  }

  function getWeakTopics() {
    const d = getData();
    const topics = Array.isArray(d.topics) ? d.topics : [];
    const mistakes = readJSON("sem5hub_v1_mistakes", []);
    const ts = readJSON("sem5hub_v1_topicStatus", {});
    const scores = {};

    if (Array.isArray(mistakes)) {
      for (const m of mistakes) {
        const tid = m && (m.topicId || m.tid);
        if (tid) scores[tid] = (scores[tid] || 0) + 2;
      }
    } else if (mistakes && typeof mistakes === "object") {
      for (const k of Object.keys(mistakes)) {
        const v = mistakes[k];
        if (v && typeof v === "object" && (v.topicId || v.tid)) {
          const tid = v.topicId || v.tid;
          scores[tid] = (scores[tid] || 0) + 2;
        } else {
          scores[k] = (scores[k] || 0) + 1;
        }
      }
    }

    const out = [];
    for (const t of topics) {
      const sc = scores[t.id] || 0;
      const st = ts[t.id];
      if (sc > 0) {
        out.push({ topic: t, score: sc, reason: `${sc > 1 ? Math.ceil(sc / 2) : 1} mistake${sc > 2 ? "s" : ""}` });
      } else if (st && st.status === "Reading") {
        out.push({ topic: t, score: 0.5, reason: "In progress" });
      }
    }
    out.sort((a, b) => b.score - a.score);
    return out.slice(0, 12);
  }

  function getExamTarget() {
    const raw = localStorage.getItem(EXAM_DATE_KEY) || "";
    const { left } = getProgressStats();
    if (!raw) return { dateStr: "", daysLeft: null, perDay: null, left };
    const target = new Date(raw + "T09:00:00");
    if (Number.isNaN(target.getTime())) return { dateStr: "", daysLeft: null, perDay: null, left };
    const diffDays = Math.ceil((target.getTime() - Date.now()) / 86400000);
    const daysLeft = Math.max(0, diffDays);
    const perDay = daysLeft > 0 ? Math.max(1, Math.ceil(left / daysLeft)) : left;
    return { dateStr: raw, daysLeft, perDay, left };
  }

  function getLastTopicObj() {
    const tid = readJSON("sem5hub_v1_lastTopic", "") || "";
    const d = getData();
    if (!tid || !Array.isArray(d.topics)) return null;
    return d.topics.find((t) => t.id === tid) || null;
  }

  function isToolsView() {
    const h = (location.hash || "").trim().toLowerCase();
    return /^#\/?(routinetools|routine|classroutine|homework)(\/|$)/.test(h);
  }

  function getPriorityLabel(t) {
    const s = ((t.phase || "") + " " + (t.tag || "") + " " + (t.shortTitle || "")).toLowerCase();
    if (/mid|final|pyq|important|exam/.test(s)) return "High";
    return "Med";
  }

  /* ===== Modal Utility ===== */
  function closeModal() {
    const el = document.getElementById("shModalOv");
    if (el) el.remove();
  }

  function openModal(title, subtitle, bodyHtml) {
    closeModal();
    const ov = document.createElement("div");
    ov.id = "shModalOv";
    ov.className = "sh-ov";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.innerHTML = `
      <div class="sh-modal">
        <div class="sh-modal-hd">
          <div>
            <h3>${esc(title)}</h3>
            ${subtitle ? `<p>${esc(subtitle)}</p>` : ""}
          </div>
          <button type="button" class="sh-close" aria-label="Close">×</button>
        </div>
        <div class="sh-modal-bd">${bodyHtml}</div>
      </div>`;
    ov.onclick = (e) => { if (e.target === ov) closeModal(); };
    ov.querySelector(".sh-close").onclick = closeModal;
    document.body.appendChild(ov);
    return ov;
  }

  /* ===== 1. Exam Target Modal ===== */
  function openExamModal() {
    const ex = getExamTarget();
    const ov = openModal(
      "Exam Countdown & Daily Target",
      "Target exam date set korle daily koto gulo topic porle syllabus sesh hobe auto dekhabe.",
      `
      <div class="sh-form">
        <label for="shExamDateIn">Exam Date</label>
        <input type="date" id="shExamDateIn" value="${esc(ex.dateStr)}">
        <div class="sh-form-stats">
          <span>Remaining Topics: <strong>${ex.left}</strong></span>
          ${ex.daysLeft !== null ? `<span>Days Left: <strong>${ex.daysLeft}</strong> · Daily Target: <strong>${ex.perDay}/day</strong></span>` : ""}
        </div>
        <div class="sh-form-actions">
          <button type="button" class="sh-btn sh-btn-pri" id="shSaveExamBtn">Save Target</button>
          ${ex.dateStr ? `<button type="button" class="sh-btn sh-btn-mut" id="shClearExamBtn">Clear</button>` : ""}
        </div>
      </div>`
    );
    ov.querySelector("#shSaveExamBtn").onclick = () => {
      const val = ov.querySelector("#shExamDateIn").value;
      if (val) localStorage.setItem(EXAM_DATE_KEY, val);
      else localStorage.removeItem(EXAM_DATE_KEY);
      if (window.FailtushSync && typeof window.FailtushSync.schedulePush === "function") window.FailtushSync.schedulePush();
      closeModal();
      mountHomeStrip();
    };
    const clr = ov.querySelector("#shClearExamBtn");
    if (clr) {
      clr.onclick = () => {
        localStorage.removeItem(EXAM_DATE_KEY);
        closeModal();
        mountHomeStrip();
      };
    }
  }

  /* ===== 2. Need Revision Today (Spaced Repetition / Weak Queue) ===== */
  function openRevisionModal() {
    const weak = getWeakTopics();
    const courses = getData().courses || [];
    const html = weak.length
      ? `<div class="sh-list">${weak.map(({ topic, reason }) => {
          const c = courses.find((x) => x.id === topic.course);
          const pr = getPriorityLabel(topic);
          return `
            <div class="sh-list-row">
              <div class="sh-list-info">
                <strong>${esc(topic.shortTitle || topic.title)}</strong>
                <span>${esc(c ? c.code : topic.course)} · <em class="sh-pill sh-pill-${pr.toLowerCase()}">${pr}</em> · ${esc(reason)}</span>
              </div>
              <button type="button" class="sh-btn sh-btn-sm" data-open-tid="${esc(topic.id)}">Revise</button>
            </div>`;
        }).join("")}</div>`
      : `<div class="sh-empty">Kono weak topic queue nei! Practice MCQ start korle bhul houa topic gulo ekhane auto chole ashbe.</div>`;

    const ov = openModal("Need Revision Today", `${weak.length} topic(s) prioritized from mistakes & active reading`, html);
    ov.querySelectorAll("[data-open-tid]").forEach((b) => {
      b.onclick = () => {
        closeModal();
        if (typeof window.openTopic === "function") window.openTopic(b.dataset.openTid);
      };
    });
  }

  /* ===== 4. Shared Section Notes Modal ===== */
  function openSharedNotesModal() {
    const sec = getUserSec();
    const key = SHARED_NOTES_KEY_PREFIX + sec;
    const notes = readJSON(key, []);
    const renderBody = () => `
      <div class="sh-form sh-note-form">
        <input type="text" id="shNoteTitle" placeholder="Note / Slide title (e.g. OOP Mid Suggestion)">
        <input type="url" id="shNoteUrl" placeholder="Google Drive / PDF link (https://...)">
        <button type="button" class="sh-btn sh-btn-pri" id="shAddNoteBtn">+ Add Note Link</button>
      </div>
      <div class="sh-list sh-notes-list">
        ${notes.length ? notes.map((n, i) => `
          <div class="sh-list-row">
            <a class="sh-list-info" href="${esc(n.url)}" target="_blank" rel="noopener">
              <strong>${esc(n.title)}</strong>
              <span>Section ${esc(sec)} · ${esc((n.url || "").slice(0, 48))}</span>
            </a>
            <button type="button" class="sh-btn sh-btn-mut sh-btn-sm" data-del-idx="${i}">Remove</button>
          </div>`).join("") : `<div class="sh-empty">Section ${esc(sec)}-er jonno ekhono kono note link save kora hoyni.</div>`}
      </div>`;

    const ov = openModal(`Section ${sec} Shared Notes`, "Quick offline-cached class note & slide links", renderBody());
    const bind = () => {
      const addBtn = ov.querySelector("#shAddNoteBtn");
      if (addBtn) {
        addBtn.onclick = () => {
          const t = (ov.querySelector("#shNoteTitle").value || "").trim();
          const u = (ov.querySelector("#shNoteUrl").value || "").trim();
          if (!t || !/^https?:\/\//i.test(u)) return;
          notes.unshift({ title: t, url: u, addedAt: Date.now() });
          localStorage.setItem(key, JSON.stringify(notes));
          ov.querySelector(".sh-modal-bd").innerHTML = renderBody();
          bind();
        };
      }
      ov.querySelectorAll("[data-del-idx]").forEach((b) => {
        b.onclick = () => {
          notes.splice(Number(b.dataset.delIdx), 1);
          localStorage.setItem(key, JSON.stringify(notes));
          ov.querySelector(".sh-modal-bd").innerHTML = renderBody();
          bind();
        };
      });
    };
    bind();
  }

  /* ===== 4. Global Command Palette (Ctrl+K / Cmd+K) ===== */
  function buildCommandItems(query) {
    const q = (query || "").trim().toLowerCase();
    const items = [];

    const actions = [
      { type: "Action", title: "Class Routine", sub: `Batch 66 · Section ${getUserSec()}`, run: () => navigateSafe("classroutine") },
      { type: "Action", title: "Homework Tracker", sub: `${getPendingHwCount()} pending`, run: () => navigateSafe("homework") },
      { type: "Action", title: "Practice MCQs", sub: "Quiz & weak topic drill", run: () => navigateSafe("practice") },
      { type: "Action", title: "Flashcards", sub: "Rapid revision deck", run: () => navigateSafe("flashcards") },
      { type: "Action", title: "Resources & PDFs", sub: "Slides, sheets & PYQs", run: () => navigateSafe("resources") },
      { type: "Action", title: "Need Revision Today", sub: "Spaced repetition weak queue", run: () => openRevisionModal() },
      { type: "Action", title: "Exam Countdown Target", sub: "Set exam date & daily goal", run: () => openExamModal() },
      { type: "Action", title: `Section ${getUserSec()} Shared Notes`, sub: "Class slide & note links", run: () => openSharedNotesModal() },
      { type: "Action", title: "Student Analytics", sub: "Course completion stats", run: () => navigateSafe("analytics") },
      { type: "Action", title: "Bookmarks", sub: "Saved reading notes", run: () => navigateSafe("bookmarks") }
    ];

    for (const a of actions) {
      if (!q || (a.title + " " + a.sub).toLowerCase().includes(q)) items.push(a);
    }

    const d = getData();
    const courses = Array.isArray(d.courses) ? d.courses : [];
    for (const c of courses) {
      const hay = ((c.code || "") + " " + (c.name || "") + " " + (c.title || "")).toLowerCase();
      if (!q || hay.includes(q)) {
        if (q || items.length < 14) {
          items.push({
            type: "Course",
            title: `${c.code} — ${c.title || c.name || ""}`,
            sub: "Open course book",
            run: () => navigateSafe("course", c.id)
          });
        }
      }
    }

    const topics = Array.isArray(d.topics) ? d.topics : [];
    if (q) {
      let added = 0;
      for (const t of topics) {
        const hay = ((t.shortTitle || "") + " " + (t.title || "") + " " + (t.course || "") + " " + (t.phase || "")).toLowerCase();
        if (hay.includes(q)) {
          const c = courses.find((x) => x.id === t.course);
          items.push({
            type: "Topic",
            title: t.shortTitle || t.title,
            sub: `${c ? c.code : t.course} · ${t.phase || "Note"}`,
            badge: getPriorityLabel(t),
            run: () => { if (typeof window.openTopic === "function") window.openTopic(t.id); }
          });
          added++;
          if (added >= 10) break;
        }
      }
    }

    return items.slice(0, 18);
  }

  function navigateSafe(view, arg) {
    if (typeof window.navigate === "function") window.navigate(view, arg);
    else location.hash = arg ? `#${view}/${arg}` : `#${view}`;
  }

  function openCommandPalette() {
    if (document.getElementById("shCmdOv")) return;
    let activeIdx = 0;
    let currentItems = buildCommandItems("");

    const ov = document.createElement("div");
    ov.id = "shCmdOv";
    ov.className = "sh-ov sh-cmd-ov";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.innerHTML = `
      <div class="sh-cmd-box">
        <div class="sh-cmd-input-row">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
          <input type="text" id="shCmdInput" placeholder="Search topics, courses, routine, HW, flashcards…" autocomplete="off">
          <kbd class="sh-kbd">ESC</kbd>
        </div>
        <div id="shCmdList" class="sh-cmd-list"></div>
      </div>`;

    const close = () => ov.remove();
    ov.onclick = (e) => { if (e.target === ov) close(); };
    document.body.appendChild(ov);

    const input = ov.querySelector("#shCmdInput");
    const listEl = ov.querySelector("#shCmdList");

    const draw = () => {
      if (!currentItems.length) {
        listEl.innerHTML = `<div class="sh-empty">Kono result paoa jayni.</div>`;
        return;
      }
      if (activeIdx >= currentItems.length) activeIdx = 0;
      if (activeIdx < 0) activeIdx = currentItems.length - 1;
      listEl.innerHTML = currentItems.map((it, i) => `
        <button type="button" class="sh-cmd-item ${i === activeIdx ? "is-active" : ""}" data-cmd-i="${i}">
          <span class="sh-cmd-tag">${esc(it.type)}</span>
          <span class="sh-cmd-txt">
            <strong>${esc(it.title)}</strong>
            <small>${esc(it.sub || "")}</small>
          </span>
          ${it.badge ? `<em class="sh-pill sh-pill-${it.badge.toLowerCase()}">${it.badge}</em>` : ""}
        </button>`).join("");
      listEl.querySelectorAll("[data-cmd-i]").forEach((b) => {
        b.onclick = () => {
          const item = currentItems[Number(b.dataset.cmdI)];
          close();
          if (item && item.run) item.run();
        };
      });
    };

    input.oninput = () => {
      currentItems = buildCommandItems(input.value);
      activeIdx = 0;
      draw();
    };
    input.onkeydown = (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); activeIdx++; draw(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); activeIdx--; draw(); }
      else if (e.key === "Enter") {
        e.preventDefault();
        const item = currentItems[activeIdx];
        close();
        if (item && item.run) item.run();
      } else if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };

    draw();
    setTimeout(() => input.focus(), 10);
  }

  /* ===== Mount Smart Strip inside Tools (#routineTools / #classroutine / #homework) ===== */
  function mountHomeStrip() {
    const app = document.getElementById("app");
    const existing = document.getElementById("shTodayStrip");
    if (!app || !isToolsView()) {
      if (existing) existing.remove();
      return;
    }

    const sec = getUserSec();
    const next = getNextClass();
    const hwCount = getPendingHwCount();
    const weakCount = getWeakTopics().length;
    const exam = getExamTarget();
    const lastT = getLastTopicObj();

    const nextText = next && next.label
      ? `${next.course || next.label}${next.room ? " · " + next.room : ""}`
      : `Section ${sec} routine`;
    const nextSub = next && next.countdown ? next.countdown : "Tap to view today's classes";

    const examMain = exam.daysLeft !== null ? `${exam.daysLeft}d left` : "Set Exam";
    const examSub = exam.daysLeft !== null ? `${exam.perDay} topics/day target` : `${exam.left} topics left`;

    const el = existing || document.createElement("section");
    el.id = "shTodayStrip";
    el.className = "sh-strip";
    el.innerHTML = `
      <div class="sh-strip-grid">
        <button type="button" class="sh-card" id="shCardNext">
          <span class="sh-card-lbl">Next Class · Sec ${esc(sec)}</span>
          <strong class="sh-card-val">${esc(nextText)}</strong>
          <small class="sh-card-sub">${esc(nextSub)}</small>
        </button>
        <button type="button" class="sh-card" id="shCardHw">
          <span class="sh-card-lbl">Pending HW</span>
          <strong class="sh-card-val">${hwCount} task${hwCount === 1 ? "" : "s"}</strong>
          <small class="sh-card-sub">${hwCount ? "Tap to update status" : "All caught up"}</small>
        </button>
        <button type="button" class="sh-card" id="shCardExam">
          <span class="sh-card-lbl">Exam Target</span>
          <strong class="sh-card-val">${esc(examMain)}</strong>
          <small class="sh-card-sub">${esc(examSub)}</small>
        </button>
        <button type="button" class="sh-card" id="shCardCont">
          <span class="sh-card-lbl">Continue Reading</span>
          <strong class="sh-card-val">${esc(lastT ? (lastT.shortTitle || lastT.title) : "Start a Topic")}</strong>
          <small class="sh-card-sub">${lastT ? "Resume last note" : "Open course book"}</small>
        </button>
      </div>
      <div class="sh-quick-row">
        <button type="button" class="sh-chip" id="shChipRev">Revision Queue (${weakCount})</button>
        <button type="button" class="sh-chip" id="shChipNotes">Sec ${esc(sec)} Notes</button>
        <button type="button" class="sh-chip" id="shChipFlash">Flashcards</button>
        <button type="button" class="sh-chip sh-chip-cmd" id="shChipCmd">Search <kbd>Ctrl+K</kbd></button>
      </div>`;

    if (!existing) {
      const subbar = app.querySelector(".hub-subbar");
      if (subbar && subbar.parentNode) subbar.insertAdjacentElement("afterend", el);
      else app.prepend(el);
    }

    el.querySelector("#shCardNext").onclick = () => navigateSafe("classroutine");
    el.querySelector("#shCardHw").onclick = () => navigateSafe("homework");
    el.querySelector("#shCardExam").onclick = () => openExamModal();
    el.querySelector("#shCardCont").onclick = () => {
      if (lastT && typeof window.openTopic === "function") window.openTopic(lastT.id);
      else navigateSafe("course", "oop");
    };
    el.querySelector("#shChipRev").onclick = () => openRevisionModal();
    el.querySelector("#shChipNotes").onclick = () => openSharedNotesModal();
    el.querySelector("#shChipFlash").onclick = () => navigateSafe("flashcards");
    el.querySelector("#shChipCmd").onclick = () => openCommandPalette();
  }

  /* ===== Global Shortcuts & Hooks ===== */
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCommandPalette();
    } else if (e.key === "Escape") {
      closeModal();
    }
  });

  window.addEventListener("hashchange", () => setTimeout(mountHomeStrip, 60));

  function boot() {
    mountHomeStrip();
    const app = document.getElementById("app");
    if (app && typeof MutationObserver === "function") {
      let t = null;
      new MutationObserver(() => {
        if (!isToolsView() || document.getElementById("shTodayStrip")) return;
        clearTimeout(t);
        t = setTimeout(mountHomeStrip, 80);
      }).observe(app, { childList: true });
    }
    setInterval(() => {
      if (isToolsView() && document.getElementById("shTodayStrip")) mountHomeStrip();
    }, 60000);
  }

  window.FailtushSmart = {
    openCommandPalette,
    openRevisionModal,
    openExamModal,
    openSharedNotesModal,
    refresh: mountHomeStrip
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
