(function () {
  const THEME_KEY = "lu_cse66_theme";
  const DONE_KEY = "lu_cse66_done_lectures";
  const MASTERY_KEY = "lu_cse66_mastery";
  const NOTES_KEY = "lu_cse66_notes";
  const STUDY_KEY = "lu_cse66_study_log";

  const readJson = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k) || "null") ?? fallback; }
    catch { return fallback; }
  };
  const writeJson = (k, v) => localStorage.setItem(k, JSON.stringify(v));

  const getDoneSet = () => new Set(readJson(DONE_KEY, []));
  const saveDoneSet = (s) => writeJson(DONE_KEY, [...s]);
  const getMastery = () => readJson(MASTERY_KEY, {});
  const saveMastery = (m) => writeJson(MASTERY_KEY, m);
  const getNotes = () => readJson(NOTES_KEY, {});
  const saveNotes = (n) => writeJson(NOTES_KEY, n);
  const getStudyLog = () => readJson(STUDY_KEY, {});
  const saveStudyLog = (l) => writeJson(STUDY_KEY, l);

  const todayStr = () => new Date().toISOString().slice(0, 10);

  function addStudyMinutes(mins) {
    const log = getStudyLog();
    const t = todayStr();
    log[t] = (log[t] || 0) + mins;
    saveStudyLog(log);
  }

  function getStudyStats() {
    const log = getStudyLog();
    const t = todayStr();
    const todayMins = log[t] || 0;
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const k = d.toISOString().slice(0, 10);
      if ((log[k] || 0) > 0) streak++;
      else if (i > 0) break;
      d.setDate(d.getDate() - 1);
    }
    return { todayMins, streak };
  }

  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(() => { osc.stop(); ctx.close(); }, 300);
    } catch {}
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("themeToggle");
    if (btn) btn.textContent = theme === "dark" ? "Light" : "Dark";
  }

  applyTheme(localStorage.getItem(THEME_KEY) || "light");

  function mountPomodoro() {
    const actions = document.querySelector(".topbar .actions");
    if (!actions || document.getElementById("pomoWidget")) return;

    let totalSec = 25 * 60;
    let remSec = totalSec;
    let timerId = null;

    const wrap = document.createElement("div");
    wrap.id = "pomoWidget";
    wrap.className = "pomo-pill";
    wrap.title = "Focus Pomodoro Timer (25m / 50m)";
    wrap.innerHTML = `
      <span style="color:var(--muted);font-size:0.78rem;">Focus</span>
      <span id="pomoClock">25:00</span>
      <button id="pomoToggle" type="button" title="Start / Pause">Start</button>
      <button id="pomoMode" type="button" title="Switch 25m / 50m">25m</button>
      <button id="pomoReset" type="button" title="Reset">Reset</button>
    `;
    actions.prepend(wrap);

    const clockEl = wrap.querySelector("#pomoClock");
    const toggleBtn = wrap.querySelector("#pomoToggle");
    const modeBtn = wrap.querySelector("#pomoMode");
    const resetBtn = wrap.querySelector("#pomoReset");

    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

    toggleBtn.addEventListener("click", () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
        toggleBtn.textContent = "Start";
      } else {
        toggleBtn.textContent = "Pause";
        timerId = setInterval(() => {
          remSec--;
          clockEl.textContent = fmt(remSec);
          if (remSec <= 0) {
            clearInterval(timerId);
            timerId = null;
            toggleBtn.textContent = "Start";
            addStudyMinutes(Math.round(totalSec / 60));
            beep();
            alert("Focus Session Complete! Logged to your daily study streak.");
            remSec = totalSec;
            clockEl.textContent = fmt(remSec);
            if (window.__refreshStats) window.__refreshStats();
          }
        }, 1000);
      }
    });

    modeBtn.addEventListener("click", () => {
      if (timerId) { clearInterval(timerId); timerId = null; toggleBtn.textContent = "Start"; }
      totalSec = totalSec === 25 * 60 ? 50 * 60 : 25 * 60;
      remSec = totalSec;
      modeBtn.textContent = totalSec === 25 * 60 ? "25m" : "50m";
      clockEl.textContent = fmt(remSec);
    });

    resetBtn.addEventListener("click", () => {
      if (timerId) { clearInterval(timerId); timerId = null; toggleBtn.textContent = "Start"; }
      remSec = totalSec;
      clockEl.textContent = fmt(remSec);
    });
  }

  function mountLectureSmartBar(doneBtn) {
    const id = doneBtn.dataset.lectureId;
    const article = document.querySelector("article.article");
    if (!article || document.getElementById("smartLectureBar")) return;

    const bar = document.createElement("section");
    bar.id = "smartLectureBar";
    bar.className = "smart-lecture-bar";
    bar.innerHTML = `
      <div class="mastery-group">
        <strong style="font-size:0.88rem;">Confidence Level:</strong>
        <button class="m-btn" data-lvl="weak" type="button"><span class="dot dot-weak"></span> Weak (আবার পড়ব)</button>
        <button class="m-btn" data-lvl="revise" type="button"><span class="dot dot-revise"></span> Revise (রিভিশন দরকার)</button>
        <button class="m-btn" data-lvl="strong" type="button"><span class="dot dot-strong"></span> Strong (কনফিডেন্ট)</button>
        <span id="noteSavedTag" style="margin-left:auto;font-size:0.78rem;color:var(--muted);"></span>
      </div>
      <textarea id="lectureNoteInput" class="note-box" placeholder="এই লেকচারের নিজের শর্ট নোট, টিচারের হিন্ট বা জরুরি ফর্মুলা এখানে লিখে রাখো (অটো-সেভ হবে)..."></textarea>
    `;
    article.parentNode.insertBefore(bar, article);

    const btns = bar.querySelectorAll(".m-btn");
    const syncMastery = () => {
      const cur = getMastery()[id] || "";
      btns.forEach((b) => {
        b.classList.remove("active-weak", "active-revise", "active-strong");
        if (b.dataset.lvl === cur) b.classList.add(`active-${cur}`);
      });
    };
    syncMastery();

    btns.forEach((b) => {
      b.addEventListener("click", () => {
        const m = getMastery();
        m[id] = m[id] === b.dataset.lvl ? "" : b.dataset.lvl;
        saveMastery(m);
        syncMastery();
      });
    });

    const noteEl = bar.querySelector("#lectureNoteInput");
    const savedTag = bar.querySelector("#noteSavedTag");
    noteEl.value = getNotes()[id] || "";
    let saveTimer = null;
    noteEl.addEventListener("input", () => {
      clearTimeout(saveTimer);
      savedTag.textContent = "Saving...";
      saveTimer = setTimeout(() => {
        const n = getNotes();
        n[id] = noteEl.value;
        saveNotes(n);
        savedTag.textContent = "Saved locally";
      }, 300);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
      });
    }

    mountPomodoro();

    const doneBtn = document.getElementById("lectureDoneBtn");
    if (doneBtn) {
      const id = doneBtn.dataset.lectureId;
      const syncBtn = () => {
        const done = getDoneSet().has(id);
        doneBtn.classList.toggle("completed", done);
        doneBtn.textContent = done ? "Done" : "Mark as Done";
      };
      syncBtn();
      doneBtn.addEventListener("click", () => {
        const set = getDoneSet();
        if (set.has(id)) set.delete(id);
        else { set.add(id); addStudyMinutes(15); }
        saveDoneSet(set);
        syncBtn();
      });
      mountLectureSmartBar(doneBtn);
    }

    const grid = document.getElementById("courseGrid");
    if (grid && window.COURSES_DATA) {
      renderDashboard(window.COURSES_DATA);
    }
  });

  function renderDashboard(data) {
    const grid = document.getElementById("courseGrid");
    const searchInput = document.getElementById("searchInput");
    const pills = document.querySelectorAll(".pill");
    let phaseFilter = "all";

    function renderSmartPlanner() {
      const box = document.getElementById("smartPlanner");
      if (!box) return;
      const done = getDoneSet();
      const mastery = getMastery();
      const now = new Date();
      const midDate = new Date("2027-03-17T00:00:00");
      const finalDate = new Date("2027-05-28T00:00:00");
      const activePhase = now <= midDate ? "Mid" : "Final";
      const targetDate = activePhase === "Mid" ? midDate : finalDate;
      const daysLeft = Math.max(1, Math.ceil((targetDate - now) / 86400000));

      const candidates = [];
      data.courses.forEach((c) => {
        c.lectures.forEach((l) => {
          if (l.phase !== activePhase) return;
          const isDone = done.has(l.id);
          const lvl = mastery[l.id] || "";
          if (!isDone || lvl === "weak" || lvl === "revise") {
            const score = lvl === "weak" ? 0 : lvl === "revise" ? 1 : 2;
            candidates.push({ course: c.name, code: c.code, lecture: l, lvl, isDone, score });
          }
        });
      });

      candidates.sort((a, b) => a.score - b.score);
      const top3 = candidates.slice(0, 3);
      const pace = (candidates.length / daysLeft).toFixed(2);

      const itemsHtml = top3.length
        ? top3.map((item) => {
            const tag = item.lvl === "weak" ? "Weak" : item.lvl === "revise" ? "Revise" : "Next";
            return `
              <li class="rec-item">
                <div class="rec-meta">
                  <span class="rec-course">${item.course} (${item.code}) • ${tag}</span>
                  <strong>${item.lecture.title}</strong>
                </div>
                <a class="btn btn-primary" href="${encodeURI(item.lecture.guideHtml)}">পড়ো</a>
              </li>`;
          }).join("")
        : `<p style="margin:0;color:var(--mid);font-weight:600;">${activePhase}-এর সব লেকচার কমপ্লিট।</p>`;

      box.innerHTML = `
        <h3>আজকে কী পড়বে? (Smart ${activePhase} Focus)</h3>
        <p class="smart-sub">${activePhase} পরীক্ষার বাকি <strong>${daysLeft} দিন</strong> • বাকি <strong>${candidates.length}টি</strong> টপিক (প্রতিদিন ~${pace} লেকচার পেস)</p>
        <ul class="rec-list">${itemsHtml}</ul>
      `;
    }

    function renderGpaSimulator() {
      const box = document.getElementById("gpaBox");
      if (!box || box.dataset.ready) return;
      box.dataset.ready = "1";

      const grades = [
        { label: "A+ (80+)", gp: 4.0 },
        { label: "A (75-79)", gp: 3.75 },
        { label: "A- (70-74)", gp: 3.5 },
        { label: "B+ (65-69)", gp: 3.25 },
        { label: "B (60-64)", gp: 3.0 },
        { label: "B- (55-59)", gp: 2.75 },
        { label: "C+ (50-54)", gp: 2.5 },
        { label: "C (45-49)", gp: 2.25 },
        { label: "D (40-44)", gp: 2.0 },
        { label: "F (<40)", gp: 0.0 }
      ];

      const rowsHtml = data.courses.map((c, idx) => {
        const defCr = c.type === "Lab" ? 1.5 : 3.0;
        const opts = grades.map((g) => `<option value="${g.gp}">${g.label}</option>`).join("");
        return `
          <div class="gpa-row">
            <span><strong>${c.code}</strong> — ${c.name.replace(/^\d+\s*-\s*/, "")}</span>
            <input type="number" step="0.5" min="0.5" max="4" value="${defCr}" data-cr="${idx}" />
            <select data-gp="${idx}">${opts}</select>
          </div>`;
      }).join("");

      box.innerHTML = `
        <h3>LU 5th Semester GPA Simulator (4.00 Scale)</h3>
        <p class="smart-sub">Official Leading University UGC Scale (Mid 30% + Final 40% + Att/Tut/Viva/Quiz 30%)</p>
        <div>${rowsHtml}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;">
          <span style="font-size:0.86rem;color:var(--muted);">Total Credits: <strong id="gpaCredits">18.0</strong></span>
          <span style="font-size:1.15rem;font-weight:800;color:var(--mid);">Target SGPA: <span id="gpaResult">4.00</span></span>
        </div>
      `;

      const calc = () => {
        let sumCr = 0, sumPts = 0;
        data.courses.forEach((_, idx) => {
          const cr = parseFloat(box.querySelector(`[data-cr="${idx}"]`).value) || 0;
          const gp = parseFloat(box.querySelector(`[data-gp="${idx}"]`).value) || 0;
          sumCr += cr;
          sumPts += cr * gp;
        });
        box.querySelector("#gpaCredits").textContent = sumCr.toFixed(1);
        box.querySelector("#gpaResult").textContent = sumCr ? (sumPts / sumCr).toFixed(2) : "0.00";
      };

      box.querySelectorAll("input, select").forEach((el) => el.addEventListener("input", calc));
      calc();
    }

    function updateStats() {
      const done = getDoneSet();
      let totalLectures = 0, doneLectures = 0;
      data.courses.forEach((c) => c.lectures.forEach((l) => {
        totalLectures++;
        if (done.has(l.id)) doneLectures++;
      }));
      const pct = totalLectures ? Math.round((doneLectures / totalLectures) * 100) : 0;
      const elDone = document.getElementById("statDone");
      const elStreak = document.getElementById("statStreak");
      const elBar = document.getElementById("overallBar");
      if (elDone) elDone.textContent = `${doneLectures}/${totalLectures} (${pct}%)`;
      if (elBar) elBar.style.width = `${pct}%`;

      const { todayMins, streak } = getStudyStats();
      if (elStreak) elStreak.textContent = `${streak}d streak • ${todayMins}m`;

      if (data.academicCalendar && data.academicCalendar.milestones) {
        const now = new Date();
        const next = data.academicCalendar.milestones.find((m) => new Date(m.startDate + "T23:59:59") >= now);
        const elCd = document.getElementById("statCountdown");
        if (elCd && next) {
          const diffDays = Math.max(0, Math.ceil((new Date(next.startDate + "T00:00:00") - now) / 86400000));
          elCd.textContent = `${next.shortLabel}: ${diffDays}d`;
        }
        const calSec = document.getElementById("calendarSection");
        if (calSec && !calSec.dataset.rendered) {
          calSec.style.display = "block";
          calSec.dataset.rendered = "1";
          const rows = data.academicCalendar.events
            .map((ev) => `<tr><td style="padding:8px;border-bottom:1px solid var(--border);"><strong>${ev.event}</strong></td><td style="padding:8px;border-bottom:1px solid var(--border);">${ev.dateText}</td></tr>`)
            .join("");
          calSec.innerHTML = `
            <details>
              <summary style="cursor:pointer;font-weight:700;font-size:0.96rem;">Spring-2027 Academic Calendar (Official LU Notice — 20 Dec 2026)</summary>
              <div class="table-wrap" style="margin-top:10px;">
                <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
                  <thead><tr><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Event</th><th style="text-align:left;padding:8px;border-bottom:1px solid var(--border);">Duration / Date</th></tr></thead>
                  <tbody>${rows}</tbody>
                </table>
              </div>
              <p style="margin:8px 0 0;font-size:0.83rem;color:var(--muted);">Ref: ${data.academicCalendar.refNo} • Portal: <a href="https://www.lus.ac.bd" target="_blank" rel="noopener">www.lus.ac.bd</a></p>
            </details>`;
        }
      }
      renderSmartPlanner();
    }
    window.__refreshStats = updateStats;

    function draw() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const done = getDoneSet();
      const mastery = getMastery();
      grid.innerHTML = "";

      data.courses.forEach((course) => {
        const filteredLectures = course.lectures.filter((l) => {
          const lvl = mastery[l.id] || "";
          const matchPhase =
            phaseFilter === "all" ||
            (phaseFilter === "weak" ? (lvl === "weak" || lvl === "revise") : l.phase.toLowerCase() === phaseFilter);
          const hay = `${course.name} ${course.code} ${l.title} ${l.folder}`.toLowerCase();
          return matchPhase && (!q || hay.includes(q));
        });

        const matchCourseOnly = !q || `${course.name} ${course.code}`.toLowerCase().includes(q);
        if ((q || phaseFilter === "weak") && filteredLectures.length === 0 && (!matchCourseOnly || phaseFilter === "weak")) return;

        const cTotal = course.lectures.length;
        const cDone = course.lectures.filter((l) => done.has(l.id)).length;
        const cPct = cTotal ? Math.round((cDone / cTotal) * 100) : 0;

        const card = document.createElement("div");
        card.className = "course-card";

        const roadmapLink = course.roadmapHtml
          ? `<a class="btn" href="${encodeURI(course.roadmapHtml)}">Open Roadmap</a>`
          : `<span class="badge badge-extra">বাকি</span>`;

        const lecItems = filteredLectures.map((l) => {
          const isDone = done.has(l.id);
          const lvl = mastery[l.id] || "";
          const dotCls = lvl === "weak" ? "dot-weak" : lvl === "revise" ? "dot-revise" : lvl === "strong" ? "dot-strong" : "dot-none";
          const badgeCls = l.phase === "Mid" ? "badge-mid" : "badge-final";
          return `
            <li class="lec-item ${isDone ? "done" : ""}">
              <input type="checkbox" data-id="${l.id}" ${isDone ? "checked" : ""} />
              <a href="${encodeURI(l.guideHtml)}">${l.title}</a>
              <span class="mastery-dot dot ${dotCls}" data-mid="${l.id}" title="Click to cycle: Weak / Revise / Strong"></span>
              <span class="badge ${badgeCls}">${l.phase}</span>
            </li>`;
        }).join("");

        const extraFiles = (course.extraFiles || []).slice(0, 6)
          .map((f) => `<a class="file-chip" href="${encodeURI(f.path)}" target="_blank">${f.name}</a>`)
          .join("");

        card.innerHTML = `
          <div class="course-head">
            <div>
              <h2 class="course-title">${course.name}</h2>
              <div style="font-size:0.83rem;color:var(--muted);margin-top:2px;">
                ${cTotal > 0 ? `${cDone}/${cTotal} সম্পন্ন (${cPct}%) • ` : ""}${course.fileCount} ফাইল
              </div>
            </div>
            <span class="course-code">${course.code}</span>
          </div>
          ${cTotal > 0 ? `<div class="progress-track"><div class="progress-fill" style="width:${cPct}%"></div></div>` : ""}
          <div style="display:flex;gap:8px;flex-wrap:wrap;">${roadmapLink}</div>
          ${lecItems ? `<ul class="lec-list">${lecItems}</ul>` : `<p style="color:var(--muted);margin:0;font-size:0.9rem;">${course.statusNote || "কোনো লেকচার ম্যাচ করেনি।"}</p>`}
          ${extraFiles ? `<div class="file-chips">${extraFiles}</div>` : ""}
        `;

        card.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
          cb.addEventListener("change", (e) => {
            const set = getDoneSet();
            if (e.target.checked) { set.add(e.target.dataset.id); addStudyMinutes(15); }
            else set.delete(e.target.dataset.id);
            saveDoneSet(set);
            updateStats();
            draw();
          });
        });

        card.querySelectorAll(".mastery-dot").forEach((dotEl) => {
          dotEl.addEventListener("click", () => {
            const order = ["", "weak", "revise", "strong"];
            const m = getMastery();
            const next = order[(order.indexOf(m[dotEl.dataset.mid] || "") + 1) % order.length];
            m[dotEl.dataset.mid] = next;
            saveMastery(m);
            updateStats();
            draw();
          });
        });

        grid.appendChild(card);
      });

      if (phaseFilter !== "weak" && (!q || "mixed extra report photos".includes(q))) {
        const extra = data.mixedAndExtra;
        if (extra && extra.files.length) {
          const card = document.createElement("div");
          card.className = "course-card";
          const chips = extra.files
            .map((f) => `<a class="file-chip" href="${encodeURI(f.path)}" target="_blank">${f.group}: ${f.name}</a>`)
            .join("");
          card.innerHTML = `
            <div class="course-head">
              <div>
                <h2 class="course-title">08 - Mixed &amp; Extra</h2>
                <div style="font-size:0.83rem;color:var(--muted);">মিক্সড মিড প্রশ্ন, মাস্টার রিপোর্ট ও ভিন্ন কোর্সের ছবি</div>
              </div>
              <span class="badge badge-extra">EXTRA</span>
            </div>
            <div class="file-chips">${chips}</div>`;
          grid.appendChild(card);
        }
      }
    }

    const backdrop = document.getElementById("cmdBackdrop");
    const cmdInput = document.getElementById("cmdInput");
    const cmdResults = document.getElementById("cmdResults");
    const openCmd = () => {
      if (!backdrop) return;
      backdrop.classList.add("open");
      cmdInput.value = "";
      renderCmd("");
      setTimeout(() => cmdInput.focus(), 20);
    };
    const closeCmd = () => backdrop && backdrop.classList.remove("open");

    const allQuickItems = [];
    data.courses.forEach((c) => {
      if (c.roadmapHtml) allQuickItems.push({ title: `${c.name} — Roadmap`, tag: c.code, href: c.roadmapHtml });
      c.lectures.forEach((l) => allQuickItems.push({ title: `${l.title}`, tag: `${c.code} • ${l.phase}`, href: l.guideHtml }));
    });

    function renderCmd(q) {
      if (!cmdResults) return;
      const ql = q.trim().toLowerCase();
      const matched = allQuickItems.filter((x) => !ql || `${x.title} ${x.tag}`.toLowerCase().includes(ql)).slice(0, 14);
      cmdResults.innerHTML = matched.map((x) =>
        `<a class="cmd-item" href="${encodeURI(x.href)}"><span>${x.title}</span><span class="badge badge-extra">${x.tag}</span></a>`
      ).join("") || `<div style="padding:14px;color:var(--muted);font-size:0.9rem;">কিছু পাওয়া যায়নি।</div>`;
    }

    if (cmdInput) cmdInput.addEventListener("input", () => renderCmd(cmdInput.value));
    if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeCmd(); });
    const cmdBtn = document.getElementById("cmdOpenBtn");
    if (cmdBtn) cmdBtn.addEventListener("click", openCmd);
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openCmd(); }
      if (e.key === "Escape") closeCmd();
    });

    const expBtn = document.getElementById("exportBtn");
    const impInput = document.getElementById("importInput");
    if (expBtn) {
      expBtn.addEventListener("click", () => {
        const dump = {
          done: [...getDoneSet()],
          mastery: getMastery(),
          notes: getNotes(),
          studyLog: getStudyLog(),
          exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(dump, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `lu-cse66-progress-${todayStr()}.json`;
        a.click();
      });
    }
    if (impInput) {
      impInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (Array.isArray(parsed.done)) saveDoneSet(new Set(parsed.done));
            if (parsed.mastery) saveMastery(parsed.mastery);
            if (parsed.notes) saveNotes(parsed.notes);
            if (parsed.studyLog) saveStudyLog(parsed.studyLog);
            updateStats();
            draw();
            alert("Progress & Notes restored!");
          } catch { alert("Invalid JSON backup file."); }
        };
        reader.readAsText(file);
      });
    }

    if (searchInput) searchInput.addEventListener("input", draw);
    pills.forEach((p) => {
      p.addEventListener("click", () => {
        pills.forEach((x) => x.classList.remove("active"));
        p.classList.add("active");
        phaseFilter = p.dataset.phase;
        draw();
      });
    });

    renderGpaSimulator();
    updateStats();
    draw();
  }
})();

// --- Smart Addons: Auto-TOC + Print/PDF on Article Pages + 14-Day Heatmap + Final Marks Target ---
document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-TOC & Print/PDF button on Roadmap and Guide pages
  const article = document.querySelector("article.article");
  if (article) {
    const actions = document.querySelector(".topbar .actions");
    if (actions && !document.getElementById("printPdfBtn")) {
      const pBtn = document.createElement("button");
      pBtn.id = "printPdfBtn";
      pBtn.className = "btn";
      pBtn.type = "button";
      pBtn.textContent = "Print / PDF";
      pBtn.addEventListener("click", () => window.print());
      actions.appendChild(pBtn);
    }

    const headings = [...article.querySelectorAll("h2")];
    if (headings.length >= 2 && !document.getElementById("autoTocBox")) {
      const toc = document.createElement("nav");
      toc.id = "autoTocBox";
      toc.className = "toc-box";
      const links = headings.map((h, i) => {
        if (!h.id) h.id = "sec-" + (i + 1);
        return `<li><a href="#${h.id}">${h.textContent}</a></li>`;
      }).join("");
      toc.innerHTML = `<strong>Quick Jump (On This Page)</strong><ul class="toc-list">${links}</ul>`;
      article.parentNode.insertBefore(toc, article);
    }
  }

  // 2. 14-Day Activity Heatmap on index.html
  const hm = document.getElementById("activityHeatmap");
  if (hm) {
    let log = {};
    try { log = JSON.parse(localStorage.getItem("lu_cse66_study_log") || "{}"); } catch {}
    const cells = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = d.toISOString().slice(0, 10);
      const mins = log[k] || 0;
      const cls = mins >= 50 ? "hm-l3" : mins >= 25 ? "hm-l2" : mins > 0 ? "hm-l1" : "";
      cells.push(`<span class="hm-cell ${cls}" title="${k}: ${mins} min"></span>`);
    }
    hm.innerHTML = cells.join("");
  }

  // 3. Final Exam Target Marks Calculator (LU 30 Mid + 30 CA + 40 Final = 100)
  const tmBox = document.getElementById("targetMarksBox");
  if (tmBox && window.COURSES_DATA) {
    const MKEY = "lu_cse66_course_marks";
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(MKEY) || "{}"); } catch {}
    const opts = window.COURSES_DATA.courses.map((c) => `<option value="${c.code}">${c.code} — ${c.name.replace(/^\d+\s*-\s*/, "")}</option>`).join("");

    tmBox.innerHTML = `
      <details>
        <summary style="cursor:pointer;font-weight:700;font-size:0.96rem;">Final Exam Target Calculator (A+ / A / A- পেতে Final-এ কত লাগবে?)</summary>
        <div class="marks-grid">
          <div class="marks-field">
            <label>Course</label>
            <select id="tmCourse">${opts}</select>
          </div>
          <div class="marks-field">
            <label>Midterm Marks (out of 30)</label>
            <input id="tmMid" type="number" min="0" max="30" step="0.5" placeholder="e.g. 24" />
          </div>
          <div class="marks-field">
            <label>Att + Tut + Viva + Quiz (out of 30)</label>
            <input id="tmCa" type="number" min="0" max="30" step="0.5" placeholder="e.g. 26" />
          </div>
        </div>
        <div id="tmOut" class="marks-out"></div>
      </details>
    `;

    const sel = tmBox.querySelector("#tmCourse");
    const midIn = tmBox.querySelector("#tmMid");
    const caIn = tmBox.querySelector("#tmCa");
    const out = tmBox.querySelector("#tmOut");

    const loadCourse = () => {
      const rec = saved[sel.value] || { mid: 24, ca: 26 };
      midIn.value = rec.mid;
      caIn.value = rec.ca;
      compute();
    };

    const compute = () => {
      const m = Math.min(30, Math.max(0, parseFloat(midIn.value) || 0));
      const c = Math.min(30, Math.max(0, parseFloat(caIn.value) || 0));
      saved[sel.value] = { mid: m, ca: c };
      localStorage.setItem(MKEY, JSON.stringify(saved));
      const cur = m + c;
      const targets = [
        { g: "A+ (4.00)", req: 80 },
        { g: "A (3.75)", req: 75 },
        { g: "A- (3.50)", req: 70 },
        { g: "B+ (3.25)", req: 65 }
      ];
      out.innerHTML = targets.map((t) => {
        const need = t.req - cur;
        let txt = need <= 0 ? "Already secured!" : need > 40 ? `Not possible (${need.toFixed(1)}/40)` : `Need ${need.toFixed(1)} / 40 in Final`;
        return `<div class="marks-pill"><strong>${t.g}:</strong> ${txt}</div>`;
      }).join("");
    };

    sel.addEventListener("change", loadCourse);
    midIn.addEventListener("input", compute);
    caIn.addEventListener("input", compute);
    loadCourse();
  }
});
// Dynamically load Deep 3B1B OOP Studio on OOP guides, and generic Studio on all other Guide pages
(function () {
  const s = document.querySelector('script[src*="assets/app.js"]');
  if (!s) return;
  const base = s.getAttribute("src").replace("app.js", "");

  function loadScriptsSeq(files) {
    if (!files.length) return;
    const el = document.createElement("script");
    el.src = base + files[0];
    el.onload = () => loadScriptsSeq(files.slice(1));
    document.body.appendChild(el);
  }

  function routeStudio() {
    const standalone = document.getElementById("oopStandaloneApp");
    if (standalone) {
      loadScriptsSeq(["oop-studio-mid.js", "oop-studio-final.js", "oop-studio-extra.js", "oop-studio-engine.js", "youtube-lectures.js"]);
      return;
    }
    const btn = document.getElementById("lectureDoneBtn");
    if (!btn) return;
    const id = btn.dataset.lectureId || "";
    if (id.startsWith("01_oop_cse_3111_")) {
      loadScriptsSeq(["oop-studio-mid.js", "oop-studio-final.js", "oop-studio-extra.js", "oop-studio-engine.js", "youtube-lectures.js"]);
    } else {
      loadScriptsSeq(["studio.js", "youtube-lectures.js"]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", routeStudio);
  } else {
    routeStudio();
  }
})();