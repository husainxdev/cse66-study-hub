/* ==========================================================================
   FAILTUSH — Deep Learning Blog Enrichments (v203)
   Adds follow-up "Wait, what if?" dialogue turns, Real-Life Mental Models,
   3-line Mini Dry-Run Examples, and Tap-to-Reveal Intuition Checks to flagship
   blog stories without duplicating Lecture Notes.
   ========================================================================== */
(function () {
  window.BLOG_STORY_ENRICH = {
    // 1. CAD L-1: Von Neumann Bottleneck vs Harvard Architecture
    cad_von_neumann: {
      extraDialogue: [
        {
          speaker: "Rashed",
          text: "আচ্ছা, আমরা তো আজকের ল্যাপটপে একটা মেইন RAM-ই ব্যবহার করি—তাহলে কি আধুনিক Intel/AMD প্রসেসরগুলোতে এখনো Von Neumann Bottleneck-এর কারণে স্পিড আটকে থাকে?"
        },
        {
          speaker: "Hussain",
          text: "দারুণ প্রশ্ন! বাস্তবে আধুনিক CPU-গুলো **Modified Harvard Architecture** ব্যবহার করে: বাইরে Main RAM একটা (Von Neumann), কিন্তু CPU-র ভেতরে **L1 Cache দুই ভাগ করা থাকে—`L1-I` (Instruction Cache) আর `L1-D` (Data Cache)**, দুটোর আলাদা বাস! ফলে ৯৫%+ সময় CPU কোনো জ্যাম ছাড়াই একসাথে Instruction আর Data ফেচ করতে পারে!"
        }
      ],
      mentalModel: {
        title: "এক লেনের ব্রিজ বনাম দুই লেনের ফ্লাইওভার",
        text: "**Von Neumann** হলো একটা এক-লেনের ব্রিজ—গাড়ি (Instruction) আর ট্রাক (Data) একই রাস্তা দিয়ে যায় বলে একজনকে থামতে হয়। **Harvard** হলো পাশাপাশি দুটো আলাদা ব্রিজ—কেউ কাউকে আটকায় না! আর আধুনিক CPU-র **L1-I / L1-D Cache** হলো অফিসের পাশেই ছোট দুটো আলাদা স্টোররুম।",
        cue: "Shared Bus = Von Neumann Bottleneck | Separate L1-I & L1-D = Modified Harvard"
      },
      visual: { src: "assets/diagrams/cad_von_neumann.svg", caption: "Von Neumann (1 Shared Bus Bottleneck) বনাম Harvard (Separate I-Bus & D-Bus)" },
      miniExample: {
        lang: "CPU · Cycle Trace",
        title: "CPU এক ক্লকে কী করে? (মিনি ট্রেস)",
        code: "Cycle 1 (Von Neumann): Bus ব্যস্ত -> Instruction Fetch (LOAD R1, [500])\nCycle 2 (Von Neumann): Bus ব্যস্ত -> Data Read from RAM[500]  [২ সাইকেল!]\nCycle 1 (Harvard)    : I-Bus এ Fetch + D-Bus এ আগের ডেটা Read [একসাথে!]",
        explain: "একই কাজ Harvard-এ প্যারালালি চলায় প্রতি সাইকেলে Instruction Throughput প্রায় দ্বিগুণ হয়।"
      },
      checks: [
        {
          q: "CPU-এর ক্লক স্পিড ২ GHz থেকে ৪ GHz করলাম, কিন্তু RAM আর Bus আগেরটাই আছে—প্রোগ্রাম কি হুবহু দ্বিগুণ ফাস্ট হবে?",
          a: "না! কারণ **Von Neumann Bottleneck**-এর জন্য CPU-কে RAM থেকে ডেটা আসার অপেক্ষায় বসে (stall) থাকতে হবে। মেমোরি স্পিড ও ক্যাশ না বাড়ালে শুধু CPU ফাস্ট করে ডাবল স্পিড পাওয়া যায় না।"
        },
        {
          q: "মাইক্রোকন্ট্রোলার (যেমন Arduino AVR)-এ সাধারণত কোন আর্কিটেকচার থাকে?",
          a: "**Harvard Architecture**—কারণ ফ্ল্যাশ মেমোরিতে প্রোগ্রাম (Instruction) আর SRAM-এ ভেরিয়েবল (Data) আলাদা বাসে থাকে, ফলে কম ক্লক স্পিডেও রিয়েল-টাইম কাজ ফাস্ট হয়।"
        }
      ]
    },

    // 2. OOP L-1: JVM, Bytecode & WORA
    oop_jvm: {
      extraDialogue: [
        {
          speaker: "Shahadat",
          text: "কিন্তু জাভা যদি ইন্টারপ্রেট হয়ে লাইন বাই লাইন চলে, তাহলে তো C++-এর তুলনায় জাভা সবসময় প্রচণ্ড স্লো হওয়ার কথা! বড় বড় ব্যাংক আর অ্যান্ড্রয়েড অ্যাপ জাভাতে চলে কীভাবে?"
        },
        {
          speaker: "Abdullah",
          text: "এখানেই ঢোকে **JIT (Just-In-Time) Compiler**! JVM দেখে কোন লুপ বা মেথডটা বারবার চলছে (**Hotspot**)—সাথে সাথে JIT ওটাকে সরাসরি নেটিভ মেশিন কোডে কম্পাইল করে ক্যাশ করে নেয়। ফলে প্রথম কয়েক মিলিসেকেন্ড পর Java প্রায় C++-এর কাছাকাছি স্পিডে দৌড়ায়!"
        }
      ],
      mentalModel: {
        title: "আন্তর্জাতিক বই + স্থানীয় দোভাষী (Translator)",
        text: "তুমি বাংলায় গল্প লিখলে (`Hello.java`), সেটাকে ইংরেজি আন্তর্জাতিক এডিশনে (`.class` Bytecode) ছাপানো হলো। এখন জাপানে জাপানি দোভাষী (Windows/Linux/Mac **JVM**) বইটা পড়ে স্থানীয় ভাষায় শোনাবে—লেখককে প্রতি দেশের জন্য নতুন বই লিখতে হবে না!",
        cue: "Bytecode (.class) = Platform Independent | JVM = Platform Dependent"
      },
      visual: { src: "assets/diagrams/oop_1_jvm_wora.svg", caption: "Java Compilation & WORA Execution Pipeline (JDK > JRE > JVM)" },
      miniExample: {
        lang: "Java · WORA Pipeline",
        title: "একটা জাভা ফাইলের যাত্রা (৩ ধাপ)",
        code: "1. javac Hello.java   -> তৈরি হয় Hello.class (Bytecode: 0xCA 0xFE 0xBA 0xBE)\n2. java Hello         -> JVM ক্লাস লোড করে Bytecode Verifier দিয়ে চেক করে\n3. JIT Compiler       -> বারবার চলা কোড সরাসরি CPU মেশিন কোডে রান করে",
        explain: "মনে রেখো: `java Hello` লেখার সময় `.class` এক্সটেনশন দিতে হয় না, শুধু ক্লাসের নাম দিতে হয়!"
      },
      checks: [
        {
          q: "Java কি Platform Independent, নাকি JVM-ও Platform Independent?",
          a: "**Java (Bytecode `.class`) Platform Independent**, কিন্তু **JVM হলো Platform Dependent**—Windows, macOS আর Linux-এর জন্য আলাদা আলাদা JVM ইনস্টল করতে হয়।"
        },
        {
          q: "JDK, JRE আর JVM—কোনটা কার ভেতর থাকে?",
          a: "**JDK = JRE + Dev Tools (`javac`)**, আর **JRE = JVM + Standard Libraries**। কোড রান করতে JRE যথেষ্ট, কিন্তু কম্পাইল করতে JDK লাগবেই।"
        }
      ]
    },

    // 3. OOP: Polymorphism & Dynamic Method Dispatch
    oop_inherit_poly: {
      extraDialogue: [
        {
          speaker: "Rashed",
          text: "আচ্ছা, `Animal a = new Dog();` লেখার পর যদি `Dog` ক্লাসে আলাদা একটা মেথড `bark()` থাকে (যা `Animal`-এ নেই), তবে কি `a.bark()` কল করা যাবে?"
        },
        {
          speaker: "Hussain",
          text: "না! কম্পাইলার সবসময় **বাম পাশের রেফারেন্স টাইপ (`Animal`)** দেখে চেক করে মেথডটা আছে কি না—`Animal`-এ `bark()` না থাকায় কম্পাইল এরর দেবে! কিন্তু `sound()` যদি দুটোতেই থাকে (Overridden), তবে রানটাইমে JVM **ডান পাশের আসল অবজেক্ট (`Dog`)**-এর `sound()` চালাবে—এটাই **Dynamic Method Dispatch**!"
        }
      ],
      mentalModel: {
        title: "একই রিমোট কন্ট্রোল, আলাদা টিভি/এসি",
        text: "তোমার হাতে একটা ইউনিভার্সাল রিমোট (`Animal` রেফারেন্স)—তাতে শুধু `power()` বাটন আছে। ওটা টিভির দিকে তাক করলে টিভি অন হয়, এসির দিকে তাক করলে এসি অন হয় (**Runtime Polymorphism**)। কিন্তু রিমোটে `coolTemp()` বাটন না থাকলে এসির ওই ফিচার চাপতে পারবে না!",
        cue: "Compile-time চেক = বাম পাশ (Reference) | Runtime এক্সিকিউশন = ডান পাশ (Object)"
      },
      visual: { src: "assets/diagrams/oop_polymorphism.svg", caption: "Inheritance & Runtime Polymorphism (Dynamic Method Dispatch)" },
      miniExample: {
        lang: "Java · Runtime",
        title: "Dynamic Method Dispatch ট্রেস",
        code: "Animal a = new Dog();   // Upcasting (Valid)\na.sound();              // Output: Dog barks (Runtime: ডান পাশের Dog!)\n// a.bark();            // Compile Error! (বাম পাশের Animal-এ bark() নেই)",
        explain: "ভ্যারিয়েবল (field) ও `static` মেথড কখনো Override হয় না—শুধু Non-static ইনস্ট্যান্স মেথড রানটাইমে ডিসপ্যাচ হয়।"
      },
      checks: [
        {
          q: "একই ক্লাসে `add(int, int)` ও `add(double, double)` থাকলে এটা কোন ধরনের Polymorphism?",
          a: "**Compile-time Polymorphism (Method Overloading)**—কারণ কম্পাইলার প্যারামিটার টাইপ দেখেই আগেই ঠিক করে দেয় কোন মেথড চলবে।"
        },
        {
          q: "`Parent` ও `Child` দুটোতেই একই `static void show()` থাকলে `Parent p = new Child(); p.show();` কোনটা প্রিন্ট করবে?",
          a: "**`Parent`-এর `show()`!** কারণ `static` মেথড Override হয় না (এটাকে **Method Hiding** বলে)—তাই রেফারেন্স টাইপ (`Parent`) অনুযায়ী কল হয়।"
        }
      ]
    },

    // 4. CAD: 5-Stage Pipelining & Hazards
    cad_pipeline: {
      extraDialogue: [
        {
          speaker: "Shahadat",
          text: "তাহলে ৫-স্টেজ পাইপলাইনে কি একটা সিঙ্গেল ইনস্ট্রাকশন শেষ হতে কম সময় লাগে? মানে ল্যাটেন্সি কমে যায়?"
        },
        {
          speaker: "Abdullah",
          text: "এই জায়গাতেই সবাই পরীক্ষায় ভুল করে! **পাইপলাইনিং একটা সিঙ্গেল ইনস্ট্রাকশনের সময় (Latency) কমায় না**—বরং স্টেজ রেজিস্টারের ওভারহেডে একটু বাড়তে পারে! পাইপলাইনিং বাড়ায় **Throughput** (একক সময়ে কতগুলো ইনস্ট্রাকশন শেষ হচ্ছে)—প্রতি ক্লক সাইকেলে ১টা করে নতুন রেজাল্ট বের হয়!"
        }
      ],
      mentalModel: {
        title: "গাড়ি ধোয়ার অ্যাসেম্বলি লাইন (Car Wash)",
        text: "একটা গাড়ি ধুতে ৫ ধাপ × ১০ মিনিট = ৫০ মিনিট লাগে। ৫টা আলাদা স্টেশনে (সাবান → ঘষা → পানি → মোছা → পলিশ) ৫টা গাড়ি একসাথে ঢোকালে প্রথম গাড়ি ৫০ মিনিটেই বের হবে (Latency একই), কিন্তু এরপর **প্রতি ১০ মিনিটে ১টা করে গাড়ি** বের হবে (Throughput ৫ গুণ)!",
        cue: "Pipelining = Same Latency, Higher Throughput | Speedup = k (Ideal)"
      },
      visual: { src: "assets/diagrams/cad_pipeline.svg", caption: "5-Stage RISC Instruction Pipeline (IF → ID → EX → MEM → WB)" },
      miniExample: {
        lang: "CAD · Pipeline",
        title: "Data Hazard (RAW) ও Forwarding",
        code: "I1: ADD R1, R2, R3   // R1 রেজাল্ট তৈরি হয় EX স্টেজে, সেভ হয় WB স্টেজে\nI2: SUB R4, R1, R5   // R1 দরকার ID/EX স্টেজে -> ১-২ ক্লক Stall!\nFix: Data Forwarding (EX -> EX বাইপাস) দিলে কোনো Stall ছাড়াই চলে!",
        explain: "`LOAD`-এর ঠিক পরের ইনস্ট্রাকশনে ডেটা লাগলে (Load-Use Hazard) Forwarding দিয়েও ১টা Bubble/Stall লাগেই।"
      },
      checks: [
        {
          q: "৫-স্টেজ পাইপলাইনে ১০০টি ইনস্ট্রাকশন শেষ করতে আদর্শ অবস্থায় (কোনো হ্যাজার্ড ছাড়া) মোট কত ক্লক সাইকেল লাগবে?",
          a: "সূত্র: **$k + (n - 1) = 5 + (100 - 1) = 104$ ক্লক সাইকেল**! (পাইপলাইন ছাড়া লাগত $5 \\times 100 = 500$ সাইকেল!)"
        },
        {
          q: "`BEQ` (Branch) ইনস্ট্রাকশন কোন ধরনের Pipeline Hazard তৈরি করে?",
          a: "**Control Hazard (Branch Hazard)**—কারণ ব্রাঞ্চ নেওয়া হবে কি না জানা যাওয়ার আগেই পরের ইনস্ট্রাকশন ফেচ হয়ে যায়।"
        }
      ]
    },

    // 5. EEE: P-N Junction Diode & Biasing
    eee_diode: {
      extraDialogue: [
        {
          speaker: "Rashed",
          text: "তাহলে Reverse Bias-এ ডায়োড দিয়ে কি একদম `0.000 A` কারেন্ট যায়? আর ভোল্টেজ খুব বেশি বাড়িয়ে দিলে কী হয়?"
        },
        {
          speaker: "Hussain",
          text: "প্রায় শূন্য, তবে **Minority Carriers**-এর কারণে খুব ক্ষুদ্র **Reverse Saturation Current ($I_S$, মাইক্রো/ন্যানো অ্যাম্পিয়ারে)** প্রবাহিত হয়—যা তাপমাত্রার সাথে বাড়ে। আর রিভার্স ভোল্টেজ যদি **PIV (Peak Inverse Voltage) বা Breakdown Voltage** ছাড়িয়ে যায়, তবে হঠাৎ প্রচণ্ড কারেন্ট বয়ে সাধারণ ডায়োড পুড়ে যায়!"
        }
      ],
      mentalModel: {
        title: "পানির পাইপের ওয়ান-ওয়ে চেক ভালভ",
        text: "ডায়োড হলো একটা স্প্রিং-যুক্ত **ওয়ান-ওয়ে গেট**। সামনে থেকে অন্তত **`0.7V`** ধাক্কা দিলেই স্প্রিং খুলে পানি (কারেন্ট) হুড়মুড়িয়ে বয়ে যায় (Forward Bias)। উল্টো দিক থেকে চাপ দিলে গেট আরও শক্ত হয়ে বন্ধ হয়ে যায় (Reverse Bias)—তবে বাঁধ ভাঙা চাপ (Breakdown) দিলে গেট ভেঙে যাবে!",
        cue: "Si Knee = 0.7V, Ge = 0.3V | Forward = Depletion সরু | Reverse = Depletion চওড়া"
      },
      visual: { src: "assets/diagrams/eee_pn_diode.svg", caption: "P-N Junction Depletion Region: Forward vs Reverse Bias" },
      miniExample: {
        lang: "EEE · KVL Trace",
        title: "সিলিকন ডায়োড + রেজিস্টর সার্কিট ট্রেস",
        code: "Circuit: 5V Battery -> Si Diode (0.7V) -> 1kΩ Resistor -> GND\nV_resistor = 5V - 0.7V = 4.3V\nCurrent I  = 4.3V / 1kΩ = 4.3 mA  (ডায়োড উল্টিয়ে দিলে I ≈ 0 mA!)",
        explain: "অঙ্ক করার সময় আগে দেখো ডায়োড Forward না Reverse—Forward হলে `0.7V` বিয়োগ করে KVL বসাও।"
      },
      checks: [
        {
          q: "একটি সিলিকন ডায়োডে `0.4V` Forward Bias দিলে কি কারেন্ট প্রবাহিত হবে?",
          a: "না (প্রায় শূন্য)—কারণ সিলিকনের ব্যারিয়ার পটেনশিয়াল **`0.7V`** অতিক্রম না করা পর্যন্ত ডিপ্লেশন রিজিয়ন ভাঙে না।"
        },
        {
          q: "Forward Bias বাড়ালে Depletion Region চওড়া হয় নাকি সরু হয়?",
          a: "**সরু হয়**—কারণ বাইরের ভোল্টেজ অভ্যন্তরীণ ব্যারিয়ার ফিল্ডের বিরুদ্ধে কাজ করে চার্জ ক্যারিয়ারকে জাংশনের দিকে ঠেলে দেয়।"
        }
      ]
    },

    // 6. EEE: BJT Regions & Alpha-Beta
    eee_bjt_alpha_beta: {
      extraDialogue: [
        {
          speaker: "Shahadat",
          text: "কিন্তু পরীক্ষায় অনেক সময় বলে BJT-কে **Switch** হিসেবে চালাও, আবার কখনো বলে **Amplifier**—দুটোর জন্য কি একই রিজিয়নে বায়াস করতে হয়?"
        },
        {
          speaker: "Abdullah",
          text: "না, একদমই না! **Amplifier** হিসেবে সিগন্যাল বড় করতে হলে BJT-কে মাঝখানের **Active Region**-এ (BE Forward, CB Reverse) রাখতে হয়, যেখানে $I_C = \\beta I_B$ লিনিয়ার। আর ডিজিটাল **Switch** হিসেবে চালাতে হয় দুই প্রান্তে: **Cutoff = OFF সুইচ**, আর **Saturation = ON সুইচ**!"
        }
      ],
      mentalModel: {
        title: "ছোট ট্যাপ ঘুরিয়ে বড় পানির কল কন্ট্রোল",
        text: "BJT হলো একটা পাওয়ারফুল পানির ভালভ: তুমি খুব সামান্য শক্তি দিয়ে ছোট্ট নবটা (**Base Current $I_B$**) ঘোরাও, আর তার ফলে বিশাল পাইপ দিয়ে $\\beta$ গুণ (যেমন ১০০ গুণ) বড় পানির স্রোত (**Collector Current $I_C$**) বের হয়! নব বন্ধ = Cutoff, মাঝামাঝি = Active (Amplifier), পুরো খোলা = Saturation!",
        cue: "Amplifier = Active | Switch = Cutoff (OFF) & Saturation (ON) | β = α / (1 - α)"
      },
      visual: { src: "assets/diagrams/eee_bjt_regions.svg", caption: "BJT Operating Regions (Cutoff, Active, Saturation) & α–β" },
      miniExample: {
        lang: "EEE · BJT Math",
        title: "Alpha থেকে Beta ও Collector Current হিসাব",
        code: "Given: α = 0.99, Base Current IB = 20 µA\nβ  = α / (1 - α) = 0.99 / 0.01 = 99\nIC = β × IB = 99 × 20 µA = 1.98 mA  (IE = IC + IB = 2.00 mA)",
        explain: "খেয়াল করো: মাত্র `20 µA` বেস কারেন্ট দিয়ে প্রায় `2 mA` কালেক্টর কারেন্ট কন্ট্রোল করা গেল—এটাই কারেন্ট গেইন!"
      },
      checks: [
        {
          q: "যদি $\\beta = 100$ হয়, তবে $\\alpha$-এর মান কত?",
          a: "$\\alpha = \\frac{\\beta}{\\beta + 1} = \\frac{100}{101} \\approx \\mathbf{0.99}$ (মনে রাখবে: $\\alpha$ সবসময় $1$-এর চেয়ে সামান্য কম হয়)।"
        },
        {
          q: "BJT-এর কোন রিজিয়নে BE এবং CB—দুটো জাংশনই Forward Biased থাকে?",
          a: "**Saturation Region**-এ (যখন ট্রানজিস্টর পুরোপুরি ON সুইচের মতো আচরণ করে এবং $V_{CE(sat)} \\approx 0.2\\text{ V}$ হয়)।"
        }
      ]
    },

    // 7. Statistics: Binomial, Poisson & Normal
    stat_binomial_poisson: {
      extraDialogue: [
        {
          speaker: "Shahadat",
          text: "আচ্ছা, যদি কোনো অঙ্কে $n = 200$ আর $p = 0.01$ দেওয়া থাকে—তাহলে কি ক্যালকুলেটরে $\\binom{200}{3}$ বের করতে যাব, নাকি শর্টকাট আছে?"
        },
        {
          speaker: "Abdullah",
          text: "এই ট্রিকটাই পরীক্ষায় সময় বাঁচায়! যখন **$n$ অনেক বড় ($n \\ge 20$) আর $p$ খুব ছোট ($p \\le 0.05$)**, তখন Binomial-কে সরাসরি **Poisson Approximation** দিয়ে করা যায়: $\\lambda = n \\times p = 200 \\times 0.01 = 2$! এবার মাত্র ১ লাইনে $P(X=x) = \\frac{e^{-2} 2^x}{x!}$ বসিয়ে দাও!"
        }
      ],
      mentalModel: {
        title: "ফুটবল পেনাল্টি বনাম রাস্তায় অ্যাম্বুলেন্স",
        text: "তুমি ঠিক **১০টা পেনাল্টি শট** মারবে ($n=10$ ফিক্সড, গোল হওয়া/না হওয়া) = **Binomial**। আর রাস্তায় দাঁড়িয়ে গুনছো **১ ঘণ্টায় কয়টা অ্যাম্বুলেন্স** যায় (মোট গাড়ি অজানা, শুধু গড় হার $\\lambda$ জানা) = **Poisson**। আর সব মানুষের **উচ্চতা মাপা** (দশমিকে যেকোনো মান) = **Normal**!",
        cue: "Fixed n & p = Binomial | Rate λ per time/space = Poisson | Continuous = Normal"
      },
      visual: { src: "assets/diagrams/stat_binomial_poisson.svg", caption: "Exam Decision Map: Binomial (n, p) vs Poisson (λ) vs Normal" },
      miniExample: {
        lang: "STAT · Formula",
        title: "Poisson-এর ১ লাইনের ড্রাই-রান",
        code: "প্রশ্ন: গড়ে ঘণ্টায় λ = 2 টি কল আসে। ঠিক 0 টি কল আসার সম্ভাবনা কত?\nP(X = 0) = (e^-2 × 2^0) / 0! = e^-2 × 1 / 1 ≈ 0.1353 (13.53%)\nঅন্তত ১টি কল: P(X ≥ 1) = 1 - P(X = 0) = 1 - 0.1353 = 0.8647!",
        explain: "'অন্তত ১টি (at least one)' দেখলেই `1 - P(X = 0)` ব্যবহার করবে—সবচেয়ে ফাস্ট শর্টকাট!"
      },
      checks: [
        {
          q: "একটি ডিস্ট্রিবিউশনের Mean = `6` এবং Variance = `6`—এটা নিশ্চিতভাবে কোন ডিস্ট্রিবিউশন?",
          a: "**Poisson Distribution**—কারণ একমাত্র Poisson-এ Mean = Variance = $\\lambda$। (Binomial-এ সবসময় Mean $>$ Variance হয়, কারণ $np > npq$!)"
        },
        {
          q: "Poisson-এ $P(X \\ge 1)$ বের করার সবচেয়ে সহজ উপায় কী?",
          a: "Complement Rule: **$P(X \\ge 1) = 1 - P(X = 0) = 1 - e^{-\\lambda}$**।"
        }
      ]
    },

    // 8. DBMS Theory: Functional Dependencies & 1NF/2NF/3NF
    dbms_fd_norm_123: {
      extraDialogue: [
        {
          speaker: "Rashed",
          text: "পরীক্ষায় একটা টেবিল দিয়ে বললে এটা 2NF না 3NF—অনেক সময় Partial Dependency আর Transitive Dependency-র মধ্যে গুলিয়ে ফেলি! চেনার ১ সেকেন্ডের উপায় কী?"
        },
        {
          speaker: "Hussain",
          text: "খুব সোজা: আগে **Candidate Key** বের করো। (১) যদি **কম্পোজিট কী-এর অর্ধেক অংশ** (Proper Subset) কোনো Non-Prime অ্যাট্রিবিউটকে নির্ধারণ করে → **Partial Dependency (2NF ভাঙছে)**। (২) যদি **একটা Non-Prime অ্যাট্রিবিউট আরেকটা Non-Prime অ্যাট্রিবিউটকে** নির্ধারণ করে ($A \\to B \\to C$) → **Transitive Dependency (3NF ভাঙছে)**! কী যদি সিঙ্গেল কলামের হয়, তবে টেবিলটা অটোমেটিক্যালি 2NF-এ থাকে!"
        }
      ],
      mentalModel: {
        title: "তিন তালা ক্লিনিং ফিল্টার (The Key, Whole Key, Nothing But Key)",
        text: "Normalization-এর বিখ্যাত শপথ মনে রাখো—প্রতিটি কলাম নির্ভর করবে: **1NF** (এক ঘরে একটাই মান — Atomic), **2NF** (পুরো Key-এর ওপর — *The Whole Key*, অর্ধেক নয়), আর **3NF** (শুধু Key-এর ওপর — *Nothing But The Key*, অন্য কোনো নন-কী কলামের মাধ্যমে নয়)!",
        cue: "1NF = Atomic | 2NF = No Partial Dep | 3NF = No Transitive Dep"
      },
      visual: { src: "assets/diagrams/dbms_normalization.svg", caption: "Database Normalization Steps: 1NF → 2NF → 3NF" },
      miniExample: {
        lang: "DBMS · 3NF Check",
        title: "কোনটা কোন NF ভাঙছে? (মিনি চেক)",
        code: "Table: Enroll(sid, cid, student_name, dept_id, dept_name) | PK = (sid, cid)\n1. sid -> student_name   : PK-এর অর্ধেক দিয়ে নির্ধারিত -> Partial Dep (2NF ভাঙছে!)\n2. dept_id -> dept_name  : Non-key -> Non-key        -> Transitive Dep (3NF ভাঙছে!)",
        explain: "সমাধান: `Student(sid, student_name, dept_id)`, `Dept(dept_id, dept_name)`, `Enroll(sid, cid)`—এবার পুরোপুরি 3NF!"
      },
      checks: [
        {
          q: "যদি একটি টেবিলের Primary Key মাত্র একটি কলাম (`emp_id`) হয় এবং তা 1NF-এ থাকে, তবে কি এতে Partial Dependency থাকতে পারে?",
          a: "**না!** Partial Dependency হতে হলে Composite Key (২+ কলাম) লাগবেই। সিঙ্গেল-কলাম PK হলে টেবিল অটোমেটিক্যালি **2NF**-এ থাকে।"
        },
        {
          q: "Normalization বেশি করলে (যেমন 3NF/BCNF) কোন ধরনের অ্যানোমালি কমে, আর কোন অপারেশন একটু স্লো হতে পারে?",
          a: "**Insertion, Update, Deletion Anomaly** ও Data Redundancy কমে; তবে টেবিল ভেঙে যাওয়ায় অনেকগুলো টেবিল একসাথে পড়তে **`JOIN`** বেশি লাগে বলে রিড কোয়েরি সামান্য স্লো হতে পারে।"
        }
      ]
    },

    // 9. DBMS Lab: SQL Joins (INNER, LEFT, RIGHT, SELF)
    dbmslab_joins: {
      extraDialogue: [
        {
          speaker: "Shahadat",
          text: "আচ্ছা, `LEFT JOIN` দেওয়ার পর আমি যদি `WHERE right_table.col = 'CSE'` লিখি, তবে কি বাম টেবিলের ম্যাচ-না-হওয়া রো-গুলো (`NULL` সহ) থাকবে?"
        },
        {
          speaker: "Abdullah",
          text: "সাবধান! ওটাই SQL-এর সবচেয়ে বড় ফাঁদ! ডান টেবিলের ওপর `WHERE` কন্ডিশন বসালে `NULL` রো-গুলো ফিল্টার হয়ে বাদ পড়ে যাবে এবং তোমার `LEFT JOIN` গোপনে **`INNER JOIN`** হয়ে যাবে! ডান টেবিলের ফিল্টার সবসময় **`ON` ক্লজের ভেতরে** দিতে হয়, `WHERE`-এ নয়!"
        }
      ],
      mentalModel: {
        title: "ক্লাসের হাজিরা খাতা বনাম অ্যাসাইনমেন্ট জমা লিস্ট",
        text: "**`INNER JOIN`** = শুধু যারা অ্যাসাইনমেন্ট জমা দিয়েছে। **`LEFT JOIN`** = পুরো ক্লাসের সবাই থাকবে; যারা জমা দেয়নি তাদের মার্কসের ঘরে বসবে `NULL`! আর **`SELF JOIN`** = একই এমপ্লয়ি টেবিলের দুই কপি পাশাপাশি রেখে কার ম্যানেজার কে তা বের করা।",
        cue: "INNER = শুধু কমন | LEFT = বামের সবাই + ম্যাচ না হলে NULL | SELF = একই টেবিলের ২ অ্যালিয়াস"
      },
      visual: { src: "assets/diagrams/dbms_joins.svg", caption: "SQL Joins Visual Guide: INNER, LEFT, RIGHT & FULL JOIN" },
      miniExample: {
        lang: "SQL · Live Trace",
        title: "২ রো টেবিলে INNER vs LEFT JOIN",
        code: "Student: (1, Rahim), (2, Karim)  |  Enroll: (1, 'DBMS')\nINNER JOIN -> (1, Rahim, 'DBMS')                [Karim বাদ!]\nLEFT JOIN  -> (1, Rahim, 'DBMS'), (2, Karim, NULL) [Karim আছে!]",
        explain: "যারা কোনো কোর্স নেয়নি তাদের খুঁজতে: `LEFT JOIN ... WHERE Enroll.sid IS NULL`!"
      },
      checks: [
        {
          q: "কোনো `ON` কন্ডিশন ছাড়া দুটো টেবিল (৪ রো ও ৫ রো) `CROSS JOIN` করলে মোট কয়টি রো আসবে?",
          a: "**$4 \\times 5 = 20$টি রো** (Cartesian Product)!"
        },
        {
          q: "একটি `Employee(emp_id, name, manager_id)` টেবিল থেকে প্রতিটি কর্মীর ম্যানেজারের নাম বের করতে কোন JOIN লাগবে?",
          a: "**`SELF JOIN`** (`FROM Employee e LEFT JOIN Employee m ON e.manager_id = m.emp_id`)—এখানে দুটি আলাদা অ্যালিয়াস (`e` ও `m`) বাধ্যতামূলক।"
        }
      ]
    },

    // 10. EEE Lab: Op-Amp Comparator & Practical Integrator
    eeelab_opamp_comp_int: {
      extraDialogue: [
        {
          speaker: "Rashed",
          text: "তাহলে Practical Integrator-এ $R_f$ কত বড় নেব? আর ইনপুট ফ্রিকোয়েন্সি যদি খুব কম হয়ে যায়, তখন কি এটা আর Integrator থাকবে?"
        },
        {
          speaker: "Hussain",
          text: "দারুণ পয়েন্ট! সাধারণত $R_f \\ge 10 R_1$ নেওয়া হয়। একটা কাট-অফ ফ্রিকোয়েন্সি $f_a = \\frac{1}{2\\pi R_f C}$-এর নিচে (খুব লো ফ্রিকোয়েন্সি বা DC-তে) এটা সাধারণ **Inverting Amplifier** (`-Rf/R1`) হিসেবে কাজ করে, আর $f \\gg f_a$ হলেই এটা নিখুঁত **Integrator** হিসেবে Square Wave-কে Triangular Wave বানায়!"
        }
      ],
      mentalModel: {
        title: "ওভারফ্লো পাইপসহ পানির ট্যাংক",
        text: "Ideal Integrator হলো তলা বন্ধ একটা ট্যাংক—সামান্য ফোঁটা ফোঁটা লিক (DC Offset) জমতে জমতে ট্যাংক উপচে পড়ে (Saturation)! ক্যাপাসিটরের প্যারালালে বড় **`Rf`** লাগানো মানে একটা ছোট **ড্রেইন পাইপ** দেওয়া—ফলে জমতে থাকা DC লিক বের হয়ে যায়, আর আসল AC সিগন্যাল নিখুঁতভাবে ইন্টিগ্রেট হয়!",
        cue: "Comparator = Open-Loop (Sine -> Square) | Practical Integrator = Rf || C (DC Saturation আটকায়)"
      },
      visual: { src: "assets/diagrams/eeelab_opamp_comp_int.svg", caption: "LM741 Comparator (Sine → Square) & Practical Integrator (Rf || C)" },
      miniExample: {
        lang: "Op-Amp · Waveforms",
        title: "Op-Amp ওয়েভফর্ম রূপান্তর (মিনি চেক)",
        code: "Comparator (Open-Loop) : Sine Wave In   --> Square Wave Out (±Vsat)\nPractical Integrator   : Square Wave In --> Triangular Wave Out\nSumming Amplifier      : V1=1V, V2=2V (সব R সমান) --> Vout = -(1+2) = -3V",
        explain: "ল্যাবে LM741-এ ±12V সাপ্লাই দিলে $+V_{sat}$ সাধারণত `+10.5V` থেকে `+11V`-এর মতো হয়।"
      },
      checks: [
        {
          q: "Op-Amp Comparator সার্কিটে কি Virtual Ground ($V_+ \\approx V_-$) সূত্র কাজ করে?",
          a: "**না!** Virtual Ground শুধু **Negative Feedback (Closed-Loop)** থাকলেই কাজ করে। Comparator চলে **Open-Loop**-এ, তাই আউটপুট সরাসরি $\\pm V_{sat}$-এ চলে যায়।"
        },
        {
          q: "Practical Integrator থেকে প্যারালাল রেজিস্টর $R_f$ খুলে ফেললে অসিলোস্কোপে কী দেখবে?",
          a: "DC অফসেট ভোল্টেজ অসীম গেইনে ইন্টিগ্রেট হয়ে আউটপুট সাথে সাথে **$+V_{sat}$ বা $-V_{sat}$-এ আটকে (flat DC line)** যাবে!"
        }
      ]
    }
  };

  // Auto-visual diagram map for 10 more core blog stories (20 visual blog posts total)
  window.BLOG_STORY_VISUALS = {
    oop_class_heap: { src: "assets/diagrams/oop_class_heap.svg", caption: "Class Blueprint vs Heap Objects & Reference Aliasing" },
    oop_exceptions: { src: "assets/diagrams/oop_exception_flow.svg", caption: "Java Exception Hierarchy & try-catch-finally Flow" },
    cad_memory: { src: "assets/diagrams/cad_memory_hierarchy.svg", caption: "CPU Memory Hierarchy: Registers → Cache → RAM → Disk" },
    cad_basic_computer: { src: "assets/diagrams/cad_fetch_execute.svg", caption: "CPU Instruction Fetch-Decode-Execute Cycle" },
    stat_normal_hyp: { src: "assets/diagrams/stat_normal.svg", caption: "Standard Normal Distribution (68–95–99.7 Empirical Rule)" },
    stat_prob_bayes: { src: "assets/diagrams/stat_bayes_hypothesis.svg", caption: "Bayes Theorem & Hypothesis Testing Visual" },
    dbms_three_schema: { src: "assets/diagrams/dbms_3schema.svg", caption: "ANSI-SPARC Three-Schema Architecture & Data Independence" },
    dbms_er_keys: { src: "assets/diagrams/dbms_relationships.svg", caption: "ER Relationships & Cardinality Mapping (1:1, 1:N, M:N)" },
    dbmslab_groupby: { src: "assets/diagrams/dbms_groupby_having.svg", caption: "SQL GROUP BY vs HAVING Execution Pipeline" },
    dbmslab_string_date_fn: { src: "assets/diagrams/dbms_sql_functions.svg", caption: "SQL String, Math & Date Functions Quick Visual" }
  };
})();
