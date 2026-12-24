/* 3Blue1Brown Dark-Tech Deep OOP Studio (CSE-3111) — 14 Lectures | Credit: Failtush | Zero Emojis */
(function () {
  const esc = (s) =>
    String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // 14 Topic-Specific 3Blue1Brown Interactive SVG Simulators
  const ANIMATIONS = {
    jvm_pipeline: {
      title: "JVM Execution Pipeline Simulator",
      subtitle: "Source Code (.java) থেকে Bytecode হয়ে Native CPU Output পর্যন্ত ধাপে ধাপে যাত্রা",
      steps: [
        { label: "1. Java Source (.java)", desc: "ডেভেলপার Main.java ফাইল লেখে। এটি মানুষের পড়ার উপযোগী হাই-লেভেল কোড।", active: [0] },
        { label: "2. javac Compiler -> Bytecode (.class)", desc: "javac কম্পাইলার .java-কে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে (WORA)।", active: [0, 1, 2] },
        { label: "3. ClassLoader & Bytecode Verifier", desc: "ClassLoader .class ফাইল মেমোরিতে লোড করে এবং Verifier অবৈধ মেমোরি অ্যাক্সেস চেক করে।", active: [2, 3] },
        { label: "4. Runtime Data Area (Heap + Stack)", desc: "JVM মেমোরি ভাগ করে: Method Area-তে ক্লাস ডেটা, Heap-এ অবজেক্ট, Stack-এ মেথড ফ্রেম।", active: [3, 4] },
        { label: "5. Interpreter + JIT Compiler -> CPU", desc: "Interpreter লাইন-বাই-লাইন চালায় আর JIT বারবার চলা (hot) কোড নেটিভ মেশিন কোডে কম্পাইল করে।", active: [4, 5, 6] }
      ],
      renderSvg(stepIdx) {
        const act = new Set(this.steps[stepIdx].active);
        const box = (idx, x, y, w, h, top, bot, col) => {
          const on = act.has(idx);
          return `<g>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${on ? "rgba(56,189,248,0.15)" : "#0d152b"}" stroke="${on ? col : "#24304d"}" stroke-width="${on ? 2.5 : 1.2}"/>
            <text x="${x + w / 2}" y="${y + 24}" text-anchor="middle" fill="${on ? "#f8fafc" : "#94a3b8"}" font-size="12" font-weight="700">${top}</text>
            <text x="${x + w / 2}" y="${y + 42}" text-anchor="middle" fill="${on ? col : "#64748b"}" font-size="10.5">${bot}</text>
          </g>`;
        };
        const arr = (x1, y1, x2, y2, on) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on ? "#38bdf8" : "#24304d"}" stroke-width="${on ? 2.4 : 1.4}"/>`;
        return `<svg viewBox="0 0 760 220" class="o3b-svg">
          ${box(0, 16, 26, 125, 58, "Main.java", "Source Code", "#38bdf8")}
          ${arr(141, 55, 176, 55, act.has(1))}
          ${box(1, 176, 26, 125, 58, "javac", "Java Compiler", "#fbbf24")}
          ${arr(301, 55, 336, 55, act.has(2))}
          ${box(2, 336, 26, 145, 58, "Main.class", "Bytecode (WORA)", "#34d399")}
          ${arr(481, 55, 522, 55, act.has(3))}
          ${box(3, 522, 26, 218, 58, "ClassLoader + Verifier", "Load, Link, Security Check", "#a78bfa")}
          ${arr(631, 84, 631, 128, act.has(4))}
          ${box(4, 470, 128, 270, 62, "JVM Runtime Data Area", "Method Area | Heap | Stack | PC", "#38bdf8")}
          ${arr(470, 159, 416, 159, act.has(5))}
          ${box(5, 198, 128, 218, 62, "Interpreter + JIT", "Hot Code -> Native Machine Code", "#fbbf24")}
          ${arr(198, 159, 148, 159, act.has(6))}
          ${box(6, 16, 128, 132, 62, "CPU Output", "OS Hardware Run", "#34d399")}
        </svg>`;
      }
    },

    stack_heap: {
      title: "Stack vs Heap Memory Visualizer",
      subtitle: "Reference Variable (Stack) এবং Actual Object (Heap) কীভাবে পয়েন্টার দিয়ে যুক্ত থাকে",
      steps: [
        { label: "1. Student s1 = new Student(\"Rahim\", 66);", desc: "Stack-এর main() ফ্রেমে s1 ভ্যারিয়েবল তৈরি হয় এবং Heap-এ নতুন অবজেক্ট (0x104A) তৈরি করে।", mode: 1 },
        { label: "2. Student s2 = s1; (Reference Alias)", desc: "নতুন অবজেক্ট তৈরি হয়নি! Stack-এ s2 একই Heap অ্যাড্রেস 0x104A-কে পয়েন্ট করে।", mode: 2 },
        { label: "3. s2.name = \"Karim\"; (Mutation via Alias)", desc: "s2 দিয়ে নাম বদলালে s1.name-ও \"Karim\" হয়ে যায়, কারণ দুটোই একই Heap অবজেক্ট!", mode: 3 },
        { label: "4. s2 = new Student(\"Nadia\", 70);", desc: "এখন new কীওয়ার্ড Heap-এ দ্বিতীয় অবজেক্ট (0x208B) বানায় এবং s2 সেদিকে ঘুরে যায়।", mode: 4 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        const name1 = m >= 3 ? "Karim" : "Rahim";
        return `<svg viewBox="0 0 760 245" class="o3b-svg">
          <rect x="20" y="18" width="230" height="208" rx="12" fill="#0d152b" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="135" y="42" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">STACK (main frame)</text>
          <rect x="40" y="62" width="190" height="48" rx="8" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
          <text x="135" y="84" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">s1 = 0x104A</text>
          <text x="135" y="101" text-anchor="middle" fill="#94a3b8" font-size="10.5">Reference variable</text>
          ${m >= 2 ? `<rect x="40" y="128" width="190" height="48" rx="8" fill="rgba(52,211,153,0.14)" stroke="#34d399"/>
            <text x="135" y="150" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">s2 = ${m >= 4 ? "0x208B" : "0x104A"}</text>
            <text x="135" y="167" text-anchor="middle" fill="#94a3b8" font-size="10.5">${m >= 4 ? "Points to new object" : "Alias to s1"}</text>` : ""}
          <rect x="370" y="18" width="370" height="208" rx="12" fill="#0d152b" stroke="#a78bfa" stroke-width="1.6"/>
          <text x="555" y="42" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="700">HEAP MEMORY (Objects)</text>
          <rect x="400" y="58" width="310" height="64" rx="10" fill="${m === 3 ? "rgba(251,191,36,0.18)" : "rgba(167,139,250,0.14)"}" stroke="${m === 3 ? "#fbbf24" : "#a78bfa"}" stroke-width="2"/>
          <text x="555" y="80" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="700">Student @ 0x104A</text>
          <text x="555" y="103" text-anchor="middle" fill="${m === 3 ? "#fbbf24" : "#38bdf8"}" font-size="12">name: "${name1}" | id: 66</text>
          ${m >= 4 ? `<rect x="400" y="140" width="310" height="64" rx="10" fill="rgba(52,211,153,0.16)" stroke="#34d399" stroke-width="2"/>
            <text x="555" y="162" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="700">Student @ 0x208B</text>
            <text x="555" y="185" text-anchor="middle" fill="#34d399" font-size="12">name: "Nadia" | id: 70</text>` : ""}
          <line x1="230" y1="86" x2="398" y2="86" stroke="#38bdf8" stroke-width="2.4"/>
          ${m >= 2 && m < 4 ? `<path d="M230,152 C310,152 320,98 398,98" fill="none" stroke="#34d399" stroke-width="2.4"/>` : ""}
          ${m >= 4 ? `<line x1="230" y1="158" x2="398" y2="170" stroke="#34d399" stroke-width="2.4"/>` : ""}
        </svg>`;
      }
    },

    encapsulation_shield: {
      title: "Encapsulation & Validation Shield",
      subtitle: "private ডেটা কীভাবে সুরক্ষিত থাকে এবং public getter/setter কীভাবে গেটকিপারের কাজ করে",
      steps: [
        { label: "1. Direct Attack: acc.balance = -5000;", desc: "balance ফিল্ড private হওয়ায় ক্লাসের বাইরে থেকে সরাসরি অ্যাক্সেস কম্পাইলার ব্লক করে দেয়!", mode: 1 },
        { label: "2. Invalid Setter Call: acc.deposit(-500);", desc: "public deposit() মেথড ইনপুট ভ্যালিডেট করে (amount > 0)। নেগেটিভ ভ্যালু রিজেক্ট হয়।", mode: 2 },
        { label: "3. Valid Setter Call: acc.deposit(2000);", desc: "ভ্যালিডেশন পাস করে! নিরাপদে private balance আপডেট হয়ে 1000 -> 3000 হয়।", mode: 3 },
        { label: "4. Controlled Read: acc.getBalance()", desc: "বাইরের কোড শুধু রিড-অনলি getBalance() দিয়ে নিরাপদে 3000 ভ্যালু পড়তে পারে।", mode: 4 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        const bal = m >= 3 ? "3000" : "1000";
        return `<svg viewBox="0 0 760 225" class="o3b-svg">
          <rect x="20" y="42" width="195" height="140" rx="12" fill="#0d152b" stroke="#64748b"/>
          <text x="117" y="70" text-anchor="middle" fill="#cbd5e1" font-size="12.5" font-weight="700">External Code (main)</text>
          <text x="117" y="102" text-anchor="middle" fill="${m === 1 ? "#f87171" : "#64748b"}" font-size="11">acc.balance = -5000</text>
          <text x="117" y="128" text-anchor="middle" fill="${m === 2 ? "#fbbf24" : "#64748b"}" font-size="11">acc.deposit(-500)</text>
          <text x="117" y="154" text-anchor="middle" fill="${m >= 3 ? "#34d399" : "#64748b"}" font-size="11">${m === 4 ? "acc.getBalance()" : "acc.deposit(2000)"}</text>
          <rect x="330" y="22" width="405" height="182" rx="16" fill="rgba(56,189,248,0.07)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="532" y="46" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">BankAccount Class Capsule</text>
          <rect x="355" y="66" width="165" height="114" rx="10" fill="#0d152b" stroke="${m >= 2 ? "#34d399" : "#334155"}" stroke-width="2"/>
          <text x="437" y="92" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Public Gates</text>
          <text x="437" y="120" text-anchor="middle" fill="#e2e8f0" font-size="11">deposit(amt)</text>
          <text x="437" y="156" text-anchor="middle" fill="#38bdf8" font-size="11">getBalance()</text>
          <rect x="548" y="74" width="165" height="98" rx="10" fill="rgba(167,139,250,0.16)" stroke="#a78bfa" stroke-width="2"/>
          <text x="630" y="102" text-anchor="middle" fill="#a78bfa" font-size="11.5" font-weight="700">PRIVATE DATA</text>
          <text x="630" y="128" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">balance = ${bal}</text>
          ${m === 1 ? `<line x1="215" y1="98" x2="322" y2="98" stroke="#f87171" stroke-width="3"/><text x="270" y="88" text-anchor="middle" fill="#f87171" font-size="11" font-weight="700">BLOCKED</text>` : ""}
          ${m === 2 ? `<line x1="215" y1="124" x2="352" y2="124" stroke="#fbbf24" stroke-width="2.5"/><text x="282" y="114" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">REJECTED</text>` : ""}
          ${m === 3 ? `<line x1="215" y1="150" x2="352" y2="124" stroke="#34d399" stroke-width="2.6"/><line x1="520" y1="124" x2="546" y2="124" stroke="#34d399" stroke-width="2.6"/>` : ""}
          ${m === 4 ? `<line x1="546" y1="154" x2="215" y2="154" stroke="#38bdf8" stroke-width="2.6"/>` : ""}
        </svg>`;
      }
    },

    static_memory: {
      title: "Static Method Area vs Instance Heap",
      subtitle: "কেন static ভ্যারিয়েবল সব অবজেক্টের মাঝে মাত্র একবার মেমোরি নেয়",
      steps: [
        { label: "1. Class Loaded -> Method Area", desc: "Student ক্লাস লোড হওয়ার সাথে সাথে Method Area-তে static uni=\"LU\" এবং count=0 তৈরি হয়।", mode: 1 },
        { label: "2. new Student(\"A\") & new Student(\"B\")", desc: "Heap-এ s1 ও s2 আলাদা name রাখে, কিন্তু static count বেড়ে 2 হয় — uni ডুপ্লিকেট হয় না!", mode: 2 },
        { label: "3. Student.uni = \"Leading Univ\";", desc: "এক জায়গায় static পরিবর্তন করলে s1.uni এবং s2.uni দুটোই সাথে সাথে নতুন ভ্যালু দেখায়।", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        const cnt = m === 1 ? 0 : 2;
        const uni = m === 3 ? "Leading Univ" : "LU";
        return `<svg viewBox="0 0 760 230" class="o3b-svg">
          <rect x="20" y="20" width="275" height="190" rx="12" fill="rgba(251,191,36,0.1)" stroke="#fbbf24" stroke-width="2"/>
          <text x="157" y="46" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">METHOD AREA (Class-Level)</text>
          <rect x="42" y="66" width="230" height="54" rx="8" fill="#0d152b" stroke="#fbbf24"/>
          <text x="157" y="96" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">static uni = "${uni}"</text>
          <rect x="42" y="134" width="230" height="54" rx="8" fill="#0d152b" stroke="#38bdf8"/>
          <text x="157" y="164" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">static count = ${cnt}</text>
          <rect x="355" y="20" width="385" height="190" rx="12" fill="#0d152b" stroke="#a78bfa" stroke-width="1.8"/>
          <text x="547" y="46" text-anchor="middle" fill="#a78bfa" font-size="13" font-weight="700">HEAP (Instance Objects)</text>
          ${m >= 2 ? `<rect x="380" y="68" width="155" height="118" rx="10" fill="rgba(56,189,248,0.14)" stroke="#38bdf8"/>
            <text x="457" y="110" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">s1: "Ayesha"</text>
            <rect x="560" y="68" width="155" height="118" rx="10" fill="rgba(52,211,153,0.14)" stroke="#34d399"/>
            <text x="637" y="110" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">s2: "Tariq"</text>
            <line x1="380" y1="100" x2="296" y2="100" stroke="#fbbf24" stroke-width="2" stroke-dasharray="4 3"/>` : `<text x="547" y="125" text-anchor="middle" fill="#64748b" font-size="12">Static exists before any object!</text>`}
        </svg>`;
      }
    },

    polymorphism_dispatch: {
      title: "Dynamic Method Dispatch (Runtime Polymorphism)",
      subtitle: "Parent Reference (Shape s) কীভাবে রানটাইমে Child Object (Circle)-এর draw() কল করে",
      steps: [
        { label: "1. Upcasting: Shape s = new Circle();", desc: "কম্পাইল টাইমে s-এর টাইপ Shape। কম্পাইলার শুধু চেক করে Shape-এ draw() আছে কিনা।", mode: 1 },
        { label: "2. s.draw() -> JVM Checks Actual Heap Object", desc: "রানটাইমে JVM দেখে s-এর ভেতরে আসলে Circle অবজেক্ট বসে আছে।", mode: 2 },
        { label: "3. vtable Lookup -> Executes Circle.draw()", desc: "JVM Circle-এর ভার্চুয়াল মেথড টেবিল (vtable) দেখে overridden Circle.draw() রান করে!", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 225" class="o3b-svg">
          <rect x="20" y="65" width="185" height="90" rx="10" fill="#0d152b" stroke="#38bdf8" stroke-width="2"/>
          <text x="112" y="102" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Shape s</text>
          <text x="112" y="126" text-anchor="middle" fill="#94a3b8" font-size="11">s.draw()</text>
          <rect x="270" y="25" width="205" height="72" rx="10" fill="#0d152b" stroke="#475569"/>
          <text x="372" y="64" text-anchor="middle" fill="#94a3b8" font-size="12">Parent: Shape.draw()</text>
          <rect x="270" y="124" width="205" height="76" rx="10" fill="${m >= 2 ? "rgba(52,211,153,0.16)" : "#0d152b"}" stroke="${m >= 2 ? "#34d399" : "#334155"}" stroke-width="2.2"/>
          <text x="372" y="165" text-anchor="middle" fill="#34d399" font-size="12.5" font-weight="700">Circle.draw() @Override</text>
          <rect x="540" y="65" width="198" height="90" rx="10" fill="${m === 3 ? "rgba(251,191,36,0.16)" : "#0d152b"}" stroke="${m === 3 ? "#fbbf24" : "#334155"}" stroke-width="2"/>
          <text x="639" y="114" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">${m === 3 ? '"Drawing Circle"' : "Waiting..."}</text>
          <line x1="205" y1="110" x2="268" y2="${m >= 2 ? 158 : 65}" stroke="${m >= 2 ? "#34d399" : "#38bdf8"}" stroke-width="2.5"/>
          ${m === 3 ? `<line x1="475" y1="162" x2="538" y2="112" stroke="#fbbf24" stroke-width="2.6"/>` : ""}
        </svg>`;
      }
    },

    abstract_interface: {
      title: "Abstract Class vs Multiple Interfaces",
      subtitle: "একটা ক্লাস ১টি Abstract Class extend করে কিন্তু একসাথে একাধিক Interface implement করতে পারে",
      steps: [
        { label: "1. Abstract Class: Vehicle (IS-A Base)", desc: "Vehicle-এ কমন ফিল্ড (int speed), Constructor এবং abstract void move() থাকতে পারে।", mode: 1 },
        { label: "2. Interfaces: Flyable & Chargeable (CAN-DO)", desc: "একাধিক ক্ষমতা (Capability) যোগ করতে Interface ব্যবহার হয় — কোনো Diamond Problem নেই।", mode: 2 },
        { label: "3. class Drone extends Vehicle implements Flyable, Chargeable", desc: "Drone সব abstract মেথড ইমপ্লিমেন্ট করে নিরাপদে Multiple Inheritance অর্জন করে।", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 230" class="o3b-svg">
          <rect x="24" y="20" width="215" height="74" rx="10" fill="${m >= 1 ? "rgba(56,189,248,0.15)" : "#0d152b"}" stroke="#38bdf8" stroke-width="2"/>
          <text x="131" y="60" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">abstract class Vehicle</text>
          <rect x="272" y="20" width="215" height="74" rx="10" fill="${m >= 2 ? "rgba(167,139,250,0.15)" : "#0d152b"}" stroke="${m >= 2 ? "#a78bfa" : "#334155"}" stroke-width="2"/>
          <text x="379" y="60" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700">interface Flyable</text>
          <rect x="520" y="20" width="215" height="74" rx="10" fill="${m >= 2 ? "rgba(251,191,36,0.15)" : "#0d152b"}" stroke="${m >= 2 ? "#fbbf24" : "#334155"}" stroke-width="2"/>
          <text x="627" y="60" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">interface Chargeable</text>
          <rect x="190" y="140" width="380" height="70" rx="12" fill="${m === 3 ? "rgba(52,211,153,0.16)" : "#0d152b"}" stroke="${m === 3 ? "#34d399" : "#334155"}" stroke-width="2.2"/>
          <text x="380" y="178" text-anchor="middle" fill="#f8fafc" font-size="12.5" font-weight="700">class Drone extends Vehicle implements Flyable, Chargeable</text>
          ${m === 3 ? `<line x1="131" y1="94" x2="270" y2="140" stroke="#38bdf8" stroke-width="2"/><line x1="379" y1="94" x2="379" y2="140" stroke="#a78bfa" stroke-width="2" stroke-dasharray="5 3"/><line x1="627" y1="94" x2="490" y2="140" stroke="#fbbf24" stroke-width="2" stroke-dasharray="5 3"/>` : ""}
        </svg>`;
      }
    },

    exception_stack: {
      title: "Exception Propagation & Stack Unwinding",
      subtitle: "নিচের মেথডে এরর হলে কীভাবে Call Stack ভেঙে উপরের catch ও finally-তে পৌঁছায়",
      steps: [
        { label: "1. divide(10, 0) Throws ArithmeticException", desc: "স্ট্যাকের শীর্ষে থাকা divide() মেথডে 10/0 হওয়ায় JVM ArithmeticException অবজেক্ট ছুড়ে মারে।", mode: 1 },
        { label: "2. Stack Unwinding (divide & service popped)", desc: "divide() ও service()-এ কোনো try-catch না থাকায় JVM ফ্রেম দুটি পপ করে main()-এ পাঠায়।", mode: 2 },
        { label: "3. Caught by catch(ArithmeticException) + finally", desc: "main()-এর catch ব্লক এরর ধরে প্রোগ্রাম ক্র্যাশ বাঁচায়, এরপর finally ব্লক রিসোর্স ক্লোজ করে।", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 230" class="o3b-svg">
          <rect x="40" y="20" width="280" height="52" rx="8" fill="${m === 1 ? "rgba(248,113,113,0.22)" : "#0d152b"}" stroke="${m === 1 ? "#f87171" : "#334155"}" stroke-width="2"/>
          <text x="180" y="51" text-anchor="middle" fill="${m === 1 ? "#fca5a5" : "#64748b"}" font-size="12" font-weight="700">divide(10, 0) ${m >= 2 ? "[POPPED]" : "[THROWS!]"}</text>
          <rect x="40" y="88" width="280" height="52" rx="8" fill="${m === 2 ? "rgba(251,191,36,0.18)" : "#0d152b"}" stroke="${m === 2 ? "#fbbf24" : "#334155"}" stroke-width="2"/>
          <text x="180" y="119" text-anchor="middle" fill="${m === 2 ? "#fde68a" : "#94a3b8"}" font-size="12" font-weight="700">service() ${m >= 2 ? "[UNWIND]" : ""}</text>
          <rect x="40" y="156" width="280" height="54" rx="8" fill="${m === 3 ? "rgba(52,211,153,0.18)" : "#0d152b"}" stroke="${m === 3 ? "#34d399" : "#38bdf8"}" stroke-width="2"/>
          <text x="180" y="188" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">main() { try / catch / finally }</text>
          <rect x="415" y="34" width="310" height="162" rx="12" fill="#0d152b" stroke="${m === 3 ? "#34d399" : "#a78bfa"}" stroke-width="2"/>
          <text x="570" y="74" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="700">JVM Exception Handler</text>
          <text x="570" y="116" text-anchor="middle" fill="${m === 3 ? "#34d399" : "#fbbf24"}" font-size="12">${m === 1 ? "ArithmeticException Thrown" : m === 2 ? "Unwinding Stack Frames..." : "Caught + finally Executed"}</text>
        </svg>`;
      }
    },

    jdbc_pipeline: {
      title: "JDBC 5-Step Database Pipeline",
      subtitle: "Java অ্যাপ্লিকেশন থেকে MySQL/Oracle ডেটাবেসে কানেকশন ও কুয়েরি চালানোর ৫ ধাপ",
      steps: [
        { label: "1. Register Driver", desc: "JDBC Driver লোড হয়।", active: [0] },
        { label: "2. DriverManager.getConnection()", desc: "URL, username ও password দিয়ে Connection তৈরি হয়।", active: [0, 1] },
        { label: "3. PreparedStatement", desc: "SQL Injection প্রতিরোধ করতে PreparedStatement তৈরি হয়।", active: [1, 2] },
        { label: "4. executeQuery() -> ResultSet", desc: "SELECT কুয়েরি চলে এবং রো-বাই-রো ডেটা ResultSet-এ আসে।", active: [2, 3] },
        { label: "5. Close Resources", desc: "ResultSet, Statement ও Connection ক্লোজ করা হয়।", active: [3, 4] }
      ],
      renderSvg(stepIdx) {
        const act = new Set(this.steps[stepIdx].active);
        const nodes = [["1. Driver", "Class.forName"], ["2. Connection", "getConnection()"], ["3. Statement", "PreparedStmt"], ["4. ResultSet", "rs.next()"], ["5. Close", "con.close()"]];
        return `<svg viewBox="0 0 760 175" class="o3b-svg">${nodes.map((n, i) => {
          const x = 18 + i * 148; const on = act.has(i);
          return `<rect x="${x}" y="46" width="132" height="82" rx="10" fill="${on ? "rgba(56,189,248,0.16)" : "#0d152b"}" stroke="${on ? "#38bdf8" : "#334155"}" stroke-width="${on ? 2.4 : 1.3}"/>
          <text x="${x + 66}" y="80" text-anchor="middle" fill="${on ? "#f8fafc" : "#94a3b8"}" font-size="12" font-weight="700">${n[0]}</text>
          <text x="${x + 66}" y="104" text-anchor="middle" fill="${on ? "#34d399" : "#64748b"}" font-size="10.5">${n[1]}</text>
          ${i < 4 ? `<line x1="${x + 132}" y1="87" x2="${x + 146}" y2="87" stroke="${act.has(i + 1) ? "#38bdf8" : "#334155"}" stroke-width="2"/>` : ""}`;
        }).join("")}</svg>`;
      }
    },

    thread_lifecycle: {
      title: "Java Thread Lifecycle State Machine",
      subtitle: "NEW থেকে RUNNABLE, RUNNING, WAITING/BLOCKED হয়ে TERMINATED পর্যন্ত ৬টি স্টেট",
      steps: [
        { label: "1. NEW (new Thread())", desc: "থ্রেড অবজেক্ট তৈরি হয়েছে কিন্তু এখনো start() কল করা হয়নি।", active: 0 },
        { label: "2. RUNNABLE (t.start())", desc: "t.start() কল করলে থ্রেড রেডি কিউ-তে গিয়ে CPU-র জন্য অপেক্ষা করে।", active: 1 },
        { label: "3. RUNNING (run() executing)", desc: "Thread Scheduler CPU অ্যালোকেট করলে run() মেথড চলতে থাকে।", active: 2 },
        { label: "4. TIMED_WAITING / BLOCKED", desc: "sleep(), wait() বা synchronized লকের কারণে থ্রেড সাময়িক থেমে থাকে।", active: 3 },
        { label: "5. TERMINATED (Dead)", desc: "run() শেষ হলে থ্রেড স্থায়ীভাবে বন্ধ হয়।", active: 4 }
      ],
      renderSvg(stepIdx) {
        const a = this.steps[stepIdx].active;
        const st = (idx, x, y, w, h, name, sub, col) => {
          const on = a === idx;
          return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${on ? "rgba(56,189,248,0.18)" : "#0d152b"}" stroke="${on ? col : "#334155"}" stroke-width="${on ? 2.6 : 1.4}"/>
          <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" fill="${on ? "#f8fafc" : "#94a3b8"}" font-size="12" font-weight="700">${name}</text>
          <text x="${x + w / 2}" y="${y + 45}" text-anchor="middle" fill="${on ? col : "#64748b"}" font-size="10">${sub}</text>`;
        };
        return `<svg viewBox="0 0 760 220" class="o3b-svg">
          ${st(0, 18, 42, 125, 62, "NEW", "new Thread()", "#38bdf8")}
          <line x1="143" y1="73" x2="180" y2="73" stroke="#38bdf8" stroke-width="2"/>
          ${st(1, 182, 42, 145, 62, "RUNNABLE", "t.start()", "#34d399")}
          <line x1="327" y1="73" x2="365" y2="73" stroke="#34d399" stroke-width="2"/>
          ${st(2, 367, 42, 155, 62, "RUNNING", "run() executing", "#fbbf24")}
          <line x1="522" y1="73" x2="565" y2="73" stroke="#f87171" stroke-width="2"/>
          ${st(4, 567, 42, 170, 62, "TERMINATED", "run() finished", "#f87171")}
          ${st(3, 275, 142, 240, 62, "WAITING / BLOCKED", "sleep() / wait() / lock", "#a78bfa")}
          <line x1="440" y1="104" x2="440" y2="142" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="340" y1="142" x2="260" y2="104" stroke="#34d399" stroke-width="2" stroke-dasharray="4 3"/>
        </svg>`;
      }
    },

    string_pool: {
      title: "String Constant Pool vs Heap Visualizer",
      subtitle: "কেন s1 == s2 হয় true কিন্তু s1 == new String(\"Java\") হয় false",
      steps: [
        { label: "1. String s1 = \"Java\";", desc: "String Constant Pool (SCP)-এ \"Java\" লিটারাল তৈরি হয় এবং s1 সেটিকে পয়েন্ট করে।", mode: 1 },
        { label: "2. String s2 = \"Java\"; (Reused!)", desc: "নতুন অবজেক্ট নয়! s2 একই SCP অবজেক্ট শেয়ার করে, তাই s1 == s2 হয় true।", mode: 2 },
        { label: "3. String s3 = new String(\"Java\");", desc: "new কীওয়ার্ড সাধারণ Heap-এ আলাদা অবজেক্ট বানায়, তাই s1 == s3 হয় false, কিন্তু s1.equals(s3) হয় true!", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 220" class="o3b-svg">
          <rect x="20" y="20" width="190" height="180" rx="12" fill="#0d152b" stroke="#38bdf8"/>
          <text x="115" y="46" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">STACK</text>
          <text x="115" y="84" text-anchor="middle" fill="#f8fafc" font-size="12">s1</text>
          ${m >= 2 ? `<text x="115" y="122" text-anchor="middle" fill="#34d399" font-size="12">s2 (same ref)</text>` : ""}
          ${m >= 3 ? `<text x="115" y="162" text-anchor="middle" fill="#fbbf24" font-size="12">s3 (new ref)</text>` : ""}
          <rect x="260" y="20" width="480" height="180" rx="12" fill="#0d152b" stroke="#a78bfa"/>
          <text x="500" y="44" text-anchor="middle" fill="#a78bfa" font-size="12" font-weight="700">HEAP MEMORY</text>
          <rect x="290" y="58" width="210" height="122" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8"/>
          <text x="395" y="84" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">String Constant Pool</text>
          <rect x="330" y="102" width="130" height="44" rx="8" fill="#050816" stroke="#34d399"/>
          <text x="395" y="129" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">"Java"</text>
          ${m >= 3 ? `<rect x="530" y="102" width="180" height="44" rx="8" fill="rgba(251,191,36,0.16)" stroke="#fbbf24"/>
            <text x="620" y="129" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="700">new "Java" (Heap)</text>` : ""}
          <line x1="210" y1="80" x2="328" y2="118" stroke="#38bdf8" stroke-width="2.2"/>
          ${m >= 2 ? `<line x1="210" y1="118" x2="328" y2="124" stroke="#34d399" stroke-width="2.2"/>` : ""}
          ${m >= 3 ? `<line x1="210" y1="158" x2="528" y2="132" stroke="#fbbf24" stroke-width="2.2"/>` : ""}
        </svg>`;
      }
    },

    file_io_stream: {
      title: "File I/O & Object Serialization Flow",
      subtitle: "Object -> ObjectOutputStream -> File (transient ফিল্ড বাদ পড়ে)",
      steps: [
        { label: "1. Student Object in Heap", desc: "name=\"Rahim\" এবং transient password=\"1234\" মেমোরিতে আছে।", mode: 1 },
        { label: "2. ObjectOutputStream.writeObject()", desc: "Serializable অবজেক্ট বাইট স্ট্রিমে রূপান্তর হয়, কিন্তু transient password বাদ পড়ে!", mode: 2 },
        { label: "3. ObjectInputStream.readObject()", desc: "ফাইল থেকে অবজেক্ট ফিরিয়ে আনলে name=\"Rahim\" পাওয়া যায়, কিন্তু password হয় null!", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 200" class="o3b-svg">
          <rect x="20" y="45" width="210" height="110" rx="12" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="2"/>
          <text x="125" y="75" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Heap Object</text>
          <text x="125" y="104" text-anchor="middle" fill="#f8fafc" font-size="11.5">name: "Rahim"</text>
          <text x="125" y="130" text-anchor="middle" fill="#f87171" font-size="11">transient pass: "1234"</text>
          <rect x="280" y="55" width="200" height="90" rx="12" fill="${m >= 2 ? "rgba(251,191,36,0.15)" : "#0d152b"}" stroke="${m >= 2 ? "#fbbf24" : "#334155"}" stroke-width="2"/>
          <text x="380" y="92" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Byte Stream (student.ser)</text>
          <text x="380" y="118" text-anchor="middle" fill="#cbd5e1" font-size="10.5">01010011... (pass skipped)</text>
          <rect x="530" y="45" width="210" height="110" rx="12" fill="${m === 3 ? "rgba(52,211,153,0.15)" : "#0d152b"}" stroke="${m === 3 ? "#34d399" : "#334155"}" stroke-width="2"/>
          <text x="635" y="75" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Restored Object</text>
          <text x="635" y="104" text-anchor="middle" fill="#f8fafc" font-size="11.5">name: "Rahim"</text>
          <text x="635" y="130" text-anchor="middle" fill="#fbbf24" font-size="11">pass: null (default)</text>
          <line x1="230" y1="100" x2="278" y2="100" stroke="#38bdf8" stroke-width="2.2"/>
          <line x1="480" y1="100" x2="528" y2="100" stroke="#34d399" stroke-width="2.2"/>
        </svg>`;
      }
    },

    collections_map: {
      title: "HashMap Bucket & Collision Visualizer",
      subtitle: "Key -> hashCode() -> Bucket Index -> LinkedList / Red-Black Tree",
      steps: [
        { label: "1. map.put(\"Rahim\", 3.85)", desc: "\"Rahim\".hashCode() থেকে Bucket[2] বের করে নোড স্টোর হয় (O(1))।", mode: 1 },
        { label: "2. Hash Collision at Bucket[2]", desc: "\"Karim\"-এর হ্যাশও Bucket[2]-এ পড়লে LinkedList চেইনে যুক্ত হয়।", mode: 2 },
        { label: "3. Java 8 Treeify (>8 nodes)", desc: "একই বাকেটে ৮টির বেশি কলিশন হলে Red-Black Tree হয়ে O(log n) স্পিড দেয়।", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 210" class="o3b-svg">
          <rect x="30" y="30" width="160" height="150" rx="10" fill="#0d152b" stroke="#38bdf8"/>
          <text x="110" y="58" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">HashMap Buckets</text>
          <text x="110" y="92" text-anchor="middle" fill="#64748b" font-size="11">Bucket [0] -> null</text>
          <text x="110" y="122" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Bucket [2] -> Active</text>
          <text x="110" y="152" text-anchor="middle" fill="#64748b" font-size="11">Bucket [3] -> null</text>
          <rect x="240" y="88" width="185" height="58" rx="10" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="2"/>
          <text x="332" y="121" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">"Rahim" -> 3.85</text>
          <line x1="190" y1="118" x2="238" y2="118" stroke="#fbbf24" stroke-width="2.2"/>
          ${m >= 2 ? `<rect x="465" y="88" width="265" height="58" rx="10" fill="${m === 3 ? "rgba(52,211,153,0.16)" : "rgba(167,139,250,0.16)"}" stroke="${m === 3 ? "#34d399" : "#a78bfa"}" stroke-width="2"/>
            <text x="597" y="121" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">${m === 3 ? "Red-Black Tree O(log n)" : "\"Karim\" -> 3.90 (Collision)"}</text>
            <line x1="425" y1="118" x2="463" y2="118" stroke="#a78bfa" stroke-width="2.2"/>` : ""}
        </svg>`;
      }
    },

    swing_event_loop: {
      title: "Swing Event Delegation Pipeline",
      subtitle: "User Click -> JButton (Source) -> ActionEvent -> ActionListener.actionPerformed()",
      steps: [
        { label: "1. Event Source (JButton Clicked)", desc: "ইউজার বাটনে ক্লিক করলে JButton একটি ActionEvent অবজেক্ট তৈরি করে।", mode: 1 },
        { label: "2. Event Dispatch Thread (EDT)", desc: "Swing-এর সিঙ্গেল EDT কিউ থেকে ইভেন্টটি রেজিস্টার্ড লিসেনারে পাঠায়।", mode: 2 },
        { label: "3. ActionListener.actionPerformed()", desc: "লিসেনার কোড রান হয়ে JLabel বা UI নিরাপদে আপডেট করে।", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 190" class="o3b-svg">
          <rect x="26" y="55" width="195" height="80" rx="12" fill="${m >= 1 ? "rgba(56,189,248,0.16)" : "#0d152b"}" stroke="#38bdf8" stroke-width="2"/>
          <text x="123" y="90" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">JButton (Source)</text>
          <text x="123" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11">User Click</text>
          <rect x="275" y="55" width="205" height="80" rx="12" fill="${m >= 2 ? "rgba(251,191,36,0.16)" : "#0d152b"}" stroke="${m >= 2 ? "#fbbf24" : "#334155"}" stroke-width="2"/>
          <text x="377" y="90" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">ActionEvent (EDT)</text>
          <text x="377" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11">Dispatched safely</text>
          <rect x="530" y="55" width="205" height="80" rx="12" fill="${m === 3 ? "rgba(52,211,153,0.16)" : "#0d152b"}" stroke="${m === 3 ? "#34d399" : "#334155"}" stroke-width="2"/>
          <text x="632" y="90" text-anchor="middle" fill="#34d399" font-size="12.5" font-weight="700">ActionListener</text>
          <text x="632" y="114" text-anchor="middle" fill="#cbd5e1" font-size="11">actionPerformed()</text>
          <line x1="221" y1="95" x2="273" y2="95" stroke="#38bdf8" stroke-width="2.2"/>
          <line x1="480" y1="95" x2="528" y2="95" stroke="#34d399" stroke-width="2.2"/>
        </svg>`;
      }
    },

    design_patterns: {
      title: "Singleton & Stream Pipeline Visualizer",
      subtitle: "Single Shared Instance + Declarative Java 8 Stream (filter -> map -> collect)",
      steps: [
        { label: "1. Singleton getInstance()", desc: "Call 1 নতুন DB ইনস্ট্যান্স বানায়; Call 2 ও Call 3 হুবহু একই ইনস্ট্যান্স রিটার্ন পায়।", mode: 1 },
        { label: "2. Stream filter(x >= 80)", desc: "লিস্ট [72, 85, 91, 64] থেকে শুধু A+ মার্কস [85, 91] ফিল্টার হয়।", mode: 2 },
        { label: "3. map() -> forEach()", desc: "প্রতিটি মার্কস ট্রান্সফর্ম হয়ে ফাইনাল আউটপুট প্রিন্ট করে (মূল লিস্ট অপরিবর্তিত)।", mode: 3 }
      ],
      renderSvg(stepIdx) {
        const m = this.steps[stepIdx].mode;
        return `<svg viewBox="0 0 760 195" class="o3b-svg">
          <rect x="24" y="45" width="205" height="96" rx="12" fill="rgba(56,189,248,0.15)" stroke="#38bdf8" stroke-width="2"/>
          <text x="126" y="80" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">Input / Callers</text>
          <text x="126" y="108" text-anchor="middle" fill="#f8fafc" font-size="11.5">[72, 85, 91, 64]</text>
          <rect x="275" y="45" width="205" height="96" rx="12" fill="${m >= 2 ? "rgba(251,191,36,0.15)" : "#0d152b"}" stroke="${m >= 2 ? "#fbbf24" : "#334155"}" stroke-width="2"/>
          <text x="377" y="80" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">filter(x &gt;= 80)</text>
          <text x="377" y="108" text-anchor="middle" fill="#f8fafc" font-size="11.5">[85, 91]</text>
          <rect x="525" y="45" width="210" height="96" rx="12" fill="${m === 3 ? "rgba(52,211,153,0.16)" : "#0d152b"}" stroke="${m === 3 ? "#34d399" : "#334155"}" stroke-width="2"/>
          <text x="630" y="80" text-anchor="middle" fill="#34d399" font-size="12.5" font-weight="700">map() + Output</text>
          <text x="630" y="108" text-anchor="middle" fill="#f8fafc" font-size="11.5">["A+: 85", "A+: 91"]</text>
          <line x1="229" y1="93" x2="273" y2="93" stroke="#38bdf8" stroke-width="2.2"/>
          <line x1="480" y1="93" x2="523" y2="93" stroke="#34d399" stroke-width="2.2"/>
        </svg>`;
      }
    }
  };

  // Speech engine
  let speechTimer = null;
  function stopSpeech() {
    if (speechTimer) { clearTimeout(speechTimer); speechTimer = null; }
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }
  function speakEnglish(text, rate, onEnd) {
    if (!("speechSynthesis" in window)) {
      if (onEnd) speechTimer = setTimeout(onEnd, 5500);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate || 1.0;
    const voices = window.speechSynthesis.getVoices();
    const enVoice = voices.find((v) => /en[-_](US|GB)/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (enVoice) u.voice = enVoice;
    u.onend = () => { if (onEnd) onEnd(); };
    u.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(u);
  }

  function mountVideoPanel(container, data, animObj) {
    let idx = 0;
    let playing = false;
    let rate = 1.0;

    container.innerHTML = `
      <div class="o3b-stage" id="o3bStage">
        <div class="o3b-stage-top">
          <span id="o3bSlideCounter" class="o3b-badge">Slide 1 / ${data.slides.length}</span>
          <span class="o3b-badge o3b-badge-cyan">7-8 Min Deep Video • English Voice • Credit: Failtush</span>
        </div>
        <div class="o3b-progress"><div id="o3bProgFill" class="o3b-progress-fill"></div></div>
        <h3 id="o3bSlideTitle" class="o3b-slide-title"></h3>
        <div class="o3b-slide-grid">
          <div>
            <ul id="o3bSlideBullets" class="o3b-bullets"></ul>
            <pre id="o3bSlideCode" class="o3b-code"></pre>
          </div>
          <div class="o3b-mini-viz">
            <div class="o3b-mini-label">Visual Sync: ${esc(animObj.title)}</div>
            <div id="o3bSlideSvg"></div>
          </div>
        </div>
        <div id="o3bNarrationBox" class="o3b-narration"></div>
      </div>
      <div class="o3b-controls">
        <button id="vPrev" class="o3b-btn" type="button">Prev Slide</button>
        <button id="vPlay" class="o3b-btn o3b-btn-primary" type="button">Play Video (Auto-Narrate)</button>
        <button id="vStop" class="o3b-btn" type="button">Stop</button>
        <button id="vNext" class="o3b-btn" type="button">Next Slide</button>
        <select id="vRate" class="o3b-select">
          <option value="0.85">0.85x Slow</option>
          <option value="1" selected>1.0x Normal</option>
          <option value="1.2">1.2x Fast</option>
          <option value="1.45">1.45x Exam</option>
        </select>
        <button id="vFull" class="o3b-btn" type="button">Fullscreen</button>
      </div>
      <div id="o3bTimeline" class="o3b-timeline"></div>
    `;

    const stage = container.querySelector("#o3bStage");
    const counter = container.querySelector("#o3bSlideCounter");
    const prog = container.querySelector("#o3bProgFill");
    const titleEl = container.querySelector("#o3bSlideTitle");
    const bulletsEl = container.querySelector("#o3bSlideBullets");
    const codeEl = container.querySelector("#o3bSlideCode");
    const svgEl = container.querySelector("#o3bSlideSvg");
    const narrEl = container.querySelector("#o3bNarrationBox");
    const playBtn = container.querySelector("#vPlay");
    const timeline = container.querySelector("#o3bTimeline");

    timeline.innerHTML = data.slides
      .map((s, i) => `<button class="o3b-tl-dot" data-i="${i}" type="button">${i + 1}. ${esc(s.title.slice(0, 26))}</button>`)
      .join("");

    function drawSlide(autoSpeak) {
      const s = data.slides[idx];
      counter.textContent = `Slide ${idx + 1} / ${data.slides.length}`;
      prog.style.width = `${Math.round(((idx + 1) / data.slides.length) * 100)}%`;
      titleEl.textContent = s.title;
      bulletsEl.innerHTML = s.bullets.map((b, bi) => `<li style="animation-delay:${bi * 0.12}s">${esc(b)}</li>`).join("");
      codeEl.style.display = s.code ? "block" : "none";
      codeEl.textContent = s.code || "";
      const syncStep = Math.min(animObj.steps.length - 1, Math.floor((idx / Math.max(1, data.slides.length - 1)) * (animObj.steps.length - 1)));
      svgEl.innerHTML = animObj.renderSvg(syncStep);
      narrEl.innerHTML = `<strong>Voice Script (EN):</strong> ${esc(s.narration)}`;
      timeline.querySelectorAll(".o3b-tl-dot").forEach((d, di) => d.classList.toggle("active", di === idx));

      if (autoSpeak && playing) {
        speakEnglish(s.narration, rate, () => {
          if (!playing) return;
          if (idx < data.slides.length - 1) { idx++; drawSlide(true); }
          else { playing = false; playBtn.textContent = "Replay Video"; }
        });
      }
    }

    timeline.querySelectorAll(".o3b-tl-dot").forEach((d) => {
      d.addEventListener("click", () => { stopSpeech(); idx = parseInt(d.dataset.i, 10); drawSlide(playing); });
    });
    container.querySelector("#vPrev").addEventListener("click", () => { stopSpeech(); idx = (idx - 1 + data.slides.length) % data.slides.length; drawSlide(playing); });
    container.querySelector("#vNext").addEventListener("click", () => { stopSpeech(); idx = (idx + 1) % data.slides.length; drawSlide(playing); });
    playBtn.addEventListener("click", () => {
      if (playing) { playing = false; stopSpeech(); playBtn.textContent = "Resume Video"; }
      else { playing = true; playBtn.textContent = "Pause Video"; drawSlide(true); }
    });
    container.querySelector("#vStop").addEventListener("click", () => { playing = false; stopSpeech(); idx = 0; playBtn.textContent = "Play Video (Auto-Narrate)"; drawSlide(false); });
    container.querySelector("#vRate").addEventListener("change", (e) => { rate = parseFloat(e.target.value) || 1.0; });
    container.querySelector("#vFull").addEventListener("click", () => { if (stage.requestFullscreen) stage.requestFullscreen(); });

    drawSlide(false);
  }

  function mountAnimPanel(container, animObj) {
    let step = 0;
    let autoTimer = null;
    container.innerHTML = `
      <div class="o3b-stage" style="margin-top:16px;">
        <div class="o3b-stage-top">
          <span class="o3b-badge o3b-badge-cyan">INTERACTIVE SIMULATOR • Credit: Failtush</span>
          <span id="aStepTag" class="o3b-badge">Step 1 / ${animObj.steps.length}</span>
        </div>
        <h3 class="o3b-slide-title">${esc(animObj.title)}</h3>
        <p class="o3b-sub">${esc(animObj.subtitle)}</p>
        <div id="aSvgBox" class="o3b-svg-wrap"></div>
        <div id="aExplain" class="o3b-explain-box"></div>
        <div class="o3b-controls">
          <button id="aPrev" class="o3b-btn" type="button">Prev Step</button>
          <button id="aAuto" class="o3b-btn o3b-btn-primary" type="button">Auto-Play Animation</button>
          <button id="aNext" class="o3b-btn" type="button">Next Step</button>
          <button id="aReset" class="o3b-btn" type="button">Reset</button>
        </div>
      </div>
    `;
    const svgBox = container.querySelector("#aSvgBox");
    const expBox = container.querySelector("#aExplain");
    const tag = container.querySelector("#aStepTag");
    const autoBtn = container.querySelector("#aAuto");

    function drawStep() {
      const s = animObj.steps[step];
      tag.textContent = `Step ${step + 1} / ${animObj.steps.length}`;
      svgBox.innerHTML = animObj.renderSvg(step);
      expBox.innerHTML = `<strong>${esc(s.label)}</strong><p style="margin:6px 0 0;">${esc(s.desc)}</p>`;
    }
    function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } autoBtn.textContent = "Auto-Play Animation"; }
    container.querySelector("#aPrev").addEventListener("click", () => { stopAuto(); step = (step - 1 + animObj.steps.length) % animObj.steps.length; drawStep(); });
    container.querySelector("#aNext").addEventListener("click", () => { stopAuto(); step = (step + 1) % animObj.steps.length; drawStep(); });
    container.querySelector("#aReset").addEventListener("click", () => { stopAuto(); step = 0; drawStep(); });
    autoBtn.addEventListener("click", () => {
      if (autoTimer) stopAuto();
      else { autoBtn.textContent = "Stop Auto-Play"; autoTimer = setInterval(() => { step = (step + 1) % animObj.steps.length; drawStep(); }, 2400); }
    });
    drawStep();
  }

  function mountRoadmapPanel(container, data) {
    const mm = data.mindMap || { root: data.title, branches: [] };
    const branchesHtml = mm.branches.map((br) => `
      <details class="o3b-mm-branch" open>
        <summary>${esc(br.name)}</summary>
        <ul>${br.children.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </details>`).join("");
    const faqHtml = (data.faq || []).map((f, i) => `
      <details class="o3b-faq-item"><summary>Q${i + 1}. ${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
    const fullPodcastScript = data.slides.map((s) => s.narration).join(" ");

    container.innerHTML = `
      <div class="o3b-stage">
        <div class="o3b-stage-top">
          <span class="o3b-badge o3b-badge-cyan">LECTURE ROADMAP &amp; NOTEBOOKLM STUDIO</span>
          <span class="o3b-badge">Credit: Failtush</span>
        </div>
        <div class="o3b-nlm-bar">
          <div>
            <strong>Offline Audio Overview (English Voice)</strong>
            <p class="o3b-sub" style="margin:4px 0 0;">পুরো লেকচারের কনসেপ্ট অডিও পডকাস্টের মতো শোনো, অথবা NotebookLM-এর রেডি প্রম্পট কপি করো।</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button id="nlmPlay" class="o3b-btn o3b-btn-primary" type="button">Play Audio Overview</button>
            <button id="nlmStop" class="o3b-btn" type="button">Stop</button>
            <button id="nlmCopy" class="o3b-btn" type="button">Copy NotebookLM Prompt</button>
          </div>
        </div>
        <h3 class="o3b-sec-title">Step-by-Step Study Order</h3>
        <div class="o3b-controls" style="justify-content:flex-start;margin:0 0 18px;">
          <a class="o3b-btn o3b-btn-primary" href="Video.html">1. Watch Video &amp; Animation</a>
          <a class="o3b-btn" href="Flashcards.html">2. Drill Flashcards (${data.flashcards.length})</a>
          <a class="o3b-btn" href="Quiz.html">3. Take 10-MCQ Quiz</a>
        </div>
        <h3 class="o3b-sec-title">Interactive Mind Map: ${esc(mm.root)}</h3>
        <div class="o3b-mm-grid">${branchesHtml}</div>
        <h3 class="o3b-sec-title" style="margin-top:22px;">Exam &amp; Viva FAQ</h3>
        <div class="o3b-faq-list">${faqHtml}</div>
      </div>
    `;
    container.querySelector("#nlmPlay").addEventListener("click", () => speakEnglish(fullPodcastScript, 1.02));
    container.querySelector("#nlmStop").addEventListener("click", stopSpeech);
    container.querySelector("#nlmCopy").addEventListener("click", (e) => {
      const prompt = `Create a 7-8 minute Audio Overview podcast, Mind Map, and 10 Exam MCQs for LU CSE-3111 OOP (${data.title}) [Credit: Failtush]:\n\n` +
        data.slides.map((s, i) => `${i + 1}. ${s.title}: ${s.bullets.join(" ")}`).join("\n");
      navigator.clipboard?.writeText(prompt).then(() => {
        e.target.textContent = "Prompt Copied!";
        setTimeout(() => (e.target.textContent = "Copy NotebookLM Prompt"), 1800);
      });
    });
  }

  function mountFlashPanel(container, data) {
    let fi = 0;
    let flipped = false;
    container.innerHTML = `
      <div class="o3b-stage">
        <div class="o3b-stage-top">
          <span class="o3b-badge o3b-badge-cyan">CODE OUTPUT &amp; EXAM TRICKS • Credit: Failtush</span>
          <span id="fCount" class="o3b-badge">Card 1 / ${data.flashcards.length}</span>
        </div>
        <div id="fCard" class="o3b-flashcard" tabindex="0">
          <div class="o3b-fc-label">QUESTION / CODE TRACE</div>
          <pre id="fQ" class="o3b-fc-q"></pre>
          <div id="fAWrap" class="o3b-fc-a" style="display:none;">
            <div class="o3b-fc-label o3b-fc-label-ans">ANSWER &amp; EXPLANATION</div>
            <p id="fA" style="margin:6px 0 0;"></p>
          </div>
        </div>
        <div class="o3b-controls">
          <button id="fPrev" class="o3b-btn" type="button">Prev Card</button>
          <button id="fFlip" class="o3b-btn o3b-btn-primary" type="button">Reveal Answer</button>
          <button id="fNext" class="o3b-btn" type="button">Next Card</button>
        </div>
      </div>
    `;
    const fCount = container.querySelector("#fCount");
    const fQ = container.querySelector("#fQ");
    const fA = container.querySelector("#fA");
    const fAWrap = container.querySelector("#fAWrap");
    const fFlip = container.querySelector("#fFlip");

    function drawCard() {
      const c = data.flashcards[fi];
      fCount.textContent = `Card ${fi + 1} / ${data.flashcards.length}`;
      fQ.textContent = c.q;
      fA.textContent = c.a;
      fAWrap.style.display = flipped ? "block" : "none";
      fFlip.textContent = flipped ? "Hide Answer" : "Reveal Answer";
    }
    container.querySelector("#fPrev").addEventListener("click", () => { fi = (fi - 1 + data.flashcards.length) % data.flashcards.length; flipped = false; drawCard(); });
    container.querySelector("#fNext").addEventListener("click", () => { fi = (fi + 1) % data.flashcards.length; flipped = false; drawCard(); });
    fFlip.addEventListener("click", () => { flipped = !flipped; drawCard(); });
    container.querySelector("#fCard").addEventListener("click", () => { flipped = !flipped; drawCard(); });
    drawCard();
  }

  function mountQuizPanel(container, data) {
    let answers = {};
    function buildQuiz() {
      const qHtml = data.quiz.map((item, qi) => {
        const opts = item.opts.map((o, oi) =>
          `<button class="o3b-q-opt" data-qi="${qi}" data-oi="${oi}" type="button"><span class="o3b-q-letter">${String.fromCharCode(65 + oi)}</span> ${esc(o)}</button>`
        ).join("");
        return `<div class="o3b-q-card" data-qcard="${qi}">
          <div class="o3b-q-title">${qi + 1}. ${esc(item.q)}</div>
          <div class="o3b-q-opts">${opts}</div>
          <div class="o3b-q-exp" id="qExp${qi}" style="display:none;"></div>
        </div>`;
      }).join("");
      const shortHtml = (data.shortQuestions || []).map((sq, si) =>
        `<details class="o3b-faq-item"><summary>Short Q${si + 1}: ${esc(sq.q)}</summary><p>${esc(sq.a)}</p></details>`
      ).join("");

      container.innerHTML = `
        <div class="o3b-stage">
          <div class="o3b-stage-top">
            <span class="o3b-badge o3b-badge-cyan">LU EXAM STANDARD QUIZ • Credit: Failtush</span>
            <span id="qScoreBadge" class="o3b-badge">Score: 0 / ${data.quiz.length}</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <p class="o3b-sub" style="margin:0;">যেকোনো অপশনে ক্লিক করলে সাথে সাথে সঠিক উত্তর ও ব্যাখ্যা দেখতে পাবে।</p>
            <button id="qReset" class="o3b-btn" type="button">Reset Quiz</button>
          </div>
          <div class="o3b-q-list">${qHtml}</div>
          <h3 class="o3b-sec-title" style="margin-top:24px;">Exam Short Questions &amp; Model Answers</h3>
          <div class="o3b-faq-list">${shortHtml}</div>
        </div>
      `;
      const scoreBadge = container.querySelector("#qScoreBadge");
      container.querySelectorAll(".o3b-q-opt").forEach((optBtn) => {
        optBtn.addEventListener("click", () => {
          const qi = parseInt(optBtn.dataset.qi, 10);
          const oi = parseInt(optBtn.dataset.oi, 10);
          if (answers[qi] !== undefined) return;
          answers[qi] = oi;
          const item = data.quiz[qi];
          const card = container.querySelector(`[data-qcard="${qi}"]`);
          card.querySelectorAll(".o3b-q-opt").forEach((b) => {
            const bi = parseInt(b.dataset.oi, 10);
            b.disabled = true;
            if (bi === item.ans) b.classList.add("correct");
            else if (bi === oi) b.classList.add("wrong");
          });
          const expEl = container.querySelector(`#qExp${qi}`);
          expEl.style.display = "block";
          const ok = oi === item.ans;
          expEl.className = `o3b-q-exp ${ok ? "ok" : "bad"}`;
          expEl.innerHTML = `<strong>${ok ? "Correct!" : "Incorrect."}</strong> ${esc(item.exp)}`;
          let score = 0;
          Object.keys(answers).forEach((k) => { if (answers[k] === data.quiz[k].ans) score++; });
          scoreBadge.textContent = `Score: ${score} / ${data.quiz.length}`;
        });
      });
      container.querySelector("#qReset").addEventListener("click", () => { answers = {}; buildQuiz(); });
    }
    buildQuiz();
  }

  function initOopStudio() {
    // MODE A: Standalone File Mode (Video.html, Flashcards.html, Quiz.html, Roadmap.html)
    const standalone = document.getElementById("oopStandaloneApp");
    if (standalone) {
      const lecKey = standalone.dataset.oopLec;
      const mode = standalone.dataset.oopMode || "video";
      const data = window.OOP_STUDIO_DATA && window.OOP_STUDIO_DATA[lecKey];
      if (!data) return;
      const animObj = ANIMATIONS[data.animKey] || ANIMATIONS.jvm_pipeline;
      const guideFile = standalone.dataset.guideFile || `${lecKey.toUpperCase().replace("_", "-")} Guide.html`;

      standalone.className = "o3b-shell";
      standalone.innerHTML = `
        <div class="o3b-header">
          <div>
            <span class="o3b-pill">3B1B DARK-TECH STUDIO</span>
            <span class="o3b-pill o3b-pill-sec">${esc(data.code)} • ${esc(data.phase)}</span>
            <span class="o3b-pill o3b-pill-sec">Credit: Failtush</span>
            <h2 class="o3b-heading">${esc(data.title)}</h2>
          </div>
          <div class="o3b-tabs">
            <a class="o3b-tab" href="${encodeURI(guideFile)}">Notes Guide</a>
            <a class="o3b-tab ${mode === "video" ? "active" : ""}" href="Video.html">Video &amp; Animation</a>
            <a class="o3b-tab ${mode === "flashcards" ? "active" : ""}" href="Flashcards.html">Flashcards (${data.flashcards.length})</a>
            <a class="o3b-tab ${mode === "quiz" ? "active" : ""}" href="Quiz.html">Quiz (${data.quiz.length} MCQ)</a>
            <a class="o3b-tab ${mode === "roadmap" ? "active" : ""}" href="Roadmap.html">Roadmap &amp; Mind Map</a>
          </div>
        </div>
        <div id="o3bMainBody" class="o3b-panel"></div>
        <div id="o3bExtraAnim"></div>
      `;

      const body = standalone.querySelector("#o3bMainBody");
      if (mode === "video") {
        mountVideoPanel(body, data, animObj);
        mountAnimPanel(standalone.querySelector("#o3bExtraAnim"), animObj);
      } else if (mode === "flashcards") {
        mountFlashPanel(body, data);
      } else if (mode === "quiz") {
        mountQuizPanel(body, data);
      } else if (mode === "roadmap") {
        mountRoadmapPanel(body, data);
      }
      return;
    }

    // MODE B: Embedded Studio on L-X Guide.html
    const btn = document.getElementById("lectureDoneBtn");
    const article = document.querySelector("article.article");
    if (!btn || !article || document.getElementById("oopStudioRoot")) return;

    const lecId = btn.dataset.lectureId || "";
    if (!lecId.startsWith("01_oop_cse_3111_")) return;
    const m = lecId.match(/(l_(?:1[0-4]|[1-9]))/);
    if (!m) return;
    const data = window.OOP_STUDIO_DATA && window.OOP_STUDIO_DATA[m[1]];
    if (!data) return;

    const animObj = ANIMATIONS[data.animKey] || ANIMATIONS.jvm_pipeline;
    const tocBox = document.getElementById("autoTocBox");

    const root = document.createElement("section");
    root.id = "oopStudioRoot";
    root.className = "o3b-shell";
    root.innerHTML = `
      <div class="o3b-header">
        <div>
          <span class="o3b-pill">3B1B DARK-TECH STUDIO</span>
          <span class="o3b-pill o3b-pill-sec">${esc(data.code)} • ${esc(data.phase)}</span>
          <span class="o3b-pill o3b-pill-sec">Credit: Failtush</span>
          <h2 class="o3b-heading">${esc(data.title)}</h2>
        </div>
        <div class="o3b-tabs">
          <a class="o3b-tab active" href="#">Notes Guide</a>
          <a class="o3b-tab" href="Video.html">Open Video.html</a>
          <a class="o3b-tab" href="Flashcards.html">Open Flashcards.html (${data.flashcards.length})</a>
          <a class="o3b-tab" href="Quiz.html">Open Quiz.html (${data.quiz.length} MCQ)</a>
          <a class="o3b-tab" href="Roadmap.html">Open Roadmap.html</a>
        </div>
      </div>
    `;
    article.parentNode.insertBefore(root, tocBox || article);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOopStudio);
  } else {
    initOopStudio();
  }
})();
