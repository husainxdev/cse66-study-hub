(function () {
  // NotebookLM-Style Interactive Studio for every Lecture Guide page
  function initStudio() {
    const doneBtn = document.getElementById("lectureDoneBtn");
    const article = document.querySelector("article.article");
    if (!doneBtn || !article || document.getElementById("lectureStudio")) return;

    const titleEl = article.querySelector("h1");
    const lectureTitle = titleEl ? titleEl.textContent.trim() : document.title;

    // Extract structured sections from the lecture HTML
    const sections = [];
    let current = { heading: "Overview", items: [], code: [], html: "" };
    const children = [...article.children];
    children.forEach((el) => {
      if (el.tagName === "H1") return;
      if (el.tagName === "H2" || el.tagName === "H3") {
        if (current.items.length || current.code.length || current.html) sections.push(current);
        current = { heading: el.textContent.trim(), items: [], code: [], html: "" };
      } else {
        current.html += el.outerHTML;
        if (el.tagName === "PRE") {
          current.code.push(el.textContent.trim());
        } else if (el.tagName === "UL" || el.tagName === "OL") {
          [...el.querySelectorAll("li")].forEach((li) => current.items.push(li.textContent.trim()));
        } else if (el.tagName === "P" || el.tagName === "BLOCKQUOTE") {
          const t = el.textContent.trim();
          if (t) current.items.push(t);
        }
      }
    });
    if (current.items.length || current.code.length || current.html) sections.push(current);

    // Build slides array from sections
    const slides = [
      {
        label: "TITLE SLIDE",
        heading: lectureTitle,
        bullets: sections.slice(0, 5).map((s) => s.heading),
        code: "",
        narration: `${lectureTitle}. Key topics covered in this lecture: ${sections.map((s) => s.heading).join(", ")}.`
      }
    ];
    sections.forEach((sec, idx) => {
      const cleanBullets = sec.items.filter((x) => !x.startsWith("http")).slice(0, 5);
      slides.push({
        label: `SLIDE ${idx + 2} / ${sections.length + 1}`,
        heading: sec.heading,
        bullets: cleanBullets.length ? cleanBullets : ["Review detailed notes and examples in the Notes tab."],
        code: sec.code[0] || "",
        narration: `${sec.heading}. ${cleanBullets.slice(0, 3).join(". ")}`
      });
    });

    // Extract lecture-specific key-term flashcards from <strong> terms
    const cards = [];
    article.querySelectorAll("li, p").forEach((el) => {
      const strong = el.querySelector("strong");
      if (!strong) return;
      const term = strong.textContent.replace(/[:\-–—]+$/, "").trim();
      const full = el.textContent.trim();
      if (term.length >= 3 && term.length <= 65 && full.length > term.length + 15 && !term.match(/^(Teacher|Slide|Goal|Note|Ref)/i)) {
        const ans = full.slice(full.indexOf(term) + term.length).replace(/^[\s:\-–—]+/, "").trim();
        if (ans.length >= 12) cards.push({ q: `${term} — ব্যাখ্যা বা মূল সূত্র কী?`, a: ans });
      }
    });

    // Create Studio shell above the article
    const studio = document.createElement("section");
    studio.id = "lectureStudio";
    studio.className = "studio-shell";
    studio.innerHTML = `
      <div class="studio-tabs" role="tablist">
        <button class="st-tab active" data-tab="notes" type="button">Notes</button>
        <button class="st-tab" data-tab="slides" type="button">Animated Slides &amp; Video Mode (${slides.length})</button>
        <button class="st-tab" data-tab="flowchart" type="button">Interactive Flowchart</button>
        <button class="st-tab" data-tab="flashcards" type="button">Lecture Flashcards (${cards.length})</button>
        <button class="st-tab" data-tab="audio" type="button">Audio Overview &amp; NotebookLM</button>
      </div>

      <div id="st-slides" class="st-panel" style="display:none;">
        <div class="slide-stage" id="slideStage">
          <div class="slide-meta">
            <span id="slideBadge" class="badge badge-mid">TITLE SLIDE</span>
            <span id="slideProgText" style="font-size:0.82rem;color:var(--muted);">1 / ${slides.length}</span>
          </div>
          <h2 id="slideTitle" class="slide-title"></h2>
          <ul id="slideBullets" class="slide-bullets"></ul>
          <pre id="slideCode" class="slide-code" style="display:none;"><code></code></pre>
          <div class="progress-track" style="margin-top:18px;"><div id="slideBar" class="progress-fill" style="width:0%"></div></div>
        </div>
        <div class="studio-controls">
          <button id="slPrev" class="btn" type="button">Prev Slide</button>
          <button id="slPlay" class="btn btn-primary" type="button">Play Animated Lecture</button>
          <button id="slStop" class="btn" type="button">Stop</button>
          <select id="slSpeed" class="btn" style="padding:5px 10px;">
            <option value="0.9">0.9x</option>
            <option value="1" selected>1.0x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
          </select>
          <button id="slNext" class="btn" type="button">Next Slide</button>
          <button id="slFull" class="btn" type="button">Fullscreen</button>
        </div>
      </div>

      <div id="st-flowchart" class="st-panel" style="display:none;">
        <div class="studio-controls" style="justify-content:space-between;margin-top:0;margin-bottom:12px;">
          <span style="font-size:0.86rem;color:var(--muted);">যেকোনো নোডে ক্লিক করে হাইলাইট করো অথবা Step-by-Step অ্যানিমেশন চালাও।</span>
          <button id="fcAnimateBtn" class="btn btn-primary" type="button">Animate Flow</button>
        </div>
        <div id="flowchartCanvas" class="fc-canvas"></div>
      </div>

      <div id="st-flashcards" class="st-panel" style="display:none;">
        <div id="lecCardBox" class="lec-fc-box"></div>
        <div class="studio-controls">
          <button id="lfPrev" class="btn" type="button">Prev</button>
          <button id="lfFlip" class="btn btn-primary" type="button">Reveal Answer</button>
          <button id="lfNext" class="btn" type="button">Next</button>
          <span id="lfCount" style="font-size:0.84rem;color:var(--muted);margin-left:8px;"></span>
        </div>
      </div>

      <div id="st-audio" class="st-panel" style="display:none;">
        <div class="audio-card">
          <h3 style="margin:0 0 6px;">Offline Audio Overview (Browser Narration)</h3>
          <p style="margin:0 0 12px;font-size:0.88rem;color:var(--muted);">এই লেকচারের মূল পয়েন্টগুলো অডিও আকারে শুনতে Play চাপো (অফলাইনেও কাজ করে)।</p>
          <div class="studio-controls" style="justify-content:flex-start;margin-top:0;">
            <button id="audPlay" class="btn btn-primary" type="button">Play Audio Summary</button>
            <button id="audPause" class="btn" type="button">Pause / Resume</button>
            <button id="audStop" class="btn" type="button">Stop</button>
          </div>
          <hr style="border:none;border-top:1px solid var(--border);margin:18px 0;" />
          <h3 style="margin:0 0 6px;">NotebookLM 7-8 Minute Podcast &amp; Study Pack Prompt</h3>
          <p style="margin:0 0 10px;font-size:0.86rem;color:var(--muted);">এই প্রম্পট কপি করে <a href="https://notebooklm.google.com/" target="_blank" rel="noopener">notebooklm.google.com</a>-এ তোমার লেকচার PDF-এর সাথে পেস্ট করলেই ৭–৮ মিনিটের বাংলা/ইংরেজি Audio Overview, Mind Map ও Quiz পেয়ে যাবে:</p>
          <textarea id="nlmPrompt" class="note-box" readonly style="min-height:110px;"></textarea>
          <div class="studio-controls" style="justify-content:flex-start;margin-top:10px;">
            <button id="nlmCopyBtn" class="btn btn-primary" type="button">Copy NotebookLM Prompt</button>
            <span id="nlmCopyMsg" style="font-size:0.82rem;color:var(--mid);"></span>
          </div>
        </div>
      </div>
    `;

    article.parentNode.insertBefore(studio, article);

    // Tab switching
    const tabs = studio.querySelectorAll(".st-tab");
    const panels = {
      slides: studio.querySelector("#st-slides"),
      flowchart: studio.querySelector("#st-flowchart"),
      flashcards: studio.querySelector("#st-flashcards"),
      audio: studio.querySelector("#st-audio")
    };

    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        tabs.forEach((x) => x.classList.remove("active"));
        t.classList.add("active");
        const target = t.dataset.tab;
        article.style.display = target === "notes" ? "block" : "none";
        Object.keys(panels).forEach((k) => {
          panels[k].style.display = k === target ? "block" : "none";
        });
      });
    });

    // --- 1. Animated Slides & Video Mode ---
    let sIdx = 0;
    let isPlaying = false;
    let autoTimer = null;
    const stage = studio.querySelector("#slideStage");
    const elBadge = studio.querySelector("#slideBadge");
    const elProg = studio.querySelector("#slideProgText");
    const elTitle = studio.querySelector("#slideTitle");
    const elBullets = studio.querySelector("#slideBullets");
    const elCode = studio.querySelector("#slideCode");
    const elBar = studio.querySelector("#slideBar");
    const elSpeed = studio.querySelector("#slSpeed");

    function renderSlide() {
      const s = slides[sIdx];
      stage.classList.remove("slide-anim");
      void stage.offsetWidth;
      stage.classList.add("slide-anim");
      elBadge.textContent = s.label;
      elProg.textContent = `${sIdx + 1} / ${slides.length}`;
      elTitle.textContent = s.heading;
      elBullets.innerHTML = s.bullets.map((b, i) => `<li style="animation-delay:${i * 90}ms">${b}</li>`).join("");
      if (s.code) {
        elCode.style.display = "block";
        elCode.querySelector("code").textContent = s.code;
      } else {
        elCode.style.display = "none";
      }
      elBar.style.width = `${Math.round(((sIdx + 1) / slides.length) * 100)}%`;
    }

    function stopPlayback() {
      isPlaying = false;
      clearTimeout(autoTimer);
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      studio.querySelector("#slPlay").textContent = "Play Animated Lecture";
    }

    function playCurrentSlide() {
      if (!isPlaying) return;
      renderSlide();
      const s = slides[sIdx];
      const nextStep = () => {
        if (!isPlaying) return;
        if (sIdx < slides.length - 1) {
          sIdx++;
          playCurrentSlide();
        } else {
          stopPlayback();
        }
      };

      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(s.narration);
        u.rate = parseFloat(elSpeed.value) || 1;
        u.onend = () => { autoTimer = setTimeout(nextStep, 900); };
        u.onerror = () => { autoTimer = setTimeout(nextStep, 5500); };
        window.speechSynthesis.speak(u);
      } else {
        autoTimer = setTimeout(nextStep, 6000);
      }
    }

    studio.querySelector("#slPrev").addEventListener("click", () => { stopPlayback(); sIdx = (sIdx - 1 + slides.length) % slides.length; renderSlide(); });
    studio.querySelector("#slNext").addEventListener("click", () => { stopPlayback(); sIdx = (sIdx + 1) % slides.length; renderSlide(); });
    studio.querySelector("#slPlay").addEventListener("click", () => {
      if (isPlaying) { stopPlayback(); return; }
      isPlaying = true;
      studio.querySelector("#slPlay").textContent = "Playing...";
      playCurrentSlide();
    });
    studio.querySelector("#slStop").addEventListener("click", stopPlayback);
    studio.querySelector("#slFull").addEventListener("click", () => {
      if (stage.requestFullscreen) stage.requestFullscreen();
    });
    renderSlide();

    // --- 2. Interactive Visual Flowchart ---
    const fcCanvas = studio.querySelector("#flowchartCanvas");
    const flowNodes = [
      { title: lectureTitle, sub: "Core Lecture Goal", type: "root" },
      ...sections.map((s, idx) => ({
        title: s.heading,
        sub: (s.items[0] || "Key Concept").slice(0, 95),
        type: "step",
        num: idx + 1
      }))
    ];

    fcCanvas.innerHTML = flowNodes.map((n, i) => `
      <div class="fc-node ${n.type === "root" ? "fc-root" : ""}" data-fi="${i}">
        <div class="fc-node-title">${n.type === "root" ? "START: " : `STEP ${n.num}: `}${n.title}</div>
        <div class="fc-node-sub">${n.sub}</div>
      </div>
      ${i < flowNodes.length - 1 ? '<div class="fc-arrow">↓</div>' : ""}
    `).join("");

    const nodeEls = [...fcCanvas.querySelectorAll(".fc-node")];
    nodeEls.forEach((el) => {
      el.addEventListener("click", () => {
        nodeEls.forEach((x) => x.classList.remove("fc-active"));
        el.classList.add("fc-active");
      });
    });

    studio.querySelector("#fcAnimateBtn").addEventListener("click", () => {
      let step = 0;
      nodeEls.forEach((x) => x.classList.remove("fc-active"));
      const tick = () => {
        if (step >= nodeEls.length) return;
        nodeEls.forEach((x) => x.classList.remove("fc-active"));
        nodeEls[step].classList.add("fc-active");
        nodeEls[step].scrollIntoView({ behavior: "smooth", block: "nearest" });
        step++;
        setTimeout(tick, 900);
      };
      tick();
    });

    // --- 3. Lecture-Specific Flashcards ---
    const lecCardBox = studio.querySelector("#lecCardBox");
    const lfCount = studio.querySelector("#lfCount");
    let lfIdx = 0;
    function renderLecCard() {
      if (!cards.length) {
        lecCardBox.innerHTML = `<p style="color:var(--muted);margin:0;">এই লেকচারের জন্য এক্সট্রা ফ্ল্যাশকার্ড নেই — মূল ড্যাশবোর্ডের Flashcards (37) পেজ ব্যবহার করো।</p>`;
        lfCount.textContent = "0 / 0";
        return;
      }
      const c = cards[lfIdx];
      lecCardBox.innerHTML = `
        <div class="lec-fc-q">${c.q}</div>
        <div id="lecFcAns" class="lec-fc-a" style="display:none;">${c.a}</div>
      `;
      lfCount.textContent = `${lfIdx + 1} / ${cards.length}`;
    }
    studio.querySelector("#lfFlip").addEventListener("click", () => {
      const a = document.getElementById("lecFcAns");
      if (a) a.style.display = a.style.display === "none" ? "block" : "none";
    });
    studio.querySelector("#lfPrev").addEventListener("click", () => { if (cards.length) { lfIdx = (lfIdx - 1 + cards.length) % cards.length; renderLecCard(); } });
    studio.querySelector("#lfNext").addEventListener("click", () => { if (cards.length) { lfIdx = (lfIdx + 1) % cards.length; renderLecCard(); } });
    renderLecCard();

    // --- 4. Audio Overview & NotebookLM Prompt ---
    const fullNarration = slides.map((s) => s.narration).join(" ");
    studio.querySelector("#audPlay").addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return alert("Browser does not support Speech Synthesis.");
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(fullNarration);
      u.rate = 1.0;
      window.speechSynthesis.speak(u);
    });
    studio.querySelector("#audPause").addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return;
      if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      else window.speechSynthesis.pause();
    });
    studio.querySelector("#audStop").addEventListener("click", () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    });

    const nlmPrompt = `Create a structured 7-8 minute Audio Overview & Study Guide for Leading University CSE 5th Semester lecture: "${lectureTitle}".
Focus strictly on these syllabus topics:
${sections.map((s, i) => `${i + 1}. ${s.heading}`).join("\n")}

Include:
- Clear step-by-step concept explanation (beginner-friendly + exam-focused)
- Key formulas, worked examples, and common exam mistakes to avoid
- 5 rapid-fire viva questions at the end.`;

    const nlmEl = studio.querySelector("#nlmPrompt");
    nlmEl.value = nlmPrompt;
    studio.querySelector("#nlmCopyBtn").addEventListener("click", () => {
      nlmEl.select();
      navigator.clipboard?.writeText(nlmPrompt);
      studio.querySelector("#nlmCopyMsg").textContent = "Copied! Paste directly into NotebookLM.";
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initStudio);
  else initStudio();
})();
