/* Failtush5 — Interactive EEE Lab Companion (EEE-2122)
   Breadboard Wiring Guide, Component Pinout Pocket Cards, 2-Way Resistor Color Code,
   Oscilloscope/Function Gen Setup, Interactive Troubleshooter & % Error Checker. */
(function () {
  "use strict";

  const EXPERIMENTS = [
    {
      id: "diode_iv",
      name: "1. Diode I-V Characteristics (1N4007)",
      parts: ["1N4007 Silicon Diode", "1 kΩ Resistor (Brown-Black-Red)", "DC Power Supply (0–10V)", "Digital Multimeter (2x)"],
      steps: [
        "Breadboard-এর Row 5-এ DC Supply-এর লাল (`+`) তার এবং Row 15-এ কালো (`GND`) তার লাগাও।",
        "`1 kΩ` রেজিস্টর Row 5 থেকে Row 10-এ বসাও (Current Limiting)।",
        "`1N4007` ডায়োডের কালো দিক (Anode `+`) Row 10-এ এবং **সিলভার দাগ (Cathode `-`)** Row 15 (`GND`)-এ বসাও।",
        "Voltage মাপতে মাল্টিমিটার `DC V` মোডে ডায়োডের দুই মাথায় **Parallel**-এ ধরো (Row 10 ও Row 15)।",
        "Current মাপতে রেজিস্টরের এক পা খুলে `mA` মোডে **Series**-এ লাগাও (অথবা $I_D = V_R / 1\\text{k}\\Omega$ দিয়ে বের করো)।"
      ],
      setup: { fg: "DC Supply ব্যবহার হবে (0V থেকে 0.2V করে বাড়াও)", dso: "Multimeter DC V (20V range) + mA (200mA range)", expect: "0.7V পর্যন্ত কারেন্ট প্রায় 0 mA; 0.7V পার হলেই কারেন্ট খাড়া ওপরে উঠবে।" },
      viva: [
        { q: "Silicon ডায়োডের Knee Voltage কত?", a: "প্রায় 0.7V (Germanium-এর 0.3V)।" },
        { q: "সিরিজে 1 kΩ রেজিস্টর না দিলে কী হতো?", a: "0.7V-এর পর কারেন্ট অসীম হয়ে ডায়োড পুড়ে যেত।" },
        { q: "সিলভার দাগ কোন প্রান্ত?", a: "Cathode (`-`)।" }
      ]
    },
    {
      id: "rectifier",
      name: "2. Half-Wave & Full-Wave Bridge Rectifier",
      parts: ["4x 1N4007 Diode", "1 kΩ Load Resistor (RL)", "100 µF Capacitor (Filter)", "Function Gen / 6V AC Transformer", "Oscilloscope (DSO)"],
      steps: [
        "**Half-Wave:** Function Gen-এর `+` দাও Row 5-এ, ডায়োড Row 5 → Row 10 (সিলভার দাগ Row 10-এ), `1 kΩ` লোড Row 10 → `GND`।",
        "**Bridge (4 Diodes):** ৪টা ডায়োড ডায়মন্ড আকারে বসাও — দুই ডায়োডের সিলভার দাগ একসাথে যে নোডে মিলেছে সেটা `+DC Out` (Row 12), আর দুই কালো মাথা যে নোডে মিলেছে সেটা `-DC Out` (Row 18)।",
        "বাকি দুই কোনায় (Row 6 ও Row 8) AC ইনপুট দাও।",
        "`1 kΩ` লোড রেজিস্টর Row 12 (`+DC`) ও Row 18 (`-DC`)-এর মাঝে লাগাও।",
        "ফিল্টার দেখতে `100 µF` ক্যাপাসিটরের লম্বা পা (`+`) Row 12-এ এবং সাদা স্ট্রাইপ (`-`) Row 18-এ Parallel-এ বসাও।"
      ],
      setup: { fg: "Sine Wave · 50 Hz বা 1 kHz · 10 Vpp", dso: "CH1 = Input, CH2 = RL-এর দুই মাথায় · Coupling: DC · Volts/Div: 2V", expect: "Half-Wave-এ শুধু পজিটিভ হাফ থাকবে; Bridge-এ দুটো হাফই ওপরে উঠবে ($f_{out} = 2f_{in}$); ক্যাপাসিটর লাগালে সোজা DC লাইনের কাছাকাছি হবে।" },
      viva: [
        { q: "Bridge Rectifier-এ এক হাফ-সাইকেলে কয়টা ডায়োড অন থাকে?", a: "২টা ডায়োড, তাই ভোল্টেজ ড্রপ $2 \\times 0.7 = 1.4\\text{V}$।" },
        { q: "ক্যাপাসিটর ফিল্টারের কাজ কী?", a: "Pulsating DC-র রিপল (ঢেউ) কমিয়ে মসৃণ DC বানানো।" },
        { q: "50 Hz ইনপুটে Bridge-এর আউটপুট ফ্রিকোয়েন্সি কত?", a: "100 Hz ($2f_{in}$)।" }
      ]
    },
    {
      id: "clipper_clamper",
      name: "3. Diode Clipper & Clamper",
      parts: ["1N4007 Diode", "1 kΩ / 10 kΩ Resistor", "10 µF Capacitor (Clamper-এর জন্য)", "Function Generator", "Oscilloscope (DSO)"],
      steps: [
        "**Positive Shunt Clipper:** `1 kΩ` রেজিস্টর Row 5 (Input) → Row 10-এ দাও। ডায়োড Row 10 থেকে `GND`-এ দাও (সিলভার দাগ `GND`-এ)। আউটপুট নাও Row 10 ও `GND` থেকে।",
        "**Negative Clamper:** `10 µF` ক্যাপাসিটর Row 5 (Input) → Row 10-এ দাও। ডায়োড Row 10 থেকে `GND`-এ (সিলভার দাগ `GND`-এ) এবং `10 kΩ` রেজিস্টরও Row 10 থেকে `GND`-এ Parallel-এ বসাও।",
        "অসিলোস্কোপে CH1-এ Input এবং CH2-এ Output (Row 10) একসাথে দেখো।"
      ],
      setup: { fg: "Sine বা Square Wave · 1 kHz · 10 Vpp", dso: "CH1 & CH2 দুটোই **DC Coupling**-এ রাখো (AC-তে রাখলে Clamper-এর শিফট দেখা যাবে না!)", expect: "Clipper-এ ওয়েভের ওপরের অংশ +0.7V-এ কেটে যাবে। Clamper-এ ওয়েভের আকৃতি ও 10 Vpp ঠিক থাকবে, কিন্তু পুরো ওয়েভ নিচে বা ওপরে শিফট হবে।" },
      viva: [
        { q: "Clamper দেখার সময় Oscilloscope AC Coupling-এ রাখলে কী হয়?", a: "AC Coupling DC শিফট ব্লক করে দেয়, তাই ক্ল্যাম্পিং বোঝা যায় না — অবশ্যই DC Coupling লাগবে!" },
        { q: "Clamper-এ কি Peak-to-Peak ($V_{pp}$) বদলায়?", a: "না, $V_{pp}$ সবসময় অপরিবর্তিত থাকে।" }
      ]
    },
    {
      id: "zener",
      name: "4. Zener Voltage Regulator (5.1V)",
      parts: ["5.1V Zener Diode", "220 Ω / 470 Ω Series Resistor", "1 kΩ Load Resistor (RL)", "Variable DC Supply (0–12V)", "Multimeter"],
      steps: [
        "DC Supply (`+`) দাও Row 5-এ এবং `GND` দাও Row 15-এ।",
        "সিরিজ রেজিস্টর (`220 Ω` বা `470 Ω`) Row 5 → Row 10-এ বসাও।",
        "**গুরুত্বপূর্ণ (Reverse Bias):** Zener ডায়োডের **কালো দাগ (Cathode)** Row 10-এ (`+` দিকে) এবং অন্য মাথা Row 15 (`GND`)-এ বসাও!",
        "লোড রেজিস্টর `1 kΩ` Row 10 ও Row 15-এ Zener-এর সাথে Parallel-এ লাগাও।",
        "ইনপুট 0V থেকে 12V পর্যন্ত ধাপে ধাপে বাড়াও আর Row 10–15-এ আউটপুট ভোল্টেজ মাপো।"
      ],
      setup: { fg: "Variable DC Power Supply (0V → 12V)", dso: "Multimeter DC V (20V range) RL-এর দুই মাথায় Parallel-এ", expect: "ইনপুট ~6V পার হওয়ার পর ইনপুট 12V করলেও আউটপুট ~5.1V-এ স্থির (Regulated) থাকবে।" },
      viva: [
        { q: "Zener উল্টো (Forward Bias)-এ লাগালে কত ভোল্ট দেখাবে?", a: "সাধারণ ডায়োডের মতো ~0.7V দেখাবে, 5.1V না!" },
        { q: "সিরিজ রেজিস্টরের কাজ কী?", a: "Zener কারেন্ট নিরাপদ সীমায় রাখা এবং অতিরিক্ত ভোল্টেজ ড্রপ করা।" }
      ]
    },
    {
      id: "bjt_ce",
      name: "5. BJT CE Characteristics (BC547 / 2N2222)",
      parts: ["BC547 (C-B-E) বা 2N2222 (E-B-C)", "100 kΩ (RB) ও 1 kΩ (RC)", "Dual DC Power Supply (VBB, VCC)", "2x Multimeter"],
      steps: [
        "আগে পিনআউট কনফার্ম করো: **BC547** চ্যাপ্টা দিক সামনে ধরলে বাঁ থেকে **C – B – E**; আর **2N2222** হলো **E – B – C**!",
        "ট্রানজিস্টরের ৩টা পা ব্রেডবোর্ডের ৩টা আলাদা রো-তে বসাও (যেমন Row 8, 10, 12)।",
        "**Emitter (E)** সরাসরি `GND` রেইলে লাগাও।",
        "**Base (B)**-এ `100 kΩ` রেজিস্টর দিয়ে `VBB` দাও; **Collector (C)**-এ `1 kΩ` রেজিস্টর দিয়ে `VCC` দাও।",
        "$I_B$ ফিক্সড (যেমন `20 µA`) রেখে $V_{CE}$ বাড়িয়ে $I_C$ নোট করো — এটাই Output Characteristics Curve।"
      ],
      setup: { fg: "Dual DC Supply: VBB (0–5V), VCC (0–12V)", dso: "Multimeter-এ VBE (~0.7V), VCE ও IC (mA) মাপো", expect: "$V_{CE} > 0.3\\text{V}$ হলে $I_C$ প্রায় কনস্ট্যান্ট (Active Region) হবে এবং $I_C \\approx \\beta I_B$ মানবে।" },
      viva: [
        { q: "Active Region-এ BJT-র দুটো জাংশন কেমন বায়াসে থাকে?", a: "Base-Emitter Forward Bias (~0.7V), Collector-Base Reverse Bias।" },
        { q: "BC547 ও 2N2222-এর পিনআউট কি এক?", a: "না, একদম উল্টো! BC547 = C-B-E, 2N2222 = E-B-C।" }
      ]
    },
    {
      id: "opamp_741",
      name: "6. IC 741 Inverting & Non-Inverting Op-Amp",
      parts: ["IC 741 (8-pin DIP)", "1 kΩ (R1) ও 10 kΩ (Rf)", "Dual Power Supply (+12V, -12V, GND)", "Function Gen & Oscilloscope"],
      steps: [
        "IC 741-কে ব্রেডবোর্ডের মাঝখানের খাঁজের (center trench) দুই পাশে বসাও, **খাঁজ/ডট বাঁয়ে বা ওপরে** রেখে।",
        "**পাওয়ার দেওয়ার আগে সাবধান:** **Pin 7 = `+12V`**, **Pin 4 = `-12V`** (উল্টো লাগালে IC পুড়ে যাবে!)। পাওয়ার সাপ্লাইয়ের `GND` ব্রেডবোর্ডের কমন গ্রাউন্ডে দাও।",
        "**Inverting (`Av = -Rf/R1 = -10`):** Pin 3 (`+In`) সরাসরি `GND`-এ দাও। `1 kΩ` (R1) ইনপুট থেকে Pin 2 (`-In`)-এ দাও। `10 kΩ` (Rf) Pin 2 থেকে Pin 6 (`Out`)-এ দাও।",
        "**Non-Inverting (`Av = 1 + Rf/R1 = 11`):** ইনপুট দাও Pin 3-এ, আর R1 দাও Pin 2 থেকে `GND`-এ; Rf থাকবে Pin 2 ও Pin 6-এর মাঝে।"
      ],
      setup: { fg: "Sine Wave · 1 kHz · **0.5 Vpp বা 1 Vpp** (বড় ইনপুট দিলে আউটপুট ±12V-এ ক্লিপ হয়ে যাবে!)", dso: "CH1 = Input (0.5V/div), CH2 = Pin 6 Output (2V/div)", expect: "Inverting-এ আউটপুট ১০ গুণ বড় ও $180^\\circ$ উল্টো হবে; Non-Inverting-এ ১১ গুণ বড় ও ইন-ফেজ হবে।" },
      viva: [
        { q: "IC 741-এ Pin 4 ও Pin 7-এর কাজ কী?", a: "Pin 4 = `-Vcc` (-12V), Pin 7 = `+Vcc` (+12V)।" },
        { q: "ইনপুট 3 Vpp আর গেইন 10 হলে আউটপুট 30 Vpp হবে না কেন?", a: "আউটপুট কখনোই পাওয়ার সাপ্লাই ($\pm 12\\text{V}$)-এর বেশি যেতে পারে না — Saturation/Clipping হয়ে যাবে!" }
      ]
    }
  ];

  const BAND_COLORS = [
    { name: "Black", hex: "#111827", text: "#fff", digit: 0, mult: 1, mLabel: "×1 Ω" },
    { name: "Brown", hex: "#78350f", text: "#fff", digit: 1, mult: 10, mLabel: "×10 Ω", tol: "±1%" },
    { name: "Red", hex: "#dc2626", text: "#fff", digit: 2, mult: 100, mLabel: "×100 Ω", tol: "±2%" },
    { name: "Orange", hex: "#ea580c", text: "#fff", digit: 3, mult: 1000, mLabel: "×1 kΩ" },
    { name: "Yellow", hex: "#eab308", text: "#111", digit: 4, mult: 10000, mLabel: "×10 kΩ" },
    { name: "Green", hex: "#16a34a", text: "#fff", digit: 5, mult: 100000, mLabel: "×100 kΩ", tol: "±0.5%" },
    { name: "Blue", hex: "#2563eb", text: "#fff", digit: 6, mult: 1000000, mLabel: "×1 MΩ" },
    { name: "Violet", hex: "#7c3aed", text: "#fff", digit: 7, mult: 10000000, mLabel: "×10 MΩ" },
    { name: "Grey", hex: "#6b7280", text: "#fff", digit: 8, mult: 1, mLabel: "—" },
    { name: "White", hex: "#f8fafc", text: "#111", digit: 9, mult: 1, mLabel: "—" }
  ];
  const TOL_COLORS = [
    { name: "Gold", hex: "#d4af37", text: "#111", tol: "±5%" },
    { name: "Silver", hex: "#cbd5e1", text: "#111", tol: "±10%" },
    { name: "Brown", hex: "#78350f", text: "#fff", tol: "±1%" },
    { name: "Red", hex: "#dc2626", text: "#fff", tol: "±2%" }
  ];
  const COMMON_RES = [
    { label: "100 Ω", b: [1, 0, 1, 0] },
    { label: "220 Ω", b: [2, 2, 1, 0] },
    { label: "330 Ω", b: [3, 3, 1, 0] },
    { label: "470 Ω", b: [4, 7, 1, 0] },
    { label: "1 kΩ", b: [1, 0, 2, 0] },
    { label: "2.2 kΩ", b: [2, 2, 2, 0] },
    { label: "4.7 kΩ", b: [4, 7, 2, 0] },
    { label: "10 kΩ", b: [1, 0, 3, 0] },
    { label: "100 kΩ", b: [1, 0, 4, 0] }
  ];

  const TROUBLES = [
    {
      title: "অসিলোস্কোপে সোজা ফ্ল্যাট লাইন (0V) আসছে",
      checks: [
        "Function Generator-এর **Output ON** বাটন জ্বলছে কিনা দেখো (অনেক সময় পাওয়ার অন থাকলেও আউটপুট অফ থাকে)।",
        "Function Gen, Power Supply আর Oscilloscope-এর কালো তার (**Ground**) একই ব্রেডবোর্ড লাইনে লাগানো আছে কিনা চেক করো।",
        "ব্রেডবোর্ডের পাওয়ার রেইলের মাঝখানে ফাঁকা (Split Rail) আছে কিনা দেখো।",
        "Oscilloscope চ্যানেলের Coupling **GND**-তে পড়ে আছে কিনা দেখো (`DC`-তে দাও) এবং **Auto Set** চাপো।"
      ]
    },
    {
      title: "মাল্টিমিটারে 0.00 বা OL (1.) দেখাচ্ছে",
      checks: [
        "`OL` মানে ওপেন সার্কিট বা রেঞ্জের বাইরে — নব ঘুরিয়ে বড় রেঞ্জে (যেমন `20V` বা `200kΩ`) দাও।",
        "কারেন্ট মাপতে গিয়ে লাল তারটা `mA` ছিদ্রে না দিয়ে `V/Ω` ছিদ্রে রেখেছো কিনা দেখো — আর কারেন্ট অবশ্যই সার্কিট খুলে **Series**-এ মাপতে হবে!",
        "মাল্টিমিটারের ফিউস উড়ে গেছে কিনা চেক করতে অন্য মিটার দিয়ে ভোল্টেজ মেপে দেখো।"
      ]
    },
    {
      title: "রেজিস্টর বা IC 741 গরম হয়ে যাচ্ছে 🔥",
      checks: [
        "**এক্ষুনি পাওয়ার অফ করো!**",
        "IC 741-এ **Pin 7 (`+Vcc`)** আর **Pin 4 (`-Vcc`)** উল্টো লাগানো কিনা চেক করো।",
        "ব্রেডবোর্ডের একই রো-তে কম্পোনেন্টের দুটো পা শর্ট করে বসিয়েছো কিনা দেখো (ডায়োড বা রেজিস্টরের দুটো পা সবসময় আলাদা রো-তে হবে)।"
      ]
    },
    {
      title: "Zener-এ 5.1V-এর বদলে ~0.7V দেখাচ্ছে",
      checks: [
        "Zener ডায়োড ভুল করে **Forward Bias**-এ লাগিয়েছো! Zener-কে উল্টে দাও — কালো দাগ (Cathode) থাকবে পজিটিভ (`+`) দিকে (Reverse Bias)।"
      ]
    },
    {
      title: "Op-Amp বা Rectifier-এর ওয়েভ মাথা কেটে গেছে (Clipped)",
      checks: [
        "Op-Amp-এ ইনপুট ভোল্টেজ খুব বেশি (`5 Vpp` দিলে গেইন ১০-এ ৫০V চাইবে, কিন্তু সাপ্লাই মাত্র `±12V`)! ইনপুট কমিয়ে `0.5–1 Vpp` করো।",
        "Clamper-এ ওয়েভ শিফট না দেখালে Oscilloscope-এর Coupling `AC` থেকে **`DC`**-তে নাও।"
      ]
    }
  ];

  function fmtOhm(val) {
    if (val >= 1e6) return (val / 1e6).toFixed(val % 1e6 === 0 ? 0 : 2) + " MΩ";
    if (val >= 1e3) return (val / 1e3).toFixed(val % 1e3 === 0 ? 0 : 2) + " kΩ";
    return val + " Ω";
  }

  let kitState = { sub: "wiring", expId: "diode_iv", b1: 1, b2: 0, mult: 2, tol: 0 };

  window.eeeLabKitHTML = function () {
    return `<div id="eeeLabKit" class="eee-kit-wrap">
      <div class="eee-kit-hero">
        <div>
          <span class="badge b-lab">Interactive Lab Companion</span>
          <h2 style="margin:.35rem 0 .2rem">⚡ EEE / Circuit Lab Toolkit</h2>
          <p class="small mut" style="margin:0">ল্যাবে বসে ফোনেই ব্রেডবোর্ড ওয়্যারিং, পিনআউট, রেজিস্টর কালার কোড, ডিবাগার ও % Error চেক করো।</p>
        </div>
        <div class="eee-kit-tabs" role="tablist">
          <button type="button" class="eee-ktab ${kitState.sub === "wiring" ? "on" : ""}" data-ektab="wiring">🔌 Breadboard &amp; DSO</button>
          <button type="button" class="eee-ktab ${kitState.sub === "pinout" ? "on" : ""}" data-ektab="pinout">🔍 Pinout Cards</button>
          <button type="button" class="eee-ktab ${kitState.sub === "resistor" ? "on" : ""}" data-ektab="resistor">🎨 Resistor Code</button>
          <button type="button" class="eee-ktab ${kitState.sub === "debug" ? "on" : ""}" data-ektab="debug">🚨 Troubleshooter</button>
          <button type="button" class="eee-ktab ${kitState.sub === "calc" ? "on" : ""}" data-ektab="calc">📊 Reading &amp; % Error</button>
        </div>
      </div>
      <div id="eeeKitBody" class="mt"></div>
    </div>`;
  };

  function renderSub() {
    const body = document.getElementById("eeeKitBody");
    if (!body) return;

    if (kitState.sub === "wiring") {
      const exp = EXPERIMENTS.find(e => e.id === kitState.expId) || EXPERIMENTS[0];
      body.innerHTML = `
        <div class="eee-exp-pills">${EXPERIMENTS.map(e => `<button type="button" class="eee-epill ${e.id === exp.id ? "on" : ""}" data-ekexp="${e.id}">${e.name}</button>`).join("")}</div>
        <div class="card mt">
          <h3 style="margin:0 0 .5rem">${exp.name}</h3>
          <div class="chips" style="margin-bottom:.75rem">${exp.parts.map(p => `<span class="chip">${p}</span>`).join("")}</div>
          <h4 style="margin:.5rem 0 .35rem">🔌 ধাপে ধাপে Breadboard ওয়্যারিং</h4>
          <ol class="blog-steps-list">${exp.steps.map(s => `<li>${s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code class='blog-inline-code'>$1</code>")}</li>`).join("")}</ol>
          <div class="eee-dso-grid mt">
            <div class="eee-dso-box"><span class="badge b-mid">Function Gen / Supply</span><p>${exp.setup.fg}</p></div>
            <div class="eee-dso-box"><span class="badge b-final">Oscilloscope / Meter</span><p>${exp.setup.dso}</p></div>
            <div class="eee-dso-box"><span class="badge b-done">Expected Output</span><p>${exp.setup.expect}</p></div>
          </div>
          <h4 style="margin:1rem 0 .4rem">🎤 এই এক্সপেরিমেন্টের টপ ভাইভা প্রশ্ন (ক্লিক করে উত্তর দেখো)</h4>
          <div class="eee-viva-list">${exp.viva.map(v => `<details class="eee-viva-item"><summary>${v.q}</summary><p>${v.a}</p></details>`).join("")}</div>
        </div>`;
      body.querySelectorAll("[data-ekexp]").forEach(b => b.addEventListener("click", () => {
        kitState.expId = b.dataset.ekexp;
        renderSub();
      }));
    } else if (kitState.sub === "pinout") {
      body.innerHTML = `<div class="eee-pin-grid">
        <div class="card">
          <span class="badge b-final">সবচেয়ে বড় ট্র্যাপ!</span>
          <h3 style="margin:.35rem 0 .4rem">BC547 বনাম 2N2222 (BJT)</h3>
          <p class="small mut">চ্যাপ্টা দিক (Flat Face) নিজের দিকে ধরে রাখলে এই দুটোর পা একদম উল্টো!</p>
          <svg viewBox="0 0 320 125" style="width:100%;max-width:340px;display:block;margin:.5rem auto" aria-label="BC547 vs 2N2222 pinout">
            <rect x="20" y="14" width="110" height="44" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
            <text x="75" y="40" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">BC547 (Flat)</text>
            <line x1="42" y1="58" x2="42" y2="95" stroke="#38bdf8" stroke-width="4"/><text x="42" y="113" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">C</text>
            <line x1="75" y1="58" x2="75" y2="95" stroke="#fbbf24" stroke-width="4"/><text x="75" y="113" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">B</text>
            <line x1="108" y1="58" x2="108" y2="95" stroke="#4ade80" stroke-width="4"/><text x="108" y="113" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">E</text>

            <rect x="190" y="14" width="110" height="44" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
            <text x="245" y="40" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">2N2222 (Flat)</text>
            <line x1="212" y1="58" x2="212" y2="95" stroke="#4ade80" stroke-width="4"/><text x="212" y="113" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">E</text>
            <line x1="245" y1="58" x2="245" y2="95" stroke="#fbbf24" stroke-width="4"/><text x="245" y="113" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">B</text>
            <line x1="278" y1="58" x2="278" y2="95" stroke="#38bdf8" stroke-width="4"/><text x="278" y="113" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">C</text>
          </svg>
        </div>

        <div class="card">
          <span class="badge b-final">Pin 4 &amp; Pin 7 সাবধান!</span>
          <h3 style="margin:.35rem 0 .4rem">IC 741 Op-Amp (8-Pin DIP)</h3>
          <p class="small mut">খাঁজ (Notch) ওপরে রেখে ঘড়ির কাঁটার উল্টো দিকে ১ → ৮ গুনবে।</p>
          <svg viewBox="0 0 300 155" style="width:100%;max-width:320px;display:block;margin:.4rem auto" aria-label="IC 741 pinout">
            <rect x="95" y="15" width="110" height="125" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
            <path d="M138 15 A12 12 0 0 0 162 15" fill="none" stroke="#94a3b8" stroke-width="2"/>
            <text x="150" y="82" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">LM741</text>
            <text x="86" y="38" text-anchor="end" fill="currentColor" font-size="11">1 · Offset</text>
            <text x="86" y="66" text-anchor="end" fill="#38bdf8" font-size="12" font-weight="700">2 · -In</text>
            <text x="86" y="94" text-anchor="end" fill="#4ade80" font-size="12" font-weight="700">3 · +In</text>
            <text x="86" y="122" text-anchor="end" fill="#ef4444" font-size="12" font-weight="700">4 · -Vcc</text>
            <text x="214" y="38" text-anchor="start" fill="currentColor" font-size="11">NC · 8</text>
            <text x="214" y="66" text-anchor="start" fill="#ef4444" font-size="12" font-weight="700">+Vcc · 7</text>
            <text x="214" y="94" text-anchor="start" fill="#fbbf24" font-size="12" font-weight="700">Out · 6</text>
            <text x="214" y="122" text-anchor="start" fill="currentColor" font-size="11">Offset · 5</text>
          </svg>
        </div>

        <div class="card">
          <span class="badge b-mid">Polarity Check</span>
          <h3 style="margin:.35rem 0 .4rem">Diode, Zener &amp; LED</h3>
          <ul class="blog-recap-list">
            <li><strong>1N4007 Diode:</strong> সিলভার দাগ = <strong>Cathode (-)</strong>, কালো দিক = Anode (+)।</li>
            <li><strong>Zener Diode:</strong> কালো দাগ = <strong>Cathode (-)</strong> — রেগুলেটরে সবসময় <strong>Reverse Bias</strong> (কালো দাগ <code>+</code> দিকে)।</li>
            <li><strong>LED:</strong> লম্বা পা = Anode (+), খাটো পা / চ্যাপ্টা কিনারা = Cathode (-)।</li>
          </ul>
        </div>

        <div class="card">
          <span class="badge b-done">Breadboard Map</span>
          <h3 style="margin:.35rem 0 .4rem">ব্রেডবোর্ডের কোন ছিদ্র শর্ট?</h3>
          <ul class="blog-recap-list">
            <li><strong>পাওয়ার রেইল (লাল <code>+</code> ও নীল <code>-</code>):</strong> লম্বা বরাবর একটানা শর্ট করা (মাঝখানে ফাঁকা থাকলে জাম্পার তার দিয়ে জোড়া দাও)।</li>
            <li><strong>মাঝখানের রো (<code>a–e</code> এবং <code>f–j</code>):</strong> প্রতিটা রো-তে ৫টা ছিদ্র একসাথে শর্ট, কিন্তু মাঝের খাঁজ (trench) দুই পাশকে আলাদা রাখে।</li>
            <li><strong>রুল:</strong> কখনোই একটি রেজিস্টর বা ডায়োডের দুই পা একই ৫-ছিদ্র রো-তে বসাবে না!</li>
          </ul>
        </div>
      </div>`;
    } else if (kitState.sub === "resistor") {
      const c1 = BAND_COLORS[kitState.b1], c2 = BAND_COLORS[kitState.b2], cm = BAND_COLORS[kitState.mult], ct = TOL_COLORS[kitState.tol];
      const ohm = (c1.digit * 10 + c2.digit) * cm.mult;
      body.innerHTML = `<div class="card">
        <h3 style="margin:0 0 .35rem">🎨 4-Band Resistor Color Code (2-Way)</h3>
        <p class="small mut" style="margin:0 0 .75rem">নিচে রঙ সিলেক্ট করলে মান পাবে, অথবা কমন ভ্যালুতে ক্লিক করলে ল্যাব বক্স থেকে কোন রঙের রেজিস্টর তুলবে তা দেখবে।</p>
        <div class="eee-res-preview">
          <div class="eee-res-wire"></div>
          <div class="eee-res-body">
            <span class="eee-band" style="background:${c1.hex}" title="${c1.name}"></span>
            <span class="eee-band" style="background:${c2.hex}" title="${c2.name}"></span>
            <span class="eee-band" style="background:${cm.hex}" title="${cm.name}"></span>
            <span class="eee-band eee-band-tol" style="background:${ct.hex}" title="${ct.name}"></span>
          </div>
          <div class="eee-res-wire"></div>
        </div>
        <div class="eee-res-val"><strong>${fmtOhm(ohm)}</strong> <span class="badge b-mid">${ct.tol}</span> <span class="small mut">(${c1.name} · ${c2.name} · ${cm.name} · ${ct.name})</span></div>
        <div class="eee-res-controls mt">
          <label>Band 1 (1st digit)<select id="rkB1">${BAND_COLORS.slice(1).map((c, i) => `<option value="${i + 1}" ${kitState.b1 === i + 1 ? "selected" : ""}>${c.name} (${c.digit})</option>`).join("")}</select></label>
          <label>Band 2 (2nd digit)<select id="rkB2">${BAND_COLORS.map((c, i) => `<option value="${i}" ${kitState.b2 === i ? "selected" : ""}>${c.name} (${c.digit})</option>`).join("")}</select></label>
          <label>Band 3 (Multiplier)<select id="rkM">${BAND_COLORS.slice(0, 8).map((c, i) => `<option value="${i}" ${kitState.mult === i ? "selected" : ""}>${c.name} (${c.mLabel})</option>`).join("")}</select></label>
          <label>Band 4 (Tolerance)<select id="rkT">${TOL_COLORS.map((c, i) => `<option value="${i}" ${kitState.tol === i ? "selected" : ""}>${c.name} (${c.tol})</option>`).join("")}</select></label>
        </div>
        <div class="mt"><span class="small mut" style="display:block;margin-bottom:.35rem">ল্যাবের কমন রেজিস্টর (১ ক্লিকে রঙ দেখো):</span>
        <div class="chips">${COMMON_RES.map((r, i) => `<button type="button" class="chip" data-rkpre="${i}">${r.label}</button>`).join("")}</div></div>
      </div>`;
      ["rkB1", "rkB2", "rkM", "rkT"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.onchange = () => {
          kitState.b1 = +document.getElementById("rkB1").value;
          kitState.b2 = +document.getElementById("rkB2").value;
          kitState.mult = +document.getElementById("rkM").value;
          kitState.tol = +document.getElementById("rkT").value;
          renderSub();
        };
      });
      body.querySelectorAll("[data-rkpre]").forEach(btn => btn.onclick = () => {
        const p = COMMON_RES[+btn.dataset.rkpre].b;
        kitState.b1 = p[0]; kitState.b2 = p[1]; kitState.mult = p[2]; kitState.tol = p[3];
        renderSub();
      });
    } else if (kitState.sub === "debug") {
      body.innerHTML = `<div class="card">
        <h3 style="margin:0 0 .35rem">🚨 "Output আসছে না কেন?" — Live Lab Troubleshooter</h3>
        <p class="small mut" style="margin:0 0 .75rem">ল্যাবে যে সমস্যাটা হচ্ছে তাতে ক্লিক করো — স্যার ডাকার আগে টপ চেকগুলো দেখে নাও:</p>
        <div class="eee-viva-list">${TROUBLES.map((tr, i) => `<details class="eee-viva-item" ${i === 0 ? "open" : ""}><summary><strong>${tr.title}</strong></summary><ol class="blog-steps-list" style="margin-top:.5rem">${tr.checks.map(c => `<li>${c.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code class='blog-inline-code'>$1</code>")}</li>`).join("")}</ol></details>`).join("")}</div>
      </div>`;
    } else if (kitState.sub === "calc") {
      body.innerHTML = `<div class="card">
        <h3 style="margin:0 0 .35rem">📊 Lab Reading Sanity Checker &amp; % Error</h3>
        <p class="small mut" style="margin:0 0 .75rem">ল্যাবের Theoretical আর Measured মান বসাও — সাথে সাথে % Error আর রিপোর্টের রেডি লাইন পেয়ে যাবে।</p>
        <div class="row" style="gap:.75rem;flex-wrap:wrap">
          <label>Theoretical মান <input type="number" id="ekTheo" step="any" value="5.1" style="width:7rem"></label>
          <label>Measured মান (ল্যাবে পাওয়া) <input type="number" id="ekMeas" step="any" value="4.95" style="width:7rem"></label>
          <label>ইউনিট <select id="ekUnit"><option>V</option><option>mA</option><option>kΩ</option><option>Hz</option></select></label>
        </div>
        <div id="ekErrOut" class="mt"></div>
      </div>`;
      const updateErr = () => {
        const th = parseFloat(document.getElementById("ekTheo").value);
        const me = parseFloat(document.getElementById("ekMeas").value);
        const un = document.getElementById("ekUnit").value;
        const out = document.getElementById("ekErrOut");
        if (!out || isNaN(th) || isNaN(me) || th === 0) { if (out) out.innerHTML = `<p class="small mut">সঠিক সংখ্যা বসাও (Theoretical ≠ 0)।</p>`; return; }
        const err = Math.abs((th - me) / th) * 100;
        const cls = err <= 5 ? "b-done" : err <= 12 ? "b-mid" : "b-final";
        const msg = err <= 5 ? "দারুণ রিডিং! (≤5% — ল্যাব রিপোর্টের জন্য পারফেক্ট)" : err <= 12 ? "গ্রহণযোগ্য (5–12% — রেজিস্টর টলারেন্স ও মিটার এররের কারণে স্বাভাবিক)" : "সতর্কতা (>12%) — সার্কিট কানেকশন, রেজিস্টরের মান বা মিটার রেঞ্জ আরেকবার চেক করো!";
        out.innerHTML = `<div class="row" style="gap:.6rem;flex-wrap:wrap"><span class="badge ${cls}">% Error = ${err.toFixed(2)}%</span><span class="small">${msg}</span></div>
        <p class="small mut mt" style="margin-bottom:0"><strong>Report Discussion লাইন:</strong> "The measured value (${me} ${un}) closely matches the theoretical value (${th} ${un}) with a percentage error of ${err.toFixed(2)}%, mainly due to component tolerances and instrument contact resistance."</p>`;
      };
      ["ekTheo", "ekMeas", "ekUnit"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener("input", updateErr);
      });
      updateErr();
    }
    if (typeof window.renderMath === "function") window.renderMath(body);
  }

  window.bindEeeLabKit = function () {
    const wrap = document.getElementById("eeeLabKit");
    if (!wrap) return;
    wrap.querySelectorAll("[data-ektab]").forEach(btn => btn.addEventListener("click", () => {
      kitState.sub = btn.dataset.ektab;
      wrap.querySelectorAll("[data-ektab]").forEach(b => b.classList.toggle("on", b.dataset.ektab === kitState.sub));
      renderSub();
    }));
    renderSub();
  };
})();
