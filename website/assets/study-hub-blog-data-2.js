/* CSE-66 Semester 5 Study Hub — Easy-Bangla Detailed Study Blog Data (Part 2: EEE, EEE Lab, Statistics, SD).
   Written & Curated by Hussain.
   Appends structured dialogue-driven Bangla stories to window.BLOG_STORIES. */
(function () {
  "use strict";
  const STORIES = window.BLOG_STORIES || (window.BLOG_STORIES = []);

  const PART2 = [
    // ==================== 04 - EEE (EEE-2121) ====================
    {
      id: "eee_diode",
      course: "eee",
      match: /diode|pn junction|semiconductor|bias|barrier/,
      tag: "Semiconductors",
      subtitle: "P-N Junction, Depletion Layer আর 0.7V এর দেয়াল",
      hook: "ডায়োডকে কেন ইলেকট্রনিক্সের একমুখী গেট বলা হয়? হুসাইন আর রাশেদের টোল-গেট গল্পে বুঝে নাও Forward ও Reverse Bias।",
      roadmap: [
        "Intrinsic বনাম Extrinsic (N-type ও P-type) সেমিকন্ডাক্টর",
        "Depletion Region এবং Barrier Potential ($0.7\\text{ V}$ Si / $0.3\\text{ V}$ Ge)",
        "Forward Bias বনাম Reverse Bias আচরণ",
        "Ideal, Constant-Voltage ও Piecewise-Linear ডায়োড মডেল"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "EEE ল্যাবের সামনে Silicon ডায়োড হাতে নিয়ে তর্ক চলছে।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন রাশেদ, ডায়োডে 0.2V দিলেই হুড়মুড় করে কারেন্ট বইতে শুরু করে! আর ডায়োড উল্টো লাগালে (Reverse Bias) নাকি Depletion Layer চিকন হয়ে যায়!"
        },
        {
          "speaker": "রাশেদ",
          "text": "ওহ! তাইলে আমার সার্কিটে 0.4V দিয়েও LED জ্বলছে না কেন?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, Silicon ডায়োডের দরজা খুলতেই তো **0.7V** টোল দিতে হয়! তুই 0.4V দিয়ে দরজায় নক করলে কেউ খুলবে? আর পণ্ডিত শাহাদাত, Reverse Bias-এ Depletion Layer চিকন না, আরও **চওড়া** হয়!"
        },
        {
          "speaker": "হুসাইন",
          "text": "সহজে মনে রাখ: **Forward Bias** (P-তে `+`, N-তে `-`)-এ Depletion Layer কমে; Silicon-এ **0.7V** (Germanium-এ **0.3V**) পার হলেই কারেন্ট বয়। আর **Reverse Bias**-এ দেয়াল আরও চওড়া হয়ে কারেন্ট আটকে দেয় (শুধু নগণ্য leakage current থাকে)!"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইন একদম ঠিক বলেছে। এক লাইন মনে রাখো — **Forward-এ দেয়াল কমে (Si = 0.7V, Ge = 0.3V), আর Reverse-এ দেয়াল চওড়া হয়ে সুইচ অফ!**"
        }
      ],
      insight: "সিলিকন ডায়োডে Forward Bias এ $V_D \\ge 0.7\\text{ V}$ হলেই কারেন্ট প্রবাহিত হয় (বদ্ধ সুইচ), আর Reverse Bias এ এটি ওপেন সার্কিটের মতো বাধা দেয়।",
      steps: [
        "**Doping:** বিশুদ্ধ সিলিকনে পেন্টাভ্যালেন্ট (P, As) মেশালে **N-type** (Majority: Electrons); ট্রাইভ্যালেন্ট (B, Al) মেশালে **P-type** (Majority: Holes)।",
        "**Barrier Potential ($V_K$):** P-N জাংশনের মাঝে চার্জশূন্য অঞ্চল (Depletion layer) তৈরি হয়। সিলিকনের জন্য $V_K \\approx 0.7\\text{ V}$ এবং জার্মেনিয়ামের জন্য $V_K \\approx 0.3\\text{ V}$।",
        "**Forward Bias:** P তে (+), N তে (-) দিলে Depletion স্তর সরু হয় এবং $V > 0.7\\text{ V}$ হলে দ্রুত কারেন্ট বাড়ে।",
        "**Reverse Bias:** P তে (-), N তে (+) দিলে Depletion স্তর চওড়া হয়; শুধু ক্ষুদ্র leakage current ($I_S$) বয়ে যায়, আর ভোল্টেজ খুব বেশি হলে Breakdown ঘটে।"
      ],
      table: {
        title: "Forward Bias বনাম Reverse Bias",
        headers: ["বৈশিষ্ট্য", "Forward Bias", "Reverse Bias"],
        rows: [
          ["সংযোগ", "Anode (P) -> (+), Cathode (N) -> (-)", "Anode (P) -> (-), Cathode (N) -> (+)"],
          ["Depletion Width", "সরু হয়ে যায়", "আরও চওড়া হয়"],
          ["সার্কিট আচরণ", "Closed Switch ($0.7\\text{ V}$ ড্রপসহ)", "Open Switch (কারেন্ট $\\approx 0$)"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — সিরিজ সিলিকন ডায়োড সার্কিট",
      exampleCode: "// দেওয়া আছে: Source E = 10V, Silicon Diode (Vk = 0.7V), Resistor R = 1 kΩ\n// KVL প্রয়োগ করে: E - Vk - I*R = 0\n// কারেন্ট I = (E - Vk) / R = (10 - 0.7) / 1000 = 9.3 / 1000 = 9.3 mA\n// রেজিস্টরের ভোল্টেজ VR = 9.3 V, ডায়োডের ভোল্টেজ VD = 0.7 V",
      mistakes: [
        {
          title: "Silicon ডায়োডে $0.7\\text{ V}$ বাদ দিতে ভুলে যাওয়া",
          wrong: "$I = 10\\text{ V} / 1\\text{ k}\\Omega = 10\\text{ mA}$ (প্র্যাকটিক্যাল ডায়োডের ক্ষেত্রে)",
          right: "$I = (10 - 0.7) / 1\\text{ k}\\Omega = 9.3\\text{ mA}$",
          why: "প্রশ্নে 'Ideal diode' স্পষ্ট করে না বললে সিলিকনের জন্য $0.7\\text{ V}$ বাদ দিতেই হবে।"
        },
        {
          title: "ডায়োড Reverse Biased থাকলেও কারেন্ট বের করে ফেলা",
          wrong: "ডায়োডের তীরচিহ্ন না দেখেই KVL বসিয়ে দেওয়া।",
          right: "আগে ডায়োডের তীর (Anode -> Cathode) চেক করো; Reverse হলে $I = 0$ এবং $V_D = E$ (পুরো সোর্স ভোল্টেজ)।",
          why: "ওপেন সার্কিটে কারেন্ট শূন্য হলেও দুই প্রান্তে সম্পূর্ণ সাপ্লাই ভোল্টেজ উপস্থিত থাকে।"
        }
      ],
      quiz: [
        {
          "q": "একটি Silicon (Si) ডায়োড Forward Bias-এ কন্ডাক্ট করতে ন্যূনতম কত ভোল্টেজ (Barrier Potential) লাগে?",
          "options": [
            "0.1V",
            "0.3V",
            "0.7V",
            "5.0V"
          ],
          "answer": 2,
          "explain": "Silicon-এর Barrier Potential ≈ 0.7V (এবং Germanium-এর ≈ 0.3V)।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Shockley Diode Equation ও Temperature Effect)",
        "points": [
          "**তাপমাত্রার প্রভাব:** প্রতি $1^\\circ\\text{C}$ তাপমাত্রা বাড়লে Silicon-এর $V_D$ প্রায় $2\\text{ mV}$ কমে, আর Reverse Saturation Current ($I_S$) প্রতি $10^\\circ\\text{C}$-এ প্রায় দ্বিগুণ হয়।"
        ]
      },
      recap: [
        "Si Barrier = $0.7\\text{ V}$, Ge Barrier = $0.3\\text{ V}$।",
        "Forward Bias = Depletion সরু (ON); Reverse Bias = Depletion চওড়া (OFF)।",
        "সব অঙ্কে আগে ডায়োড ON না OFF তা যাচাই করো, তারপর KVL বসাও।"
      ],
      tasks: [
        "একটি $5\\text{ V}$ সোর্সের সাথে দুটি সিলিকন ডায়োড সিরিজে (Forward Biased) এবং একটি $1\\text{ k}\\Omega$ রেজিস্টর যুক্ত থাকলে কারেন্ট কত হবে?",
        "যদি একই সার্কিটে একটি ডায়োড উল্টিয়ে দেওয়া হয়, তবে রেজিস্টরের দুই প্রান্তে ভোল্টেজ কত হবে?"
      ]
    },
    {
      id: "eee_rectifier_filter",
      course: "eee",
      match: /rectifier|half|full|bridge|filter|ripple|piv/,
      tag: "Rectifiers & Filters",
      subtitle: "AC থেকে DC রূপান্তর — Half-Wave, Bridge ও Ripple",
      hook: "তোমার ফোনের চার্জার কীভাবে ২২০ ভোল্ট AC কে স্থির DC বানায়? Half-Wave, Center-Tap আর Bridge Rectifier এর তুলনা এক ছকে।",
      roadmap: [
        "Half-Wave বনাম Full-Wave (Center-Tap ও Bridge) Rectifier",
        "DC Output ($V_{dc}$), Efficiency ($\\eta$) ও Ripple Factor",
        "PIV (Peak Inverse Voltage) — ডায়োড কেন পুড়ে যায়?",
        "Capacitor Filter কীভাবে ঢেউ সমান করে"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "পাওয়ার সাপ্লাই চ্যাপ্টার পড়তে বসে Bridge Rectifier নিয়ে ঝগড়া।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে Half-Wave আর Full-Wave Bridge-এর আউটপুট ফ্রিকোয়েন্সি তো একই — 50 Hz! আর Bridge Rectifier-এ তো একসাথে ৪টা ডায়োডই অন থাকে!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাহলে Bridge-এ ভোল্টেজ ড্রপ কি $4 \\times 0.7 = 2.8\\text{V}$ বাদ দিতে হবে?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, ৪টা ডায়োড একসাথে অন হলে সার্কিট শর্ট হয়ে ধোঁয়া বের হতো! প্রতি হাফ-সাইকেলে মাত্র **২টা ডায়োড** অন থাকে, তাই ড্রপ হয় **$2 \\times 0.7 = 1.4\\text{V}$**! আর পণ্ডিত শাহাদাত, Full-Wave-এ আউটপুট ফ্রিকোয়েন্সি ডাবল ($2f = 100\\text{ Hz}$) হয়!"
        },
        {
          "speaker": "হুসাইন",
          "text": "ক্লিয়ার হিসাব: (১) **Half-Wave:** ১টা ডায়োড, $f_{out} = f_{in}$, $V_{dc} = 0.318 V_m$, ড্রপ $0.7\\text{V}$। (২) **Bridge Full-Wave:** ৪টা ডায়োড (প্রতি হাফে ২টা অন), $f_{out} = 2f_{in}$, $V_{dc} = 0.636 V_m$, ড্রপ $1.4\\text{V}$, আর $PIV = V_m$। (৩) এরপর Capacitor Filter লাগালে ঢেউ (Ripple) কমে মসৃণ DC হয়।"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইনের ফর্মুলাগুলোই পরীক্ষার প্রাণ। এক লাইন মনে রাখো — **Bridge-এ প্রতি হাফে ২ ডায়োড (ড্রপ 1.4V), ফ্রিকোয়েন্সি ডাবল ($2f$), আর $PIV = V_m$!**"
        }
      ],
      insight: "Bridge Rectifier এ প্রতি অর্ধ-চক্রে **২টি ডায়োড** সিরিজে চলে, তাই প্র্যাকটিক্যাল আউটপুট পিক হয় $V_{m(\\text{out})} = V_{m(\\text{in})} - 1.4\\text{ V}$।",
      steps: [
        "**Half-Wave (1 Diode):** $V_{dc} = \\frac{V_m}{\\pi} \\approx 0.318 V_m$, $\\text{PIV} = V_m$, দক্ষতা $= 40.6\\%$, Ripple $= 1.21$, আউটপুট ফ্রিকোয়েন্সি $= f$।",
        "**Center-Tap Full-Wave (2 Diodes):** $V_{dc} = \\frac{2V_m}{\\pi} \\approx 0.636 V_m$, কিন্তু $\\text{PIV} = 2V_m$ (দ্বিগুণ রিভার্স ভোল্টেজ সহ্য করতে হয়!), আউটপুট ফ্রিকোয়েন্সি $= 2f$।",
        "**Bridge Full-Wave (4 Diodes):** $V_{dc} = \\frac{2V_m}{\\pi}$, $\\text{PIV} = V_m$ (সাশ্রয়ী!), আউটপুট ফ্রিকোয়েন্সি $= 2f$, দক্ষতা $= 81.2\\%$, Ripple $= 0.482$।",
        "**Capacitor Filter:** লোডের সমান্তরালে ক্যাপাসিটর বসালে পিক ভোল্টেজে চার্জ হয় আর ধীরে ডিসচার্জ হয়ে ঢেউ কমিয়ে দেয়: $V_{r(pp)} \\approx \\frac{I_{dc}}{f_{\\text{out}} C}$।"
      ],
      table: {
        title: "Half-Wave বনাম Center-Tap বনাম Bridge Rectifier",
        headers: ["প্যারামিটার", "Half-Wave", "Center-Tap Full-Wave", "Bridge Full-Wave"],
        rows: [
          ["ডায়োড সংখ্যা", "1 টি", "2 টি", "4 টি"],
          ["আদর্শ $V_{dc}$", "$V_m / \\pi \\approx 0.318 V_m$", "$2V_m / \\pi \\approx 0.636 V_m$", "$2V_m / \\pi \\approx 0.636 V_m$"],
          ["প্র্যাকটিক্যাল $V_{m(\\text{out})}$", "$V_m - 0.7\\text{ V}$", "$V_m - 0.7\\text{ V}$", "$V_m - 1.4\\text{ V}$ (2 ডায়োড!)"],
          ["PIV রেটিং", "$V_m$", "$2V_m$", "$V_m$"],
          ["আউটপুট ফ্রিকোয়েন্সি", "$f$", "$2f$", "$2f$"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Bridge Rectifier এর $V_{dc}$ নির্ণয়",
      exampleCode: "// দেওয়া আছে: Vrms = 12 V (50 Hz), Silicon Bridge Rectifier\n// ধাপ ১: Vm(in) = Vrms x sqrt(2) = 12 x 1.414 = 16.97 V\n// ধাপ ২: ২টি Si ডায়োড সিরিজে -> Vm(out) = 16.97 - 2(0.7) = 15.57 V\n// ধাপ ৩: Vdc = 0.636 x 15.57 = 9.90 V\n// ধাপ ৪: Output Ripple Frequency = 2 x 50 Hz = 100 Hz",
      mistakes: [
        {
          title: "Bridge Rectifier এ মাত্র $0.7\\text{ V}$ বাদ দেওয়া",
          wrong: "$V_{m(\\text{out})} = V_m - 0.7\\text{ V}$",
          right: "$V_{m(\\text{out})} = V_m - 1.4\\text{ V}$",
          why: "Bridge এ প্রতি অর্ধ-সাইকেলে কারেন্ট ২টি ডায়োডের মধ্য দিয়ে যায় ($2 \\times 0.7 = 1.4\\text{ V}$ ড্রপ)।"
        },
        {
          title: "$V_{\\text{rms}}$ কে সরাসরি $V_m$ ধরে ফেলা",
          wrong: "১২ ভোল্ট ট্রান্সফরমারে $V_m = 12\\text{ V}$ বসানো।",
          right: "আগে $V_m = \\sqrt{2} \\times V_{\\text{rms}} = 1.414 \\times 12 = 16.97\\text{ V}$ বের করো।",
          why: "ট্রান্সফরমারের গায়ে লেখা ভোল্টেজ সবসময় RMS মান, Peak ($V_m$) নয়।"
        }
      ],
      quiz: [
        {
          "q": "50 Hz ইনপুট সিগন্যালে Full-Wave Bridge Rectifier-এর আউটপুট রিপল ফ্রিকোয়েন্সি কত হবে?",
          "options": [
            "25 Hz",
            "50 Hz",
            "100 Hz",
            "200 Hz"
          ],
          "answer": 2,
          "explain": "Full-Wave Rectifier-এ নেগেটিভ হাফও পজিটিভ হয়ে যায়, তাই $f_{out} = 2 f_{in} = 100\\text{ Hz}$।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Center-Tap বনাম Bridge PIV)",
        "points": [
          "**কেন Bridge বেশি জনপ্রিয়?** Center-Tapped ট্রান্সফরমার লাগে না, এবং ডায়োডের PIV মাত্র $V_m$ (যেখানে Center-Tap-এ $2V_m$ লাগে)।"
        ]
      },
      recap: [
        "Half-Wave: $V_{dc} = 0.318 V_m$, $f_{\\text{out}} = f$; Full-Wave: $V_{dc} = 0.636 V_m$, $f_{\\text{out}} = 2f$।",
        "Bridge এ ২টি ডায়োড একসাথে চলে -> $-1.4\\text{ V}$, আর $\\text{PIV} = V_m$ (Center-Tap এ $2V_m$)।",
        "Capacitor Filter এর $C$ যত বড়, Ripple তত কম।"
      ],
      tasks: [
        "একটি 60 Hz Center-Tap Full-Wave Rectifier এর ইনপুট পিক $20\\text{ V}$ (প্রতি অর্ধ-সেকেন্ডারি) হলে আউটপুট ফ্রিকোয়েন্সি ও প্রতিটি ডায়োডের PIV কত?",
        "Half-Wave ও Full-Wave Rectifier এর মধ্যে কোনটির Ripple Factor কম এবং কেন?"
      ]
    },
    {
      id: "eee_clipper_clamper",
      course: "eee",
      match: /clipper|clamper|wave shaping/,
      tag: "Wave Shaping",
      subtitle: "Clipper (কেটে ফেলা) বনাম Clamper (উপরে-নিচে সরানো)",
      hook: "পরীক্ষায় ওয়েভফর্ম আঁকার প্রশ্ন এলেই অনেকে Clipper আর Clamper গুলিয়ে ফেলে। মাত্র ২টি চিহ্ন মনে রাখলেই আর ভুল হবে না!",
      roadmap: [
        "Clipper বনাম Clamper চেনার ১-সেকেন্ডের উপায়",
        "Series ও Parallel (Biased) Clipper বিশ্লেষণ",
        "Clamper এর ২-ধাপের গোল্ডেন টেকনিক (Capacitor + Diode)",
        "Peak-to-Peak মান যাচাই করার শর্টকাট"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "অসিলোস্কোপের ওয়েভফর্ম এঁকে Clipper আর Clamper গুলিয়ে ফেলেছে রাশেদ।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, Clamper মানেই হলো ওয়েভের মাথা কেটে ফেলা! আর Clipper-এ ক্যাপাসিটর দিয়ে ওয়েভকে ওপরে-নিচে শিফট করা হয়!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তার মানে Clamper করলে সিগন্যালের Peak-to-Peak ($V_{pp}$) কমে যায়?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "পণ্ডিত শাহাদাত আবার ১০০% উল্টা বলেছে! **Clip** মানে কাঁচি দিয়ে **কেটে ফেলা** (Clipper), আর **Clamp** মানে আকৃতি না বদলে ওয়েভকে ওপরে বা নিচে **বসিয়ে দেওয়া** (Clamper)!"
        },
        {
          "speaker": "হুসাইন",
          "text": "এক সেকেন্ডে পার্থক্য চেনার উপায়: সার্কিটে **Capacitor** দেখলেই ওটা **Clamper** (DC লেভেল শিফট করে, কিন্তু **$V_{pp}$ কখনো বদলায় না**)। আর শুধু Diode + Resistor (+ DC ব্যাটারি) হলে ওটা **Clipper** (ওয়েভের নির্দিষ্ট অংশ কেটে দেয়)।"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইনের ট্রিকটাই সেরা। এক লাইন মনে রাখো — **Clipper ওয়েভ কাটে, আর Capacitor-ওয়ালা Clamper শুধু ওপরে-নিচে সরায় ($V_{pp}$ একই থাকে)!**"
        }
      ],
      insight: "Clipper ওয়েভফর্মের অংশ **কাটে** (ক্যাপাসিটর নেই); Clamper ওয়েভফর্মের DC লেভেল **সরায়** (ক্যাপাসিটর আছে, Peak-to-Peak অপরিবর্তিত থাকে)।",
      steps: [
        "**Clipper চেনার উপায়:** কেবল Diode + Resistor (+ ঐচ্ছিক DC Battery)। ডায়োড ON হলে আউটপুট নির্দিষ্ট ভোল্টেজে আটকে যায় (clip হয়ে যায়)।",
        "**Clamper এর ৩ উপাদান:** একটি **Capacitor**, একটি **Diode**, একটি **Resistor** (শর্ত: $\\tau = RC \\gg T/2$, যাতে ক্যাপাসিটর সহজে ডিসচার্জ না হয়)।",
        "**Clamper ধাপ ১ (ডায়োড ON অর্ধেক):** যে অর্ধ-সাইকেলে ডায়োড Forward Biased হয়, সেটি আগে নাও -> ক্যাপাসিটরের ভোল্টেজ $V_C$ এবং তখনকার $V_o$ বের করো।",
        "**Clamper ধাপ ২ (ডায়োড OFF অর্ধেক):** বিপরীত অর্ধ-সাইকেলে ডায়োড ওপেন -> KVL বসিয়ে $V_o = V_{\\text{in}} \\pm V_C$ বের করো।"
      ],
      table: {
        title: "Clipper বনাম Clamper তুলনা",
        headers: ["বৈশিষ্ট্য", "Clipper (Limiter)", "Clamper (DC Restorer)"],
        rows: [
          ["মূল কাজ", "ওয়েভফর্মের অংশবিশেষ কেটে ফেলা", "পুরো ওয়েভকে উপরে/নিচে DC শিফট করা"],
          ["ক্যাপাসিটর থাকে?", "না", "হ্যাঁ (বাধ্যতামূলক)"],
          ["Peak-to-Peak মান", "কমে যায়", "হুবহু অপরিবর্তিত থাকে"],
          ["ডায়োডের তীর নিচে/উপরে", "তীর যেদিকে, সেই অংশ ক্লিপ/পাস করে", "তীর নিচে -> Negative Clamper; উপরে -> Positive Clamper"]
        ]
      },
      exampleTitle: "হাতে-কলমে সমাধান — Positive Clamper ($\\pm 10\\text{ V}$ স্কয়ার ওয়েভ, Ideal Diode)",
      exampleCode: "// ইনপুট: +10V থেকে -10V (মোট Peak-to-Peak = 20V)\n// ধাপ ১ (নেগেটিভ হাফে ডায়োড ON): Vin = -10V -> ডায়োড শর্ট -> Vo = 0V\n//       ক্যাপাসিটর চার্জ হবে Vc = 10V এ (+ ডান পাশে)\n// ধাপ ২ (পজিটিভ হাফে ডায়োড OFF): Vin = +10V -> KVL: Vo = Vin + Vc = 10 + 10 = +20V\n// ফলাফল: আউটপুট 0V থেকে +20V (মোট Swing এখনো 20V — যাচাই সফল!)",
      mistakes: [
        {
          title: "Clamper এ ভুল অর্ধ-সাইকেল দিয়ে শুরু করা",
          wrong: "সবসময় পজিটিভ হাফ দিয়ে শুরু করা, যদিও তখন ডায়োড OFF।",
          right: "সবসময় সেই হাফ দিয়ে শুরু করো যেটাতে ডায়োড **Forward Biased (ON)** হয়ে ক্যাপাসিটর চার্জ করে!",
          why: "ক্যাপাসিটরের চার্জ $V_C$ না জেনে ডায়োড OFF অবস্থার আউটপুট বের করা যায় না।"
        },
        {
          title: "Clamper এর আউটপুটে Peak-to-Peak মিলিয়ে না দেখা",
          wrong: "ইনপুট $20\\text{ V}_{pp}$ অথচ আউটপুট $0$ থেকে $+10\\text{ V}$ এঁকে আসা।",
          right: "আউটপুট আঁকার পর $(V_{\\max} - V_{\\min})$ অবশ্যই ইনপুটের $V_{pp}$ এর সমান হতে হবে।",
          why: "Clamper কখনো সিগন্যালের মোট উচ্চতা বদলায় না।"
        }
      ],
      quiz: [
        {
          "q": "20 Vpp সাইন ওয়েভকে একটি Ideal Positive Clamper-এর ভেতর দিয়ে পাঠালে আউটপুটের Peak-to-Peak ভোল্টেজ কত হবে?",
          "options": [
            "10 Vpp",
            "20 Vpp (অপরিবর্তিত)",
            "40 Vpp",
            "0 V"
          ],
          "answer": 1,
          "explain": "Clamper শুধু DC লেভেল শিফট করে — ওয়েভের মোট Peak-to-Peak ($V_{pp}$) কখনো বদলায় না।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Clamper Time Constant শর্ত)",
        "points": [
          "**ডিজাইন রুল:** Clamper ঠিকমতো কাজ করতে $5\\tau = 5RC \\gg T/2$ হতে হয়, যাতে অর্ধ-সাইকেলে ক্যাপাসিটর দ্রুত ডিসচার্জ না হয়ে যায়।"
        ]
      },
      recap: [
        "Clipper = কাঁচি (ক্যাপাসিটর নেই); Clamper = লিফট (ক্যাপাসিটর আছে)।",
        "Clamper সমাধান: আগে Diode ON হাফ থেকে $V_C$ বের করো -> তারপর Diode OFF হাফে KVL বসাও।",
        "সবশেষে $V_{pp(\\text{out})} = V_{pp(\\text{in})}$ চেক করো।"
      ],
      tasks: [
        "একটি $\\pm 12\\text{ V}$ ইনপুট সিগন্যালকে Ideal Positive Clamper (কোনো ব্যাটারি নেই) এ দিলে আউটপুট কত থেকে কত ভোল্ট হবে?",
        "যদি একটি Biased Parallel Clipper এ ডায়োডের সাথে সিরিজে $4\\text{ V}$ ব্যাটারি থাকে (Ideal Diode), তবে পজিটিভ পিক কত ভোল্টে ক্লিপ হবে?"
      ]
    },
    {
      id: "eee_zener",
      course: "eee",
      match: /zener|regulator|voltage regulat/,
      tag: "Voltage Regulation",
      subtitle: "Zener Diode দিয়ে ভোল্টেজ স্ট্যাবিলাইজার বানানো",
      hook: "ইনপুট ভোল্টেজ ওঠানামা করলেও Zener Diode কীভাবে লোডের ভোল্টেজ একদম স্থির রাখে? ৩ ধাপের অঙ্ক পদ্ধতি শিখে নাও।",
      roadmap: [
        "Zener Diode কেন Reverse Breakdown এ কাজ করে",
        "Open-Circuit Test ($V_{\\text{th}} \\ge V_Z$) — Zener ON নাকি OFF?",
        "কারেন্ট সমীকরণ: $I_S = I_Z + I_L$ এবং পাওয়ার $P_Z = V_Z I_Z$",
        "সর্বনিম্ন লোড রেজিস্ট্যান্স $R_{L(\\min)}$ নির্ণয়"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "EEE টিউটোরিয়াল সলভ করার সময় Zener Diode সার্কিট নিয়ে ঝগড়া।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে Zener Diode তো সাধারণ ডায়োডের মতো Forward Bias-এ লাগাতে হয় — তাহলেই ওটা ভোল্টেজ স্ট্যাবিলাইজার হিসেবে কাজ করে!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আমি তো ল্যাবে Forward Bias-এ Zener লাগিয়েছি, কিন্তু 5.1V-এর বদলে 0.7V দেখাচ্ছে কেন?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, Zener-কে Forward-এ লাগালে ওটা সাধারণ 0.7V ডায়োডের মতোই আচরণ করবে! ভোল্টেজ রেগুলেটর বানাতে Zener-কে সবসময় **Reverse Bias**-এ লাগাতে হয়!"
        },
        {
          "speaker": "হুসাইন",
          "text": "Zener অঙ্ক করার ৩টা ফিক্সড ধাপ: (১) প্রথমে Zener খুলে ফেলো (Open Circuit) এবং লোডের ওপেন-সার্কিট ভোল্টেজ $V_L = V_i \\frac{R_L}{R + R_L}$ বের করো। (২) যদি **$V_L \\ge V_Z$** হয়, তবে Zener **ON** (আউটপুট ফিক্সড $V_Z$, আর $I_Z = I_R - I_L$)। (৩) যদি **$V_L < V_Z$** হয়, তবে Zener **OFF** (আউটপুট $V_L$, $I_Z = 0$)।"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইনের এই ৩ ধাপেই পরীক্ষার যেকোনো Zener ম্যাথ সলভ হবে। এক লাইন মনে রাখো — **Zener চলে Reverse Bias-এ; আগে Open করে $V_L$ মাপো — $V_L \\ge V_Z$ হলেই ON!**"
        }
      ],
      insight: "যেকোনো Zener অঙ্কে প্রথম কাজ হলো **Zener খুলে ফেলে** লোডের ভোল্টেজ $V = V_{\\text{in}} \\frac{R_L}{R_S + R_L}$ বের করা। যদি $V \\ge V_Z$ হয়, তবেই Zener ON!",
      steps: [
        "**ধাপ ১ (ON/OFF পরীক্ষা):** সার্কিট থেকে Zener সরিয়ে লোড ভোল্টেজ $V = V_{\\text{in}} \\cdot \\frac{R_L}{R_S + R_L}$ বের করো।",
        "**ধাপ ২ (সিদ্ধান্ত):** যদি $V < V_Z$ হয় -> Zener **OFF** ($I_Z = 0$, $V_L = V$)। আর যদি $V \\ge V_Z$ হয় -> Zener **ON** ($V_L = V_Z$)!",
        "**ধাপ ৩ (কারেন্ট ও পাওয়ার):** Zener ON হলে $I_L = \\frac{V_Z}{R_L}$, $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S}$, $I_Z = I_S - I_L$, এবং $P_Z = V_Z \\cdot I_Z$ (অবশ্যই $P_Z \\le P_{Z\\max}$ হতে হবে)।",
        "**সীমা নির্ণয়:** রেগুলেশন ঠিক রাখার জন্য সর্বনিম্ন লোড $R_{L(\\min)} = \\frac{V_Z \\cdot R_S}{V_{\\text{in}} - V_Z}$।"
      ],
      table: {
        title: "Zener Diode এর দুটি অবস্থা",
        headers: ["শর্ত (Zener খুলে $V$ মাপলে)", "Zener অবস্থা", "$V_L$", "$I_Z$"],
        rows: [
          ["$V < V_Z$", "OFF (ওপেন সার্কিট)", "$V = V_{\\text{in}} \\frac{R_L}{R_S+R_L}$", "$0\\text{ A}$"],
          ["$V \\ge V_Z$", "ON (ভোল্টেজ রেগুলেটর)", "$V_Z$ (স্থির)", "$I_S - I_L$"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Zener রেগুলেটর চেক",
      exampleCode: "// দেওয়া আছে: Vin = 16V, Rs = 1 kΩ, RL = 1.2 kΩ, Vz = 10V\n// ধাপ ১: Zener খুলে V = 16 x (1.2 / (1 + 1.2)) = 16 x (1.2 / 2.2) = 8.73 V\n// ধাপ ২: যেহেতু 8.73 V < Vz (10V), তাই Zener OFF!\n// ধাপ ৩: VL = 8.73 V, Iz = 0 mA, Pz = 0 W\n// (যদি RL = 3 kΩ হতো: V = 16 x 3/4 = 12V >= 10V -> Zener ON, VL = 10V!)",
      mistakes: [
        {
          title: "পরীক্ষা না করেই সরাসরি $V_L = V_Z$ ধরে নেওয়া",
          wrong: "Zener দেখলেই $V_L = 10\\text{ V}$ বসিয়ে অঙ্ক শুরু করা (পরে $I_Z$ নেগেটিভ আসে!)।",
          right: "সবসময় আগে Voltage Divider টেস্ট করো; $V < V_Z$ হলে Zener চালু হয়নি।",
          why: "Zener এর সমান্তরালে যথেষ্ট ভোল্টেজ না পৌঁছলে Breakdown শুরুই হয় না।"
        },
        {
          title: "সিরিজ রেজিস্টর $R_S$ ছাড়া Zener সংযোগ করা",
          wrong: "সোর্সের সাথে সরাসরি Zener লাগানো।",
          right: "সবসময় সিরিজে একটি কারেন্ট-লিমিটিং রেজিস্টর $R_S$ থাকতে হবে।",
          why: "$R_S$ না থাকলে Breakdown এ অসীম কারেন্ট গিয়ে Zener পুড়ে যাবে।"
        }
      ],
      quiz: [
        {
          "q": "Zener Diode খুলে ফেলার পর যদি $V_L = 4\\text{V}$ পাওয়া যায় এবং $V_Z = 6.8\\text{V}$ হয়, তবে Zener-এর অবস্থা কী?",
          "options": [
            "Zener ON, আউটপুট 6.8V",
            "Zener OFF, আউটপুট 4V এবং $I_Z = 0$",
            "Zener পুড়ে যাবে",
            "আউটপুট 0.7V"
          ],
          "answer": 1,
          "explain": "$V_L (4\\text{V}) < V_Z (6.8\\text{V})$ হওয়ায় Zener ব্রেকডাউনে যাবে না — তাই Zener OFF থাকবে।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Zener vs Avalanche Breakdown)",
        "points": [
          "**Zener Breakdown (< 5V):** শক্তিশালী ইলেকট্রিক ফিল্ডে কোভ্যালেন্ট বন্ড ভেঙে হয়। **Avalanche Breakdown (> 6V):** উচ্চগতির ক্যারিয়ারের সংঘর্ষে (impact ionization) হয়।"
        ]
      },
      recap: [
        "প্রথম ধাপ: Zener খুলে $V = V_{\\text{in}} \\frac{R_L}{R_S + R_L}$ বের করো।",
        "$V \\ge V_Z$ -> ON ($V_L = V_Z$, $I_Z = I_S - I_L$); $V < V_Z$ -> OFF ($I_Z = 0$)।",
        "পাওয়ার চেক: $P_Z = V_Z I_Z \\le P_{Z\\max}$।"
      ],
      tasks: [
        "$V_{\\text{in}} = 20\\text{ V}$, $R_S = 220\\,\\Omega$, $V_Z = 10\\text{ V}$ এবং $R_L = 1\\text{ k}\\Omega$ হলে $I_S$, $I_L$, $I_Z$ এবং $P_Z$ বের করো।",
        "যদি লোড রেজিস্টর $R_L$ খুলে ফেলা হয় (Open Load), তবে Zener এর ভেতর দিয়ে কারেন্ট সর্বোচ্চ হয় কেন?"
      ]
    },
    {
      id: "eee_bjt_dc",
      course: "eee",
      match: /bjt.*dc|transistor.*bias|q-point|load line|fixed bias|voltage divider/,
      tag: "BJT DC Biasing",
      subtitle: "ট্রানজিস্টরের Q-Point, Active Region ও Voltage Divider Bias",
      hook: "একটা ছোট বেস কারেন্ট দিয়ে বড় কালেক্টর কারেন্ট নিয়ন্ত্রণ হয় কীভাবে? আর পরীক্ষার BJT DC Bias অঙ্কে Saturation ধরবে কীভাবে?",
      roadmap: [
        "BJT এর ৩টি Region: Cutoff, Active ও Saturation",
        "মূল সূত্র: $I_C = \\beta I_B$, $I_E = (\\beta + 1) I_B$",
        "Fixed Bias বনাম Voltage Divider Bias (Thevenin পদ্ধতি)",
        "DC Load Line ও Q-Point $(V_{CEQ}, I_{CQ})$"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ট্রানজিস্টরের Q-Point আর Biasing নিয়ে পরীক্ষার আগে হিমশিম অবস্থা।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, BJT-কে Amplifier হিসেবে চালাতে হলে ওটাকে Saturation Region-এ রাখতে হয়! আর $\\beta$ বদলালেও Fixed Bias-এর Q-Point একদম নড়ে না!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আর $I_C$ তো সবসময় $I_E$-এর চেয়ে বড় হয়, তাই না?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, $I_E = I_B + I_C$ — বাবার বয়স কি ছেলের চেয়ে কম হয়?! $I_E$ সবসময় সবচেয়ে বড়! আর পণ্ডিত শাহাদাত, Amplifier চলে **Active Region**-এ, আর Fixed Bias হলো সবচেয়ে অস্থির (সবচেয়ে স্থির হলো **Voltage Divider Bias**)!"
        },
        {
          "speaker": "হুসাইন",
          "text": "মূল ৩টা ফর্মুলা: (১) **Active Region** (Amplifier): BE Forward (`0.7V`), CB Reverse। (২) **$I_E = I_B + I_C$**, **$I_C = \\beta I_B$**, আর $I_E = (\\beta + 1)I_B$। (৩) **Voltage Divider Bias**-এ $\\beta R_E \\ge 10 R_2$ হলেই Approximate Analysis করা যায় এবং Q-Point $\\beta$-র ওপর নির্ভর করে না (সবচেয়ে স্টেবল)!"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইন একদম ক্রিস্টাল ক্লিয়ার বলেছে। এক লাইন মনে রাখো — **Amplifier = Active Region, $I_C = \\beta I_B$, আর সবচেয়ে স্টেবল Q-Point দেয় Voltage Divider Bias!**"
        }
      ],
      insight: "BJT অ্যাম্প্লিফায়ার হিসেবে কাজ করতে হলে Q-Point অবশ্যই **Active Region** এ ($V_{BE} = 0.7\\text{ V}$ এবং $V_{CE} > 0.2\\text{ V}$) থাকতে হবে।",
      steps: [
        "**মৌলিক সম্পর্ক:** $I_E = I_B + I_C$, $I_C = \\beta I_B$, $\\alpha = \\frac{\\beta}{\\beta + 1}$। সিলিকনের জন্য $V_{BE} = 0.7\\text{ V}$।",
        "**Fixed Bias সমাধান:** ইনপুট লুপে $I_B = \\frac{V_{CC} - 0.7}{R_B}$, তারপর $I_C = \\beta I_B$, এবং আউটপুট লুপে $V_{CE} = V_{CC} - I_C R_C$।",
        "**Voltage Divider Bias (Exact Thevenin):** $R_{th} = R_1 \\parallel R_2$, $V_{th} = V_{CC} \\frac{R_2}{R_1 + R_2}$, তারপর $I_B = \\frac{V_{th} - 0.7}{R_{th} + (\\beta + 1)R_E}$।",
        "**Approximate শর্ত:** যদি $\\beta R_E \\ge 10 R_2$ হয়, তবে সরাসরি $V_B = V_{th}$, $V_E = V_B - 0.7$, $I_E = V_E / R_E \\approx I_C$ ধরা যায়!"
      ],
      table: {
        title: "BJT এর ৩টি অপারেটিং অঞ্চল",
        headers: ["অঞ্চল", "BE Junction", "BC Junction", "মূল ব্যবহার"],
        rows: [
          ["Cutoff", "Reverse Biased", "Reverse Biased", "OFF সুইচ ($I_C = 0, V_{CE} = V_{CC}$)"],
          ["Active", "Forward Biased", "Reverse Biased", "Amplifier ($I_C = \\beta I_B$)"],
          ["Saturation", "Forward Biased", "Forward Biased", "ON সুইচ ($V_{CE} \\approx 0.2\\text{ V}$)"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Fixed Bias Q-Point নির্ণয়",
      exampleCode: "// দেওয়া আছে: Vcc = 12V, RB = 240 kΩ, RC = 2.2 kΩ, β = 50\n// ১. IB = (12 - 0.7) / 240k = 11.3 / 240k = 47.08 µA\n// ২. IC = β x IB = 50 x 47.08 µA = 2.35 mA\n// ৩. VCE = Vcc - IC x RC = 12 - (2.35m x 2.2k) = 12 - 5.18 = 6.82 V\n// যেহেতু VCE = 6.82 V > 0.2 V -> Active Region এ আছে! Q(6.82V, 2.35mA)",
      mistakes: [
        {
          title: "$V_{CE}$ নেগেটিভ এলেও ওটাই উত্তর লিখে দেওয়া",
          wrong: "$V_{CE} = 12 - 15 = -3\\text{ V}$ (সম্ভব নয়!)",
          right: "$V_{CE} \\le 0.2\\text{ V}$ এলেই বুঝবে ট্রানজিস্টর **Saturation** এ চলে গেছে; তখন $V_{CE} \\approx 0.2\\text{ V}$ এবং $I_{C(\\text{sat})} = \\frac{V_{CC} - 0.2}{R_C}$।",
          why: "একটি প্যাসিভ রেজিস্টর সার্কিটে $V_{CE}$ কখনোই শূন্যের নিচে নামতে পারে না।"
        },
        {
          title: "$\\beta R_E \\ge 10 R_2$ চেক না করেই Approximate পদ্ধতি বসানো",
          wrong: "শর্ত না মিললেও সরাসরি $V_B = V_{th}$ ধরে নেওয়া।",
          right: "আগে $\\beta R_E \\ge 10 R_2$ যাচাই করো; না মিললে অবশ্যই **Exact Thevenin** পদ্ধতি ব্যবহার করো।",
          why: "শর্ত না মানলে বেস কারেন্ট লোডিংয়ের কারণে উত্তর বড় ভুল হয়।"
        }
      ],
      quiz: [
        {
          "q": "একটি BJT-কে সিগন্যাল অ্যামপ্লিফায়ার (Amplifier) হিসেবে ব্যবহার করতে হলে কোন Region-এ বায়াস করতে হয়?",
          "options": [
            "Cutoff Region",
            "Saturation Region",
            "Active Region",
            "Breakdown Region"
          ],
          "answer": 2,
          "explain": "Cutoff ও Saturation সুইচ হিসেবে কাজ করে; লিনিয়ার অ্যামপ্লিফিকেশনের জন্য Active Region লাগে।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Exact Thevenin বনাম Approximate Analysis)",
        "points": [
          "**শর্ত:** $\\beta R_E \\ge 10 R_2$ না মানলে Approximate ফর্মুলা ভুল দেবে — তখন $R_{th} = R_1 \\parallel R_2$ এবং $V_{th} = V_{CC}\\frac{R_2}{R_1+R_2}$ দিয়ে Exact Analysis করতে হবে।"
        ]
      },
      recap: [
        "$I_C = \\beta I_B$, $I_E = (\\beta + 1)I_B$, $V_{BE} = 0.7\\text{ V}$।",
        "Voltage Divider Bias সবচেয়ে স্থিতিশীল ($\\beta$ বদলালেও Q-Point নড়ে না)।",
        "$V_{CE}$ নেগেটিভ এলে সাথে সাথে Saturation ধরে $I_{C(\\text{sat})}$ বের করো।"
      ],
      tasks: [
        "Fixed Bias এ $V_{CC} = 10\\text{ V}$, $R_C = 2\\text{ k}\\Omega$ হলে DC Load Line এর দুটি প্রান্তবিন্দু ($I_{C(\\text{sat})}$ ও $V_{CE(\\text{cutoff})}$) কত?",
        "Fixed Bias এর তুলনায় Voltage Divider Bias এ Q-Point বেশি স্থিতিশীল হয় কেন?"
      ]
    },
    {
      id: "eee_bjt_ac",
      course: "eee",
      match: /bjt.*ac|small.signal|re model|hybrid|amplifier|gain/,
      tag: "BJT AC Analysis",
      subtitle: "Small-Signal $r_e$ মডেল আর ভোল্টেজ গেইন ($A_v$)",
      hook: "AC সিগন্যাল ঢুকলে $V_{CC}$ সাপ্লাই কেন গ্রাউন্ড হয়ে যায়? ৪ ধাপের $r_e$ মডেল রেসিপিতে যেকোনো অ্যাম্প্লিফায়ার সমাধান করো।",
      roadmap: [
        "AC Equivalent বানানোর ২টি সোজা নিয়ম (Superposition)",
        "DC থেকে $r_e = \\frac{26\\text{ mV}}{I_E}$ বের করা",
        "Input Impedance ($Z_i$), Output Impedance ($Z_o$) ও Voltage Gain ($A_v$)",
        "কেন $A_v$ এর সামনে মাইনাস ($-$) চিহ্ন আসে ($180^\\circ$ Phase Shift)"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "AC Analysis-এর $r_e$ মডেল দেখে রাশেদ বই বন্ধ করে দিয়েছে।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে AC Analysis করার সময় DC সোর্স $V_{CC}$-কে Open Circuit করে দিবি, আর ক্যাপাসিটরগুলোকে Open করে দিবি — তাহলেই AC সার্কিট রেডি!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আর $r_e$ তো শুধু প্রশ্ন থেকেই দেওয়া থাকে, ওটার কোনো ফর্মুলা নাই!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "পণ্ডিত শাহাদাত, AC-তে $V_{CC}$-কে **Short to Ground** আর ক্যাপাসিটরকে **Short Circuit** করতে হয়! তুই Open করলে তো কোনো সিগন্যালই যাবে না!"
        },
        {
          "speaker": "হুসাইন",
          "text": "AC Analysis-এর ৩ স্টেপ: (১) আগে DC Analysis করে $I_E$ বের করো, তারপর **$r_e = \\frac{26\\text{ mV}}{I_E}$**। (২) সব DC সোর্স ($V_{CC}$) Ground-এ Short করো, সব Coupling/Bypass ক্যাপাসিটর Short করো। (৩) Common Emitter (Bypassed $R_E$) এর ভোল্টেজ গেইন **$A_v = -\\frac{R_C}{r_e}$** — মাইনাস চিহ্ন মানেই আউটপুটে **$180^\\circ$ Phase Shift**!"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইনের ৩ স্টেপেই সব AC অঙ্ক শেষ। এক লাইন মনে রাখো — **AC-তে $V_{CC}$ ও ক্যাপাসিটর Short, $r_e = 26\\text{mV}/I_E$, আর CE গেইনের মাইনাস মানে $180^\\circ$ Phase Shift!**"
        }
      ],
      insight: "AC অ্যানালাইসিসের চাবিকাঠি: (১) DC সোর্স = Ground, (২) বড় ক্যাপাসিটর = Short, (৩) DC থেকে $I_E$ এনে $r_e = \\frac{26\\text{ mV}}{I_E}$ বসাও।",
      steps: [
        "**ধাপ ১ (DC থেকে $r_e$):** আগে DC সার্কিট (ক্যাপাসিটর Open) সমাধান করে $I_E$ বের করো -> $r_e = \\frac{26\\text{ mV}}{I_E}$।",
        "**ধাপ ২ (AC Equivalent):** সব DC সোর্স গ্রাউন্ড করো, সব ক্যাপাসিটর শর্ট করো। ট্রানজিস্টরের জায়গায় $\\beta r_e$ (ইনপুটে) ও $\\beta I_b$ (আউটপুটে) বসাও।",
        "**ধাপ ৩ (Fixed Bias ফর্মুলা):** $Z_i = R_B \\parallel \\beta r_e$, $Z_o = R_C$ (যদি $r_o \\ge 10 R_C$), এবং $A_v = -\\frac{R_C}{r_e}$।",
        "**Bypass Capacitor ($C_E$) এর প্রভাব:** $C_E$ থাকলে $R_E$ শর্ট হয়ে গেইন অনেক বেশি ($A_v = -\\frac{R_C}{r_e}$); $C_E$ না থাকলে গেইন কমে যায় ($A_v \\approx -\\frac{R_C}{R_E}$) কিন্তু স্থিতিশীলতা বাড়ে।"
      ],
      table: {
        title: "Common-Emitter অ্যাম্প্লিফায়ার সূত্রাবলি ($r_o = \\infty$)",
        headers: ["কনফিগারেশন", "$Z_i$", "$Z_o$", "Voltage Gain ($A_v$)"],
        rows: [
          ["Fixed Bias", "$R_B \\parallel \\beta r_e$", "$R_C$", "$-R_C / r_e$"],
          ["Voltage Divider ($C_E$ আছে)", "$R_1 \\parallel R_2 \\parallel \\beta r_e$", "$R_C$", "$-R_C / r_e$"],
          ["Unbypassed Emitter ($C_E$ নেই)", "$R_B \\parallel \\beta(r_e + R_E)$", "$R_C$", "$-R_C / (r_e + R_E) \\approx -R_C / R_E$"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Fixed Bias এর $r_e$, $Z_i$ এবং $A_v$",
      exampleCode: "// ধরো DC অ্যানালাইসিস থেকে পাওয়া গেছে IE = 2.6 mA, β = 100, RB = 470 kΩ, RC = 3 kΩ\n// ১. re = 26 mV / 2.6 mA = 10 Ω\n// ২. β*re = 100 x 10 = 1 kΩ\n// ৩. Zi = 470 kΩ || 1 kΩ ≈ 0.998 kΩ\n// ৪. Zo = RC = 3 kΩ\n// ৫. Av = -RC / re = -3000 / 10 = -300  (মাইনাস মানে 180° Phase Shift!)",
      mistakes: [
        {
          title: "$A_v$ এর মাইনাস চিহ্ন বাদ দিয়ে দেওয়া",
          wrong: "Common-Emitter এর $A_v = +300$ লেখা।",
          right: "$A_v = -300$ লিখতে হবে।",
          why: "মাইনাস চিহ্ন প্রমাণ করে যে CE অ্যাম্প্লিফায়ারে ইনপুট ও আউটপুটের মধ্যে $180^\\circ$ ফেজ পার্থক্য আছে।"
        },
        {
          title: "$26\\text{ mV}$ কে $26\\text{ V}$ বসিয়ে দেওয়া",
          wrong: "$r_e = 26 / 2.6 = 10\\text{ k}\\Omega$ (এককের ভুল!)",
          right: "$26\\text{ mV} / 2.6\\text{ mA} = 10\\,\\Omega$ (মিলি-মিলি কাটাকাটি হয়ে ওহম থাকে!)।",
          why: "$r_e$ সবসময় কয়েক ওহম থেকে কয়েক দশ ওহমের মধ্যে হয়, কিলোহমে নয়।"
        }
      ],
      quiz: [
        {
          "q": "যদি DC Analysis-এ $I_E = 2\\text{ mA}$ পাওয়া যায়, তবে $r_e$-এর মান কত হবে?",
          "options": [
            "26 Ω",
            "13 Ω",
            "52 Ω",
            "2 Ω"
          ],
          "answer": 1,
          "explain": "$r_e = \\frac{26\\text{ mV}}{I_E} = \\frac{26\\text{ mV}}{2\\text{ mA}} = 13\\,\\Omega$।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Unbypassed $R_E$-র প্রভাব)",
        "points": [
          "**Bypass ক্যাপাসিটর $C_E$ না থাকলে:** গেইন কমে $A_v \\approx -\\frac{R_C}{R_E}$ হয়, কিন্তু ইনপুট ইম্পিড্যান্স ($Z_i$) অনেক বাড়ে এবং গেইন অনেক বেশি স্টেবল হয়।"
        ]
      },
      recap: [
        "$r_e = \\frac{26\\text{ mV}}{I_E}$ (মিলি-ভোল্ট / মিলি-অ্যাম্পিয়ার = ওহম)।",
        "CE অ্যাম্প্লিফায়ারে $A_v = -\\frac{R_C}{r_e}$ ($180^\\circ$ ফেজ উল্টে যায়)।",
        "AC Equivalent এ $V_{CC}$ -> Ground এবং বড় Capacitor -> Short।"
      ],
      tasks: [
        "যদি $I_E = 1.3\\text{ mA}$ এবং $R_C = 2\\text{ k}\\Omega$ হয়, তবে Bypassed CE অ্যাম্প্লিফায়ারের $r_e$ ও $A_v$ কত হবে?",
        "Emitter Bypass Capacitor ($C_E$) খুলে ফেললে ভোল্টেজ গেইন ও ইনপুট ইম্পিডেন্সের কী পরিবর্তন হয়?"
      ]
    },
    {
      id: "eee_fet",
      course: "eee",
      match: /fet|jfet|mosfet|shockley|pinch|cmos/,
      tag: "FET & MOSFET",
      subtitle: "JFET, Shockley সমীকরণ আর MOSFET (CMOS)",
      hook: "BJT যেখানে কারেন্ট খায়, FET সেখানে প্রায় শূন্য গেট কারেন্টেই চলে কীভাবে? আধুনিক CPU তে কোটি কোটি MOSFET ব্যবহারের কারণ বুঝে নাও।",
      roadmap: [
        "BJT (Current-Controlled) বনাম FET (Voltage-Controlled)",
        "JFET এর Pinch-Off ভোল্টেজ ($V_P$) ও Shockley সমীকরণ",
        "Depletion বনাম Enhancement MOSFET",
        "Self-Bias ও Transconductance ($g_m$)"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্লাসের পর BJT আর FET-এর পার্থক্য নিয়ে আড্ডা।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, BJT আর FET দুটোই Current-Controlled ডিভাইস! আর JFET-এর Gate-এ নাকি অনেক বেশি কারেন্ট ঢোকে!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাহলে $V_{GS} = 0$ দিলে JFET-এ কি $I_D = 0$ হয়ে যাবে?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, $V_{GS} = 0$ দিলে JFET-এ **সর্বোচ্চ কারেন্ট ($I_{DSS}$)** বয়, $0$ না! $I_D = 0$ হয় $V_{GS} = V_P$ (Pinch-off)-এ! আর পণ্ডিত শাহাদাত, FET হলো **Voltage-Controlled**, আর এর Gate কারেন্ট প্রায় শূন্য ($I_G \\approx 0$)!"
        },
        {
          "speaker": "হুসাইন",
          "text": "মূল কথা: (১) **BJT = Current-Controlled** (Bipolar), **FET = Voltage-Controlled** (Unipolar, হাই ইনপুট ইম্পিড্যান্স, $I_G \\approx 0$)। (২) **Shockley Equation:** $I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2$। (৩) **CMOS** (NMOS + PMOS) আধুনিক CPU-তে ব্যবহৃত হয় কারণ এর স্ট্যাটিক পাওয়ার খরচ প্রায় শূন্য!"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইনের কথাই সঠিক। এক লাইন মনে রাখো — **FET হলো Voltage-Controlled ($I_G \\approx 0$), $V_{GS}=0$-এ কারেন্ট সর্বোচ্চ ($I_{DSS}$), আর $V_{GS}=V_P$-এ কারেন্ট ০!**"
        }
      ],
      insight: "JFET এ $I_G = 0\\text{ A}$, $I_D = I_S$, এবং ড্রেন কারেন্ট নিয়ন্ত্রিত হয় Shockley এর অ-রৈখিক (quadratic) সমীকরণে: $I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2$।",
      steps: [
        "**BJT বনাম FET:** BJT বাইপোলার (ইলেকট্রন ও হোল উভয়ই) ও Current-controlled; FET ইউনিপোলার (কেবল মেজরিটি চার্জ) ও Voltage-controlled।",
        "**Shockley's Equation (JFET ও D-MOSFET):** $I_D = I_{DSS}\\left(1 - \\frac{V_{GS}}{V_P}\\right)^2$। যখন $V_{GS} = 0$, তখন সর্বোচ্চ কারেন্ট $I_D = I_{DSS}$; যখন $V_{GS} = V_P$, তখন $I_D = 0$ (Pinch-off)।",
        "**Enhancement MOSFET (E-MOSFET):** শুরুতে কোনো চ্যানেল থাকে না (Normally OFF)। $V_{GS} > V_{GS(th)}$ (Threshold) হলেই চ্যানেল তৈরি হয়: $I_D = k(V_{GS} - V_{GS(th)})^2$।",
        "**Transconductance ($g_m$):** $g_{m0} = \\frac{2 I_{DSS}}{|V_P|}$ এবং $g_m = g_{m0}\\left(1 - \\frac{V_{GS}}{V_P}\\right)$।"
      ],
      table: {
        title: "BJT বনাম JFET বনাম E-MOSFET",
        headers: ["বৈশিষ্ট্য", "BJT", "JFET", "E-MOSFET"],
        rows: [
          ["নিয়ন্ত্রণকারী রাশি", "Base Current ($I_B$)", "Gate Voltage ($V_{GS}$)", "Gate Voltage ($V_{GS}$ ইনসুলেটেড)"],
          ["ইনপুট ইম্পিডেন্স", "তুলনামূলক কম (কিলোহম)", "খুব বেশি ($\\text{M}\\Omega$)", "অত্যন্ত বেশি ($10^{12}\\,\\Omega$+)"],
          ["সাধারণ অবস্থা ($V_{GS}=0$)", "OFF ($I_B=0$)", "Normally ON ($I_D = I_{DSS}$)", "Normally OFF ($I_D = 0$)"],
          ["থার্মাল রানঅ্যাওয়ে", "হতে পারে", "হয় না (নেগেটিভ টেম্প কো-এফিশিয়েন্ট)", "হয় না (IC/CPU এর ভিত্তি)"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Shockley সমীকরণ দিয়ে $I_D$ ও $g_m$",
      exampleCode: "// দেওয়া আছে: n-channel JFET, IDSS = 8 mA, Vp = -4 V, VGS = -2 V\n// ১. ID = IDSS * (1 - VGS/Vp)^2 = 8 * (1 - (-2)/(-4))^2\n//       = 8 * (1 - 0.5)^2 = 8 * 0.25 = 2 mA\n// ২. gm0 = (2 * IDSS) / |Vp| = (2 * 8 mA) / 4 V = 4 mS\n// ৩. gm  = gm0 * (1 - VGS/Vp) = 4 * (1 - 0.5) = 2 mS",
      mistakes: [
        {
          title: "Shockley সমীকরণের বর্গ (`^2`) দিতে ভুলে যাওয়া",
          wrong: "$I_D = 8 \\times (1 - 0.5) = 4\\text{ mA}$",
          right: "$I_D = 8 \\times (1 - 0.5)^2 = 2\\text{ mA}$",
          why: "FET এর ট্রান্সফার কার্ভ সরলরেখা নয়, প্যারাবোলা (বর্গীয়)।"
        },
        {
          title: "n-channel JFET এ $V_{GS}$ পজিটিভ বসিয়ে দেওয়া",
          wrong: "$V_{GS} = +2\\text{ V}$ হলে সূত্র লাগানো।",
          right: "n-channel JFET এ গেট-সোর্স রিভার্স বায়াসড থাকে, তাই $V_P < V_{GS} \\le 0$।",
          why: "পজিটিভ $V_{GS}$ কেবল D-MOSFET ও E-MOSFET এ ব্যবহৃত হয়।"
        }
      ],
      quiz: [
        {
          "q": "একটি JFET-এ $I_{DSS} = 12\\text{ mA}$, $V_P = -4\\text{V}$ এবং $V_{GS} = -2\\text{V}$ হলে $I_D$ কত?",
          "options": [
            "12 mA",
            "6 mA",
            "3 mA",
            "0 mA"
          ],
          "answer": 2,
          "explain": "$I_D = 12\\left(1 - \\frac{-2}{-4}\\right)^2 = 12 \\times (0.5)^2 = 12 \\times 0.25 = 3\\text{ mA}$।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Enhancement বনাম Depletion MOSFET)",
        "points": [
          "**E-MOSFET:** $V_{GS} = 0$-এ কোনো চ্যানেল থাকে না (Normally OFF); $V_{GS} > V_{th}$ হলেই কারেন্ট বয়। ডিজিটাল চিপে এটাই বেশি ব্যবহৃত হয়।"
        ]
      },
      recap: [
        "FET = Voltage-controlled, $I_G = 0$, অত্যন্ত উচ্চ ইনপুট ইম্পিডেন্স।",
        "JFET: $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$ (বর্গ ভুলো না!)।",
        "E-MOSFET = Normally OFF ($V_{GS} > V_{th}$ এ চালু), আধুনিক ডিজিটাল চিপের মূল ভিত্তি।"
      ],
      tasks: [
        "একটি JFET এর $I_{DSS} = 12\\text{ mA}$ এবং $V_P = -6\\text{ V}$। $V_{GS} = -3\\text{ V}$ এবং $V_{GS} = -6\\text{ V}$ এ $I_D$ কত হবে?",
        "দ্রুত স্কেচ করার শর্টকাট: $V_{GS} = 0.3 V_P$ হলে $I_D$ কত অংশ $I_{DSS}$ হয়? ($\\approx 0.5 I_{DSS}$)"
      ]
    },
    {
      id: "eee_opamp",
      course: "eee",
      match: /op-?amp|operational|inverting|non-?inverting|summing|integrator|differentiator/,
      tag: "Op-Amp Circuits",
      subtitle: "Ideal Op-Amp এর ২টি গোল্ডেন রুল ও সব সার্কিট",
      hook: "মাত্র ২টি গোল্ডেন রুল জানলে Inverting, Non-Inverting, Summing, Voltage Follower — সব Op-Amp সার্কিট ৩০ সেকেন্ডে বের করা যায়!",
      roadmap: [
        "Ideal Op-Amp এর বৈশিষ্ট্য ($A_{OL} = \\infty, Z_i = \\infty, Z_o = 0$)",
        "নেগেটিভ ফিডব্যাকের ২টি গোল্ডেন রুল (Virtual Short)",
        "Inverting, Non-Inverting, Summing ও Buffer সার্কিট",
        "CMRR এবং Slew Rate"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "Op-Amp সার্কিট দেখে রাশেদ ভয় পেয়েছে, আর শাহাদাত পণ্ডিতি শুরু করেছে।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে Non-Inverting Amplifier-এর গেইন হলো $-R_f/R_1$, আর Inverting-এর গেইন হলো $1 + R_f/R_1$ — খালি দুটো ফর্মুলা বসালেই হলো!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আর Ideal Op-Amp-এর ইনপুট পিনে তো অনেক কারেন্ট ঢোকে, তাই না?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "পণ্ডিত শাহাদাত আবার দুই ফর্মুলা অদলবদল করে ফেলেছে! নামেই লেখা **Inverting** মানে উল্টাবে → মাইনাস চিহ্ন (`-Rf/R1`)! আর **Non-Inverting** পজিটিভ (`1 + Rf/R1`)!"
        },
        {
          "speaker": "হুসাইন",
          "text": "Ideal Op-Amp-এর মাত্র ২টা গোল্ডেন রুল জানলেই যেকোনো সার্কিট সলভ হবে: (১) **ইনপুট কারেন্ট শূন্য** ($I_+ = I_- = 0$, কারণ $Z_{in} = \\infty$)। (২) **Virtual Short** (Negative Feedback থাকলে $V_+ = V_-$)। এখান থেকেই আসে: Inverting $A_v = -\\frac{R_f}{R_1}$, Non-Inverting $A_v = 1 + \\frac{R_f}{R_1}$, আর Voltage Follower-এর গেইন = $1$।"
        },
        {
          "speaker": "রাফা ম্যাম",
          "text": "হুসাইনের ২ গোল্ডেন রুলই যথেষ্ট। এক লাইন মনে রাখো — **ইনপুট কারেন্ট ০, আর Negative Feedback-এ $V_+ = V_-$ (Virtual Short)!**"
        }
      ],
      insight: "Negative Feedback থাকলে সবসময় ২টি নিয়ম খাটে: **(১) $I_+ = I_- = 0$** এবং **(২) $V_+ = V_-$ (Virtual Short)**। এই দুটি দিয়েই যেকোনো Op-Amp সার্কিটের KCL লেখা যায়।",
      steps: [
        "**Inverting Amplifier:** ইনপুট যায় $(-)$ পিনে, $(+)$ গ্রাউন্ডে। $V_o = -\\frac{R_f}{R_1} V_{\\text{in}}$ ($180^\\circ$ ফেজ শিফট)।",
        "**Non-Inverting Amplifier:** ইনপুট যায় $(+)$ পিনে। $V_o = \\left(1 + \\frac{R_f}{R_1}\\right) V_{\\text{in}}$ (কোনো ফেজ শিফট নেই, গেইন সবসময় $\\ge 1$)।",
        "**Voltage Follower (Buffer):** $R_f = 0, R_1 = \\infty$ হলে $V_o = V_{\\text{in}}$ ($A_v = 1$) — উচ্চ ইনপুট ও নিম্ন আউটপুট ইম্পিডেন্সের জন্য Impedance Matching এ ব্যবহৃত হয়।",
        "**Summing Amplifier:** Inverting ইনপুটে একাধিক রেজিস্টর যোগ করলে $V_o = -R_f\\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\dots\\right)$।"
      ],
      table: {
        title: "গুরুত্বপূর্ণ Op-Amp সার্কিট চিটশিট",
        headers: ["সার্কিট", "আউটপুট ভোল্টেজ ($V_o$)", "মূল বৈশিষ্ট্য"],
        rows: [
          ["Inverting Amplifier", "$-\\frac{R_f}{R_1} V_{\\text{in}}$", "$180^\\circ$ ফেজ উল্টে দেয়"],
          ["Non-Inverting Amplifier", "$\\left(1 + \\frac{R_f}{R_1}\\right) V_{\\text{in}}$", "ইন-ফেজ, উচ্চ $Z_i$"],
          ["Voltage Follower", "$V_{\\text{in}}$ ($A_v = 1$)", "Impedance Matching / Buffer"],
          ["Inverting Integrator", "$-\\frac{1}{RC}\\int V_{\\text{in}}\\,dt$", "ফিডব্যাকে Capacitor থাকে"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Summing Amplifier আউটপুট",
      exampleCode: "// দেওয়া আছে: Rf = 10 kΩ, R1 = 5 kΩ (V1 = 2V), R2 = 10 kΩ (V2 = 3V)\n// Vo = -Rf * (V1/R1 + V2/R2)\n//    = -10k * (2/5k + 3/10k)\n//    = -10 * (0.4 + 0.3) = -10 * 0.7 = -7 V\n// (যদি ±15V সাপ্লাই থাকে, -7V নিরাপদ সীমার মধ্যেই আছে!)",
      mistakes: [
        {
          title: "Supply Rail ছাড়িয়ে আউটপুট লিখে ফেলা",
          wrong: "$\\pm 12\\text{ V}$ সাপ্লাই থাকা সত্ত্বেও $V_o = -20\\text{ V}$ লেখা।",
          right: "আউটপুট কখনোই পাওয়ার সাপ্লাই ভোল্টেজ ($\\pm V_{CC}$) ছাড়াতে পারে না — এটি $-12\\text{ V}$ এ ক্লিপ (Saturate) হয়ে যাবে!",
          why: "Op-Amp সাপ্লাইয়ের বাইরে থেকে অতিরিক্ত ভোল্টেজ তৈরি করতে পারে না।"
        },
        {
          title: "Positive Feedback এ Virtual Short বসিয়ে দেওয়া",
          wrong: "Schmitt Trigger / Comparator সার্কিটে $V_+ = V_-$ ধরা।",
          right: "Virtual Short ($V_+ = V_-$) **কেবল Negative Feedback** থাকলেই প্রযোজ্য!",
          why: "Positive feedback বা Open-loop এ আউটপুট সরাসরি $+V_{\\text{sat}}$ বা $-V_{\\text{sat}}$ এ চলে যায়।"
        }
      ],
      quiz: [
        {
          "q": "একটি Non-Inverting Op-Amp সার্কিটে $R_1 = 2\\text{ k}\\Omega$ এবং $R_f = 10\\text{ k}\\Omega$ হলে ভোল্টেজ গেইন $A_v$ কত?",
          "options": [
            "-5",
            "5",
            "6",
            "-6"
          ],
          "answer": 2,
          "explain": "Non-Inverting গেইন $A_v = 1 + \\frac{R_f}{R_1} = 1 + \\frac{10}{2} = 6$।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (CMRR ও Slew Rate)",
        "points": [
          "**CMRR (Common-Mode Rejection Ratio):** নয়েজ (কমন সিগন্যাল) বাদ দেওয়ার ক্ষমতা; Ideal-এ $\\infty$।",
          "**Slew Rate:** আউটপুট ভোল্টেজ প্রতি মাইক্রোসেকেন্ডে সর্বোচ্চ কত দ্রুত বদলাতে পারে ($\\text{V}/\\mu\\text{s}$)।"
        ]
      },
      recap: [
        "গোল্ডেন রুল (Negative Feedback): $I_+ = I_- = 0$ এবং $V_+ = V_-$।",
        "Inverting: $-R_f/R_1$; Non-Inverting: $1 + R_f/R_1$; Buffer: $A_v = 1$।",
        "সবশেষে চেক করো $|V_o| \\le V_{\\text{supply}}$ কি না।"
      ],
      tasks: [
        "একটি Non-Inverting অ্যাম্প্লিফায়ারে $R_1 = 2\\text{ k}\\Omega$, $R_f = 18\\text{ k}\\Omega$ এবং $V_{\\text{in}} = 0.5\\text{ V}$ হলে $V_o$ কত?",
        "CMRR (Common-Mode Rejection Ratio) বেশি হওয়া ভালো কেন — ১ লাইনে লেখো।"
      ]
    },

    // ==================== 05 - EEE LAB (EEE-2122) ====================
    {
      id: "eeelab_mid",
      course: "eeeLab",
      match: /exp-1|exp-2|exp-3|exp-4|diode|rectifier|clipper|zener|breadboard|mid/,
      tag: "EEE Lab (Mid)",
      subtitle: "Breadboard সংযোগ, Oscilloscope আর ডায়োড ল্যাব",
      hook: "ব্রেডবোর্ডে সার্কিট বানাতে গিয়ে শর্ট হয়ে যাচ্ছে? আর Oscilloscope এ $V_{pp}$ মাপার সঠিক হিসাবটা কী? ল্যাবের সব টিপস এক জায়গায়।",
      roadmap: [
        "Breadboard এর ভেতরের কানেকশন (লম্বা পাওয়ার রেল বনাম মাঝের ৫-পিন কলাম)",
        "ডায়োডের সিলভার রিং = Cathode (-)",
        "Oscilloscope এ ভোল্টেজ ও ফ্রিকোয়েন্সি গণনা",
        "মিড ল্যাব ভাইভার ৪টি কমন প্রশ্ন"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "EEE ল্যাবে সার্কিট বানিয়ে রাশেদ মাল্টিমিটার ধরতেই ফিউস উড়ে গেল!"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে কারেন্ট মাপতে হলে মাল্টিমিটারের প্রোব দুটো রেজিস্টরের দুই মাথায় Parallel-এ ধরলেই হয়! আর ডায়োডের সিলভার দাগওয়ালা মাথাটা হলো Anode (`+`)!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তোর কথা শুনে `mA` মোডে Parallel-এ ধরলাম, আর মিটার বন্ধ হয়ে গেল! স্যার এলে এখন কী বলব?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, শাহাদাতের কথা শুনে ল্যাবের মিটারটাই শহীদ করে দিলি! **Voltage মাপে Parallel-এ, আর Current মাপে সার্কিট খুলে Series-এ!** আর ডায়োডের সিলভার দাগ মানে **Cathode (`-`)**, Anode না!"
        },
        {
          "speaker": "হুসাইন",
          "text": "ল্যাবে প্যারা না খাওয়ার ৪টা নিয়ম: (১) ব্রেডবোর্ডের মাঝখানের ৫ ছিদ্র একসাথে শর্ট করা (লম্বালম্বি), আর ওপর-নিচের পাওয়ার রেইল আড়াআড়ি শর্ট। (২) ডায়োডের সিলভার/কালো ব্যান্ড = **Cathode (`-`)**। (৩) Voltage = Parallel, Current = Series (`mA` ছিদ্রে লাল তার)। (৪) অসিলোস্কোপে আউটপুট না এলে আগে চেক করো **সবার Ground কমন করা কিনা** এবং Coupling `DC`-তে আছে কিনা!"
        },
        {
          "speaker": "মাহজাবিন ম্যাম",
          "text": "ল্যাবে এই ৪টা চেক করলে ৯০% সমস্যা ২ সেকেন্ডে মিটে যাবে। এক লাইন মনে রাখো — **ভোল্টেজ Parallel, কারেন্ট Series, সিলভার দাগ Cathode (`-`), আর সবার Ground এক লাইনে!**"
        }
      ],
      insight: "ব্রেডবোর্ডে উপরের-নিচের পাওয়ার রেল চলে **আনুভূমিকভাবে**, আর মাঝের ৫-হোল গ্রুপগুলো যুক্ত থাকে **উল্লম্বভাবে**।",
      steps: [
        "**ডায়োডের প্রান্ত চেনা:** কালো বডির এক প্রান্তে যে সিলভার/সাদা রিং থাকে সেটি **Cathode (-)**, অন্য প্রান্ত **Anode (+)**।",
        "**মাল্টিমিটার ডায়োড টেস্ট:** লাল প্রোব Anode এ আর কালো Cathode এ ধরলে সিলিকন ডায়োড `0.5V–0.7V` দেখাবে; উল্টো ধরলে `OL` (Open Loop)।",
        "**Oscilloscope পরিমাপ:** $V_{pp} = \\text{Vertical Divisions} \\times \\text{Volts/Div}$; $T = \\text{Horizontal Divisions} \\times \\text{Time/Div}$; $f = 1/T$।",
        "**সেফটি চেক:** পাওয়ার অন করার আগে দেখে নাও Function Generator ও Oscilloscope এর কালো (Ground) ক্লিপ একই কমন গ্রাউন্ডে আছে কি না!"
      ],
      table: {
        title: "ল্যাব যন্ত্রপাতি ও সঠিক ব্যবহার",
        headers: ["যন্ত্র", "কী মাপে / দেয়", "সতর্কতা"],
        rows: [
          ["Voltmeter / DMM (V)", "ভোল্টেজ (Parallel এ)", "সার্কিটের সমান্তরালে ধরবে"],
          ["Ammeter / DMM (mA)", "কারেন্ট (Series এ)", "সার্কিট ভেঙে সিরিজে বসাবে — কখনো প্যারালালে নয়!"],
          ["Oscilloscope", "সময়-ভিত্তিক ওয়েভফর্ম", "Bridge Rectifier এ গ্রাউন্ড ক্লিপ শর্ট হওয়া থেকে সাবধান"]
        ]
      },
      exampleTitle: "ল্যাব হিসাব — Oscilloscope রিডিং থেকে $V_{rms}$ ও $f$",
      exampleCode: "// স্ক্রিনে একটি সাইন ওয়েভের উচ্চতা = 4 ঘর (VOLTS/DIV = 5V)\n// ১ পূর্ণ চক্রে প্রস্থ = 4 ঘর (TIME/DIV = 5 ms)\n// ১. Vpp = 4 x 5V = 20 V  ->  Vm = 10 V  ->  Vrms = 10 / 1.414 = 7.07 V\n// ২. পর্যায়কাল T = 4 x 5 ms = 20 ms = 0.02 s\n// ৩. ফ্রিকোয়েন্সি f = 1 / 0.02 = 50 Hz",
      mistakes: [
        {
          title: "Ammeter কে ভোল্টমিটারের মতো প্যারালালে লাগানো",
          wrong: "রেজিস্টরের দুই প্রান্তে সরাসরি Ammeter ধরা।",
          right: "রেজিস্টরের এক পা খুলে তার সাথে সিরিজে Ammeter বসাও।",
          why: "Ammeter এর রোধ প্রায় শূন্য; প্যারালালে ধরলে ফিউজ উড়ে যায়!"
        },
        {
          title: "ক্যাপাসিটরের পোলারিটি উল্টো লাগানো",
          wrong: "Electrolytic Capacitor এর মাইনাস চিহ্নিত খাটো পা পজিটিভে লাগানো।",
          right: "সাদা স্ট্রাইপ/খাটো পা সবসময় নেগেটিভ (গ্রাউন্ড) দিকে রাখবে।",
          why: "উল্টো লাগালে ইলেক্ট্রোলাইটিক ক্যাপাসিটর গরম হয়ে ফেটে যেতে পারে।"
        }
      ],
      quiz: [
        {
          "q": "ডায়োড `1N4007`-এর গায়ে যে সিলভার রঙের ব্যান্ড (দাগ) থাকে, সেটি কোন প্রান্ত নির্দেশ করে?",
          "options": [
            "Anode (+)",
            "Cathode (-)",
            "Ground",
            "কোনো দিক নেই"
          ],
          "answer": 1,
          "explain": "সিলভার/কালো ব্যান্ড সবসময় Cathode (`-`) প্রান্ত নির্দেশ করে।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (ব্রেডবোর্ডের গোপন ট্র্যাপ)",
        "points": [
          "**Split Power Rail Trap:** অনেক বড় ব্রেডবোর্ডের লাল/নীল পাওয়ার লাইনের মাঝখানে ফাঁকা (break) থাকে — দুই পাশ জোড়া না দিলে অর্ধেক বোর্ডে পাওয়ার যায় না!"
        ]
      },
      recap: [
        "ডায়োডের সিলভার ব্যান্ড = Cathode (-)।",
        "Voltmeter = Parallel, Ammeter = Series।",
        "$V_{pp} = \\text{Div} \\times \\text{Volts/Div}$, $f = 1 / (\\text{Div} \\times \\text{Time/Div})$।"
      ],
      tasks: [
        "Oscilloscope এ `TIME/DIV = 2 ms` থাকা অবস্থায় একটি পূর্ণ তরঙ্গ ৫ ঘর জায়গা নিলে ফ্রিকোয়েন্সি কত Hz?",
        "সিলিকন ডায়োডের IV ক্যারেক্টারিস্টিক গ্রাফে ০.৭ ভোল্টের পর কারেন্ট হঠাৎ খাড়া উপরের দিকে ওঠে কেন?"
      ]
    },
    {
      id: "eeelab_final",
      course: "eeeLab",
      match: /exp-5|exp-6|exp-7|exp-8|bjt|transistor|op-?amp|741|amplifier|final/,
      tag: "EEE Lab (Final)",
      subtitle: "BJT পিনআউট আর IC 741 Op-Amp ল্যাব গাইড",
      hook: "IC 741 এর পিন গুনবে কোন দিক থেকে? আর ট্রানজিস্টরের Base-Collector-Emitter মাল্টিমিটার দিয়ে ১ মিনিটে চেনার কায়দা কী?",
      roadmap: [
        "IC 741 এর ৮টি পিনের অবস্থান (Notch বাম দিকে রেখে কাউন্টার-ক্লকওয়াইজ)",
        "Dual Power Supply ($+12\\text{ V}, 0\\text{ V}, -12\\text{ V}$) সংযোগ",
        "মাল্টিমিটারে BJT এর পিন ও NPN/PNP শনাক্তকরণ",
        "ফাইনাল ল্যাব ভাইভার গুরুত্বপূর্ণ প্রশ্ন"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ফাইনাল EEE ল্যাবে IC 741 আর BC547 ট্রানজিস্টর হাতে নিয়ে সবাই কনফিউজড।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে `BC547` আর `2N2222` দুইটা ট্রানজিস্টরের পা (pinout) তো একই — চ্যাপ্টা দিক সামনে ধরলে বাঁ থেকে `E-B-C`! আর `IC 741`-এ পিন গোনা হয় ঘড়ির কাঁটার দিকে!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আমি তো `IC 741`-এ `+12V` দিলাম পিন ৪-এ আর `-12V` দিলাম পিন ৭-এ — এখন চিপটা থেকে পোড়া গন্ধ আসছে কেন?!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "পাওয়ার অফ কর রাশেদ! পিন ৭ হলো `+Vcc` আর পিন ৪ হলো `-Vcc` — তুই উল্টো লাগিয়ে IC-টাকে বারবিকিউ বানিয়ে ফেলেছিস! আর `BC547`-এর পা হলো **C-B-E**, `2N2222`-এর ঠিক উল্টো!"
        },
        {
          "speaker": "হুসাইন",
          "text": "ল্যাবে পাওয়ার অন করার আগে এই ২টা পিনআউট মিলিয়ে নিবি: (১) **BC547 (চ্যাপ্টা দিক সামনে):** বাঁ থেকে **C – B – E**; আর **2N2222:** বাঁ থেকে **E – B – C**। (২) **IC 741 (খাঁজ/ডট ওপরে):** ঘড়ির কাঁটার **উল্টো দিকে (U-শেপে)** পিন ১–৮ গুনবে — Pin 2 = `-In`, Pin 3 = `+In`, **Pin 4 = `-Vcc`**, Pin 6 = `Out`, **Pin 7 = `+Vcc`**!"
        },
        {
          "speaker": "মাহজাবিন ম্যাম",
          "text": "হুসাইনের পিনআউট কার্ডটা ফোনে সেভ রাখো। এক লাইন মনে রাখো — **IC 741-এ Pin 7 (+Vcc), Pin 4 (-Vcc), আর পাওয়ার অন করার আগে দুবার পিন চেক!**"
        }
      ],
      insight: "IC 741 এ পিন 2 = Inverting $(-)$, পিন 3 = Non-Inverting $(+)$, পিন 6 = Output, পিন 7 = $+V_{CC}$, এবং পিন 4 = $-V_{EE}$।",
      steps: [
        "**IC 741 পিনআউট:** খাঁজ (Notch) বাম পাশে ধরো -> নিচে `1, 2(-), 3(+), 4(-Vee)`; উপরে ডান থেকে `5, 6(Out), 7(+Vcc), 8(NC)`।",
        "**BJT Base ও ধরন শনাক্তকরণ:** মাল্টিমিটার ডায়োড মোডে রেখে যে পিনে লাল প্রোব স্থির রাখলে বাকি দুটি পিনে `~0.7V` দেখায়, সেটি **NPN এর Base**। কালো প্রোব স্থির রাখলে দুটিতেই `~0.7V` দেখালে সেটি **PNP এর Base**।",
        "**Collector বনাম Emitter চেনা:** Base-Emitter রিডিং Base-Collector রিডিংয়ের চেয়ে সামান্য বেশি হয় (যেমন `0.71V` বনাম `0.69V`) কারণ Emitter বেশি ডোপড।",
        "**Clipping পরীক্ষা:** অ্যাম্প্লিফায়ারের আউটপুট মাথা সমান হয়ে গেলে (clip হয়ে গেলে) ইনপুট সিগন্যালের Amplitude কমাও।"
      ],
      table: {
        title: "IC 741 (8-Pin DIP) দ্রুত পিনআউট রেফারেন্স",
        headers: ["পিন নম্বর", "নাম", "কাজ"],
        rows: [
          ["Pin 2", "Inverting Input $(-)$", "ইনপুট দিলে আউটপুট $180^\\circ$ উল্টে যায়"],
          ["Pin 3", "Non-Inverting Input $(+)$", "ইনপুট দিলে আউটপুট একই ফেজে থাকে"],
          ["Pin 4", "$-V_{EE}$", "নেগেটিভ পাওয়ার সাপ্লাই (যেমন $-12\\text{ V}$ বা $-15\\text{ V}$ )"],
          ["Pin 6", "Output ($V_o$)", "অ্যামপ্লিফায়েড আউটপুট নেওয়া হয়"],
          ["Pin 7", "$+V_{CC}$", "পজিটিভ পাওয়ার সাপ্লাই (যেমন $+12\\text{ V}$ বা $+15\\text{ V}$)"]
        ]
      },
      exampleTitle: "ল্যাব যাচাই — IC 741 Inverting অ্যাম্প্লিফায়ার ($R_1 = 1\\text{ k}\\Omega, R_f = 10\\text{ k}\\Omega$)",
      exampleCode: "// প্রত্যাশিত গেইন Av = -Rf / R1 = -10k / 1k = -10\n// ইনপুট দিলে: Vin = 0.5 Vpp (1 kHz সাইন ওয়েভ)\n// আউটপুট পাবে: Vo = 5.0 Vpp, তবে ইনপুটের চেয়ে 180° উল্টো ফেজে!\n// (যদি ইনপুট 3 Vpp দাও -> প্রত্যাশিত 30 Vpp, কিন্তু ±12V সাপ্লাইয়ে ~22 Vpp এ ক্লিপ হবে)",
      mistakes: [
        {
          title: "IC 741 এর পিন ৭ ও ৪ উল্টো সাপ্লাই দেওয়া",
          wrong: "পিন ৪ এ $+12\\text{ V}$ আর পিন ৭ এ $-12\\text{ V}$ দেওয়া।",
          right: "সবসময় পিন ৭ = $+V_{CC}$ এবং পিন ৪ = $-V_{EE}$।",
          why: "উল্টো সাপ্লাই দিলে কয়েক সেকেন্ডেই IC 741 গরম হয়ে নষ্ট হয়ে যায়!"
        },
        {
          title: "IC কে ব্রেডবোর্ডের মাঝের খাঁজ ছাড়া বসানো",
          wrong: "একই পাশে ৮ পিন বসিয়ে দেওয়া।",
          right: "IC সবসময় ব্রেডবোর্ডের মাঝের খাঁজের (Center Trench) দুই পাশে বসাতে হবে।",
          why: "তা না হলে বিপরীত পিনগুলো একে অপরের সাথে শর্ট হয়ে যাবে।"
        }
      ],
      quiz: [
        {
          "q": "IC 741 Op-Amp-এ `+Vcc` এবং `-Vcc` কোন দুটি পিনে সংযোগ দিতে হয়?",
          "options": [
            "Pin 1 (+Vcc) এবং Pin 8 (-Vcc)",
            "Pin 7 (+Vcc) এবং Pin 4 (-Vcc)",
            "Pin 4 (+Vcc) এবং Pin 7 (-Vcc)",
            "Pin 2 (+Vcc) এবং Pin 3 (-Vcc)"
          ],
          "answer": 1,
          "explain": "IC 741-এ Pin 7 = `+Vcc`, Pin 4 = `-Vcc`, Pin 2 = Inverting Input, Pin 3 = Non-Inverting Input, Pin 6 = Output।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (মাল্টিমিটার দিয়ে BJT টেস্ট)",
        "points": [
          "**Base চেনার উপায়:** মাল্টিমিটার Diode মোডে রেখে যে পিনে লাল প্রোব ধরলে অন্য দুই পিনে `~0.7V` দেখায়, সেটিই NPN ট্রানজিস্টরের **Base** (Emitter-এ সামান্য বেশি ভোল্টেজ ড্রপ দেখায়)।"
        ]
      },
      recap: [
        "IC 741 পিন: `2(-), 3(+), 4(-Vee), 6(Out), 7(+Vcc)`।",
        "অ্যাম্প্লিফায়ার ল্যাবে ক্লিপ হলে ইনপুট Amplitude কমাও।",
        "NPN এ লাল প্রোব Base এ রেখে বাকি দুই পিনে `~0.7V` পাওয়া যায়।"
      ],
      tasks: [
        "IC 741 এ যদি $R_1 = 2.2\\text{ k}\\Omega$ ও $R_f = 22\\text{ k}\\Omega$ দিয়ে Non-Inverting অ্যাম্প্লিফায়ার বানাও, তবে $V_{\\text{in}} = 0.4\\text{ V}_{pp}$ এর জন্য আউটপুট কত হবে?",
        "মাল্টিমিটারে কোনো ট্রানজিস্টরের তিনটি পিনের যেকোনো জোড়ায় `0.00V` দেখালে কী বুঝবে?"
      ]
    },

    // ==================== 06 - STATISTICS (STA-2211) ====================
    {
      id: "stat_central",
      course: "stat",
      match: /central tendency|mean|median|mode|harmonic|geometric|l-1|l-2/,
      tag: "Central Tendency",
      subtitle: "Mean, Median, Mode আর AM ≥ GM ≥ HM",
      hook: "আমাদের ক্লাসে একজন কোটিপতি ঢুকলে গড় (Mean) বেতন হঠাৎ কোটি টাকা হয়ে যাবে কেন? কোন গড় কখন ব্যবহার করবে বুঝে নাও।",
      roadmap: [
        "Arithmetic Mean, Median ও Mode এর আসল পার্থক্য",
        "Outlier থাকলে কেন Mean এর বদলে Median সেরা",
        "Grouped Data এর Median ও Mode সূত্র",
        "Geometric Mean (GM) ও Harmonic Mean (HM) কখন লাগে"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্যান্টিনে সবার টিউশন ইনকামের গড় হিসাব করতে গিয়ে রাশেদ চমকে গেছে।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, ডেটায় একটা বিশাল outlier (যেমন ১ কোটি টাকা) থাকলেও সবসময় Arithmetic Mean-ই সবচেয়ে সেরা! আর গড় গতিবেগ বের করতে দুই গতির সাধারণ গড় $(v_1+v_2)/2$ নিলেই হয়!"
        },
        {
          "speaker": "রাশেদ",
          "text": "হ্যাঁ! আমি ক্যাম্পাসে গেলাম ৪০ কিমি/ঘণ্টায় আর ফিরলাম ৬০ কিমি/ঘণ্টায় — তার মানে আমার গড় গতি ৫০ কিমি/ঘণ্টা!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, সমান দূরত্বের গড় গতিতে **Harmonic Mean (HM)** লাগে — $\\frac{2 \\times 40 \\times 60}{40+60} = 48$ কিমি/ঘণ্টা, ৫০ না! আর কোটিপতি outlier থাকলে Mean পুরো নষ্ট হয়ে যায়, তখন **Median** সেরা!"
        },
        {
          "speaker": "হুসাইন",
          "text": "চারটা রুল: (১) **Outlier / Open-ended ক্লাস** থাকলে **Median**। (২) **সমান দূরত্বের গতি/রেট** হলে **Harmonic Mean (HM)**। (৩) **গ্রোথ রেট / % বৃদ্ধি** হলে **Geometric Mean (GM)**। (৪) সব ধনাত্মক সংখ্যার জন্য সবসময় **$AM \\ge GM \\ge HM$** (সব মান সমান হলে তিনটাই সমান)!"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইনের উদাহরণটাই যথেষ্ট। এক লাইন মনে রাখো — **Outlier-এ Median, গতিতে HM, গ্রোথে GM, আর চিরন্তন রুল $AM \\ge GM \\ge HM$!**"
        }
      ],
      insight: "প্রতিটি ধনাত্মক ডেটাসেটের জন্য সর্বদা **$AM \\ge GM \\ge HM$** সত্য হয় (সব মান সমান হলে কেবল `=` হয়)।",
      steps: [
        "**Arithmetic Mean ($\\bar{x}$):** $\\bar{x} = \\frac{\\sum f_i x_i}{N}$। সব মান বিবেচনা করে, কিন্তু Outlier এ সহজেই প্রভাবিত হয়।",
        "**Grouped Median:** $\\text{Median} = L + \\frac{\\frac{N}{2} - F_c}{f_m} \\times h$, যেখানে $L$ = মিডিয়ান ক্লাসের নিম্নসীমা, $F_c$ = আগের ক্লাসের ক্রমযোজিত গণসংখ্যা, $f_m$ = মিডিয়ান ক্লাসের গণসংখ্যা।",
        "**Grouped Mode:** $\\text{Mode} = L + \\frac{\\Delta_1}{\\Delta_1 + \\Delta_2} \\times h$, যেখানে $\\Delta_1 = f_1 - f_0$ এবং $\\Delta_2 = f_1 - f_2$।",
        "**Empirical Relation (সামান্য Skewed ডেটায়):** $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$।"
      ],
      table: {
        title: "কোন গড় (Average) কখন ব্যবহার করবে?",
        headers: ["পরিমাপ", "সূত্র (Ungrouped)", "সবচেয়ে ভালো ব্যবহার"],
        rows: [
          ["Arithmetic Mean", "$\\frac{\\sum x_i}{n}$", "প্রতিসম ডেটা, পরীক্ষার নম্বর (Outlier না থাকলে)"],
          ["Median", "সাজানো ডেটার মধ্যম মান", "আয়/বেতন, বাড়ির দাম (Outlier থাকলে)"],
          ["Mode", "সর্বাধিকবার আসা মান", "জুতার সাইজ, ক্যাটাগরিক্যাল ডেটা"],
          ["Geometric Mean", "$(x_1 x_2 \\cdots x_n)^{1/n}$", "শতাংশ বৃদ্ধির হার, কম্পাউন্ড রিটার্ন"],
          ["Harmonic Mean", "$\\frac{n}{\\sum (1/x_i)}$", "সমান দূরত্বে গড় গতিবেগ, হার (Rate)"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — সিলেট থেকে ক্যাম্পাস যাতায়াতের গড় গতিবেগ",
      exampleCode: "// শাম্মী ম্যাম বাইকে ক্যাম্পাসে গেল 40 km/h বেগে, আর ফিরল 60 km/h বেগে।\n// ভুল উপায় (AM): (40 + 60) / 2 = 50 km/h  <-- ভুল!\n// সঠিক উপায় (HM): HM = (2 * 40 * 60) / (40 + 60) = 4800 / 100 = 48 km/h!\n// (কারণ কম গতিতে যেতে সময় বেশি লেগেছে, তাই গড় গতি ৫০ এর কম হবে!)",
      mistakes: [
        {
          title: "সমান দূরত্বের গড় গতিবেগে Arithmetic Mean বসিয়ে দেওয়া",
          wrong: "$40$ আর $60$ এর গড় বেগ $= 50\\text{ km/h}$।",
          right: "Harmonic Mean = $48\\text{ km/h}$।",
          why: "দূরত্ব স্থির কিন্তু সময় ভিন্ন হলে বেগের গড় সবসময় Harmonic Mean হয়।"
        },
        {
          title: "Grouped Median এ inclusive ক্লাসকে continuous না করা",
          wrong: "ক্লাস `10-19`, `20-29` হলে $L = 20$ বসানো।",
          right: "০.৫ বিয়োগ-যোগ করে `9.5-19.5`, `19.5-29.5` বানাও, তাহলে $L = 19.5$ এবং $h = 10$!",
          why: "ক্লাসগুলোর মাঝে ১ ফাঁক থাকলে সঠিক সীমা না নিলে উত্তর ০.৫ ভুল হয়।"
        }
      ],
      quiz: [
        {
          "q": "সমান দূরত্ব যাওয়ার সময় গতি 40 km/h এবং ফেরার সময় 60 km/h হলে সঠিক গড় গতি কত?",
          "options": [
            "50 km/h (AM)",
            "48 km/h (HM)",
            "49 km/h (GM)",
            "45 km/h"
          ],
          "answer": 1,
          "explain": "সমান দূরত্বের গড় গতিতে Harmonic Mean লাগে: $HM = \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48\\text{ km/h}$।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Empirical Relation)",
        "points": [
          "**Moderately Skewed ডিস্ট্রিবিউশনে:** $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$ — পরীক্ষায় ২টি মান দিয়ে ৩য়টি বের করতে খুব আসে!"
        ]
      },
      recap: [
        "Outlier থাকলে Median; সমান দূরত্বে বেগ -> HM; বৃদ্ধির হার -> GM।",
        "$AM \\ge GM \\ge HM$ এবং $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$।",
        "Grouped ডেটায় ক্লাস continuous (exclusive) কি না আগে চেক করো।"
      ],
      tasks: [
        "ডেটাসেট `{4, 9}` এর জন্য AM, GM এবং HM বের করে দেখাও যে $AM > GM > HM$।",
        "কোনো ডিস্ট্রিবিউশনের Mean = 25 এবং Median = 27 হলে Empirical সূত্র অনুযায়ী Mode কত?"
      ]
    },
    {
      id: "stat_dispersion",
      course: "stat",
      match: /dispersion|variance|standard deviation|cv|quartile|range|iqr/,
      tag: "Dispersion",
      subtitle: "Variance, Standard Deviation আর CV দিয়ে ধারাবাহিকতা যাচাই",
      hook: "দুজন ব্যাটসম্যানের গড় রান সমান ৫০ — তবুও টিমে কাকে নেবে? Variance আর Coefficient of Variation (CV) দিয়ে বুঝে নাও।",
      roadmap: [
        "শুধু Mean দিয়ে সিদ্ধান্ত নেওয়া কেন বিপজ্জনক",
        "Variance ($\\sigma^2, s^2$) এবং Standard Deviation ($\\sigma, s$)",
        "Sample ($n-1$) বনাম Population ($N$) ভাগ করার রহস্য",
        "Coefficient of Variation ($CV$) দিয়ে দুটি ভিন্ন এককের ডেটা তুলনা"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্রিকেটের দুই ব্যাটসম্যানের রান তুলনা করতে গিয়ে Statistics-এর CV নিয়ে তর্ক।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে যার Standard Deviation (SD) কম, সেই সবচেয়ে কনসিস্টেন্ট — Mean দেখার কোনো দরকার নেই! আর স্যাম্পল Variance-এ সবসময় $n$ দিয়েই ভাগ করতে হয়!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাইলে হাতির ওজনের SD আর পিঁপড়ার ওজনের SD সরাসরি তুলনা করা যাবে!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, হাতি আর পিঁপড়ার ইউনিট/স্কেল আলাদা — সরাসরি SD তুলনা করলে হাস্যকর হবে! দুটো আলাদা ডেটাসেটের ধারাবাহিকতা (Consistency) মাপতে **CV (Coefficient of Variation)** লাগে!"
        },
        {
          "speaker": "হুসাইন",
          "text": "একদম ঠিক! (১) **$CV = \\frac{SD}{\\text{Mean}} \\times 100\\%$** — যার **CV যত কম**, সে তত বেশি **Consistent**। (২) **Population Variance**-এ ভাগ হয় $N$ দিয়ে, কিন্তু **Sample Variance ($s^2$)**-এ ভাগ হয় **$n - 1$** (Bessel's Correction) দিয়ে। (৩) সব ডেটার সাথে ধ্রুবক যোগ/বিয়োগ করলে SD বদলায় না, কিন্তু গুণ করলে SD-ও গুণ হয়!"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইন একদম খাঁটি বলেছে। এক লাইন মনে রাখো — **Consistency মানেই কম CV ($\\frac{SD}{\\bar{x}}\\times 100\\%$), আর Sample Variance-এ ভাগ হবে $n-1$ দিয়ে!**"
        }
      ],
      insight: "গড় সমান হলে কম **Standard Deviation** মানে বেশি স্থিতিশীল; আর ভিন্ন গড় বা ভিন্ন এককের দুটি গ্রুপ তুলনা করতে সবসময় **CV** (যার CV কম, সে বেশি Consistent) ব্যবহার করতে হয়।",
      steps: [
        "**Range ও IQR:** $\\text{Range} = X_{\\max} - X_{\\min}$; $\\text{IQR} = Q_3 - Q_1$ (মাঝের ৫০% ডেটার বিস্তার, Outlier-প্রুফ)।",
        "**Population বনাম Sample Variance:** Population এ $\\sigma^2 = \\frac{\\sum (x_i - \\mu)^2}{N}$, আর Sample এ $s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}$ (Bessel's Correction, unbiased অনুমানের জন্য)।",
        "**দ্রুত হিসাবের শর্টকাট সূত্র:** $s^2 = \\frac{1}{n-1}\\left(\\sum x_i^2 - \\frac{(\\sum x_i)^2}{n}\\right)$।",
        "**Coefficient of Variation (CV):** $CV = \\frac{s}{\\bar{x}} \\times 100\\%$। এটি শতাংশে প্রকাশিত হয় এবং এককহীন।"
      ],
      table: {
        title: "বিস্তারের পরিমাপ (Measures of Dispersion)",
        headers: ["পরিমাপ", "একক থাকে?", "Outlier এ প্রভাবিত?", "প্রধান ব্যবহার"],
        rows: [
          ["Range", "হ্যাঁ", "খুব বেশি", "দ্রুত ধারণা"],
          ["IQR ($Q_3 - Q_1$)", "হ্যাঁ", "না (Robust)", "Skewed ডেটা ও Box Plot"],
          ["Standard Deviation ($s$)", "হ্যাঁ (মূল ডেটার মতো)", "হ্যাঁ", "গড়ের চারপাশে বিস্তার মাপা"],
          ["CV ($\\frac{s}{\\bar{x}}\\times 100\\%$)", "না (শতাংশ)", "হ্যাঁ", "ভিন্ন একক/গড়ের দুটি সিরিজের ধারাবাহিকতা তুলনা"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — দুজনের মধ্যে কে বেশি Consistent?",
      exampleCode: "// ব্যাচ A: Mean = 70, SD = 7   -> CV_A = (7 / 70) x 100% = 10.0%\n// ব্যাচ B: Mean = 50, SD = 6   -> CV_B = (6 / 50) x 100% = 12.0%\n// লক্ষ করো: ব্যাচ B এর SD কম (6 < 7), তবুও CV_A (10%) < CV_B (12%)!\n// তাই সিদ্ধান্ত: ব্যাচ A বেশি Consistent!",
      mistakes: [
        {
          title: "Variance কেই Standard Deviation মনে করা",
          wrong: "$s^2 = 16$ বের করে উত্তর SD = 16 লেখা।",
          right: "SD হলো Variance এর বর্গমূল: $s = \\sqrt{16} = 4$।",
          why: "Variance এর একক বর্গ হয়ে যায় (যেমন $\\text{টাকা}^2$), তাই মূল এককে ফিরতে বর্গমূল করতে হয়।"
        },
        {
          title: "Sample ডেটায় $n-1$ এর বদলে $n$ দিয়ে ভাগ করা",
          wrong: "Sample variance এ $n$ দিয়ে ভাগ।",
          right: "প্রশ্নে 'Sample' বললে অবশ্যই $n - 1$ দিয়ে ভাগ করবে।",
          why: "$n-1$ (Degrees of Freedom) না দিলে স্যাম্পল ভ্যারিয়েন্স আসল পপুলেশন ভ্যারিয়েন্সের চেয়ে কম দেখায়।"
        }
      ],
      quiz: [
        {
          "q": "ব্যাটসম্যান A-এর CV = 18% এবং ব্যাটসম্যান B-এর CV = 27% হলে কে বেশি ধারাবাহিক (Consistent)?",
          "options": [
            "ব্যাটসম্যান A",
            "ব্যাটসম্যান B",
            "দুজনেই সমান",
            "বলা সম্ভব নয়"
          ],
          "answer": 0,
          "explain": "CV যত কম, ভ্যারিয়েশন তত কম — তাই ব্যাটসম্যান A বেশি Consistent।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Origin বনাম Scale-এর প্রভাব)",
        "points": [
          "**Change of Origin ($x + a$):** Mean বদলে $\\bar{x}+a$ হয়, কিন্তু **SD অপরিবর্তিত থাকে**।",
          "**Change of Scale ($kx$):** Mean হয় $k\\bar{x}$ এবং SD হয় $|k|\\cdot SD$ (Variance হয় $k^2 \\cdot \\sigma^2$)।"
        ]
      },
      recap: [
        "Standard Deviation = $\\sqrt{\\text{Variance}}$; Sample এ ভাগ $n - 1$ দিয়ে।",
        "$CV = \\frac{s}{\\bar{x}} \\times 100\\%$ — CV যত কম, ধারাবাহিকতা তত বেশি।",
        "যোগ-বিয়োগ করলে SD বদলায় না (Origin-independent), কিন্তু গুণ-ভাগ করলে SD একই হারে বদলায় (Scale-dependent)।"
      ],
      tasks: [
        "যদি একটি ক্লাসের সবার নম্বরের সাথে ৫ যোগ করা হয়, তবে নতুন Mean এবং নতুন Standard Deviation এর কী পরিবর্তন হবে?",
        "স্যাম্পল `{2, 4, 6, 8}` এর Sample Variance ($s^2$) ও Sample SD ($s$) বের করো।"
      ]
    },
    {
      id: "stat_moments_skew",
      course: "stat",
      match: /moment|skew|kurtosis|shape/,
      tag: "Shape & Moments",
      subtitle: "Moments, Skewness (লেজ কোন দিকে) আর Kurtosis",
      hook: "একটা ডিস্ট্রিবিউশনের গ্রাফ ডানে হেলে আছে না বামে, আর চূড়াটা কতটা তীক্ষ্ণ — ৪টি Central Moment দিয়ে পুরো আকৃতি পড়ে ফেলো।",
      roadmap: [
        "Raw Moments ($\\mu_r'$) বনাম Central Moments ($\\mu_r$)",
        "প্রথম ৪টি Central Moment এর জ্যামিতিক অর্থ",
        "Positive বনাম Negative Skewness (Mean-Median-Mode ক্রম)",
        "Kurtosis: Leptokurtic, Mesokurtic ও Platykurtic"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "স্কিউনেস গ্রাফের লেজ কোন দিকে — তাই নিয়ে ক্লাসের বাইরে তর্ক।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, Positively Skewed মানে গ্রাফের ডান দিকে কোনো লেজ থাকবে না — বাঁ দিকে লম্বা লেজ থাকবে! আর Normal Curve-এর Kurtosis ($\\beta_2$) হলো `0`!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আর প্রথম Central Moment ($\\mu_1$) কি সবসময় Variance হয়?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, $\\mu_1$ সবসময় **শূন্য (`0`)** হয়, আর $\\mu_2$ হলো **Variance**! আর পণ্ডিত শাহাদাত, Positively Skewed-এর লেজ ডান দিকে (+ দিকে) লম্বা থাকে, আর Normal-এর $\\beta_2 = 3$ (Excess Kurtosis = 0)!"
        },
        {
          "speaker": "হুসাইন",
          "text": "মনে রাখার শর্টকাট: (১) **Central Moments:** $\\mu_1 = 0$, $\\mu_2 = \\sigma^2$ (Variance), $\\mu_3$ বলে **Skewness**, $\\mu_4$ বলে **Kurtosis**। (২) **Positive (Right) Skewed:** ডানে লম্বা লেজ, $\\text{Mean} > \\text{Median} > \\text{Mode}$। **Negative (Left) Skewed:** বাঁয়ে লম্বা লেজ, $\\text{Mean} < \\text{Median} < \\text{Mode}$। (৩) **Kurtosis:** $\\beta_2 = 3$ (Mesokurtic/Normal), $>3$ (Leptokurtic/চোখা), $<3$ (Platykurtic/চ্যাপ্টা)।"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইনের সামারিটাই পরীক্ষায় ১০০% কাজে আসবে। এক লাইন মনে রাখো — **লেজ যেদিকে Skewness সেদিকে; $\\mu_2 = \\text{Variance}$, আর Normal-এ $\\beta_2 = 3$!**"
        }
      ],
      insight: "লেজ যেদিকে লম্বা, Skewness সেই দিকে! ডানে লম্বা লেজ = **Positive Skew** ($\\text{Mean} > \\text{Median} > \\text{Mode}$); বামে লম্বা লেজ = **Negative Skew** ($\\text{Mean} < \\text{Median} < \\text{Mode}$)।",
      steps: [
        "**৪টি Central Moment ($\\mu_r = \\frac{\\sum (x_i - \\bar{x})^r}{n}$):** $\\mu_1 = 0$ (সর্বদা!), $\\mu_2 = \\sigma^2$ (Variance), $\\mu_3$ (Skewness দেয়), $\\mu_4$ (Kurtosis দেয়)।",
        "**Skewness সহগ:** $\\beta_1 = \\frac{\\mu_3^2}{\\mu_2^3}$ এবং $\\gamma_1 = \\frac{\\mu_3}{\\sigma^3}$। $\\gamma_1 > 0$ (Right-skewed), $\\gamma_1 = 0$ (Symmetric), $\\gamma_1 < 0$ (Left-skewed)।",
        "**Karl Pearson Skewness:** $Sk_p = \\frac{\\text{Mean} - \\text{Mode}}{\\sigma} = \\frac{3(\\text{Mean} - \\text{Median})}{\\sigma}$।",
        "**Kurtosis ($\\beta_2 = \\frac{\\mu_4}{\\mu_2^2}$, Excess $\\gamma_2 = \\beta_2 - 3$):** $\\beta_2 > 3$ -> **Leptokurtic** (খুব খাড়া/তীক্ষ্ণ), $\\beta_2 = 3$ -> **Mesokurtic** (নরমাল), $\\beta_2 < 3$ -> **Platykurtic** (চ্যাপ্টা)।"
      ],
      table: {
        title: "Kurtosis এর ৩টি ধরন",
        headers: ["নাম", "$\\beta_2$", "Excess Kurtosis ($\\gamma_2$)", "চূড়ার আকৃতি"],
        rows: [
          ["Leptokurtic", "$\\beta_2 > 3$", "$\\gamma_2 > 0$", "নরমালের চেয়ে বেশি খাড়া ও ভারী লেজ"],
          ["Mesokurtic", "$\\beta_2 = 3$", "$\\gamma_2 = 0$", "আদর্শ Normal Curve এর মতো"],
          ["Platykurtic", "$\\beta_2 < 3$", "$\\gamma_2 < 0$", "নরমালের চেয়ে বেশি চ্যাপ্টা"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — $\\mu_2, \\mu_3, \\mu_4$ থেকে আকৃতি নির্ণয়",
      exampleCode: "// দেওয়া আছে: μ2 = 4, μ3 = 6, μ4 = 56\n// ১. σ = sqrt(μ2) = sqrt(4) = 2\n// ২. Skewness γ1 = μ3 / σ^3 = 6 / 8 = +0.75 > 0 -> Positively Skewed\n// ৩. Kurtosis β2 = μ4 / (μ2)^2 = 56 / 16 = 3.5 > 3 -> Leptokurtic!",
      mistakes: [
        {
          title: "গ্রাফের উঁচু চূড়া যেদিকে, Skewness সেই দিকে ভাবা",
          wrong: "বাম দিকে উঁচু পাহাড় দেখে Left-Skewed লেখা।",
          right: "পাহাড় নয়, **লম্বা লেজ (Tail)** যেদিকে, Skewness সেই দিকে!",
          why: "বামে পাহাড় মানে ডানে লম্বা লেজ -> Right (Positive) Skewed।"
        },
        {
          title: "$\\beta_2$ আর $\\gamma_2$ এর সীমা ($3$ বনাম $0$) গুলিয়ে ফেলা",
          wrong: "$\\beta_2 = 2.5$ দেখে 'ধনাত্মক তাই Leptokurtic' লেখা।",
          right: "$\\beta_2$ তুলনা হয় **3** এর সাথে ($2.5 < 3 \\implies$ Platykurtic); আর $\\gamma_2 = \\beta_2 - 3$ তুলনা হয় **0** এর সাথে।",
          why: "নরমাল ডিস্ট্রিবিউশনের $\\beta_2 = 3$ এবং $\\gamma_2 = 0$।"
        }
      ],
      quiz: [
        {
          "q": "একটি ডিস্ট্রিবিউশনে $\\text{Mean} = 65$, $\\text{Median} = 60$, $\\text{Mode} = 52$ হলে ডিস্ট্রিবিউশনটি কেমন?",
          "options": [
            "Symmetric",
            "Positively (Right) Skewed",
            "Negatively (Left) Skewed",
            "Uniform"
          ],
          "answer": 1,
          "explain": "$\\text{Mean} > \\text{Median} > \\text{Mode}$ হলে ডিস্ট্রিবিউশনটি Positively (Right) Skewed।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Raw Moment থেকে Central Moment)",
        "points": [
          "**কনভার্সন ফর্মুলা:** $\\mu_2 = \\mu_2' - (\\mu_1')^2$, এবং $\\mu_3 = \\mu_3' - 3\\mu_2'\\mu_1' + 2(\\mu_1')^3$।"
        ]
      },
      recap: [
        "$\\mu_1 = 0$, $\\mu_2 = \\sigma^2$, $\\mu_3$ -> Skewness, $\\mu_4$ -> Kurtosis।",
        "Right Skew: $\\text{Mean} > \\text{Median} > \\text{Mode}$; Left Skew: $\\text{Mean} < \\text{Median} < \\text{Mode}$।",
        "$\\beta_2 > 3$ (Lepto), $= 3$ (Meso), $< 3$ (Platy)।"
      ],
      tasks: [
        "যদি কোনো ডেটাসেটের $\\mu_2 = 9$, $\\mu_3 = -18$ এবং $\\mu_4 = 200$ হয়, তবে Skewness ও Kurtosis নির্ণয় করে মন্তব্য লেখো।",
        "Raw Moment ($\\mu_1', \\mu_2'$) থেকে Central Moment $\\mu_2$ বের করার সূত্রটি লেখো।"
      ]
    },
    {
      id: "stat_corr_reg",
      course: "stat",
      match: /correlat|regress|pearson|spearman|scatter|least square/,
      tag: "Correlation & Regression",
      subtitle: "পড়ার ঘণ্টা বনাম CGPA — Correlation ($r$) ও Regression",
      hook: "পড়ার সময় বাড়লে কি আসলেই CGPA বাড়ে? Correlation ($r$) আর Regression Line ($y = a + bx$) এর সম্পর্ক একদম সহজে বুঝো।",
      roadmap: [
        "Pearson Correlation Coefficient ($r$) এর সীমা ($-1$ থেকে $+1$)",
        "Correlation ≠ Causation (বাস্তব উদাহরণ)",
        "Simple Linear Regression ($y = a + bx$) এবং Least Squares সূত্র",
        "Coefficient of Determination ($R^2$) ও দুই Regression রেখার সম্পর্ক"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "পড়ার ঘণ্টা আর CGPA-র Correlation হিসাব করতে গিয়ে রাশেদের উত্তর এসেছে `r = 1.45`!"
        },
        {
          "speaker": "শাহাদাত",
          "text": "বাহ রাশেদ! `r = 1.45` মানে তো সুপার স্ট্রং পজিটিভ কোরিলেশন! আর দুটো রিগ্রেশন কো-এফিশিয়েন্ট $b_{yx}$ আর $b_{xy}$-এর চিহ্ন আলাদা হলেও সমস্যা নেই!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তার মানে আমার অঙ্কটা একদম ঠিক হয়েছে!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, তোর খাতা দেখে স্যার অজ্ঞান হয়ে যাবেন! Correlation **$r$ কখনোই `-1` থেকে `+1`-এর বাইরে যেতে পারে না!** `1.45` মানেই তোর ক্যালকুলেশন ভুল!"
        },
        {
          "speaker": "হুসাইন",
          "text": "পরীক্ষার ৪টা ফিক্সড চেক: (১) **$-1 \\le r \\le +1$** (বাইরে এলেই বুঝবে অঙ্কে ভুল হয়েছে)। (২) $r = \\pm\\sqrt{b_{yx} \\cdot b_{xy}}$ এবং **$r$, $b_{yx}$, $b_{xy}$ তিনটারই চিহ্ন (sign) সবসময় এক হবে**। (৩) $b_{yx} \\cdot b_{xy} \\le 1$ (দুটোই একসাথে ১-এর বড় হতে পারবে না)। (৪) $Y$ on $X$ এবং $X$ on $Y$ দুই রিগ্রেশন লাইন সবসময় $(\\bar{x}, \\bar{y})$ বিন্দুতে ছেদ করে!"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইনের ৪ চেক জানলে পরীক্ষার হলেই নিজের ভুল ধরতে পারবে। এক লাইন মনে রাখো — **$-1 \\le r \\le +1$, তিনটার চিহ্ন এক, আর $r = \\pm\\sqrt{b_{yx} b_{xy}}$!**"
        }
      ],
      insight: "Correlation ($r$) মাপে সম্পর্কের শক্তি ($-1 \\le r \\le +1$), আর Regression ($y = a + bx$) সেই সম্পর্ক দিয়ে ভবিষ্যৎ মান অনুমান করে — এবং সর্বদা $r = \\pm\\sqrt{b_{yx} \\cdot b_{xy}}$!",
      steps: [
        "**Pearson $r$:** $r = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{\\sqrt{[n\\sum x^2 - (\\sum x)^2][n\\sum y^2 - (\\sum y)^2]}}$। $r = +1$ (পূর্ণ ধনাত্মক), $r = -1$ (পূর্ণ ঋণাত্মক), $r = 0$ (কোনো রৈখিক সম্পর্ক নেই)।",
        "**Regression of $Y$ on $X$ ($y = a + bx$):** ঢাল $b_{yx} = \\frac{n\\sum xy - (\\sum x)(\\sum y)}{n\\sum x^2 - (\\sum x)^2}$ এবং ছেদক $a = \\bar{y} - b_{yx}\\bar{x}$।",
        "**দুই রেখার সম্পর্ক:** $r$, $b_{yx}$ এবং $b_{xy}$ — এই তিনটিরই **চিহ্ন (sign) একই** হবে, এবং $r^2 = b_{yx} \\cdot b_{xy} \\le 1$।",
        "**Coefficient of Determination ($R^2 = r^2$):** $y$ এর মোট পরিবর্তনের কত শতাংশ $x$ দিয়ে ব্যাখ্যা করা যায় তা দেখায় (যেমন $r = 0.8 \\implies R^2 = 64\\%$)।"
      ],
      table: {
        title: "Correlation ($r$) বনাম Regression ($y = a + bx$)",
        headers: ["বিষয়", "Correlation ($r$)", "Regression ($y = a + bx$)"],
        rows: [
          ["উদ্দেশ্য", "দুই চলকের রৈখিক সম্পর্কের শক্তি ও দিক মাপা", "একটি চলক দিয়ে অন্যটির মান অনুমান করা"],
          ["প্রতিসম (Symmetric)?", "হ্যাঁ ($r_{xy} = r_{yx}$)", "না ($Y$ on $X$ ও $X$ on $Y$ ভিন্ন রেখা)"],
          ["মানের সীমা", "অবশ্যই $-1 \\le r \\le +1$", "$a, b$ যেকোনো বাস্তব সংখ্যা হতে পারে"],
          ["ছেদবিন্দু", "প্রযোজ্য নয়", "দুটি Regression রেখা সর্বদা $(\\bar{x}, \\bar{y})$ বিন্দুতে ছেদ করে"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — $b_{yx}$ ও $b_{xy}$ থেকে $r$ এবং যাচাই",
      exampleCode: "// দেওয়া আছে: byx = -0.8 এবং bxy = -0.45\n// ১. r^2 = byx * bxy = (-0.8) * (-0.45) = 0.36\n// ২. যেহেতু byx ও bxy উভয়ই ঋণাত্মক, তাই r ও ঋণাত্মক হবে!\n// ৩. r = -sqrt(0.36) = -0.60  (সঠিক, কারণ -1 <= -0.60 <= 1)\n// (যদি byx = 1.5 ও bxy = 0.8 দিত -> গুণফল 1.2 > 1 -> ডেটা অসঙ্গত!)",
      mistakes: [
        {
          title: "$r$ এর চিহ্ন বসাতে ভুলে যাওয়া যখন $b_{yx}, b_{xy}$ ঋণাত্মক",
          wrong: "$r = \\sqrt{(-0.8)(-0.45)} = +0.60$",
          right: "$r = -0.60$ (বর্গমূলের আগে ঢালের চিহ্ন বসাতে হবে!)",
          why: "ঢাল ঋণাত্মক হলে সম্পর্কটি বিপরীতমুখী, তাই $r$ কখনোই ধনাত্মক হতে পারে না।"
        },
        {
          title: "উচ্চ Correlation মানেই Causation ধরে নেওয়া",
          wrong: "আইসক্রিম বিক্রি আর সাঁতারে ডুবে যাওয়ার $r = 0.9$ মানে আইসক্রিম খেলে মানুষ ডুবে যায়।",
          right: "উভয়ের পেছনে তৃতীয় কারণ (গরমকাল) রয়েছে — Correlation কখনো সরাসরি Causation প্রমাণ করে না।",
          why: "একে Spurious Correlation বলে।"
        }
      ],
      quiz: [
        {
          "q": "যদি $b_{yx} = -0.8$ এবং $b_{xy} = -0.45$ হয়, তবে Correlation Coefficient $r$-এর মান কত?",
          "options": [
            "+0.6",
            "-0.6",
            "-0.36",
            "+0.36"
          ],
          "answer": 1,
          "explain": "$|r| = \\sqrt{0.8 \\times 0.45} = \\sqrt{0.36} = 0.6$, এবং দুটো $b$ ঋণাত্মক হওয়ায় $r = -0.6$।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive ($R^2$ Coefficient of Determination)",
        "points": [
          "**$R^2$ ব্যাখ্যা:** যদি $r = 0.8$ হয়, তবে $R^2 = 0.64$ — অর্থাৎ $Y$-এর মোট ভ্যারিয়েশনের ৬৪% ব্যাখ্যা করা যায় $X$ দিয়ে।"
        ]
      },
      recap: [
        "$-1 \\le r \\le +1$; $r$, $b_{yx}$, $b_{xy}$ এর চিহ্ন সবসময় একই।",
        "$r = \\pm\\sqrt{b_{yx}\\cdot b_{xy}}$ এবং দুটি Regression রেখা $(\\bar{x}, \\bar{y})$ তে ছেদ করে।",
        "$R^2 = r^2$ বলে দেয় $x$ দিয়ে $y$ এর কত শতাংশ পরিবর্তন ব্যাখ্যা করা গেছে।"
      ],
      tasks: [
        "দুটি Regression রেখা হলো $y = 0.5x + 4$ এবং $x = 0.8y - 2$। এদের ছেদবিন্দু $(\\bar{x}, \\bar{y})$ এবং Correlation $r$ নির্ণয় করো।",
        "Spearman Rank Correlation কখন Pearson Correlation এর বদলে ব্যবহার করা হয়?"
      ]
    },
    {
      id: "stat_prob_bayes",
      course: "stat",
      match: /probabilit|bayes|conditional|independent|mutually/,
      tag: "Probability & Bayes",
      subtitle: "Conditional Probability আর Bayes' Theorem এর জাদু",
      hook: "মেডিকেল টেস্ট পজিটিভ এলেই কি আসলেই রোগ হয়েছে? আর Mutually Exclusive বনাম Independent এর পার্থক্য কী? গল্পে বুঝে নাও।",
      roadmap: [
        "Addition ও Multiplication সূত্র",
        "Mutually Exclusive বনাম Independent (পরীক্ষার সবচেয়ে বড় ফাঁদ)",
        "Conditional Probability: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$",
        "Bayes' Theorem — ফলাফল দেখে কারণ বের করার সূত্র"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "মেডিকেল টেস্টের Bayes' Theorem অঙ্ক নিয়ে সবার মাথা ঘুরছে।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে `P(A|B)` আর `P(B|A)` তো একই জিনিস! আর দুটো ঘটনা Mutually Exclusive হলে ওরা অটোমেটিক Independent হয়ে যায়!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাইলে তো রোগ হওয়ার পর টেস্ট পজিটিভ হওয়ার সম্ভাবনা (`P(Pos|Disease)`) আর টেস্ট পজিটিভ হলে রোগ থাকার সম্ভাবনা (`P(Disease|Pos)`) সমান!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, বৃষ্টি হলে রাস্তা ভেজা থাকে (`P(Wet|Rain)=1`), কিন্তু রাস্তা ভেজা দেখলেই কি ১০০% বৃষ্টি হয়েছে? গাড়ি ধুলেও তো ভিজতে পারে! আর পণ্ডিত শাহাদাত, Mutually Exclusive মানে একটা ঘটলে অন্যটা ঘটতেই পারবে না — তাই তারা **কখনোই Independent না** (বরং চরম Dependent)!"
        },
        {
          "speaker": "হুসাইন",
          "text": "একদম পরিষ্কার: (১) **Mutually Exclusive:** $P(A \\cap B) = 0$। **Independent:** $P(A \\cap B) = P(A)\\cdot P(B)$। (২) **Bayes' Theorem** দিয়ে উল্টো শর্ত বের করা হয়: $P(A|B) = \\frac{P(B|A)P(A)}{P(B)}$, যেখানে নিচে থাকে Total Probability $P(B) = \\sum P(B|A_i)P(A_i)$।"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইনের ব্যাখ্যাই আসল। এক লাইন মনে রাখো — **Exclusive মানে $P(A\\cap B)=0$, Independent মানে $P(A)\\cdot P(B)$, আর Bayes মানে রেজাল্ট দেখে পেছনের কারণ বের করা!**"
        }
      ],
      insight: "Bayes' Theorem উল্টো শর্তযুক্ত সম্ভাবনা বের করে: $P(B_i | A) = \\frac{P(B_i) P(A | B_i)}{\\sum_j P(B_j) P(A | B_j)}$।",
      steps: [
        "**Addition Rule:** $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$। Mutually Exclusive হলে $P(A \\cap B) = 0$।",
        "**Independent Events:** $P(A \\cap B) = P(A) \\cdot P(B)$ (একটি ঘটলে অন্যটির সম্ভাবনা বদলায় না)।",
        "**Conditional Probability:** $B$ ঘটেছে জানা থাকলে $A$ ঘটার সম্ভাবনা $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$।",
        "**Bayes' Theorem এর ৩ ধাপ:** (১) Prior $P(B_i)$ ও Likelihood $P(A|B_i)$ লেখো, (২) হরে মোট সম্ভাবনা $P(A) = \\sum P(B_j)P(A|B_j)$ বের করো, (৩) অনুপাত নাও।"
      ],
      table: {
        title: "Mutually Exclusive বনাম Independent Events",
        headers: ["বৈশিষ্ট্য", "Mutually Exclusive", "Independent"],
        rows: [
          ["সংজ্ঞা", "দুটি ঘটনা একসাথে ঘটতে পারে না", "একটির ঘটা অন্যটির সম্ভাবনাকে প্রভাবিত করে না"],
          ["$P(A \\cap B)$", "$0$", "$P(A) \\cdot P(B)$"],
          ["উদাহরণ", "একই টসে Head এবং Tail পাওয়া", "প্রথম টসে Head ও দ্বিতীয় টসে Tail পাওয়া"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Bayes' Theorem (ফটোকপি দোকান)",
      exampleCode: "// P(A) = 0.70, P(D|A) = 0.02  -> P(A ∩ D) = 0.70 x 0.02 = 0.014\n// P(B) = 0.30, P(D|B) = 0.05  -> P(B ∩ D) = 0.30 x 0.05 = 0.015\n// মোট ঝাপসা P(D) = 0.014 + 0.015 = 0.029\n// Bayes: P(B | D) = 0.015 / 0.029 = 0.5172 (প্রায় 51.7%!)",
      mistakes: [
        {
          title: "Mutually Exclusive কে Independent ভেবে নেওয়া",
          wrong: "দুটো অশূন্য ঘটনা Mutually Exclusive হলে তারা Independent।",
          right: "দুটো অশূন্য ($P(A)>0, P(B)>0$) ঘটনা কখনোই একই সাথে Mutually Exclusive এবং Independent হতে পারে না!",
          why: "Mutually Exclusive হলে $P(A \\cap B) = 0$, কিন্তু Independent হলে $P(A)P(B) > 0$।"
        },
        {
          title: "$P(A|B)$ আর $P(B|A)$ সমান ধরে নেওয়া",
          wrong: "রোগ থাকলে টেস্ট পজিটিভ ৯৯% মানে টেস্ট পজিটিভ হলেই রোগ হওয়ার চান্স ৯৯%।",
          right: "দুটো সম্পূর্ণ আলাদা! বিরল রোগে False Positive অনেক বেশি হতে পারে — Bayes দিয়ে বের করতে হয়।",
          why: "Base Rate ($P(\\text{Disease})$) বাদ দিলে ফলাফল মারাত্মক ভুল হয়।"
        }
      ],
      quiz: [
        {
          "q": "দুটি ঘটনা $A$ ও $B$ Independent হলে $P(A \\cap B)$ কত হবে?",
          "options": [
            "0",
            "$P(A) + P(B)$",
            "$P(A) \\times P(B)$",
            "$P(A) / P(B)$"
          ],
          "answer": 2,
          "explain": "Independent ঘটনায় একটির ঘটা অন্যটিকে প্রভাবিত করে না, তাই $P(A \\cap B) = P(A) \\times P(B)$।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Base Rate Fallacy)",
        "points": [
          "**কেন ৯৯% সঠিক টেস্টেও রেজাল্ট ফলস হতে পারে?** রোগটা যদি খুব বিরল হয় (যেমন ০.১%), তবে অনেক সুস্থ মানুষের ১% ফলস-পজিটিভ মিলে আসল রোগীর সংখ্যাকে ছাড়িয়ে যায় — এটাই Bayes'-এর আসল জাদু!"
        ]
      },
      recap: [
        "Mutually Exclusive: $P(A \\cap B) = 0$; Independent: $P(A \\cap B) = P(A)P(B)$।",
        "Bayes' Theorem = নির্দিষ্ট শাখার গুণফল $\\div$ সব শাখার গুণফলের যোগফল।",
        "অঙ্ক করার আগে ছোট একটা Probability Tree এঁকে নিলে ভুল হওয়ার সুযোগ শূন্য।"
      ],
      tasks: [
        "উপরের ফটোকপি উদাহরণে ঝাপসা পেজটি দোকান A থেকে আসার সম্ভাবনা $P(A|D)$ কত?",
        "যদি $P(A) = 0.4$, $P(B) = 0.5$ এবং $A, B$ স্বাধীন (Independent) হয়, তবে $P(A \\cup B)$ কত?"
      ]
    },
    {
      id: "stat_dist",
      course: "stat",
      match: /binomial|poisson|exponential|discrete|random variable|expectation/,
      tag: "Probability Distributions",
      subtitle: "Binomial বনাম Poisson বনাম Exponential — কোনটা কখন?",
      hook: "পরীক্ষার প্রশ্ন পড়েই কীভাবে ১ সেকেন্ডে বুঝবে এটা Binomial না Poisson? ক্যান্টিনের লাইনের গল্পে জেনে নাও।",
      roadmap: [
        "Expectation $E(X)$ ও Variance $\\text{Var}(X) = E(X^2) - [E(X)]^2$",
        "Binomial Distribution: নির্দিষ্ট $n$ বার চেষ্টা, সফলতার হার $p$",
        "Poisson Distribution: বিরল ঘটনা বা নির্দিষ্ট সময়ে গড় সংখ্যা ($\\lambda$)",
        "Exponential Distribution: দুটি ঘটনার মধ্যবর্তী অপেক্ষার সময়"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "পরীক্ষার হলে কোন অঙ্কে Binomial আর কোনটায় Poisson বসাবে তাই নিয়ে টেনশন।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে যেকোনো কাউন্টিং অঙ্কে Binomial বসিয়ে দিলেই হবে! আর Poisson-এ নাকি Mean আর Variance আলাদা হয়!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আর কোনো ঘটনা ঘটার মাঝখানের অপেক্ষার সময় বের করতেও কি Poisson লাগে?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, সময় হলো **Continuous** (তাই অপেক্ষার সময়ে **Exponential**), আর নির্দিষ্ট সময়ে কয়টা ঘটনা ঘটল (সংখ্যা) হলো **Poisson**! আর পণ্ডিত শাহাদাত, Poisson-এর **Mean = Variance = $\\lambda$**!"
        },
        {
          "speaker": "হুসাইন",
          "text": "অঙ্ক দেখেই চেনার ৩টা ক্লু: (১) **Binomial:** ফিক্সড $n$ বার চেষ্টা (যেমন ১০ বার কয়েন টস), প্রতিবার সাফল্যের সম্ভাবনা $p$ → Mean = $np$, Var = $npq$। (২) **Poisson:** নির্দিষ্ট সময়/জায়গায় গড়ে $\\lambda$ বার বিরল ঘটনা (যেমন ঘণ্টায় ৩টা কল) → **Mean = Var = $\\lambda$**। (৩) **Exponential:** দুটো ঘটনার মাঝখানের **অপেক্ষার সময়** (Memoryless)।"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইনের ৩ ক্লু মাথায় থাকলে আর ডিস্ট্রিবিউশন গুলিয়ে যাবে না। এক লাইন মনে রাখো — **ফিক্সড $n$ ট্রায়াল = Binomial, সময়ে গড় সংখ্যা ($\\lambda$) = Poisson, আর অপেক্ষার সময় = Exponential!**"
        }
      ],
      insight: "নির্দিষ্ট $n$ ট্রায়ালে সফলতা গোনা = **Binomial**; নির্দিষ্ট সময়/জায়গায় গড় হার $\\lambda$ = **Poisson**; পরের ঘটনার অপেক্ষার সময় = **Exponential**।",
      steps: [
        "**Binomial $B(n, p)$:** $P(X=k) = \\binom{n}{k} p^k (1-p)^{n-k}$। Mean $\\mu = np$, Variance $\\sigma^2 = npq$ (সর্বদা $\\text{Mean} > \\text{Variance}$)।",
        "**Poisson $P(\\lambda)$:** $P(X=k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}$। এর অনন্য বৈশিষ্ট্য হলো **$\\text{Mean} = \\text{Variance} = \\lambda$**!",
        "**Binomial থেকে Poisson Approximation:** যখন $n$ বড় ($n \\ge 20$) এবং $p$ খুব ছোট ($p \\le 0.05$), তখন $\\lambda = np$ ধরে Poisson বসানো যায়।",
        "**Exponential (Continuous):** $f(x) = \\lambda e^{-\\lambda x}$ ($x \\ge 0$), $P(X > t) = e^{-\\lambda t}$, Mean $= 1/\\lambda$, এবং এটি **Memoryless**!"
      ],
      table: {
        title: "Binomial বনাম Poisson বনাম Exponential",
        headers: ["ডিস্ট্রিবিউশন", "ধরন", "সূত্র", "Mean ও Variance"],
        rows: [
          ["Binomial", "Discrete", "$\\binom{n}{k} p^k q^{n-k}$", "Mean = $np$, Var = $npq$"],
          ["Poisson", "Discrete", "$\\frac{e^{-\\lambda}\\lambda^k}{k!}$", "Mean = $\\lambda$, Var = $\\lambda$"],
          ["Exponential", "Continuous", "$f(x) = \\lambda e^{-\\lambda x}$", "Mean = $1/\\lambda$, Var = $1/\\lambda^2$"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — কাস্টমার কেয়ারে Poisson ($\\lambda = 2$/মিনিট)",
      exampleCode: "// প্রশ্ন: প্রতি মিনিটে গড়ে λ = 2 টি কল আসে। 'অন্তত ১টি কল' আসার সম্ভাবনা কত?\n// শর্টকাট: P(X >= 1) = 1 - P(X = 0)\n// P(X = 0) = (e^-2 * 2^0) / 0! = e^-2 ≈ 0.1353\n// তাই P(X >= 1) = 1 - 0.1353 = 0.8647 (86.47%)",
      mistakes: [
        {
          title: "`At least 1` এর জন্য $1, 2, 3, \\dots$ সব যোগ করতে যাওয়া",
          wrong: "$P(X \\ge 1) = P(1) + P(2) + \\dots$ (অসীম পর্যন্ত!)",
          right: "সবসময় Complement নিয়ম বসাও: $P(X \\ge 1) = 1 - P(X = 0)$।",
          why: "Poisson অসীম পর্যন্ত যায়, তাই $1 - P(0)$ ছাড়া হিসাব শেষ করা অসম্ভব।"
        },
        {
          title: "সময়-ব্যবধান বদলালে $\\lambda$ আপডেট না করা",
          wrong: "প্রতি ঘণ্টায় $\\lambda = 6$ হলে ১০ মিনিটের প্রশ্নেও $\\lambda = 6$ বসানো।",
          right: "নতুন সময়ের অনুপাতে $\\lambda$ বদলাও: ১০ মিনিটে $\\lambda = 6 \\times \\frac{10}{60} = 1$!",
          why: "$\\lambda$ সবসময় প্রশ্নে চাওয়া সময় বা এলাকার সাথে আনুপাতিক।"
        }
      ],
      quiz: [
        {
          "q": "একটি কল সেন্টারে প্রতি মিনিটে গড়ে 4টি কল আসে — পরের মিনিটে ঠিক 2টি কল আসার সম্ভাবনা বের করতে কোন ডিস্ট্রিবিউশন লাগবে?",
          "options": [
            "Binomial",
            "Poisson ($\\lambda = 4$)",
            "Normal",
            "Uniform"
          ],
          "answer": 1,
          "explain": "নির্দিষ্ট সময়ে গড় হার ($\\lambda = 4$) দিয়ে ইভেন্টের সংখ্যা বের করতে Poisson Distribution লাগে।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Poisson Approximation to Binomial)",
        "points": [
          "**কখন Binomial-কে Poisson দিয়ে অ্যাপ্রক্সিমেট করা যায়?** যখন $n$ অনেক বড় ($n \\ge 20$) এবং $p$ খুব ছোট ($p \\le 0.05$), তখন $\\lambda = np$ ধরে Poisson বসালে কাজ অনেক সহজ হয়।"
        ]
      },
      recap: [
        "Binomial: $\\text{Mean} = np > \\text{Var} = npq$; Poisson: $\\text{Mean} = \\text{Var} = \\lambda$।",
        "`At least one` -> $1 - P(X=0)$।",
        "সময়/এলাকা বদলালে Poisson এর $\\lambda$ আনুপাতিকভাবে বদলে নাও।"
      ],
      tasks: [
        "একটি নিরপেক্ষ মুদ্রা ৫ বার টস করলে ঠিক ৩টি Head আসার সম্ভাবনা Binomial সূত্র দিয়ে বের করো।",
        "যদি কোনো রাস্তায় প্রতি ঘণ্টায় গড়ে ৪টি অ্যাম্বুলেন্স যায়, তবে ৩০ মিনিটে একটিও না যাওয়ার সম্ভাবনা কত?"
      ]
    },
    {
      id: "stat_normal_hyp",
      course: "stat",
      match: /normal|z-?score|hypothesis|t-?test|p-?value|chi|anova|confidence/,
      tag: "Normal & Hypothesis",
      subtitle: "Z-Score, Null Hypothesis আর p-Value দিয়ে সিদ্ধান্ত",
      hook: "আদালতের বিচারকের গল্পে বুঝে নাও Null Hypothesis ($H_0$), Type I/II Error আর 'p-value < 0.05 হলে Reject $H_0$' এর আসল মানে!",
      roadmap: [
        "Standard Normal ($Z = \\frac{X - \\mu}{\\sigma}$) ও Empirical Rule (68–95–99.7%)",
        "আদালতের উপমায় $H_0$, $H_1$, Type I ($\\alpha$) ও Type II ($\\beta$) Error",
        "Z-Test বনাম t-Test কখন ব্যবহার করবে",
        "৫ ধাপে যেকোনো Hypothesis Testing সমাধান"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "Hypothesis Testing-এর `p-value` দেখে রাশেদ উল্টো সিদ্ধান্ত নিয়ে বসেছে।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, `p-value` যদি $\\alpha$ (0.05)-এর চেয়ে ছোট হয়, তার মানে Null Hypothesis ($H_0$) আমরা **Accept** করব! আর Type-I Error মানে হলো ভুল $H_0$ মেনে নেওয়া!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আমিও তো তাই লিখেছি — `p = 0.01 < 0.05` হওয়ায় `Accept H0`!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, তোরা দুজন মিলে পুরো স্ট্যাটিসটিক্সের রুল উল্টে দিলি! **`p < α` মানেই $H_0$ REJECT!** আর সত্য $H_0$-কে ভুল করে বাতিল করাই হলো **Type-I Error ($\\alpha$)**!"
        },
        {
          "speaker": "হুসাইন",
          "text": "একদম সহজ ছড়া মনে রাখ: (১) **\"If p is low, the Null ($H_0$) must go!\"** — অর্থাৎ $p < \\alpha$ হলে **Reject $H_0$**। (২) **Type-I Error ($\\alpha$):** নির্দোষ মানুষকে জেলে দেওয়া (সত্য $H_0$ Reject করা)। **Type-II Error ($\\beta$):** অপরাধীকে ছেড়ে দেওয়া (মিথ্যা $H_0$ Reject না করা)। (৩) **Z-Score:** $Z = \\frac{X - \\mu}{\\sigma}$ (Standard Normal-এ Mean = 0, SD = 1)।"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইনের ছড়াটাই বেস্ট। এক লাইন মনে রাখো — **`p < α` হলে Reject $H_0$, আর সত্য $H_0$ বাদ দেওয়া হলো Type-I Error ($\\alpha$)!**"
        }
      ],
      insight: "Z-Score যেকোনো Normal ডেটাকে $\\mu=0, \\sigma=1$ স্কেলে আনে; আর Hypothesis টেস্টে **$p < \\alpha$** (বা $|\\text{Test Stat}| > \\text{Critical Value}$) হলেই কেবল **$H_0$ Reject** করা হয়।",
      steps: [
        "**Standardization (Z-score):** $Z = \\frac{X - \\mu}{\\sigma}$। Empirical Rule: $\\mu \\pm 1\\sigma$ এ $68\\%$, $\\pm 2\\sigma$ এ $95\\%$, $\\pm 3\\sigma$ এ $99.7\\%$ ডেটা থাকে।",
        "**Z-Test বনাম t-Test:** Population SD ($\\sigma$) জানা থাকলে অথবা $n \\ge 30$ হলে **Z-Test** ($Z = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}$); $\\sigma$ অজানা এবং $n < 30$ হলে **t-Test** ($df = n - 1$)।",
        "**Critical Values ($\\alpha = 0.05$):** Two-tailed ($\\neq$) এ $Z = \\pm 1.96$; One-tailed ($>$ বা $<$) এ $Z = 1.645$।",
        "**সিদ্ধান্তের নিয়ম:** $|Z_{\\text{cal}}| > Z_{\\text{tab}}$ (অথবা $p < \\alpha$) হলে Reject $H_0$; নইলে Fail to reject $H_0$।"
      ],
      table: {
        title: "Type I Error ($\\alpha$) বনাম Type II Error ($\\beta$)",
        headers: ["সিদ্ধান্ত \\ বাস্তব সত্য", "$H_0$ সত্য (নির্দোষ)", "$H_0$ মিথ্যা (দোষী)"],
        rows: [
          ["Reject $H_0$ (শাস্তি)", "**Type I Error ($\\alpha$)** — False Positive", "সঠিক সিদ্ধান্ত (Power = $1 - \\beta$)"],
          ["Fail to Reject $H_0$ (মুক্তি)", "সঠিক সিদ্ধান্ত ($1 - \\alpha$)", "**Type II Error ($\\beta$)** — False Negative"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — One-Sample Z-Test ($\\alpha = 0.05$, Two-Tailed)",
      exampleCode: "// দাবি (H0): ব্যাচের গড় নম্বর μ = 70  (H1: μ ≠ 70)\n// স্যাম্পল: n = 36, x̄ = 73, σ = 9\n// ধাপ ১: SE = σ / sqrt(n) = 9 / sqrt(36) = 9 / 6 = 1.5\n// ধাপ ২: Z_cal = (73 - 70) / 1.5 = +2.00\n// ধাপ ৩: α = 0.05 (Two-tailed) এ Z_tab = 1.96\n// সিদ্ধান্ত: যেহেতু |2.00| > 1.96 -> Reject H0! (গড় ৭০ থেকে ভিন্ন)",
      mistakes: [
        {
          title: "One-tailed প্রশ্নে $1.96$ বসিয়ে দেওয়া",
          wrong: "$H_1: \\mu > 70$ এর জন্য $\\alpha = 0.05$ এ $Z_{\\text{tab}} = 1.96$ নেওয়া।",
          right: "One-tailed এ $Z_{\\text{tab}} = 1.645$; আর Two-tailed ($\\neq$) এ $Z_{\\text{tab}} = 1.96$।",
          why: "Two-tailed এ ৫% দুই প্রান্তে ২.৫% করে ভাগ হয়, কিন্তু One-tailed এ পুরো ৫% এক প্রান্তে থাকে।"
        },
        {
          title: "'Accept $H_0$' লেখা",
          wrong: "প্রমাণ না পেলে 'We accept $H_0$ as true' লেখা।",
          right: "পরিসংখ্যানের সঠিক ভাষা হলো **'Fail to reject $H_0$'**।",
          why: "প্রমাণ না পাওয়া মানে নির্দোষ প্রমাণিত হওয়া নয়, শুধু বাতিল করার মতো যথেষ্ট প্রমাণ নেই।"
        }
      ],
      quiz: [
        {
          "q": "যদি Significance Level $\\alpha = 0.05$ এবং টেস্টের `p-value = 0.02` আসে, তবে সিদ্ধান্ত কী হবে?",
          "options": [
            "Fail to reject $H_0$",
            "Reject $H_0$ (ফলাফল Statistically Significant)",
            "Type-II Error হয়েছে",
            "টেস্টটি বাতিল করতে হবে"
          ],
          "answer": 1,
          "explain": "$p (0.02) < \\alpha (0.05)$ — \"If p is low, the Null must go!\" তাই $H_0$ Reject হবে।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Z-test বনাম t-test)",
        "points": [
          "**কখন Z আর কখন t?** Population SD ($\\sigma$) জানা থাকলে বা $n \\ge 30$ হলে **Z-test**; আর $\\sigma$ অজানা এবং $n < 30$ হলে **t-test** (degrees of freedom $= n - 1$)।"
        ]
      },
      recap: [
        "Empirical Rule: $68\\%$ ($1\\sigma$), $95\\%$ ($2\\sigma$), $99.7\\%$ ($3\\sigma$)।",
        "$\\alpha = 0.05$: Two-tailed $Z = \\pm 1.96$, One-tailed $Z = 1.645$।",
        "$\\sigma$ অজানা + $n < 30$ -> t-Test ($df = n - 1$); $p < \\alpha$ -> Reject $H_0$।"
      ],
      tasks: [
        "একটি পরীক্ষায় $\\mu = 60$ এবং $\\sigma = 10$ হলে $X = 75$ পাওয়া স্টুডেন্টের Z-score কত?",
        "যদি $\\alpha = 0.01$ করা হয় তবে Type I Error কমে, কিন্তু Type II Error ($\\beta$) বাড়ে কেন?"
      ]
    },
    {
      id: "stat_markov",
      course: "stat",
      match: /markov|stochastic|transition|steady|matrix/,
      tag: "Stochastic Processes",
      subtitle: "Markov Chain, Transition Matrix আর Steady-State",
      hook: "আগামীকাল সিলেটে বৃষ্টি হবে কি না তা যদি শুধু আজকের আবহাওয়ার ওপর নির্ভর করে — তবে ৩ দিন পরের বা দীর্ঘমেয়াদি সম্ভাবনা কীভাবে বের করবে?",
      roadmap: [
        "Markov Property (ভবিষ্যৎ কেবল বর্তমানের ওপর নির্ভরশীল)",
        "Transition Probability Matrix ($P$) এর ২টি বাধ্যতামূলক শর্ত",
        "$n$-Step Transition ($P^{(n)} = P^n$) ও Chapman-Kolmogorov",
        "Steady-State Distribution ($\\pi P = \\pi$ এবং $\\sum \\pi_i = 1$)"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ফাইনাল সিলেবাসের Markov Chain ম্যাট্রিক্স নিয়ে বোর্ডের সামনে ভিড়।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে Transition Matrix-এ প্রতিটা **কলামের** যোগফল `1` হয়! আর আগামীকালের আবহাওয়া বের করতে গত ৭ দিনের ইতিহাস জানা জরুরি!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাইলে তো Steady-State বের করতে ম্যাট্রিক্সটাকে ১০০ বার গুণ করতে হবে!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, ১০০ বার গুণ করলে পরীক্ষা শেষ হয়ে পরের সেমিস্টার চলে আসবে! Steady-State বের হয় সোজা **$\\pi P = \\pi$** আর **$\\sum \\pi_i = 1$** দিয়ে! আর পণ্ডিত শাহাদাত, **প্রতিটি রো (Row)-এর যোগফল `1`** হয়!"
        },
        {
          "speaker": "হুসাইন",
          "text": "Markov Chain-এর ৩টা স্তম্ভ: (১) **Markov Property (Memoryless):** ভবিষ্যৎ শুধু **বর্তমান** অবস্থার ওপর নির্ভর করে, অতীতের ওপর নয়। (২) **Transition Matrix ($P$):** প্রতিটি **Row-এর যোগফল = 1**। (৩) $n$-স্টেপ পরের সম্ভাবনা হলো $P^n$, আর দীর্ঘমেয়াদি **Steady-State** বের করতে সমাধান করো $\\pi P = \\pi$ এবং $\\pi_1 + \\pi_2 + \\dots = 1$।"
        },
        {
          "speaker": "শাম্মী ম্যাম",
          "text": "হুসাইন একদম পিনপয়েন্ট বলেছে। এক লাইন মনে রাখো — **Markov অতীত ভোলে, Row-এর যোগফল 1, আর Steady-State মানে $\\pi P = \\pi$ ও $\\sum \\pi_i = 1$!**"
        }
      ],
      insight: "Transition Matrix $P$ এর **প্রতিটি সারির (Row) যোগফল অবশ্যই `1`** হতে হবে, আর দীর্ঘমেয়াদি স্থায়ী অবস্থা পাওয়া যায় $\\pi P = \\pi$ ও $\\sum \\pi_i = 1$ সমাধান করে।",
      steps: [
        "**Markov Property:** $P(X_{n+1}=j \\mid X_n=i, X_{n-1}, \\dots, X_0) = P(X_{n+1}=j \\mid X_n=i) = p_{ij}$।",
        "**Stochastic Matrix ($P$):** সব উপাদান $p_{ij} \\ge 0$ এবং প্রতিটি সারির যোগফল $\\sum_j p_{ij} = 1$।",
        "**$n$-ধাপ পরের অবস্থা:** শুরুর ভেক্টর $\\pi^{(0)}$ হলে $n$ ধাপ পর $\\pi^{(n)} = \\pi^{(0)} P^n$।",
        "**Steady-State ($\\pi$):** $2 \\times 2$ ম্যাট্রিক্সে $\\begin{pmatrix} 1-a & a \\\\ b & 1-b \\end{pmatrix}$ এর শর্টকাট Steady-State হলো $\\pi_1 = \\frac{b}{a+b}$ এবং $\\pi_2 = \\frac{a}{a+b}$!"
      ],
      table: {
        title: "সিলেটের আবহাওয়া Transition Matrix ($P$) উদাহরণ",
        headers: ["আজ \\ আগামীকাল", "রোদ (S)", "বৃষ্টি (R)", "সারির যোগফল"],
        rows: [
          ["রোদ (S)", "$0.7$", "$0.3$", "$0.7 + 0.3 = 1.0$"],
          ["বৃষ্টি (R)", "$0.4$", "$0.6$", "$0.4 + 0.6 = 1.0$"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — উপরের আবহাওয়া ম্যাট্রিক্সের Steady-State",
      exampleCode: "// P = [[0.7, 0.3], [0.4, 0.6]]  (অর্থাৎ a = 0.3, b = 0.4)\n// সমীকরণ (π P = π):  0.7*π1 + 0.4*π2 = π1  =>  0.4*π2 = 0.3*π1  =>  π2 = 0.75*π1\n// যোগফল শর্ত:        π1 + π2 = 1  =>  π1 + 0.75*π1 = 1  =>  1.75*π1 = 1\n// উত্তর: π1 (রোদ) = 4/7 ≈ 57.1%,   π2 (বৃষ্টি) = 3/7 ≈ 42.9%!",
      mistakes: [
        {
          title: "সারির বদলে কলামের যোগফল `1` করে ফেলা",
          wrong: "কলাম ধরে সম্ভাবনা বসানো।",
          right: "Standard Markov Matrix এ **প্রতিটি Row** বর্তমান স্টেট থেকে বেরিয়ে যাওয়ার সম্ভাবনা — তাই Row-sum = 1!",
          why: "ভুল দিকে ম্যাট্রিক্স বসালে $P^2$ আর $\\pi P = \\pi$ পুরোটাই উল্টে যায়।"
        },
        {
          title: "Steady-State সমাধানে $\\sum \\pi_i = 1$ বাদ দেওয়া",
          wrong: "শুধু $\\pi P = \\pi$ থেকে দুটো সমীকরণ সমাধান করতে গিয়ে $0 = 0$ পাওয়া।",
          right: "$\\pi P = \\pi$ এর সমীকরণগুলো পরস্পর নির্ভরশীল — তাই একটি সমীকরণ বাদ দিয়ে $\\pi_1 + \\pi_2 + \\dots = 1$ বসাতেই হবে!",
          why: "নইলে অসীম সমাধান থেকে একক সম্ভাবনা ভেক্টর বের হবে না।"
        }
      ],
      quiz: [
        {
          "q": "একটি বৈধ Markov Transition Matrix-এ কোনটির যোগফল সবসময় `1` হতে হবে?",
          "options": [
            "প্রতিটি কলামের",
            "প্রতিটি রো (Row)-এর",
            "কর্ণের (Diagonal)",
            "পুরো ম্যাট্রিক্সের"
          ],
          "answer": 1,
          "explain": "যেকোনো বর্তমান স্টেট থেকে পরের ধাপে যাওয়ার সব সম্ভাবনার যোগফল (অর্থাৎ প্রতিটি Row-এর যোগফল) সর্বদা 1 হয়।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Absorbing State)",
        "points": [
          "**Absorbing State:** যে স্টেটে একবার ঢুকলে আর বের হওয়া যায় না ($P_{ii} = 1$) — যেমন গেমে হেরে যাওয়া বা পরীক্ষায় পাস করে বেরিয়ে যাওয়া।"
        ]
      },
      recap: [
        "Markov Property = Memoryless (ভবিষ্যৎ কেবল বর্তমানের ওপর নির্ভরশীল)।",
        "Transition Matrix এর প্রতি Row এর যোগফল = 1।",
        "Steady-State: $\\pi P = \\pi$ এবং $\\sum \\pi_i = 1$।"
      ],
      tasks: [
        "উপরের ম্যাট্রিক্সে আজ রোদ থাকলে ঠিক ২ দিন পর বৃষ্টি হওয়ার সম্ভাবনা ($P^2$ এর $(1,2)$ উপাদান) কত?",
        "Absorbing State বলতে কী বোঝায় এবং তার সারিতে ডায়াগোনাল মান কত হয়?"
      ]
    },

    // ==================== 07 - SUSTAINABLE DEVELOPMENT (GED-3101) ====================
    {
      id: "sd_brundtland_sdg",
      course: "sd",
      match: /brundtland|sdg|pillar|3p|triple|history|origin|concept/,
      tag: "SD Foundations",
      subtitle: "Brundtland সংজ্ঞা, ৩ স্তম্ভ (3Ps) আর ১৭টি SDG",
      hook: "আজকের সব প্রাকৃতিক সম্পদ শেষ করে ফেললে পরের প্রজন্ম কী খাবে? Brundtland সংজ্ঞা আর MDG বনাম SDG এর পার্থক্য গল্পে মনে রাখো।",
      roadmap: [
        "Brundtland Commission (1987) এর ক্লাসিক সংজ্ঞা",
        "টেকসই উন্নয়নের ৩ স্তম্ভ (People, Planet, Profit)",
        "MDG (2000–2015) বনাম SDG (2015–2030)",
        "বাংলাদেশের জন্য সবচেয়ে গুরুত্বপূর্ণ SDG সমূহ"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "GED-1261 মিড-এর আগে SDG আর Brundtland রিপোর্ট নিয়ে ক্যান্টিন আড্ডা।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, Sustainable Development মানে শুধু গাছ লাগানো (Environment)! আর SDG হলো ৮টা গোল, যেটা ২০২০ সালে শেষ হয়ে গেছে!"
        },
        {
          "speaker": "রাশেদ",
          "text": "ওহ! আর Brundtland রিপোর্ট তো ২০২৩ সালে বের হয়েছে, তাই না?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, ২০২৩ না — **১৯৮৭** সাল (*Our Common Future*)! আর পণ্ডিত শাহাদাত, ৮টা গোল ছিল **MDG (2000–2015)**; এখন চলছে **১৭টি SDG (2015–2030)**!"
        },
        {
          "speaker": "হুসাইন",
          "text": "পরীক্ষার ৩টা গোল্ডেন ফ্যাক্ট: (১) **Brundtland Report (1987):** বর্তমানের চাহিদা এমনভাবে মেটানো যাতে **ভবিষ্যৎ প্রজন্মের** চাহিদা মেটানোর সক্ষমতা নষ্ট না হয়। (২) **৩টি স্তম্ভ (3Ps / Triple Bottom Line):** **People** (Social), **Planet** (Environment), **Profit** (Economy) — শুধু পরিবেশ নয়, তিনটার ব্যালেন্স। (৩) **১৭টি SDG (2015–2030):** ১৬৯টি টার্গেট, মূলনীতি *\"Leave No One Behind\"*।"
        },
        {
          "speaker": "প্রীতম স্যার",
          "text": "হুসাইনের ফ্যাক্টগুলোই পরীক্ষার ফুল মার্কস। এক লাইন মনে রাখো — **১৯৮৭ Brundtland, ৩ স্তম্ভ (People-Planet-Profit), আর ২০৩০ পর্যন্ত ১৭টি SDG!**"
        }
      ],
      insight: "টেকসই উন্নয়ন মানে কেবল পরিবেশ রক্ষা নয় — অর্থনীতি (Profit), সমাজ (People) এবং পরিবেশ (Planet) — এই তিনটির ভারসাম্য।",
      steps: [
        "**Brundtland সংজ্ঞা (1987):** 'Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.'",
        "**Triple Bottom Line (3Ps):** (১) Economic Growth (আর্থিক সক্ষমতা), (২) Social Inclusion (ন্যায়বিচার, শিক্ষা, স্বাস্থ্য), (৩) Environmental Protection (জলবায়ু ও জীববৈচিত্র্য রক্ষা)।",
        "**SDGs (Agenda 2030):** ২০১৫ সালে জাতিসংঘের ১৯৩টি দেশ **১৭টি গোল** ও **১৬৯টি টার্গেট** গ্রহণ করে (মূলনীতি: *Leave No One Behind*)।",
        "**গুরুত্বপূর্ণ SDG নম্বর:** SDG 1 (No Poverty), SDG 4 (Quality Education), SDG 6 (Clean Water), SDG 7 (Clean Energy), SDG 13 (Climate Action)।"
      ],
      table: {
        title: "MDG (2000–2015) বনাম SDG (2015–2030)",
        headers: ["বিষয়", "MDGs", "SDGs"],
        rows: [
          ["লক্ষ্য ও টার্গেট", "8টি গোল, 21টি টার্গেট", "17টি গোল, 169টি টার্গেট"],
          ["পরিধি", "মূলত উন্নয়নশীল দেশের জন্য", "সর্বজনীন — ধনী-গরিব সব দেশের জন্য"],
          ["মূল ফোকাস", "দারিদ্র্য ও প্রাথমিক স্বাস্থ্য", "অর্থনীতি + সমাজ + পরিবেশ (জলবায়ু, উদ্ভাবনসহ)"]
        ]
      },
      exampleTitle: "পরীক্ষার কাঠামো — ১ প্যারাগ্রাফে ৩ স্তম্ভের প্রয়োগ (বাংলাদেশ)",
      exampleCode: "// প্রশ্ন: বাংলাদেশের গার্মেন্টস শিল্পে টেকসই উন্নয়নের ৩ স্তম্ভ দেখাও:\n// ১. Economic (Profit): রপ্তানি আয় বৃদ্ধি ও শ্রমিকদের ন্যায্য মজুরি।\n// ২. Social (People): নিরাপদ কর্মপরিবেশ, নারী ক্ষমতায়ন ও শিশুশ্রম বন্ধ।\n// ৩. Environmental (Planet): ETP (Effluent Treatment Plant) ও LEED Green Factory!",
      mistakes: [
        {
          title: "Sustainable Development কে শুধু গাছ লাগানো বা পরিবেশ ভাবা",
          wrong: "অর্থনীতি ও সমাজ বাদ দিয়ে শুধু পরিবেশের কথা লেখা।",
          right: "সবসময় ৩টি স্তম্ভ (Economic + Social + Environmental) একসাথে উল্লেখ করবে।",
          why: "অর্থনৈতিক ও সামাজিক উন্নয়ন ছাড়া পরিবেশ নীতি টিকে থাকে না।"
        },
        {
          title: "SDG এর সময়কাল ও সংখ্যা ভুল লেখা",
          wrong: "৮টি SDG (2000–2015) লেখা।",
          right: "**১৭টি SDG, ১৬৯টি টার্গেট (2015–2030)**।",
          why: "৮টি ছিল MDG, আর ১৭টি হলো SDG।"
        }
      ],
      quiz: [
        {
          "q": "UN Sustainable Development Goals (SDGs)-এ মোট কয়টি গোল আছে এবং এর লক্ষ্যমাত্রার বছর কত?",
          "options": [
            "8টি গোল (2015)",
            "17টি গোল (2030)",
            "12টি গোল (2025)",
            "20টি গোল (2050)"
          ],
          "answer": 1,
          "explain": "2015 সালে গৃহীত SDG-তে 17টি গোল এবং 169টি টার্গেট আছে, যার সময়সীমা 2030 সাল।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (MDG বনাম SDG মূল পার্থক্য)",
        "points": [
          "**MDG (8টি):** মূলত উন্নয়নশীল দেশগুলোর দারিদ্র্য ও স্বাস্থ্যকেন্দ্রিক ছিল। **SDG (17টি):** ধনী-গরিব সব দেশের জন্য প্রযোজ্য এবং জলবায়ু, উদ্ভাবন ও বৈষম্য কমানোকে যুক্ত করেছে।"
        ]
      },
      recap: [
        "1987 Brundtland Report (*Our Common Future*) = প্রামাণ্য সংজ্ঞা।",
        "৩ স্তম্ভ (3Ps): People (Social), Planet (Environmental), Profit (Economic)।",
        "SDG = 17 Goals, 169 Targets (2015–2030, Universal)।"
      ],
      tasks: [
        "তোমার CSE ডিগ্রির সাথে সরাসরি সম্পর্কিত এমন ২টি SDG (যেমন SDG 9: Industry, Innovation & Infrastructure) এর নাম ও যুক্তি লেখো।",
        "MDG এর তুলনায় SDG কে কেন 'Universal Agenda' বলা হয়?"
      ]
    },
    {
      id: "sd_growth_hdi",
      course: "sd",
      match: /growth|hdi|gdp|gini|poverty|inequality|development/,
      tag: "Growth vs Development",
      subtitle: "GDP বনাম HDI আর Gini Coefficient",
      hook: "একটা দেশের GDP বাড়লেও কি সাধারণ মানুষ ভালো থাকে? আমর্ত্য সেনের Capability Approach, HDI আর Gini সূচক বুঝে নাও।",
      roadmap: [
        "Economic Growth (পরিমাণগত) বনাম Economic Development (গুণগত)",
        "HDI (Human Development Index) এর ৩টি উপাদান",
        "Gini Coefficient (0 থেকে 1) ও Lorenz Curve দিয়ে বৈষম্য মাপা",
        "বহুমাত্রিক দারিদ্র্য (MPI)"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "GDP আর HDI নিয়ে ক্লাসের আগে আলোচনা চলছে।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে দেশের GDP বাড়লেই তো মানুষ সুখী হয়ে যায় — GDP আর Development তো একই কথা! আর Gini Coefficient `1` হলে নাকি দেশে কোনো বৈষম্য নেই!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাইলে তো Gini = `0` মানেই সবচেয়ে খারাপ বৈষম্য!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "আবার উল্টো! **Gini = `0` মানে ১০০% সমতা (Perfect Equality)**, আর **`1` মানে চরম বৈষম্য** (একজনের হাতেই সব টাকা)! আর GDP শুধু টাকার অঙ্ক মাপে, শিক্ষা বা স্বাস্থ্য না!"
        },
        {
          "speaker": "হুসাইন",
          "text": "পার্থক্য ক্লিয়ার রাখ: (১) **Economic Growth** = শুধু GDP বৃদ্ধি (পরিমাণগত), আর **Economic Development** = জীবনমান, শিক্ষা, স্বাস্থ্য ও সমতা (গুণগত)। (২) **HDI (UNDP)** মাপে ৩টা জিনিস: **Health** (গড় আয়ু), **Education** (স্কুলিং বছর), এবং **Income** (GNI per capita)। (৩) **Gini Coefficient:** `0` = নিখুঁত সমতা, `1` = চরম বৈষম্য।"
        },
        {
          "speaker": "প্রীতম স্যার",
          "text": "হুসাইনের ব্যাখ্যাই খাঁটি। এক লাইন মনে রাখো — **HDI = Health + Education + Income, আর Gini-তে 0 মানে সমতা, 1 মানে চরম বৈষম্য!**"
        }
      ],
      insight: "GDP মাপে অর্থনীতির আকার (Growth); **HDI** মাপে মানুষের সামগ্রিক কল্যাণ (স্বাস্থ্য + শিক্ষা + আয়); আর **Gini Coefficient** মাপে আয়ের বৈষম্য।",
      steps: [
        "**Growth বনাম Development:** Growth হলো কেবল GDP/GNI এর সংখ্যাগত বৃদ্ধি; Development হলো স্বাস্থ্য, শিক্ষা, সমতা ও জীবনমানের গুণগত উন্নয়ন।",
        "**HDI এর ৩ মাত্রা (UNDP):** (১) দীর্ঘ ও সুস্থ জীবন (Life Expectancy), (২) জ্ঞান/শিক্ষা (Mean & Expected Years of Schooling), (৩) শোভন জীবনমান (GNI per capita PPP)। মান $0$ থেকে $1$ এর মধ্যে।",
        "**Gini Coefficient:** Lorenz Curve থেকে হিসাব করা হয় ($G = \\frac{A}{A+B}$)। $G = 0$ মানে পূর্ণ সমতা (সবার আয় সমান), আর $G = 1$ মানে চরম বৈষম্য (একজনের হাতে সব সম্পদ)।",
        "**Multidimensional Poverty Index (MPI):** কেবল দৈনিক আয় নয় — পুষ্টি, বিদ্যুৎ, বিশুদ্ধ পানি ও শিক্ষার অভাব একসাথে বিচার করে।"
      ],
      table: {
        title: "GDP, HDI এবং Gini Coefficient এর পার্থক্য",
        headers: ["সূচক", "কী মাপে", "মানের সীমা", "ভালো অবস্থা"],
        rows: [
          ["GDP / GNI", "মোট পণ্য ও সেবার আর্থিক মূল্য", "টাকা / ডলার", "স্থিতিশীল বৃদ্ধি"],
          ["HDI (UNDP)", "স্বাস্থ্য + শিক্ষা + মাথাপিছু আয়", "$0$ থেকে $1$", "$1$ এর যত কাছাকাছি (যেমন $> 0.80$ Very High)"],
          ["Gini Coefficient", "আয় বা সম্পদের বৈষম্য", "$0$ থেকে $1$ (বা $0\\text{--}100$)", "$0$ এর কাছাকাছি (কম বৈষম্য)"]
        ]
      },
      exampleTitle: "পরীক্ষার উদাহরণ — Gini মান বিশ্লেষণ",
      exampleCode: "// দেশ X: GDP Growth = 7%, Gini = 0.55  -> আয় বাড়ছে, কিন্তু ধনী-গরিব বৈষম্য খুব বেশি!\n// দেশ Y: GDP Growth = 5%, Gini = 0.28  -> প্রবৃদ্ধি তুলনামূলক সুষম ও অন্তর্ভুক্তিমূলক (Inclusive)।\n// উপসংহার: টেকসই উন্নয়নের জন্য উচ্চ HDI এবং নিম্ন Gini উভয়ই জরুরি।",
      mistakes: [
        {
          title: "Gini = 1 কে 'ভালো সমতা' লিখে ফেলা",
          wrong: "Gini যত বেশি, দেশে সমতা তত বেশি।",
          right: "Gini = **0** হলো পূর্ণ সমতা, আর Gini = **1** হলো চরম বৈষম্য!",
          why: "Gini হলো বৈষম্যের (Inequality) পরিমাপ, সমতার নয়।"
        },
        {
          title: "HDI এর ৩টি উপাদানে 'পরিবেশ' বা 'চাকরি' লিখে দেওয়া",
          wrong: "HDI = GDP + Environment + Employment।",
          right: "HDI = **Health (Life Expectancy) + Education (Schooling) + Income (GNI per capita PPP)**।",
          why: "UNDP এর HDI সূচকে নির্দিষ্ট এই তিনটি মাত্রাই ব্যবহৃত হয়।"
        }
      ],
      quiz: [
        {
          "q": "HDI (Human Development Index) গণনায় নিচের কোন ৩টি সূচক ব্যবহৃত হয়?",
          "options": [
            "GDP, রপ্তানি ও সামরিক শক্তি",
            "Health (গড় আয়ু), Education ও Income (GNI per capita)",
            "জনসংখ্যা, জমির পরিমাণ ও কারখানা",
            "শুধু মাথাপিছু আয়"
          ],
          "answer": 1,
          "explain": "UNDP-র HDI তিনটি মাত্রা নিয়ে গঠিত: Health, Education এবং Standard of Living (GNI per capita)।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Lorenz Curve ও Gini)",
        "points": [
          "**Lorenz Curve:** ৪৫° লাইন (Line of Equality) থেকে Lorenz Curve যত দূরে সরে যায়, Gini Coefficient তত বাড়ে এবং আয়-বৈষম্য তত বেশি হয়।"
        ]
      },
      recap: [
        "Growth = পরিমাণগত (GDP); Development = গুণগত (মানুষের জীবনমান)।",
        "HDI এর ৩ স্তম্ভ: স্বাস্থ্য, শিক্ষা ও GNI per capita ($0$ থেকে $1$)।",
        "Gini: $0$ = পূর্ণ সমতা, $1$ = চরম বৈষম্য।"
      ],
      tasks: [
        "দুটি দেশের মাথাপিছু GDP সমান হলেও একটির HDI অন্যটির চেয়ে অনেক বেশি হতে পারে কীভাবে?",
        "Lorenz Curve এ $45^\\circ$ রেখাটি কী নির্দেশ করে?"
      ]
    },
    {
      id: "sd_climate_ekc",
      course: "sd",
      match: /climate|ekc|kuznets|paris|carbon|greenhouse|warming/,
      tag: "Climate & EKC",
      subtitle: "জলবায়ু পরিবর্তন, Paris Agreement আর EKC বক্ররেখা",
      hook: "একটা দেশ শুরুতে ধনী হতে গিয়ে পরিবেশ দূষণ বাড়ায়, কিন্তু পরে আবার দূষণ কমে কেন? Environmental Kuznets Curve (EKC) আর Mitigation বনাম Adaptation বুঝে নাও।",
      roadmap: [
        "Greenhouse Effect ও প্রধান গ্যাসসমূহ ($CO_2, CH_4, N_2O$)",
        "Mitigation বনাম Adaptation (বাংলাদেশের প্রেক্ষাপট)",
        "Environmental Kuznets Curve (উল্টো U-আকৃতি)",
        "Paris Agreement (2015) এর $1.5^\\circ\\text{C}$ লক্ষ্য ও NDC"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "Environmental Kuznets Curve (EKC)-এর উল্টো-U গ্রাফ নিয়ে তর্ক।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, EKC কার্ভ দেখতে সোজা `U`-এর মতো — মানে আয় বাড়ার শুরুতে দূষণ কমে, পরে বাড়ে! আর Mitigation আর Adaptation তো একই জিনিস!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আর Paris Agreement-এর টার্গেট তো তাপমাত্রা $5^\\circ\\text{C}$-এর নিচে রাখা, তাই না?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, $5^\\circ\\text{C}$ বাড়লে সিলেটসহ পুরো পৃথিবী সেদ্ধ হয়ে যাবে! Paris Agreement (2015)-এর টার্গেট হলো **$2^\\circ\\text{C}$-এর নিচে (বিশেষত $1.5^\\circ\\text{C}$)** রাখা! আর পণ্ডিত শাহাদাত, EKC হলো **Inverted-U (উল্টো U)**!"
        },
        {
          "speaker": "হুসাইন",
          "text": "তিনটা মূল পয়েন্ট: (১) **EKC (Inverted-U):** উন্নয়নের শুরুতে আয় বাড়লে দূষণ বাড়ে; একটা Turning Point পার হয়ে ধনী হলে গ্রিন টেকনোলজি আসায় দূষণ কমতে থাকে। (২) **Mitigation:** কার্বন নিঃসরণ কমিয়ে জলবায়ু পরিবর্তনের **কারণ** থামানো (যেমন সোলার এনার্জি)। **Adaptation:** পরিবর্তনের সাথে **খাপ খাইয়ে নেওয়া** (যেমন বন্যাসহিষ্ণু ধান, বাঁধ নির্মাণ)। (৩) **Paris Agreement (2015):** $1.5^\\circ\\text{C}$ – $2^\\circ\\text{C}$ সীমা।"
        },
        {
          "speaker": "প্রীতম স্যার",
          "text": "হুসাইন একদম স্পষ্ট বলেছে। এক লাইন মনে রাখো — **EKC = উল্টো U, Mitigation = কারণ কমানো, Adaptation = খাপ খাইয়ে নেওয়া, আর Paris = $1.5^\\circ\\text{C}$!**"
        }
      ],
      insight: "**Mitigation** = কারণ (গ্রিনহাউস গ্যাস) কমানো; **Adaptation** = ক্ষতির সাথে খাপ খাইয়ে নেওয়া; আর **EKC** দেখায় আয় বাড়ার সাথে দূষণ প্রথমে বাড়ে, পরে টার্নিং পয়েন্টের পর কমে (Inverted-U)।",
      steps: [
        "**Greenhouse Gases:** $CO_2$ (জীবাশ্ম জ্বালানি), $CH_4$ (মিথেন — কৃষি ও বর্জ্য), $N_2O$, CFC। এগুলো পৃথিবীর তাপ আটকে রেখে Global Warming ঘটায়।",
        "**Environmental Kuznets Curve (EKC):** X-অক্ষে মাথাপিছু আয় (GDP/capita), Y-অক্ষে পরিবেশ দূষণ। শিল্পায়নের শুরুতে দূষণ বাড়ে, পরে উচ্চ আয় + সবুজ প্রযুক্তি + কড়া আইনের ফলে দূষণ কমে -> **উল্টো U-আকৃতি (Inverted-U)**।",
        "**Paris Agreement (COP21, 2015):** বৈশ্বিক তাপমাত্রা বৃদ্ধি শিল্প-পূর্ব সময়ের চেয়ে $2^\\circ\\text{C}$ এর নিচে এবং সম্ভব হলে **$1.5^\\circ\\text{C}$** এ সীমাবদ্ধ রাখা। প্রতিটি দেশ নিজস্ব **NDC (Nationally Determined Contributions)** জমা দেয়।",
        "**Loss & Damage Fund:** ধনী দেশগুলোর ঐতিহাসিক নিঃসরণের কারণে বাংলাদেশের মতো ক্ষতিগ্রস্ত দেশগুলোকে ক্ষতিপূরণ দেওয়ার তহবিল (COP27/COP28 এ অনুমোদিত)।"
      ],
      table: {
        title: "Mitigation বনাম Adaptation",
        headers: ["বিষয়", "Mitigation", "Adaptation"],
        rows: [
          ["লক্ষ্য", "জলবায়ু পরিবর্তনের মূল কারণ (GHG) কমানো", "পরিবর্তিত জলবায়ুর ক্ষতির সাথে মানিয়ে নেওয়া"],
          ["উদাহরণ", "সৌর/বায়ু শক্তি, ইলেকট্রিক গাড়ি, বনায়ন", "সাইক্লোন শেল্টার, লবণসহিষ্ণু ধান, উপকূলীয় বাঁধ"],
          ["প্রভাবের পরিধি", "বৈশ্বিক ও দীর্ঘমেয়াদি", "স্থানীয় ও তাৎক্ষণিক"]
        ]
      },
      exampleTitle: "পরীক্ষার পয়েন্ট — EKC এর ৩টি ধাপ (Scale, Composition, Technique)",
      exampleCode: "// ১. Scale Effect (প্রাথমিক ধাপ): উৎপাদন বাড়ে -> দূষণ দ্রুত বাড়ে।\n// ২. Composition Effect (মধ্যম ধাপ): ভারী শিল্প থেকে সেবা খাতে (Service/IT) রূপান্তর।\n// ৩. Technique Effect (উন্নত ধাপ): ক্লিন টেকনোলজি ও পরিবেশ আইনে দূষণ কমে!\n// সমালোচনা: সব দূষণে (যেমন CO2) EKC স্বয়ংক্রিয়ভাবে কাজ করে না — নীতিমালা লাগে।",
      mistakes: [
        {
          title: "Mitigation আর Adaptation এর উদাহরণ উল্টিয়ে দেওয়া",
          wrong: "সাইক্লোন শেল্টার বানানোকে Mitigation লেখা।",
          right: "সাইক্লোন শেল্টার = **Adaptation**; সৌরবিদ্যুৎ = **Mitigation**।",
          why: "শেল্টার কার্বন কমায় না, বরং দুর্যোগ থেকে প্রাণ বাঁচায়।"
        },
        {
          title: "EKC কে সাধারণ U-আকৃতি আঁকা",
          wrong: "আয় বাড়লে দূষণ আগে কমে পরে বাড়ে এমন U আঁকা।",
          right: "EKC হলো **Inverted-U (উল্টো U)** — আগে দূষণ বাড়ে, টার্নিং পয়েন্টের পর কমে।",
          why: "শিল্পায়নের শুরুতে দূষণ বাড়ে এবং উন্নত পর্যায়ে কমে।"
        }
      ],
      quiz: [
        {
          "q": "লবণাক্ততা-সহিষ্ণু ধানের জাত উদ্ভাবন ও উপকূলে বাঁধ নির্মাণ — এটি কোনটির উদাহরণ?",
          "options": [
            "Mitigation",
            "Adaptation",
            "Greenwashing",
            "Linear Economy"
          ],
          "answer": 1,
          "explain": "জলবায়ু পরিবর্তনের ক্ষতিকর প্রভাবের সাথে খাপ খাইয়ে নেওয়ার পদক্ষেপকে Adaptation বলে।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Carbon Footprint ও Net Zero)",
        "points": [
          "**Net Zero:** যতটুকু গ্রিনহাউস গ্যাস নিঃসরণ হবে, ঠিক ততটুকুই বনায়ন বা কার্বন ক্যাপচারের মাধ্যমে পরিবেশ থেকে শোষণ করে নেওয়া।"
        ]
      },
      recap: [
        "Mitigation = কার্বন কমানো; Adaptation = প্রভাবের সাথে খাপ খাইয়ে নেওয়া।",
        "EKC = Inverted-U (মাথাপিছু আয় বনাম পরিবেশ দূষণ)।",
        "Paris Agreement (2015) = $1.5^\\circ\\text{C}$ লক্ষ্য + প্রতিটি দেশের NDC।"
      ],
      tasks: [
        "বাংলাদেশের হাওর ও উপকূলীয় অঞ্চলের জন্য ২টি করে Adaptation উদ্যোগের নাম লেখো।",
        "CO2 নিঃসরণের ক্ষেত্রে EKC এর উল্টো-U তত্ত্ব কেন অনেক সময় সমালোচিত হয়?"
      ]
    },
    {
      id: "sd_delta_csr",
      course: "sd",
      match: /delta|bangladesh|csr|corporate|vision|2100/,
      tag: "Bangladesh & CSR",
      subtitle: "Bangladesh Delta Plan 2100 আর CSR (Carroll's Pyramid)",
      hook: "আগামী ১০০ বছরের জন্য বাংলাদেশের পানি ও জলবায়ু পরিকল্পনা কী? আর বড় কোম্পানিগুলো কেন CSR করে — Carroll এর পিরামিডে বুঝে নাও।",
      roadmap: [
        "Bangladesh Delta Plan 2100 (BDP 2100) এর মূল লক্ষ্য ও ৬টি হটস্পট",
        "CSR (Corporate Social Responsibility) কী এবং কেন জরুরি",
        "Carroll's CSR Pyramid এর ৪টি স্তর",
        "CSR বনাম Greenwashing চেনার উপায়"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "বাংলাদেশ ডেল্টা প্ল্যান ২১০০ আর Carroll's CSR Pyramid নিয়ে গ্রুপ ডিসকাশন।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে Carroll's CSR Pyramid-এর একদম নিচে (ভিত্তি) থাকে Philanthropic (দান-খয়রাত), আর ওপরে থাকে Economic! আর Delta Plan 2100 তো মাত্র ৫ বছরের প্ল্যান!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাহলে কোম্পানি লস করলেও আগে দান-খয়রাত করতে হবে?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, কোম্পানি নিজেই দেউলিয়া হলে দান করবে কী দিয়ে?! ভিত্তি হলো **Economic** (আগে লাভ করে টিকে থাকা), আর একদম চূড়ায় **Philanthropic**! আর Delta Plan 2100 হলো ১০০ বছরের (দীর্ঘমেয়াদি) পানি ও জলবায়ু মহাপরিকল্পনা!"
        },
        {
          "speaker": "হুসাইন",
          "text": "সঠিক ক্রম মনে রাখ: (১) **Carroll's CSR Pyramid (নিচ থেকে ওপর):** **Economic** (লাভজনক হওয়া) → **Legal** (আইন মানা) → **Ethical** (ন্যায়সঙ্গত কাজ) → **Philanthropic** (সমাজের কল্যাণে দান)। (২) **Bangladesh Delta Plan 2100 (BDP 2100):** নেদারল্যান্ডসের সহায়তায় তৈরি ১০০ বছরের দীর্ঘমেয়াদি পরিকল্পনা — লক্ষ্য: বন্যা/জলবায়ু ঝুঁকি মোকাবিলা, পানির নিরাপত্তা ও টেকসই খাদ্য উৎপাদন।"
        },
        {
          "speaker": "প্রীতম স্যার",
          "text": "হুসাইনের ক্রমটাই পরীক্ষার ফুল মার্কস। এক লাইন মনে রাখো — **CSR নিচ থেকে ওপর: Economic → Legal → Ethical → Philanthropic (ELEP), আর Delta Plan 2100 = ১০০ বছরের পানি ও জলবায়ু মহাপরিকল্পনা!**"
        }
      ],
      insight: "**Bangladesh Delta Plan 2100** হলো শতবর্ষী পানি ও জলবায়ু মহাপরিকল্পনা (নেদারল্যান্ডসের সহযোগিতায়); আর **Carroll's Pyramid** এর ৪ স্তর নিচ থেকে উপরে: Economic -> Legal -> Ethical -> Philanthropic।",
      steps: [
        "**BDP 2100 এর লক্ষ্য:** নিরাপদ, জলবায়ু-সহনশীল ও সমৃদ্ধ ব-দ্বীপ গড়া — বন্যা ও নদীভাঙন কমানো, পানির নিরাপত্তা, খাদ্য নিরাপত্তা এবং টেকসই অর্থনৈতিক প্রবৃদ্ধি।",
        "**BDP 2100 এর ৬টি হটস্পট:** (১) উপকূলীয় অঞ্চল, (২) বরেন্দ্র ও খরাপ্রবণ এলাকা, (৩) **হাওর ও আকস্মিক বন্যাপ্রবণ এলাকা (সিলেট!)**, (৪) পার্বত্য চট্টগ্রাম, (৫) নদী ও মোহনা অঞ্চল, (৬) শহরাঞ্চল।",
        "**Carroll's CSR Pyramid (নিচ থেকে উপরে):** ১. **Economic** (লাভজনক হওয়া — ভিত্তি), ২. **Legal** (আইন ও কর মানা), ৩. **Ethical** (ন্যায্যতা ও পরিবেশ রক্ষা), ৪. **Philanthropic** (দান, বৃত্তি, সমাজসেবা)।",
        "**Greenwashing:** বাস্তবে পরিবেশবান্ধব কাজ না করে কেবল মার্কেটিংয়ের মাধ্যমে নিজেদের সবুজ বলে প্রচার করা।"
      ],
      table: {
        title: "Carroll's CSR Pyramid এর ৪ স্তর (নিচ থেকে উপরে)",
        headers: ["স্তর", "নাম", "সমাজের প্রত্যাশা", "উদাহরণ"],
        rows: [
          ["৪ (শীর্ষ)", "Philanthropic", "কাম্য (Desired)", "স্কলারশিপ, বন্যায় ত্রাণ, বনায়ন"],
          ["৩", "Ethical", "প্রত্যাশিত (Expected)", "ন্যায্য মজুরি, প্লাস্টিক কমানো"],
          ["২", "Legal", "বাধ্যতামূলক (Required)", "শ্রম আইন ও কর পরিশোধ, ETP মানা"],
          ["১ (ভিত্তি)", "Economic", "বাধ্যতামূলক (Required)", "লাভজনক ব্যবসা ও কর্মসংস্থান সৃষ্টি"]
        ]
      },
      exampleTitle: "পরীক্ষার পয়েন্ট — সিলেট হাওর হটস্পটে BDP 2100",
      exampleCode: "// সিলেট/সুনামগঞ্জ হাওর হটস্পটের মূল চ্যালেঞ্জ: আগাম পাহাড়ি ঢল (Flash Flood) ও বোরো ধান ডুবে যাওয়া।\n// BDP 2100 সমাধান:\n// ১. ডুবন্ত বাঁধ (Submersible Embankment) সময়মতো সংস্কার\n// ২. নদী খনন (Dredging) ও জলজ জীববৈচিত্র্য সংরক্ষণ\n// ৩. আগাম বন্যার পূর্বাভাস সিস্টেম ও স্বল্পমেয়াদি ধান চাষ।",
      mistakes: [
        {
          title: "Carroll's Pyramid এর ক্রম উল্টিয়ে ফেলা",
          wrong: "ভিত্তিতে Philanthropic (দান) আর শীর্ষে Economic (লাভ) আঁকা।",
          right: "ভিত্তি অবশ্যই **Economic** (টিকেই না থাকলে দান করবে কীভাবে?), আর শীর্ষে **Philanthropic**!",
          why: "কোম্পানি আর্থিকভাবে সচল না থাকলে বাকি কোনো দায়িত্বই পালন করতে পারবে না।"
        },
        {
          title: "CSR কে শুধুই চ্যারিটি/দান মনে করা",
          wrong: "দান-খয়রাত করাই পুরো CSR।",
          right: "আইন মানা, ন্যায্য মজুরি ও পরিবেশ দূষণ না করাও CSR এর অবিচ্ছেদ্য অংশ।",
          why: "Philanthropy চারটি স্তরের মধ্যে মাত্র একটি।"
        }
      ],
      quiz: [
        {
          "q": "Carroll's CSR Pyramid-এর একদম ভিত্তি (সবার নিচের স্তর) কোনটি?",
          "options": [
            "Philanthropic",
            "Ethical",
            "Legal",
            "Economic"
          ],
          "answer": 3,
          "explain": "ব্যবসা টিকে থাকার জন্য আগে লাভজনক হওয়া জরুরি — তাই Economic Responsibility সবার নিচে (ভিত্তি)।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (Greenwashing সতর্কতা)",
        "points": [
          "**Greenwashing:** আসল পরিবেশবান্ধব কাজ না করে শুধু মার্কেটিং ও বিজ্ঞাপনে নিজেদের 'সবুজ/ইকো-ফ্রেন্ডলি' দেখানোর ভুয়া কৌশল।"
        ]
      },
      recap: [
        "BDP 2100 = বাংলাদেশের শতবর্ষী পানি ও জলবায়ু পরিকল্পনা (৬টি হটস্পট, হাওরসহ)।",
        "Carroll's Pyramid (নিচ -> উপর): Economic -> Legal -> Ethical -> Philanthropic।",
        "কাজ না করে শুধু সবুজ বিজ্ঞাপন = Greenwashing।"
      ],
      tasks: [
        "BDP 2100 এর ৬টি হটস্পটের নাম খাতায় না দেখে লেখো।",
        "একটি গার্মেন্টস ফ্যাক্টরি নিয়মিত ত্রাণ দেয় কিন্তু ETP ছাড়াই নদীতে রঙের পানি ফেলে — Carroll এর পিরামিড অনুযায়ী তারা কোন স্তর ভঙ্গ করছে?"
      ]
    },
    {
      id: "sd_waste_energy",
      course: "sd",
      match: /waste|circular|3r|energy|renewable|solar|smart grid/,
      tag: "Circular Economy & Energy",
      subtitle: "Linear বনাম Circular Economy, 3R ও Renewable Energy",
      hook: "'বানাও -> ব্যবহার করো -> ফেলে দাও' মডেল কেন পৃথিবীকে ডোবাচ্ছে? Circular Economy আর নবায়নযোগ্য শক্তির হিসাবটা সহজ গল্পে বুঝে নাও।",
      roadmap: [
        "Linear Economy বনাম Circular Economy",
        "Waste Hierarchy ও 3R (Reduce, Reuse, Recycle)",
        "E-Waste (ইলেকট্রনিক বর্জ্য) — CSE ছাত্র হিসেবে কেন জানা জরুরি",
        "Renewable বনাম Non-Renewable Energy ও বাংলাদেশের সম্ভাবনা"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "Circular Economy আর 3R নিয়ে ক্লাসের বিরতিতে আলোচনা।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "শোন, 3R-এর মধ্যে **Recycle**-ই সবচেয়ে প্রথম ও সেরা ধাপ — Reduce করার দরকার কী? আর Linear Economy-তে নাকি সব বর্জ্য পুনরায় ব্যবহার করা হয়!"
        },
        {
          "speaker": "রাশেদ",
          "text": "আর কয়লা আর প্রাকৃতিক গ্যাস কি Renewable Energy?"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, কয়লা-গ্যাস শেষ হয়ে গেলে আর ফিরে আসে না — ওগুলো **Non-Renewable (Fossil Fuel)**! আর পণ্ডিত শাহাদাত, Linear Economy হলো *Take → Make → Dispose* (ফেলে দেওয়া), আর 3R-এ সবার আগে **Reduce**!"
        },
        {
          "speaker": "হুসাইন",
          "text": "পরিষ্কার ক্রম: (১) **3R Priority:** সবার আগে **Reduce** (কম ব্যবহার) → তারপর **Reuse** (আবার ব্যবহার) → শেষে **Recycle** (প্রক্রিয়াজাত করে নতুন কিছু)। (২) **Circular Economy:** বর্জ্য শূন্যের কাছাকাছি রেখে রিসোর্স বারবার চক্রে ঘোরানো। (৩) **Renewable Energy:** Solar, Wind, Hydro, Biomass, Geothermal — পরিবেশবান্ধব ও অফুরন্ত।"
        },
        {
          "speaker": "প্রীতম স্যার",
          "text": "হুসাইনের ক্রমটাই আসল। এক লাইন মনে রাখো — **বর্জ্য ঠেকাতে সবার আগে Reduce → Reuse → Recycle, আর ফেলে দেওয়া মানে Linear, ঘুরিয়ে ব্যবহার মানে Circular!**"
        }
      ],
      insight: "বর্জ্য ব্যবস্থাপনায় সবচেয়ে কার্যকর ধাপ হলো **Reduce** (উৎসেই কমানো), আর **Circular Economy** বর্জ্যকে নতুন কাঁচামালে রূপান্তর করে।",
      steps: [
        "**Linear বনাম Circular:** Linear = একমুখী (`Take-Make-Waste`); Circular = চক্রাকার (`Design out waste`, Repair, Reuse, Remanufacture, Recycle)।",
        "**3R অগ্রাধিকার ক্রম:** ১. **Reduce** (অপ্রয়োজনীয় প্লাস্টিক/বিদ্যুৎ কমানো), ২. **Reuse** (একই বোতল/ব্যাগ বারবার ব্যবহার), ৩. **Recycle** (কাগজ/ধাতু গলিয়ে নতুন পণ্য)।",
        "**Renewable Energy:** সৌর (Solar), বায়ু (Wind), জলবিদ্যুৎ (Hydro — যেমন কাপ্তাই), বায়োমাস (Biomass), জিওথার্মাল। কার্বন নিঃসরণ অতি নগণ্য ও অফুরন্ত।",
        "**বাংলাদেশে Renewable:** সোলার হোম সিস্টেম (SHS), নেট মিটারিং রুফটপ সোলার, কক্সবাজার উইন্ড প্রজেক্ট — তবে জমির স্বল্পতা ও রাতে সূর্য না থাকা (Intermittency) প্রধান চ্যালেঞ্জ।"
      ],
      table: {
        title: "Linear Economy বনাম Circular Economy",
        headers: ["বিষয়", "Linear Economy", "Circular Economy"],
        rows: [
          ["মডেল", "Take -> Make -> Dispose", "Reduce -> Reuse -> Repair -> Recycle"],
          ["সম্পদের ব্যবহার", "অপচয় ও দ্রুত নিঃশেষ", "সর্বোচ্চ ও দীর্ঘমেয়াদি ব্যবহার"],
          ["বর্জ্যের পরিমাণ", "অত্যন্ত বেশি (Landfill)", "সর্বনিম্ন (বর্জ্য = নতুন কাঁচামাল)"]
        ]
      },
      exampleTitle: "পরীক্ষার পয়েন্ট — CSE প্রেক্ষাপটে Green Computing ও E-Waste",
      exampleCode: "// ১. Green Computing: ডেটা সেন্টারে ভার্চুয়ালাইজেশন, এনার্জি-এফিশিয়েন্ট কোড ও সোলার পাওয়ার।\n// ২. E-Waste ব্যবস্থাপনা: পুরোনো পিসি/ফোন ডোনেট (Reuse), ব্যাটারি আলাদা রিসাইকেল।\n// ৩. Smart Grid: IoT সেন্সর ও AI দিয়ে বিদ্যুতের অপচয় কমানো ও সোলার সমন্বয়।",
      mistakes: [
        {
          title: "Recycle কে 3R এর প্রথম ও সেরা ধাপ লেখা",
          wrong: "সবচেয়ে ভালো হলো Recycle করা।",
          right: "সবচেয়ে ভালো হলো **Reduce** (শুরুতেই কম ব্যবহার), কারণ Recycle করতেও শক্তি ও খরচ লাগে।",
          why: "বর্জ্য না বানানো সবসময় বর্জ্য প্রক্রিয়াজাত করার চেয়ে শ্রেয়।"
        },
        {
          title: "Natural Gas বা Nuclear কে Renewable Energy লেখা",
          wrong: "প্রাকৃতিক গ্যাস নবায়নযোগ্য শক্তি।",
          right: "প্রাকৃতিক গ্যাস, কয়লা ও তেল হলো **Non-Renewable (জীবাশ্ম জ্বালানি)**।",
          why: "এগুলো প্রকৃতিতে সীমিত এবং একবার পুড়ে গেলে দ্রুত ফিরে আসে না।"
        }
      ],
      quiz: [
        {
          "q": "বর্জ্য ব্যবস্থাপনার 3R হায়ারার্কিতে সবচেয়ে বেশি অগ্রাধিকার (১ম ধাপ) কোনটির?",
          "options": [
            "Recycle",
            "Reuse",
            "Reduce",
            "Landfill"
          ],
          "answer": 2,
          "explain": "বর্জ্য তৈরিই কম করা (Reduce) সবচেয়ে কার্যকর, এরপর Reuse, এবং সবশেষে Recycle।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (E-Waste ও 5R)",
        "points": [
          "**5R মডেল:** আধুনিক টেকসই ব্যবস্থাপনায় 3R-এর সাথে আরও ২টি যুক্ত হয়েছে — **Refuse** (অপ্রয়োজনীয় প্লাস্টিক না নেওয়া) এবং **Rot** (জৈব বর্জ্য কম্পোস্ট করা)।"
        ]
      },
      recap: [
        "3R ক্রম: **Reduce > Reuse > Recycle**।",
        "Circular Economy = বর্জ্যকে আবার সম্পদে ফেরানো।",
        "বাংলাদেশে সৌরবিদ্যুতের প্রধান বাধা: জমির অভাব ও ব্যাটারি স্টোরেজ খরচ।"
      ],
      tasks: [
        "তোমার বিশ্ববিদ্যালয় ক্যাম্পাসে প্লাস্টিক বর্জ্য কমাতে 3R এর প্রতিটি ধাপে ১টি করে বাস্তব প্রস্তাব লেখো।",
        "Solar Energy এর Intermittency সমস্যা (রাতে বা মেঘলা দিনে বিদ্যুৎ না থাকা) কীভাবে সমাধান করা যায়?"
      ]
    },
    {
      id: "sd_green_eia_gov",
      course: "sd",
      match: /green|leed|breeam|eia|governance|smart city|building|policy/,
      tag: "Green Building & EIA",
      subtitle: "LEED ও BREEAM, EIA এবং Good Governance",
      hook: "বাংলাদেশে বিশ্বের সবচেয়ে বেশি LEED Platinum গার্মেন্টস ফ্যাক্টরি আছে জানো? আর বড় প্রজেক্টের আগে EIA কেন বাধ্যতামূলক?",
      roadmap: [
        "Green Building সার্টিফিকেশন: LEED (USA) বনাম BREEAM (UK)",
        "EIA (Environmental Impact Assessment) এর ধাপসমূহ",
        "Good Governance এর ৮টি বৈশিষ্ট্য (UNESCAP)",
        "Smart City ও টেকসই নগরায়ণ"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ফাইনালের শেষ চ্যাপ্টার: LEED, BREEAM আর EIA নিয়ে তর্ক।"
        },
        {
          "speaker": "শাহাদাত",
          "text": "আরে EIA (Environmental Impact Assessment) তো বড় প্রজেক্ট বানানো **শেষ হওয়ার পর** করতে হয়! আর BREEAM বানিয়েছে আমেরিকা আর LEED বানিয়েছে যুক্তরাজ্য!"
        },
        {
          "speaker": "রাশেদ",
          "text": "তাইলে তো ব্রিজ বানানোর পর EIA করে যদি দেখি পরিবেশের ক্ষতি হচ্ছে, তখন ব্রিজ ভেঙে ফেলব!"
        },
        {
          "speaker": "আব্দুল্লাহ",
          "text": "রাশেদ, ব্রিজ বানিয়ে ভাঙার চেয়ে বানানোর **আগে** চেক করাই তো বুদ্ধিমানের কাজ! EIA সবসময় প্রজেক্ট শুরুর **আগে** করা হয়! আর পণ্ডিত শাহাদাত, **LEED = US (USGBC)** আর **BREEAM = UK** — তুই আবার উল্টে দিলি!"
        },
        {
          "speaker": "হুসাইন",
          "text": "শেষ চ্যাপ্টারের ৩ হাই-ইয়েল্ড পয়েন্ট: (১) **Green Building Rating:** **LEED** (USA — Certified, Silver, Gold, Platinum) এবং **BREEAM** (UK — বিশ্বের প্রথম গ্রিন বিল্ডিং স্ট্যান্ডার্ড)। (২) **EIA:** যেকোনো বড় প্রজেক্ট শুরুর **আগেই** পরিবেশগত ক্ষতি যাচাই ও প্রতিকার পরিকল্পনা (Screening → Scoping → Impact Analysis → Mitigation → Monitoring)। (৩) **Good Governance:** স্বচ্ছতা (Transparency), জবাবদিহিতা (Accountability), আইনের শাসন ও অংশগ্রহণ।"
        },
        {
          "speaker": "প্রীতম স্যার",
          "text": "হুসাইন পুরো ফাইনালটাই গুছিয়ে দিয়েছে। এক লাইন মনে রাখো — **LEED = US, BREEAM = UK, আর EIA সবসময় প্রজেক্ট শুরুর আগে!**"
        }
      ],
      insight: "**EIA** প্রজেক্ট শুরুর আগেই পরিবেশগত ক্ষতি ঠেকায়; **LEED / BREEAM** বিল্ডিংয়ের পরিবেশবান্ধব মান যাচাই করে; আর **Good Governance** ছাড়া কোনো টেকসই নীতিই বাস্তবায়িত হয় না।",
      steps: [
        "**EIA (Environmental Impact Assessment) এর মূল ধাপ:** Screening (EIA লাগবে কি না) -> Scoping (কোন প্রভাবগুলো দেখব) -> Impact Assessment & Mitigation Plan -> Public Consultation -> Decision (ECC সনদ) -> Monitoring।",
        "**LEED (Leadership in Energy & Environmental Design):** যুক্তরাষ্ট্রের USGBC পরিচালিত। ৪টি স্তর: Certified (40–49), Silver (50–59), Gold (60–79), **Platinum (80+ পয়েন্ট)**।",
        "**BREEAM (UK):** বিশ্বের প্রাচীনতম (1990) গ্রিন বিল্ডিং রেটিং সিস্টেম (Pass থেকে Outstanding)।",
        "**Good Governance (UNESCAP এর ৮ স্তম্ভ):** Participatory, Consensus-oriented, Accountable, Transparent, Responsive, Effective & Efficient, Equitable & Inclusive, এবং Rule of Law।"
      ],
      table: {
        title: "LEED বনাম BREEAM (Green Building Standards)",
        headers: ["বিষয়", "LEED", "BREEAM"],
        rows: [
          ["উৎপত্তি ও সংস্থা", "যুক্তরাষ্ট্র (USGBC, 1998)", "যুক্তরাজ্য (BRE, 1990 — প্রাচীনতম)"],
          ["মূল্যায়ন পদ্ধতি", "পয়েন্ট-ভিত্তিক (সর্বোচ্চ ১১০ পয়েন্ট)", "শতাংশ ও ওয়েটেড স্কোর"],
          ["সর্বোচ্চ স্তর", "Platinum (80+ পয়েন্ট)", "Outstanding (85%+)"],
          ["বাংলাদেশে জনপ্রিয়তা", "RMG/গার্মেন্টস খাতে সর্বাধিক ব্যবহৃত", "ইউরোপীয় প্রজেক্টে বেশি প্রচলিত"]
        ]
      },
      exampleTitle: "পরীক্ষার কাঠামো — EIA এর ৬ ধাপ মনে রাখার ছন্দ",
      exampleCode: "// মনে রাখার ক্রম: S - S - I - P - D - M\n// 1. Screening   (প্রজেক্টটি লাল/কমলা/সবুজ কোন শ্রেণিতে?)\n// 2. Scoping     (কোন কোন পরিবেশগত দিক পরীক্ষা করব?)\n// 3. Impact      (ক্ষতি পরিমাপ ও Mitigation প্ল্যান তৈরি)\n// 4. Public      (স্থানীয় জনগণের মতামত গ্রহণ)\n// 5. Decision    (পরিবেশ অধিদপ্তরের ছাড়পত্র — ECC)\n// 6. Monitoring  (কাজ চলাকালে নিয়মিত তদারকি)",
      mistakes: [
        {
          title: "EIA প্রজেক্ট শেষ হওয়ার পর করা হয় বলে লেখা",
          wrong: "ফ্যাক্টরি বানানোর পর EIA রিপোর্ট জমা দেওয়া হয়।",
          right: "EIA হলো একটি **Preventive (আগাম)** টুল — নির্মাণকাজ শুরুর **আগেই** করতে হয়।",
          why: "ক্ষতি হয়ে যাওয়ার পর রিপোর্ট বানিয়ে কোনো লাভ নেই।"
        },
        {
          title: "LEED আর BREEAM এর দেশ উল্টিয়ে ফেলা",
          wrong: "LEED যুক্তরাজ্যের আর BREEAM যুক্তরাষ্ট্রের।",
          right: "LEED = **USA (USGBC)**; BREEAM = **UK (BRE)**।",
          why: "BREEAM এর 'B' মানেই Building Research Establishment (UK)।"
        }
      ],
      quiz: [
        {
          "q": "EIA (Environmental Impact Assessment) কখন পরিচালনা করা হয়?",
          "options": [
            "প্রজেক্ট নির্মাণ শেষ হওয়ার পর",
            "প্রজেক্ট শুরু ও অনুমোদনের আগে",
            "শুধু দুর্ঘটনা ঘটলে",
            "বিল্ডিং ভেঙে ফেলার সময়"
          ],
          "answer": 1,
          "explain": "প্রজেক্টের সম্ভাব্য পরিবেশগত ক্ষতি আগেই চিহ্নিত করে প্রতিরোধ বা কমানোর জন্য কাজ শুরুর আগে EIA করা হয়।"
        }
      ],
      advance: {
        "title": "🚀 Advance / Deep Dive (বাংলাদেশে Green Factory)",
        "points": [
          "**বিশ্ব রেকর্ড:** বাংলাদেশের গার্মেন্টস (RMG) খাতে বিশ্বের সবচেয়ে বেশি **LEED Platinum** সনদপ্রাপ্ত গ্রিন ফ্যাক্টরি রয়েছে — পরীক্ষায় কেস স্টাডি হিসেবে এটি উল্লেখ করলে বাড়তি মার্কস আসে!"
        ]
      },
      recap: [
        "EIA ধাপ: Screening -> Scoping -> Impact & Mitigation -> Public -> Decision -> Monitoring।",
        "LEED (USA): Certified, Silver, Gold, Platinum; BREEAM (UK): বিশ্বের প্রাচীনতম।",
        "Good Governance এর মূল চাবিকাঠি: Transparency, Accountability, Participation ও Rule of Law।"
      ],
      tasks: [
        "বাংলাদেশে নতুন কোনো শিল্প-কারখানা স্থাপনের আগে EIA না করলে কী ধরনের সামাজিক ও পরিবেশগত ঝুঁকি তৈরি হতে পারে — ৩টি পয়েন্ট লেখো।",
        "একটি স্মার্ট গ্রিন ক্যাম্পাস বানাতে লিডিং ইউনিভার্সিটিতে LEED এর কোন ৩টি ফিচার যোগ করা যেতে পারে?"
      ]
    }
,
    {
          "id": "dbms_mid_core",
          "course": "dbms",
          match: /intro|architecture|model|schema|er|key|constraint|algebra|mid/i,
          "tag": "CSE-3113 · Mid Core",
          "subtitle": "ডাটাবেস নাকি এক্সেল ফাইল? — Keys, ER আর Relational Algebra-এর আসল খেলা",
          "hook": "শাহাদাত ভেবেছিল এক্সেল শিট দিয়েই পুরো ভার্সিটি চালানো যাবে, কিন্তু রাশেদের ডুপ্লিকেট রোল নম্বরেই পুরো সিস্টেম ক্র্যাশ!",
          "roadmap": [
                "File System vs DBMS",
                "Three-Schema & Keys",
                "Relational Algebra (σ, π, ⋈)"
          ],
          "dialogue": [
                {
                      "speaker": "Narrator",
                      "text": "ক্লাসের আগে ল্যাবের বাইরে বসে শাহাদাত আর রাশেদ তর্ক করছে ভার্সিটির স্টুডেন্ট রেকর্ড কীভাবে রাখা উচিত।"
                },
                {
                      "speaker": "শাহাদাত",
                      "text": "আরে DBMS নিয়ে এত হাইপ কিসের? এক্সেলে একটা শিট খুললেই তো স্টুডেন্টের নাম-রোল রাখা যায়!"
                },
                {
                      "speaker": "আব্দুল্লাহ",
                      "text": "হ্যাঁ, তারপর রাশেদ এক সেকশনে ঠিকানা বদলাবে, আরেক ফাইলে পুরোনোটা থেকে যাবে—ওটাকে Data Inconsistency বলে, পণ্ডিত!"
                },
                {
                      "speaker": "রাশেদ",
                      "text": "ভাই আমারে টানিস কেন! আচ্ছা, Primary Key আর Foreign Key-এর পার্থক্যটা একটু সোজা করে বল তো।"
                },
                {
                      "speaker": "হুসাইন",
                      "text": "সহজ: **Primary Key** টেবিলের প্রতিটা রো-কে ইউনিকলি চেনে আর কখনো `NULL` হয় না। আর **Foreign Key** অন্য টেবিলের Primary Key-কে পয়েন্ট করে Referential Integrity বজায় রাখে। আর Relational Algebra-তে `σ` দিয়ে রো ফিল্টার আর `π` দিয়ে কলাম বাছা হয়।"
                },
                {
                      "speaker": "মাহদী স্যার",
                      "text": "একদম খাঁটি ব্যাখ্যা হুসাইন! মনে রেখো—প্রতিটি Candidate Key একটি Super Key, কিন্তু উল্টোটা সবসময় সত্য নয়; মিড পরীক্ষায় এই লাইনটাই গেম চেঞ্জার।"
                }
          ],
          "insight": "DBMS মানে শুধু ডেটা রাখা নয়—Redundancy কমিয়ে Entity Integrity (PK ≠ NULL) ও Referential Integrity (FK) নিশ্চিত করা।",
          "steps": [
                "Three-Schema Architecture: External (View) → Conceptual (Logical) → Internal (Physical)।",
                "ER ডায়াগ্রাম থেকে M:N রিলেশনশিপ ম্যাপ করতে আলাদা Junction টেবিল লাগে।",
                "Relational Algebra-তে আগে Selection (σ) করে রো কমাও, তারপর Projection (π) দিয়ে কলাম নাও।"
          ],
          "exampleTitle": "Relational Algebra কুয়েরি উদাহরণ",
          "exampleCode": "-- CSE ডিপার্টমেন্টের স্টুডেন্টদের নাম:\nπ_{name}( σ_{dept='CSE'}(Student) )\n\n-- Natural Join:\nStudent ⋈ Department",
          "mistakes": [
                "Relational Algebra-র উত্তরে SQL-এর SELECT...FROM লিখে ফেলা।",
                "Weak Entity-এর Identifying Relationship-এ Double Diamond / Double Line না দেওয়া।"
          ],
          "quiz": [
                {
                      "q": "Relational Algebra-তে নির্দিষ্ট শর্ত অনুযায়ী Row ফিল্টার করার অপারেটর কোনটি?",
                      "options": [
                            "Projection (π)",
                            "Selection (σ)",
                            "Rename (ρ)",
                            "Union (∪)"
                      ],
                      "answer": 1,
                      "explain": "Selection (σ) অনুভূমিকভাবে রো ফিল্টার করে, আর Projection (π) কলাম বেছে নেয়।"
                }
          ],
          "advance": {
                "title": "🚀 Advance / Deep Dive (Division Operator)",
                "points": [
                      "**For-All কুয়েরি:** 'যেসব স্টুডেন্ট সবগুলো কোর্স নিয়েছে'—এ ধরনের প্রশ্নে **Division (÷)** অপারেটর ব্যবহার করলে এক লাইনেই সমাধান হয়।"
                ]
          },
          "recap": [
                "Three-Schema: External → Conceptual → Internal; Physical Data Independence অর্জন করা সহজ।",
                "Entity Integrity: Primary Key ≠ NULL; Referential Integrity: Foreign Key ম্যাচ করবে বা NULL হবে।",
                "Natural Join কমন কলামে ম্যাচ করে এবং ডুপ্লিকেট কলাম একবার রাখে।"
          ],
          "tasks": [
                "Student(ID, Name, Dept_ID) এবং Dept(Dept_ID, Dept_Name) থেকে CSE স্টুডেন্টদের নাম বের করার Relational Algebra লেখো।",
                "Weak Entity-এর Primary Key কীভাবে গঠিত হয় তা ১ লাইনে ব্যাখ্যা করো।"
          ]
    },
    {
          "id": "dbms_final_core",
          "course": "dbms",
          match: /view|normal|bcnf|index|b\+|query|acid|serial|lock|2pl|deadlock|recover|security|nosql|final/i,
          "tag": "CSE-3113 · Final Core",
          "subtitle": "Normalization, ACID আর 2PL — ফাইনাল পরীক্ষার বস লেভেল DBMS!",
          "hook": "ব্যাংক ট্রান্সফারে রাশেদের অ্যাকাউন্ট থেকে টাকা কেটে গেল কিন্তু হুসাইন পেল না—তখনই মাঠে নামল ACID আর Recovery!",
          "roadmap": [
                "1NF → 2NF → 3NF → BCNF",
                "ACID & Serializability",
                "2PL & Log Recovery"
          ],
          "dialogue": [
                {
                      "speaker": "Narrator",
                      "text": "ক্যান্টিনে বিল দিতে গিয়ে রাশেদের মোবাইল ব্যাংকিং ট্রান্সফার মাঝপথে আটকে গেছে।"
                },
                {
                      "speaker": "রাশেদ",
                      "text": "ভাই আমার বিকাশ থেকে ৫০০ টাকা কাটল, কিন্তু দোকানে গেল না! ডেটাবেস কি ঘুমাচ্ছিল?"
                },
                {
                      "speaker": "শাহাদাত",
                      "text": "ওটা তো 1NF-এর সমস্যা! টেবিলটা নর্মালাইজ করলেই টাকা ফেরত চলে আসবে!"
                },
                {
                      "speaker": "আব্দুল্লাহ",
                      "text": "বাহ পণ্ডিত, জ্বর হলে প্যারাসিটামল না দিয়ে ব্যান্ডেজ বাঁধছিস! ওটা Normalization না, Transaction-এর **Atomicity**!"
                },
                {
                      "speaker": "হুসাইন",
                      "text": "আব্দুল্লাহ ঠিক বলেছে। Transaction মানে 'All or Nothing' (**Atomicity**)। আর **Normalization** (1NF → 2NF → 3NF → BCNF) ডেটার Redundancy আর Anomaly কমায়। Concurrent ট্রানজেকশন নিরাপদ কি না তা Precedence Graph-এ Cycle না থাকলে Conflict Serializable প্রমাণ হয়।"
                },
                {
                      "speaker": "মাহদী স্যার",
                      "text": "চমৎকার হুসাইন! ফাইনালে মনে রেখো—Basic 2PL Conflict Serializability দেয় কিন্তু Deadlock আটকায় না; আর Deferred Update-এ UNDO লাগে না, শুধু REDO লাগে।"
                }
          ],
          "insight": "Normalization স্কিমা ডিজাইন ঠিক রাখে, আর ACID + 2PL + WAL Recovery রানটাইমে ডেটা নিরাপদ রাখে।",
          "steps": [
                "2NF-এ Partial Dependency বাদ দাও, 3NF-এ Transitive Dependency বাদ দাও, BCNF-এ প্রতিটি Determinant যেন Super Key হয়।",
                "Conflict Serializability চেক করতে R-W, W-R, W-W এজের Precedence Graph আঁকো—Cycle না থাকলে Serializable।",
                "SQL View ড্রপ করলে বেস টেবিলের ডেটা মুছে যায় না।"
          ],
          "exampleTitle": "Attribute Closure ও Candidate Key",
          "exampleCode": "R(A, B, C, D),  FD: A → B, B → C, C → D\nA⁺ = {A, B, C, D}  ⇒  A হলো Candidate Key!",
          "mistakes": [
                "Precedence Graph-এ দুইটা Read (R-R) অপারেশনের মধ্যে এজ এঁকে ফেলা (R-R কখনো Conflict নয়)।",
                "Deferred Update-এ UNDO লিস্ট লিখে ফেলা (Deferred-এ শুধু REDO হয়)।"
          ],
          "quiz": [
                {
                      "q": "Precedence Graph-এ কোনো Cycle না থাকলে Schedule-টি কেমন?",
                      "options": [
                            "Deadlocked",
                            "Conflict Serializable",
                            "Non-Recoverable",
                            "Unnormalized"
                      ],
                      "answer": 1,
                      "explain": "Precedence Graph-এ কোনো সাইকেল না থাকলেই Schedule-টি Conflict Serializable হয়।"
                }
          ],
          "advance": {
                "title": "🚀 Advance / Deep Dive (B+ Tree vs Hash Index)",
                "points": [
                      "**কেন ডেটাবেসে B+ Tree রাজত্ব করে:** Hash Index শুধু `=` সার্চে ফাস্ট, কিন্তু B+ Tree-এর Leaf Node-গুলো সর্টেড Linked List হওয়ায় `BETWEEN` বা `ORDER BY` সুপার ফাস্ট চলে।"
                ]
          },
          "recap": [
                "2NF → Partial Dependency বাদ; 3NF → Transitive Dependency বাদ; BCNF → সব Determinant-ই Super Key।",
                "ACID: Atomicity, Consistency, Isolation, Durability।",
                "SQL View হলো Virtual Table; এটি ড্রপ করলে বেস টেবিলের ডেটা মুছে যায় না।"
          ],
          "tasks": [
                "R(A,B,C,D) ও FD: A→B, B→C, C→D থেকে A⁺ বের করে Candidate Key প্রমাণ করো।",
                "Strict 2PL কীভাবে Cascading Rollback আটকায় তা ২ লাইনে লেখো।"
          ]
    },
    {
          "id": "dbms_lab_core",
          "course": "dbmsLab",
          match: /.*/i,
          "tag": "CSE-3114 · SQL Lab",
          "subtitle": "SQL Lab-এ WHERE ছাড়া DELETE — রাশেদের ডেটাবেস গায়েব হওয়ার গল্প!",
          "hook": "ল্যাব পরীক্ষায় রাশেদ WHERE দিতে ভুলে পুরো স্টুডেন্ট টেবিল ফাঁকা করে দিল, তারপর হুসাইন ROLLBACK দিয়ে মান বাঁচাল!",
          "roadmap": [
                "DDL/DML Safety",
                "JOIN & Subquery",
                "Views & Transactions"
          ],
          "dialogue": [
                {
                      "speaker": "Narrator",
                      "text": "ACL-3 ল্যাবে প্র্যাকটিস করার সময় রাশেদের পিসিতে হঠাৎ সব স্টুডেন্ট রেকর্ড শূন্য হয়ে গেল।"
                },
                {
                      "speaker": "রাশেদ",
                      "text": "ভাই সর্বনাশ! একজনের রো ডিলিট করতে গিয়ে `DELETE FROM Student;` দিয়ে দিছি—সব গায়েব!"
                },
                {
                      "speaker": "শাহাদাত",
                      "text": "চিন্তা করিস না, `TRUNCATE` দিয়ে দে, সব আবার আগের জায়গায় ফিরে আসবে!"
                },
                {
                      "speaker": "আব্দুল্লাহ",
                      "text": "আরে পণ্ডিত, TRUNCATE দিলে তো আর রোলব্যাকই করা যাবে না! তুই রাশেদকে জেল খাটাবি নাকি!"
                },
                {
                      "speaker": "হুসাইন",
                      "text": "থামো! Transaction চালু থাকলে `ROLLBACK;` দিলেই ডেটা ফিরে আসবে। আর ল্যাবে মনে রাখবে—`WHERE` গ্রুপিংয়ের আগে রো ফিল্টার করে, `HAVING` গ্রুপের পর; আর `NULL` চেক করতে সবসময় `IS NULL`, কখনো `= NULL` নয়।"
                },
                {
                      "speaker": "মুগ্ধ স্যার",
                      "text": "দারুণ হুসাইন! ল্যাব ভাইভার গোল্ডেন রুল: জটিল কুয়েরি একবারে না লিখে ধাপে ধাপে JOIN → WHERE → GROUP BY → HAVING সাজিয়ে টেস্ট করবে।"
                }
          ],
          "insight": "SQL ল্যাবে সিনট্যাক্সের চেয়েও জরুরি হলো Execution Order (FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY) বোঝা।",
          "steps": [
                "সর্বদা `USE database_name;` দিয়ে সঠিক ডেটাবেস সিলেক্ট করো।",
                "UPDATE বা DELETE চালানোর আগে একই WHERE দিয়ে SELECT চালিয়ে কনফার্ম করো।",
                "আনম্যাচড রো খুঁজতে `LEFT JOIN ... WHERE right.id IS NULL` বা `NOT EXISTS` ব্যবহার করো।"
          ],
          "exampleTitle": "GROUP BY + HAVING ও LEFT JOIN উদাহরণ",
          "exampleCode": "SELECT dept, COUNT(*) AS total\nFROM Student\nGROUP BY dept\nHAVING COUNT(*) > 5\nORDER BY total DESC;",
          "mistakes": [
                "WHERE phone = NULL লেখা (সঠিক: WHERE phone IS NULL)।",
                "WHERE ক্লজের ভেতর সরাসরি AVG() বা COUNT() লিখে ফেলা।"
          ],
          "quiz": [
                {
                      "q": "SQL-এ কোনো কলামের মান NULL কি না তা যাচাই করার সঠিক উপায় কোনটি?",
                      "options": [
                            "WHERE col = NULL",
                            "WHERE col IS NULL",
                            "WHERE col == NULL",
                            "WHERE col != 0"
                      ],
                      "answer": 1,
                      "explain": "SQL-এ NULL কোনো সাধারণ মান নয়, তাই তুলনার জন্য সর্বদা IS NULL বা IS NOT NULL ব্যবহার করতে হয়।"
                }
          ],
          "advance": {
                "title": "🚀 Advance / Deep Dive (NOT EXISTS vs NOT IN)",
                "points": [
                      "**ল্যাব ট্র্যাপ:** সাবকুয়েরির রেজাল্টে একটাও `NULL` ভ্যালু থাকলে `NOT IN` কোনো রো-ই রিটার্ন করে না! তাই আনম্যাচড রো খুঁজতে সবসময় `NOT EXISTS` বা `LEFT JOIN ... IS NULL` ব্যবহার করো।"
                ]
          },
          "recap": [
                "Execution Order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT।",
                "INNER JOIN ম্যাচ করা রো দেয়; LEFT JOIN বাম টেবিলের সব রো রাখে।",
                "DB_FOR_VIEWS.txt দিয়ে View বানিয়ে WITH CHECK OPTION প্র্যাকটিস করো।"
          ],
          "tasks": [
                "প্রতিটি ডিপার্টমেন্টে ৩ জনের বেশি স্টুডেন্ট আছে—এমন ডিপার্টমেন্টের নাম ও সংখ্যা বের করার SQL লেখো।",
                "LEFT JOIN ব্যবহার করে এমন স্টুডেন্ট বের করো যারা কোনো কোর্সে এনরোল করেনি।"
          ]
    }
  ];

  PART2.forEach((s) => STORIES.push(s));
})();
