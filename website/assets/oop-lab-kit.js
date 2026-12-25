/* CSE-3112 Java OOP Lab Interactive Kit — Upgraded Edition (v105)
   1. Java Code Tracing Studio (Trace Mode + Exam Practice Mode · Precomputed & OpenJDK 17 Verified)
   2. Broken Code Doctor 2.0 (Unified Dark Editor, Multi-Bug Diagnosis, Before/After Compare)
   3. Stack / Heap Live Memory Stepper (Synced with Tracing Programs + Quick Presets)
   4. Visual UML Class Card + Live Java Skeleton (Synced with Tracing Programs + Editable Presets)
   5. Lab Viva Boss Battle (10-Second Smart Viva Trainer)
*/
(function () {
  "use strict";

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Lightweight, high-contrast Java syntax highlighter (safe HTML-escaped output)
  const JAVA_KW = new Set([
    "public","private","protected","class","interface","abstract","extends","implements",
    "static","final","void","return","new","if","else","for","while","do","switch","case",
    "default","break","continue","try","catch","finally","throw","throws","this","super",
    "instanceof","import","package","int","double","float","long","short","byte","char",
    "boolean","true","false","null"
  ]);
  const JAVA_TYPES = new Set([
    "String","Scanner","System","Object","Exception","RuntimeException","Thread","Runnable",
    "ResultSet","Statement","PreparedStatement","Connection","ArrayList","HashMap","HashSet",
    "Integer","Double","Boolean","Math","StringBuilder","PrintStream","ArrayIndexOutOfBoundsException"
  ]);

  function highlightJava(line) {
    const src = String(line ?? "");
    let out = "";
    let i = 0;
    while (i < src.length) {
      // Single-line comment
      if (src[i] === "/" && src[i + 1] === "/") {
        out += '<span class="jc">' + esc(src.slice(i)) + "</span>";
        break;
      }
      // String literal
      if (src[i] === '"') {
        let j = i + 1;
        while (j < src.length && src[j] !== '"') {
          if (src[j] === "\\") j++;
          j++;
        }
        if (j < src.length) j++;
        out += '<span class="js">' + esc(src.slice(i, j)) + "</span>";
        i = j;
        continue;
      }
      // Annotation
      if (src[i] === "@") {
        let j = i + 1;
        while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++;
        out += '<span class="ja">' + esc(src.slice(i, j)) + "</span>";
        i = j;
        continue;
      }
      // Number
      if (/[0-9]/.test(src[i]) && (i === 0 || !/[A-Za-z0-9_$]/.test(src[i - 1]))) {
        let j = i;
        while (j < src.length && /[0-9._fFdDlL]/.test(src[j])) j++;
        out += '<span class="jn">' + esc(src.slice(i, j)) + "</span>";
        i = j;
        continue;
      }
      // Identifier / Keyword / Type
      if (/[A-Za-z_$]/.test(src[i])) {
        let j = i + 1;
        while (j < src.length && /[A-Za-z0-9_$]/.test(src[j])) j++;
        const word = src.slice(i, j);
        if (JAVA_KW.has(word)) out += '<span class="jk">' + esc(word) + "</span>";
        else if (JAVA_TYPES.has(word) || /^[A-Z][A-Za-z0-9_]*$/.test(word)) out += '<span class="jt">' + esc(word) + "</span>";
        else out += esc(word);
        i = j;
        continue;
      }
      out += esc(src[i]);
      i++;
    }
    return out || " ";
  }

  // ---------- PROGRESS STORAGE (reuses site localStorage pattern, non-destructive) ----------
  const PROG_KEY = "sem5_oop_kit_progress_v1";
  function loadProg() {
    try {
      const raw = localStorage.getItem(PROG_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return {
        completed: obj.completed || {},
        weak: obj.weak || {},
        mistakes: Array.isArray(obj.mistakes) ? obj.mistakes : [],
        bugsSolved: obj.bugsSolved || {}
      };
    } catch (_) {
      return { completed: {}, weak: {}, mistakes: [], bugsSolved: {} };
    }
  }
  function saveProg(p) {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(p)); } catch (_) {}
  }

  // ---------- FALLBACK & DATA ACCESS ----------
  function getData() {
    return window.OOP_TRACING_DATA || { topics: [], programs: [], bugs: [] };
  }

  // Original UML presets preserved 100%
  const UML_PRESETS = [
    {
      name: "BankAccount", parent: "", relation: "",
      fields: "- accountNo: String\n- balance: double\n+ bankName: String {static}",
      methods: "+ BankAccount(no: String, bal: double)\n+ deposit(amount: double): void\n+ getBalance(): double"
    },
    {
      name: "Laptop", parent: "Device", relation: "extends (IS-A △)",
      fields: "- ramGB: int\n# price: double",
      methods: "+ Laptop(price: double, ram: int)\n+ show(): void"
    },
    {
      name: "Employee", parent: "Payable", relation: "implements (┄▷)",
      fields: "- id: int\n- baseSalary: double",
      methods: "+ calculatePay(): double\n+ toString(): String"
    },
    {
      name: "Car", parent: "Engine", relation: "Composition (◆── HAS-A)",
      fields: "- model: String\n- engine: Engine",
      methods: "+ Car(model: String)\n+ startCar(): void"
    }
  ];

  // Original 12 Viva Boss Battle questions preserved 100%
  const VIVA_QS = [
    { phase:"Mid", q:"JVM, JRE আর JDK-এর ১ লাইনে পার্থক্য বলো।", a:"JDK = JRE + Compiler/Dev Tools; JRE = JVM + Core Libraries; JVM বাইটকোড (.class) রান করে।" },
    { phase:"Mid", q:"Constructor কি ওভাররাইড করা যায়? কেন?", a:"না, Constructor ইনহেরিট হয় না তাই ওভাররাইডও হয় না—শুধু একই ক্লাসে ওভারলোড করা যায়।" },
    { phase:"Mid", q:"this() আর super()-এর মূল পার্থক্য কী?", a:"this() একই ক্লাসের অন্য কনস্ট্রাক্টর কল করে; super() প্যারেন্ট ক্লাসের কনস্ট্রাক্টর কল করে (দুটোই ১ম লাইনে বসে)।" },
    { phase:"Mid", q:"Method Overloading বনাম Overriding — কোনটা Compile-time?", a:"Overloading = Compile-time (ভিন্ন প্যারামিটার); Overriding = Runtime Polymorphism (সাবক্লাসে হুবহু একই সিগনেচার)।" },
    { phase:"Mid", q:"Abstract Class আর Interface-এর ২টা বড় পার্থক্য?", a:"Abstract Class-এ constructor ও instance variable থাকে (একটাই extends); Interface-এ থাকে না এবং এক ক্লাস একাধিক Interface implements করতে পারে।" },
    { phase:"Mid", q:"String Immutable মানে কী?", a:"একবার String অবজেক্ট তৈরি হলে তার কনটেন্ট বদলানো যায় না—concat বা replace করলে নতুন String অবজেক্ট তৈরি হয়।" },
    { phase:"Final", q:"Checked আর Unchecked Exception-এর পার্থক্য কী?", a:"Checked (IOException, SQLException) কম্পাইল টাইমে try-catch/throws বাধ্যতামূলক; Unchecked (NullPointer, Arithmetic) রানটাইমে ঘটে।" },
    { phase:"Final", q:"final, finally আর finalize() — ৩টার কাজ কী?", a:"final = কনস্ট্যান্ট/ওভাররাইড বন্ধ; finally = try-catch-এর পর সবসময় চলে; finalize() = GC-র আগে কল হতো (deprecated)।" },
    { phase:"Final", q:"Thread extends করার চেয়ে Runnable implements করা ভালো কেন?", a:"Java-তে Multiple Inheritance নেই, তাই Runnable নিলে ক্লাসটি অন্য প্যারেন্ট ক্লাসকেও extends করতে পারে।" },
    { phase:"Final", q:"ArrayList আর HashMap-এর পার্থক্য কী?", a:"ArrayList ইনডেক্সড অর্ডারড লিস্ট (ডুপ্লিকেট রাখে); HashMap Key-Value জোড়া রাখে যেখানে Key ইউনিক এবং O(1) লুকআপ দেয়।" },
    { phase:"Final", q:"Statement বনাম PreparedStatement — কোনটা নিরাপদ?", a:"PreparedStatement নিরাপদ ও ফাস্ট, কারণ এটি প্রি-কম্পাইলড এবং '?' প্লেসহোল্ডার দিয়ে SQL Injection আটকায়।" },
    { phase:"Final", q:"executeQuery() আর executeUpdate() কখন কোনটা?", a:"SELECT কুয়েরির জন্য executeQuery() (ResultSet দেয়); INSERT/UPDATE/DELETE-এর জন্য executeUpdate() (affected rows int দেয়)।" }
  ];

  // ---------- UI STATE ----------
  let kitTab = "tracing"; // tracing | doctor | stepper | uml | viva
  // Tracing Studio state
  let trTopic = "all";
  let trLevel = "all";
  let trSource = "all";
  let trStatus = "all";
  let trProgId = "tr_pyq_device_laptop";
  let trStep = 0;
  let trMode = "trace"; // trace | exam
  let trMobPanel = "code"; // code | memory | output | table
  let trPlayTimer = null;
  let trSpeed = 1200; // ms
  let trExamDraft = "";
  let trExamResult = null; // { passed, expectedLines, studentLines }

  // Broken Code Doctor 2.0 state
  let bugIdx = 0;
  let foundBugs = {}; // { bugId: { lineNo: true } }
  let lastWrongLine = null;
  let showFullFix = false;

  // Stepper state (synced with TRACING_PROGRAMS)
  let stepProgIdx = 1; // defaults to String Pool & Array
  let stepCur = 0;

  // UML state
  let umlMode = "synced"; // synced | custom
  let umlIdx = 0;

  // Viva state
  let vivaIdx = 0, vivaScore = 0, vivaTimer = null, vivaSec = 10, vivaShown = false;

  function clearTimers() {
    if (vivaTimer) { clearInterval(vivaTimer); vivaTimer = null; }
    if (trPlayTimer) { clearInterval(trPlayTimer); trPlayTimer = null; }
  }

  function filteredPrograms() {
    const progs = getData().programs;
    const prog = loadProg();
    return progs.filter(function (p) {
      if (trTopic !== "all" && p.topic !== trTopic) return false;
      if (trLevel !== "all" && p.level !== trLevel) return false;
      if (trSource !== "all" && p.source !== trSource) return false;
      if (trStatus === "completed" && !prog.completed[p.id]) return false;
      if (trStatus === "weak" && !prog.weak[p.id]) return false;
      return true;
    });
  }

  function currentProgram() {
    const list = filteredPrograms();
    const all = getData().programs;
    let found = list.find(function (p) { return p.id === trProgId; });
    if (!found && list.length) { found = list[0]; trProgId = found.id; trStep = 0; trExamResult = null; }
    if (!found && all.length) { found = all[0]; }
    return found || null;
  }

  function renderHeapItem(txt) {
    const isPool = /^\[Pool\]/i.test(txt);
    const isHeap = /^\[Heap\]/i.test(txt);
    const clean = txt.replace(/^\[(Pool|Heap)\]\s*/i, "");
    const tag = isPool
      ? '<span class="olk-mem-tag is-pool">String Pool</span>'
      : isHeap
      ? '<span class="olk-mem-tag is-heap">Heap</span>'
      : '<span class="olk-mem-tag is-obj">Object</span>';
    return '<div class="olk-mem-item">' + tag + '<span>' + esc(clean) + '</span></div>';
  }

  // =========================================================================
  // 1. RENDER: JAVA CODE TRACING STUDIO
  // =========================================================================
  function renderTracingStudio() {
    const data = getData();
    const progState = loadProg();
    const list = filteredPrograms();
    const p = currentProgram();
    if (!p) return '<div class="card"><p class="mut">No tracing programs loaded.</p></div>';

    if (trStep >= p.steps.length) trStep = p.steps.length - 1;
    const st = p.steps[trStep];
    const isExam = trMode === "exam";
    const hideAnswers = isExam && !trExamResult;
    const completedCount = Object.keys(progState.completed).length;
    const weakCount = Object.keys(progState.weak).length;

    const filterBar = `
      <div class="olk-filter-bar">
        <select id="trTopicSel" class="hw-input olk-sel" aria-label="Filter by topic">
          <option value="all">All Topics (${data.programs.length})</option>
          ${data.topics.map(t => `<option value="${t.id}" ${trTopic===t.id?"selected":""}>${esc(t.label)}</option>`).join("")}
        </select>
        <select id="trLevelSel" class="hw-input olk-sel" aria-label="Filter by difficulty">
          <option value="all" ${trLevel==="all"?"selected":""}>All Levels</option>
          <option value="Easy" ${trLevel==="Easy"?"selected":""}>Easy</option>
          <option value="Exam" ${trLevel==="Exam"?"selected":""}>Exam</option>
          <option value="Challenge" ${trLevel==="Challenge"?"selected":""}>Challenge</option>
        </select>
        <select id="trSourceSel" class="hw-input olk-sel" aria-label="Filter by source">
          <option value="all" ${trSource==="all"?"selected":""}>All Sources</option>
          <option value="LU PYQ" ${trSource==="LU PYQ"?"selected":""}>LU PYQ Only</option>
          <option value="Course Practice" ${trSource==="Course Practice"?"selected":""}>Course Practice</option>
        </select>
        <select id="trStatusSel" class="hw-input olk-sel" aria-label="Filter by progress">
          <option value="all" ${trStatus==="all"?"selected":""}>All (${completedCount} Done · ${weakCount} Weak)</option>
          <option value="completed" ${trStatus==="completed"?"selected":""}>Completed (${completedCount})</option>
          <option value="weak" ${trStatus==="weak"?"selected":""}>Weak / Retry (${weakCount})</option>
        </select>
      </div>`;

    const progPicker = list.length ? `
      <div class="olk-prog-row">
        <select id="trProgSel" class="hw-input olk-prog-sel" aria-label="Select Java program">
          ${list.map(x => {
            const mark = progState.completed[x.id] ? "✓ " : progState.weak[x.id] ? "! " : "";
            return `<option value="${x.id}" ${x.id===p.id?"selected":""}>${mark}[${x.source} · ${x.level}] ${esc(x.title)}</option>`;
          }).join("")}
        </select>
        <div class="olk-mode-seg" role="group" aria-label="Workspace mode">
          <button type="button" class="olk-seg-btn ${!isExam?"is-on":""}" data-trmode="trace">Trace Mode</button>
          <button type="button" class="olk-seg-btn ${isExam?"is-on":""}" data-trmode="exam">Exam Practice</button>
        </div>
      </div>` : `<div class="olk-empty-msg">এই ফিল্টারে কোনো প্রোগ্রাম নেই — ফিল্টার Reset করো।</div>`;

    // Left panel: unified dark editor
    const editorHTML = `
      <div class="olk-editor-shell">
        <div class="olk-editor-head">
          <div class="olk-editor-title">
            <span class="badge ${p.source==="LU PYQ"?"b-final":"b-mid"}">${esc(p.source)}</span>
            <span class="badge b-done">${esc(p.level)}</span>
            <span class="olk-verified-tag">Precomputed trace · Verified on ${esc(p.javaVersion)}</span>
          </div>
          <div class="olk-editor-actions">
            ${p.input ? `<span class="olk-stdin-pill" title="Program input">stdin: <code>${esc(p.input.replace(/\n/g," ↵ "))}</code></span>` : ""}
            <button type="button" class="olk-mini-btn" id="trCopyCode">Copy</button>
            <button type="button" class="olk-mini-btn" id="trSyncUml">UML →</button>
          </div>
        </div>
        <div class="olk-editor" role="region" aria-label="Java source code">
          ${p.code.map((ln, idx) => {
            const lineNo = idx + 1;
            const active = !hideAnswers && st.line === lineNo;
            return `<div class="olk-code-line ${active ? "is-active" : ""}">
              <span class="olk-gutter">${active ? "▶" : ""}</span>
              <span class="olk-lno">${lineNo}</span>
              <code class="olk-src">${highlightJava(ln)}</code>
            </div>`;
          }).join("")}
        </div>
      </div>`;

    // Right panel: either Memory/Stack/Output (Trace Mode) OR Exam Practice Answer Box
    let rightPanel = "";
    if (isExam) {
      rightPanel = `
        <div class="olk-exam-panel">
          <div class="olk-mem-box">
            <strong>Exam Practice Mode — আগে নিজে আউটপুট লেখো</strong>
            <p class="small mut" style="margin:.3rem 0 .6rem">${esc(p.summary)} (সাবমিট না করা পর্যন্ত আউটপুট ও ব্যাখ্যা লুকানো থাকবে।)</p>
            <label class="small" style="display:block;font-weight:600;margin-bottom:.3rem" for="trExamInput">Exact Console Output (প্রতি লাইন আলাদা করে লেখো):</label>
            <textarea id="trExamInput" class="olk-exam-textarea" rows="5" placeholder="Example:&#10;Line 1 output&#10;Line 2 output">${esc(trExamDraft)}</textarea>
            <div class="row mt" style="gap:.45rem;flex-wrap:wrap">
              <button type="button" class="btn-p" id="trExamSubmit">Submit Answer</button>
              <button type="button" class="btn-outline" id="trExamRetry">Clear / Retry</button>
              ${trExamResult ? `<button type="button" class="btn-outline" id="trJumpTrace">Step Through Trace ▶</button>` : ""}
            </div>
          </div>
          ${trExamResult ? renderExamFeedback(p, trExamResult) : ""}
        </div>`;
    } else {
      rightPanel = `
        <div class="olk-inspector">
          <div class="olk-mem-box">
            <div class="olk-box-h"><strong>Call Stack</strong><span class="small mut">${st.frames.length} frame${st.frames.length>1?"s":""}</span></div>
            <div class="olk-stack-list">
              ${st.frames.slice().reverse().map((fr, idx) => `<div class="olk-stack-frame ${idx===0?"is-top":""}">${idx===0?"▶ ":""}${esc(fr)}</div>`).join("")}
            </div>
          </div>
          <div class="olk-mem-box">
            <div class="olk-box-h"><strong>Variable Watch</strong><span class="small mut">Active scope</span></div>
            ${st.vars.length ? st.vars.map(v => `<div class="olk-mem-item is-var"><code>${esc(v)}</code></div>`).join("") : '<div class="small mut" style="margin-top:.3rem">(No local variables yet)</div>'}
          </div>
          <div class="olk-mem-box">
            <div class="olk-box-h"><strong>Heap &amp; String Pool</strong><span class="small mut">Objects &amp; refs</span></div>
            ${st.heap.length ? st.heap.map(renderHeapItem).join("") : '<div class="small mut" style="margin-top:.3rem">(Heap empty)</div>'}
          </div>
          <div class="olk-mem-box olk-console-box">
            <div class="olk-box-h"><strong>Console Output</strong><span class="small mut">stdout</span></div>
            <pre class="olk-console-pre">${esc(st.out || "(empty)")}</pre>
          </div>
        </div>`;
    }

    // Bottom: step explanation + stepper controls + full execution trace table (in Trace Mode)
    const bottomPanel = hideAnswers ? "" : `
      <div class="olk-step-controls">
        <div class="olk-ctrl-btns">
          <button type="button" class="btn-outline" id="trRst" title="Reset to step 1">⟲ Reset</button>
          <button type="button" class="btn-outline" id="trPrev" ${trStep===0?"disabled":""}>◀ Prev</button>
          <button type="button" class="btn-p" id="trPlay">${trPlayTimer ? "❚❚ Pause" : "▶ Play"}</button>
          <button type="button" class="btn-p" id="trNext" ${trStep>=p.steps.length-1?"disabled":""}>Next ▶</button>
          <select id="trSpeedSel" class="hw-input olk-speed-sel" aria-label="Playback speed">
            <option value="2000" ${trSpeed===2000?"selected":""}>0.5x</option>
            <option value="1200" ${trSpeed===1200?"selected":""}>1x</option>
            <option value="650" ${trSpeed===650?"selected":""}>2x</option>
          </select>
        </div>
        <div class="olk-scrubber">
          <span class="small mut">Step <strong>${trStep+1}</strong>/${p.steps.length} · Line <strong>${st.line}</strong></span>
          <input type="range" id="trSlider" min="0" max="${p.steps.length-1}" value="${trStep}" aria-label="Jump to execution step">
        </div>
      </div>

      <div class="olk-explain-card">
        <div class="olk-explain-top">
          <strong>ধাপ ${trStep+1} (Line ${st.line}):</strong>
          ${st.errType ? `<span class="badge b-final">${esc(st.errType)}</span>` : `<span class="badge b-mid">${esc(st.call !== "—" ? st.call : "Execution")}</span>`}
        </div>
        <p class="olk-explain-why">${esc(st.why)}</p>
        <div class="olk-explain-grid">
          <div><span class="olk-ek">আগে → পরে:</span> <code>${esc(st.before)}</code> → <code>${esc(st.after)}</code></div>
          <div><span class="olk-ek">পরের ধাপ:</span> ${esc(st.next)}</div>
        </div>
      </div>

      <details class="olk-trace-details mt">
        <summary>Execution Trace Table দেখো (${p.steps.length} ধাপ — ক্লিক করে যেকোনো ধাপে যাও)</summary>
        <div class="scrollx">
          <table class="blog-table olk-trace-table">
            <thead><tr><th>Step</th><th>Line</th><th>Changed State</th><th>Output</th><th>Reason (বাংলা)</th></tr></thead>
            <tbody>
              ${p.steps.map((row, idx) => `
                <tr class="olk-tr-row ${idx===trStep?"is-cur":""}" data-jumpstep="${idx}" tabindex="0">
                  <td><strong>${idx+1}</strong></td>
                  <td>L${row.line}</td>
                  <td><code>${esc(row.after)}</code></td>
                  <td><code>${esc((row.out||"—").split("\n").slice(-1)[0])}</code></td>
                  <td>${esc(row.why)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </details>`;

    return `
      <div class="card olk-studio-card">
        ${filterBar}
        ${progPicker}
        <div class="olk-mob-bar">
          <span class="olk-mob-line">Line ${st.line}: <code>${esc((p.code[st.line-1]||"").trim())}</code></span>
          <div class="olk-mob-tabs">
            <button type="button" class="${trMobPanel==="code"?"is-on":""}" data-mobp="code">Code</button>
            <button type="button" class="${trMobPanel==="memory"?"is-on":""}" data-mobp="memory">${isExam?"Answer":"Memory"}</button>
          </div>
        </div>
        <div class="olk-studio-grid mt" data-mob="${trMobPanel}">
          <div class="olk-col-left">${editorHTML}</div>
          <div class="olk-col-right">${rightPanel}</div>
        </div>
        ${bottomPanel}
      </div>`;
  }

  function renderExamFeedback(p, res) {
    const maxLen = Math.max(res.expectedLines.length, res.studentLines.length);
    let rows = "";
    for (let i = 0; i < maxLen; i++) {
      const exp = res.expectedLines[i] ?? "(missing)";
      const stu = res.studentLines[i] ?? "(missing)";
      const ok = exp === stu;
      rows += `<tr class="${ok?"olk-cmp-ok":"olk-cmp-bad"}"><td>${i+1}</td><td><code>${esc(stu)}</code></td><td><code>${esc(exp)}</code></td><td>${ok?"✓ Match":"✗ Diff"}</td></tr>`;
    }
    return `
      <div class="olk-feedback-box ${res.passed?"is-pass":"is-fail"} mt">
        <strong>${res.passed ? "একদম নিখুঁত! সব লাইন হুবহু মিলেছে।" : "কিছু লাইনে গড়মিল আছে — নিচে লাইন-বাই-লাইন তুলনা দেখো:"}</strong>
        <div class="scrollx mt">
          <table class="blog-table">
            <thead><tr><th>Line</th><th>Your Output</th><th>Expected (OpenJDK 17)</th><th>Status</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        <div class="olk-dual-exp mt">
          <div><strong>বাংলা ব্যাখ্যা:</strong> <p style="margin:.25rem 0 0">${esc(p.bengaliExplanation)}</p></div>
          <div><strong>Exam-Ready English:</strong> <p style="margin:.25rem 0 0">${esc(p.englishExplanation)}</p></div>
        </div>
      </div>`;
  }

  // =========================================================================
  // 2. RENDER: BROKEN CODE DOCTOR 2.0 (Unified Editor + Multi-Bug Diagnosis)
  // =========================================================================
  function renderDoctor() {
    const bugs = getData().bugs;
    if (!bugs.length) return '<div class="card"><p class="mut">No bug labs found.</p></div>';
    const b = bugs[bugIdx % bugs.length];
    const bugLineNums = Object.keys(b.bugLines).map(Number);
    const foundMap = foundBugs[b.id] || {};
    const foundCount = bugLineNums.filter(n => !!foundMap[n]).length;
    const allFound = foundCount === bugLineNums.length || showFullFix;

    return `
      <div class="card olk-studio-card">
        <div class="olk-doc-top">
          <div>
            <span class="badge ${b.phase==="Mid"?"b-mid":"b-final"}">${esc(b.phase)} Lab</span>
            <span class="badge b-done">${esc(b.errorKind)}</span>
            <strong style="margin-left:.35rem">Case ${bugIdx+1}/${bugs.length}: ${esc(b.title)}</strong>
          </div>
          <div class="row" style="gap:.35rem">
            <span class="olk-bug-meter ${allFound?"is-done":""}">Bugs Found: ${foundCount}/${bugLineNums.length}</span>
            <button type="button" class="btn-outline" id="okBugPrev">◀ Prev</button>
            <button type="button" class="btn-outline" id="okBugNext">Next ▶</button>
          </div>
        </div>

        <p class="small mut" style="margin:.45rem 0 .6rem">
          নিচের এডিটরে <strong>ভুল লাইনগুলোর ওপর ক্লিক করো</strong> (${bugLineNums.length > 1 ? `এই প্রোগ্রামে মোট ${bugLineNums.length}টি বাগ আছে` : "১টি মূল বাগ আছে"})।
        </p>

        <div class="olk-doc-meta">
          ${b.input ? `<div><strong>Input:</strong> <code>${esc(b.input.replace(/\n/g," ↵ "))}</code></div>` : ""}
          <div><strong>Observed Output / Error:</strong> <code class="olk-err-txt">${esc(b.observedOutput)}</code></div>
          <div><strong>Expected Output:</strong> <code class="olk-ok-txt">${esc(b.expectedOutput)}</code></div>
        </div>

        <div class="olk-editor-shell mt">
          <div class="olk-editor-head">
            <span class="small" style="color:#94a3b8;font-weight:600">Broken Java Program (Click suspicious lines)</span>
            <div class="olk-editor-actions">
              <button type="button" class="olk-mini-btn" id="okShowAllFix">${showFullFix ? "Hide Solution" : "Reveal Fix"}</button>
              ${b.linkedTraceId ? `<button type="button" class="olk-mini-btn" id="okDoctorTrace">Trace Concept ▶</button>` : ""}
            </div>
          </div>
          <div class="olk-editor">
            ${b.brokenCode.map((ln, idx) => {
              const lineNo = idx + 1;
              const isBugFound = !!foundMap[lineNo] || (showFullFix && !!b.bugLines[lineNo]);
              const isWrongClick = lastWrongLine === lineNo;
              return `<button type="button" class="olk-code-line olk-click-line ${isBugFound?"is-bug-found":""} ${isWrongClick?"is-wrong-click":""}" data-docline="${lineNo}">
                <span class="olk-gutter">${isBugFound ? "✓" : isWrongClick ? "×" : ""}</span>
                <span class="olk-lno">${lineNo}</span>
                <code class="olk-src">${highlightJava(ln)}</code>
              </button>`;
            }).join("")}
          </div>
        </div>

        ${lastWrongLine && !b.bugLines[lastWrongLine] ? `<div class="olk-inline-warn mt">Line ${lastWrongLine} ঠিক আছে — আরেকটা লাইন ভালো করে খেয়াল করো!</div>` : ""}

        ${bugLineNums.filter(n => foundMap[n] || showFullFix).map(n => `
          <div class="olk-diag-item mt">
            <strong>Bug Caught (Line ${n}):</strong> ${esc(b.bugLines[n])}
          </div>`).join("")}

        ${allFound ? `
          <div class="olk-fix-panel mt">
            <div><strong>Root Cause:</strong> ${esc(b.rootCause)}</div>
            <div class="olk-editor-shell mt">
              <div class="olk-editor-head"><span class="small" style="color:#86efac;font-weight:700">Corrected Code (Verified on OpenJDK 17)</span></div>
              <div class="olk-editor">
                ${b.fixedCode.map((ln, idx) => `<div class="olk-code-line"><span class="olk-gutter"></span><span class="olk-lno">${idx+1}</span><code class="olk-src">${highlightJava(ln)}</code></div>`).join("")}
              </div>
            </div>
            <p class="small" style="margin:.55rem 0 0"><strong>কেন ফিক্সটা কাজ করে:</strong> ${esc(b.whyFixWorks)}</p>
            <p class="small mut" style="margin:.35rem 0 0">${esc(b.tip)}</p>
          </div>` : ""}
      </div>`;
  }

  // =========================================================================
  // 3. RENDER: STACK / HEAP LIVE MEMORY STEPPER (Synced with Tracing Programs)
  // =========================================================================
  function renderStepper() {
    const progs = getData().programs;
    if (!progs.length) return "";
    const p = progs[stepProgIdx % progs.length];
    if (stepCur >= p.steps.length) stepCur = p.steps.length - 1;
    const st = p.steps[stepCur];

    return `
      <div class="card olk-studio-card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.45rem">
          <select id="okTraceSel" class="hw-input olk-prog-sel" aria-label="Select memory trace">
            ${progs.map((t, i) => `<option value="${i}" ${i===stepProgIdx?"selected":""}>${i+1}. ${esc(t.title)}</option>`).join("")}
          </select>
          <div class="row" style="gap:.35rem">
            <button type="button" class="btn-outline" id="okStPrev" ${stepCur===0?"disabled":""}>◀ Prev</button>
            <button type="button" class="btn-p" id="okStNext" ${stepCur>=p.steps.length-1?"disabled":""}>Next Line ▶</button>
            <button type="button" class="btn-outline" id="okStRst">Reset</button>
          </div>
        </div>
        <div class="olk-step-grid mt">
          <div>
            <div class="olk-editor-shell">
              <div class="olk-editor-head"><span class="small" style="color:#94a3b8">Step ${stepCur+1}/${p.steps.length} · Line ${st.line}</span></div>
              <div class="olk-editor">
                ${p.code.map((ln, idx) => {
                  const active = (idx + 1) === st.line;
                  return `<div class="olk-code-line ${active?"is-active":""}"><span class="olk-gutter">${active?"▶":""}</span><span class="olk-lno">${idx+1}</span><code class="olk-src">${highlightJava(ln)}</code></div>`;
                }).join("")}
              </div>
            </div>
            <p class="olk-explain-why mt">${esc(st.why)}</p>
          </div>
          <div class="olk-mem-col">
            <div class="olk-mem-box">
              <strong>Call Stack Frames</strong>
              ${st.frames.slice().reverse().map((f, idx) => `<div class="olk-stack-frame ${idx===0?"is-top":""}">${idx===0?"▶ ":""}${esc(f)}</div>`).join("")}
            </div>
            <div class="olk-mem-box">
              <strong>Stack Variables &amp; References</strong>
              ${st.vars.length ? st.vars.map(x => `<div class="olk-mem-item is-var"><code>${esc(x)}</code></div>`).join("") : '<div class="small mut">(empty)</div>'}
            </div>
            <div class="olk-mem-box">
              <strong>Heap &amp; String Pool</strong>
              ${st.heap.length ? st.heap.map(renderHeapItem).join("") : '<div class="small mut">(empty)</div>'}
            </div>
            <div class="olk-mem-box olk-console-box">
              <strong>Console Output</strong>
              <pre class="olk-console-pre">${esc(st.out || "(empty)")}</pre>
            </div>
          </div>
        </div>
      </div>`;
  }

  // =========================================================================
  // 4. RENDER: VISUAL UML CARD (Synced with Tracing Programs + Editable Presets)
  // =========================================================================
  function buildUmlCard(name, parent, relation, fieldsText, methodsText) {
    const fields = fieldsText.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    const methods = methodsText.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
    const javaFields = fields.map(f => {
      const vis = f.startsWith("+") ? "public" : f.startsWith("#") ? "protected" : f.startsWith("~") ? "" : "private";
      const isStat = /\{static\}/i.test(f) ? " static" : "";
      const clean = f.replace(/^[+\-#~]\s*/, "").replace(/\{static\}/ig, "").trim();
      const parts = clean.split(":");
      const fname = (parts[0] || "field").trim(), ftype = (parts[1] || "String").trim();
      return `    ${vis ? vis + " " : ""}${isStat ? "static " : ""}${ftype} ${fname};`;
    }).join("\n");
    const javaMethods = methods.map(m => {
      const vis = m.startsWith("-") ? "private" : m.startsWith("#") ? "protected" : m.startsWith("~") ? "" : "public";
      const isStat = /\{static\}/i.test(m) ? "static " : "";
      const clean = m.replace(/^[+\-#~]\s*/, "").replace(/\{static\}/ig, "").trim();
      const idx = clean.lastIndexOf(":");
      if (idx === -1) return `    ${vis ? vis + " " : ""}${clean} { }`;
      const sig = clean.slice(0, idx).trim(), ret = clean.slice(idx + 1).trim();
      return `    ${vis ? vis + " " : ""}${isStat}${ret} ${sig} { /* ... */ }`;
    }).join("\n");
    const ext = parent ? (relation.includes("implements") ? ` implements ${parent}` : relation.includes("extends") ? ` extends ${parent}` : "") : "";
    const javaCode = `public class ${name || "MyClass"}${ext} {\n${javaFields}\n\n${javaMethods}\n}`;

    return {
      umlHTML: `<div class="olk-uml-wrap">
        ${parent ? `<div class="olk-uml-parent"><strong>${esc(parent)}</strong><span class="small mut">${esc(relation)}</span></div><div class="olk-uml-arrow">▲</div>` : ""}
        <div class="olk-uml-box">
          <div class="olk-uml-head">${esc(name || "MyClass")}</div>
          <div class="olk-uml-sec">${fields.map(f => `<div><code>${esc(f)}</code></div>`).join("") || "<div class='mut small'>(no fields)</div>"}</div>
          <div class="olk-uml-sec">${methods.map(m => `<div><code>${esc(m)}</code></div>`).join("") || "<div class='mut small'>(no methods)</div>"}</div>
        </div>
      </div>`,
      javaCode
    };
  }

  function renderUml() {
    const p = currentProgram();
    const preset = UML_PRESETS[umlIdx];
    const built = buildUmlCard(preset.name, preset.parent, preset.relation, preset.fields, preset.methods);

    return `
      <div class="card olk-studio-card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem;margin-bottom:.75rem">
          <div class="olk-mode-seg">
            <button type="button" class="olk-seg-btn ${umlMode==="synced"?"is-on":""}" data-umlmode="synced">Synced with Tracing Program</button>
            <button type="button" class="olk-seg-btn ${umlMode==="custom"?"is-on":""}" data-umlmode="custom">Interactive UML Builder</button>
          </div>
          ${umlMode === "synced" && p ? `<span class="small mut">Program: <strong>${esc(p.title)}</strong></span>` : ""}
        </div>

        ${umlMode === "synced" && p ? `
          <div class="olk-uml-synced-grid">
            ${(p.uml || []).map(u => buildUmlCard(u.name, u.parent, u.relation, (u.fields||[]).join("\n"), (u.methods||[]).join("\n")).umlHTML).join("")}
          </div>
          <p class="small mut mt"><code>+</code> public · <code>-</code> private · <code>#</code> protected · <code>~</code> package-private (default)</p>
        ` : `
          <div class="row" style="gap:.4rem;flex-wrap:wrap;margin-bottom:.75rem">
            ${UML_PRESETS.map((x, i) => `<button type="button" class="${i===umlIdx?"btn-p":"btn-outline"}" data-uml="${i}">${esc(x.name)}</button>`).join("")}
          </div>
          <div class="olk-step-grid">
            <div class="olk-uml-form">
              <label class="small">Class Name<input type="text" id="okUmlName" value="${esc(preset.name)}"></label>
              <label class="small">Parent / Related Class (optional)<input type="text" id="okUmlParent" value="${esc(preset.parent)}"></label>
              <label class="small">Fields (<code>-</code> private, <code>+</code> public, <code>#</code> protected)<textarea id="okUmlFields" rows="3">${esc(preset.fields)}</textarea></label>
              <label class="small">Methods<textarea id="okUmlMethods" rows="3">${esc(preset.methods)}</textarea></label>
            </div>
            <div>
              <div id="okUmlDiagram">${built.umlHTML}</div>
              <pre id="okUmlCode" class="olk-java-out mt">${esc(built.javaCode)}</pre>
            </div>
          </div>
        `}
      </div>`;
  }

  // =========================================================================
  // 5. RENDER: LAB VIVA BOSS BATTLE (Preserved 100%)
  // =========================================================================
  function renderViva() {
    const v = VIVA_QS[vivaIdx];
    return `
      <div class="card olk-studio-card">
        <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem">
          <div><span class="badge ${v.phase==="Mid"?"b-mid":"b-final"}">${v.phase} Viva</span> <strong>Question ${vivaIdx+1}/${VIVA_QS.length}</strong></div>
          <div class="row" style="gap:.5rem;align-items:center">
            <span class="badge b-done">Score: ${vivaScore}/${VIVA_QS.length}</span>
            <span id="okVivaTimer" class="badge b-final">${vivaSec}s</span>
          </div>
        </div>
        <h3 style="margin:.8rem 0 .5rem;font-size:1.1rem">"${esc(v.q)}"</h3>
        ${vivaShown
          ? `<div class="olk-viva-ans"><strong>Smart 10-Sec Answer:</strong><p style="margin:.35rem 0 0">${esc(v.a)}</p></div>
             <div class="row mt" style="gap:.45rem;flex-wrap:wrap">
              <button type="button" class="btn-p" id="okVivaWin">পারছি (+1 Point) →</button>
              <button type="button" class="btn-outline" id="okVivaNext">পরের প্রশ্ন →</button>
             </div>`
          : `<div class="row mt" style="gap:.45rem;flex-wrap:wrap">
              <button type="button" class="btn-p" id="okVivaReveal">উত্তর দেখো (Reveal Answer)</button>
              <button type="button" class="btn-outline" id="okVivaTimerBtn">10s Timer চালু করো</button>
             </div>`}
      </div>`;
  }

  // =========================================================================
  // PUBLIC MOUNT & EVENT BINDINGS
  // =========================================================================
  window.oopLabKitHTML = function () {
    const tabs = [
      ["tracing", "Tracing Studio"],
      ["doctor", "Broken Code Doctor"],
      ["stepper", "Stack/Heap Stepper"],
      ["uml", "Visual UML Card"],
      ["viva", "Viva Boss Battle"]
    ];
    let inner = "";
    if (kitTab === "tracing") inner = renderTracingStudio();
    else if (kitTab === "doctor") inner = renderDoctor();
    else if (kitTab === "stepper") inner = renderStepper();
    else if (kitTab === "uml") inner = renderUml();
    else inner = renderViva();

    return `<div class="olk-wrap">
      <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem;margin-bottom:.5rem">
        <div>
          <h2 style="margin:0">Object-Oriented Programming Lab Interactive Kit (CSE-3112)</h2>
          <p class="small mut" style="margin:.15rem 0 0">LU CSE-66 সিলেবাস ও প্রিভিয়াস কোশ্চেন-ভিত্তিক Java Tracing Studio, Multi-Bug ডিবাগার, মেমোরি স্টেপার ও UML।</p>
        </div>
      </div>
      <div class="hub-subbar" role="tablist">
        ${tabs.map(([id, lbl]) => `<button type="button" role="tab" aria-selected="${kitTab===id}" class="hub-tab ${kitTab===id?"active":""}" data-olktab="${id}">${lbl}</button>`).join("")}
      </div>
      <div id="olkBody">${inner}</div>
    </div>`;
  };

  window.bindOopLabKit = function () {
    clearTimers();
    const root = document.querySelector(".olk-wrap");
    if (!root) return;

    function rerender() {
      const host = document.getElementById("courseBody");
      if (host) { host.innerHTML = window.oopLabKitHTML(); window.bindOopLabKit(); }
    }

    root.querySelectorAll("[data-olktab]").forEach(function (b) {
      b.onclick = function () {
        kitTab = b.dataset.olktab;
        vivaShown = false; vivaSec = 10;
        lastWrongLine = null;
        rerender();
      };
    });

    // --- TRACING STUDIO BINDINGS ---
    if (kitTab === "tracing") {
      const p = currentProgram();
      const tSel = root.querySelector("#trTopicSel");
      const lSel = root.querySelector("#trLevelSel");
      const sSel = root.querySelector("#trSourceSel");
      const stSel = root.querySelector("#trStatusSel");
      const pSel = root.querySelector("#trProgSel");
      if (tSel) tSel.onchange = function () { trTopic = tSel.value; trStep = 0; trExamResult = null; rerender(); };
      if (lSel) lSel.onchange = function () { trLevel = lSel.value; trStep = 0; trExamResult = null; rerender(); };
      if (sSel) sSel.onchange = function () { trSource = sSel.value; trStep = 0; trExamResult = null; rerender(); };
      if (stSel) stSel.onchange = function () { trStatus = stSel.value; trStep = 0; trExamResult = null; rerender(); };
      if (pSel) pSel.onchange = function () { trProgId = pSel.value; trStep = 0; trExamResult = null; trExamDraft = ""; rerender(); };

      root.querySelectorAll("[data-trmode]").forEach(function (btn) {
        btn.onclick = function () { trMode = btn.dataset.trmode; rerender(); };
      });
      root.querySelectorAll("[data-mobp]").forEach(function (btn) {
        btn.onclick = function () { trMobPanel = btn.dataset.mobp; rerender(); };
      });

      const copyBtn = root.querySelector("#trCopyCode");
      if (copyBtn && p) copyBtn.onclick = function () {
        if (navigator.clipboard) navigator.clipboard.writeText(p.code.join("\n")).catch(function () {});
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = "Copy"; }, 1200);
      };
      const syncUmlBtn = root.querySelector("#trSyncUml");
      if (syncUmlBtn) syncUmlBtn.onclick = function () { kitTab = "uml"; umlMode = "synced"; rerender(); };

      const prevBtn = root.querySelector("#trPrev");
      const nextBtn = root.querySelector("#trNext");
      const rstBtn = root.querySelector("#trRst");
      const playBtn = root.querySelector("#trPlay");
      const spdSel = root.querySelector("#trSpeedSel");
      const slider = root.querySelector("#trSlider");

      if (prevBtn) prevBtn.onclick = function () { if (trStep > 0) { trStep--; rerender(); } };
      if (nextBtn && p) nextBtn.onclick = function () {
        if (trStep < p.steps.length - 1) {
          trStep++;
          if (trStep === p.steps.length - 1) {
            const pr = loadProg(); pr.completed[p.id] = true; saveProg(pr);
          }
          rerender();
        }
      };
      if (rstBtn) rstBtn.onclick = function () { trStep = 0; rerender(); };
      if (spdSel) spdSel.onchange = function () { trSpeed = parseInt(spdSel.value, 10) || 1200; };
      if (slider) slider.oninput = function () { trStep = parseInt(slider.value, 10) || 0; rerender(); };
      if (playBtn && p) playBtn.onclick = function () {
        if (trPlayTimer) { clearInterval(trPlayTimer); trPlayTimer = null; rerender(); return; }
        if (trStep >= p.steps.length - 1) trStep = 0;
        trPlayTimer = setInterval(function () {
          if (trStep < p.steps.length - 1) { trStep++; rerender(); }
          else { clearInterval(trPlayTimer); trPlayTimer = null; rerender(); }
        }, trSpeed);
        playBtn.textContent = "❚❚ Pause";
      };

      root.querySelectorAll("[data-jumpstep]").forEach(function (row) {
        const go = function () { trStep = parseInt(row.dataset.jumpstep, 10) || 0; rerender(); };
        row.onclick = go;
        row.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } };
      });

      // Exam Practice Mode bindings
      const examBox = root.querySelector("#trExamInput");
      if (examBox) examBox.oninput = function () { trExamDraft = examBox.value; };
      const submitBtn = root.querySelector("#trExamSubmit");
      if (submitBtn && p) submitBtn.onclick = function () {
        const stuLines = (trExamDraft || "").replace(/\r\n/g, "\n").trim().split("\n").map(s => s.trim()).filter(Boolean);
        const expLines = p.expectedOutput.replace(/\r\n/g, "\n").trim().split("\n").map(s => s.trim());
        const passed = stuLines.length === expLines.length && expLines.every((l, i) => l === stuLines[i]);
        trExamResult = { passed: passed, expectedLines: expLines, studentLines: stuLines };
        const pr = loadProg();
        if (passed) {
          pr.completed[p.id] = true;
          delete pr.weak[p.id];
        } else {
          pr.weak[p.id] = true;
          pr.mistakes.unshift({ id: p.id, title: p.title, at: Date.now() });
          pr.mistakes = pr.mistakes.slice(0, 25);
        }
        saveProg(pr);
        rerender();
      };
      const retryBtn = root.querySelector("#trExamRetry");
      if (retryBtn) retryBtn.onclick = function () { trExamDraft = ""; trExamResult = null; rerender(); };
      const jumpTraceBtn = root.querySelector("#trJumpTrace");
      if (jumpTraceBtn) jumpTraceBtn.onclick = function () { trMode = "trace"; trStep = 0; rerender(); };
    }

    // --- BROKEN CODE DOCTOR 2.0 BINDINGS ---
    if (kitTab === "doctor") {
      const bugs = getData().bugs;
      const b = bugs[bugIdx % bugs.length];
      root.querySelectorAll("[data-docline]").forEach(function (btn) {
        btn.onclick = function () {
          const lineNo = parseInt(btn.dataset.docline, 10);
          if (b.bugLines[lineNo]) {
            if (!foundBugs[b.id]) foundBugs[b.id] = {};
            foundBugs[b.id][lineNo] = true;
            lastWrongLine = null;
            const totalBugs = Object.keys(b.bugLines).length;
            if (Object.keys(foundBugs[b.id]).length === totalBugs) {
              const pr = loadProg(); pr.bugsSolved[b.id] = true; saveProg(pr);
            }
          } else {
            lastWrongLine = lineNo;
          }
          rerender();
        };
      });
      const bp = root.querySelector("#okBugPrev"), bn = root.querySelector("#okBugNext");
      if (bp) bp.onclick = function () { bugIdx = (bugIdx - 1 + bugs.length) % bugs.length; lastWrongLine = null; showFullFix = false; rerender(); };
      if (bn) bn.onclick = function () { bugIdx = (bugIdx + 1) % bugs.length; lastWrongLine = null; showFullFix = false; rerender(); };
      const revealBtn = root.querySelector("#okShowAllFix");
      if (revealBtn) revealBtn.onclick = function () { showFullFix = !showFullFix; rerender(); };
      const traceBtn = root.querySelector("#okDoctorTrace");
      if (traceBtn && b.linkedTraceId) traceBtn.onclick = function () {
        trProgId = b.linkedTraceId; trTopic = "all"; trLevel = "all"; trSource = "all"; trStatus = "all";
        trMode = "trace"; trStep = 0; kitTab = "tracing"; rerender();
      };
    }

    // --- STACK/HEAP STEPPER BINDINGS ---
    if (kitTab === "stepper") {
      const progs = getData().programs;
      const sel = root.querySelector("#okTraceSel");
      if (sel) sel.onchange = function () { stepProgIdx = parseInt(sel.value, 10) || 0; stepCur = 0; rerender(); };
      const sp = root.querySelector("#okStPrev"), sn = root.querySelector("#okStNext"), sr = root.querySelector("#okStRst");
      if (sp) sp.onclick = function () { if (stepCur > 0) { stepCur--; rerender(); } };
      if (sn) sn.onclick = function () { if (stepCur < progs[stepProgIdx].steps.length - 1) { stepCur++; rerender(); } };
      if (sr) sr.onclick = function () { stepCur = 0; rerender(); };
    }

    // --- VISUAL UML BINDINGS ---
    if (kitTab === "uml") {
      root.querySelectorAll("[data-umlmode]").forEach(function (btn) {
        btn.onclick = function () { umlMode = btn.dataset.umlmode; rerender(); };
      });
      root.querySelectorAll("[data-uml]").forEach(function (b) {
        b.onclick = function () { umlIdx = parseInt(b.dataset.uml, 10) || 0; rerender(); };
      });
      const nI = root.querySelector("#okUmlName"), pI = root.querySelector("#okUmlParent"), fI = root.querySelector("#okUmlFields"), mI = root.querySelector("#okUmlMethods");
      function updateUml() {
        const rel = (UML_PRESETS[umlIdx] && UML_PRESETS[umlIdx].relation) || "extends (IS-A △)";
        const built = buildUmlCard(nI.value.trim(), pI.value.trim(), rel, fI.value, mI.value);
        root.querySelector("#okUmlDiagram").innerHTML = built.umlHTML;
        root.querySelector("#okUmlCode").textContent = built.javaCode;
      }
      [nI, pI, fI, mI].forEach(function (el) { if (el) el.oninput = updateUml; });
    }

    // --- VIVA BOSS BATTLE BINDINGS ---
    if (kitTab === "viva") {
      const rev = root.querySelector("#okVivaReveal");
      const tbtn = root.querySelector("#okVivaTimerBtn");
      const win = root.querySelector("#okVivaWin");
      const nxt = root.querySelector("#okVivaNext");
      if (rev) rev.onclick = function () { clearTimers(); vivaShown = true; rerender(); };
      if (tbtn) tbtn.onclick = function () {
        clearTimers(); vivaSec = 10;
        const badge = root.querySelector("#okVivaTimer");
        if (badge) badge.textContent = vivaSec + "s";
        vivaTimer = setInterval(function () {
          vivaSec--;
          const b2 = document.getElementById("okVivaTimer");
          if (b2) b2.textContent = vivaSec + "s";
          if (vivaSec <= 0) { clearTimers(); vivaShown = true; rerender(); }
        }, 1000);
      };
      if (win) win.onclick = function () { vivaScore++; vivaIdx = (vivaIdx + 1) % VIVA_QS.length; vivaShown = false; vivaSec = 10; rerender(); };
      if (nxt) nxt.onclick = function () { vivaIdx = (vivaIdx + 1) % VIVA_QS.length; vivaShown = false; vivaSec = 10; rerender(); };
    }
  };
})();
