/* CSE-3112 Java OOP Lab Interactive Kit
   1. Broken Code Doctor (Click-to-Diagnose Java Bug Lab)
   2. Stack / Heap Live Memory Stepper (Next Line ▶)
   3. Visual UML Class Card + Live Java Skeleton
   4. Lab Viva Boss Battle (10-Second Smart Viva Trainer)
*/
(function(){
 "use strict";

 function esc(s){ return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

 // ---------- DATA: 1. BROKEN CODE DOCTOR ----------
 const BUGS = [
  {
   id: "b1", title: "Scanner nextInt() → nextLine() Skip Trap", phase: "Mid",
   lines: [
    "Scanner sc = new Scanner(System.in);",
    "int id = sc.nextInt();",
    "String name = sc.nextLine();",
    "System.out.println(id + \" : \" + name);"
   ],
   bugLine: 2,
   diagnosis: "nextInt() সংখ্যার পরের Enter (\\n) বাফারে রেখে দেয়, ফলে পরের nextLine() খালি স্ট্রিং পড়ে নেয়!",
   fix: "int id = sc.nextInt();\nsc.nextLine(); // বাফার ক্লিয়ার\nString name = sc.nextLine();",
   tip: "জালাল স্যারের রুল: ল্যাবে nextInt()/nextDouble()-এর পর স্ট্রিং পড়লে মাঝে অবশ্যই একটা বাড়তি sc.nextLine() দেবে।"
  },
  {
   id: "b2", title: "String '==' vs '.equals()' Trap", phase: "Mid",
   lines: [
    "String a = \"LU\";",
    "String b = new String(\"LU\");",
    "if (a == b) {",
    "    System.out.println(\"Matched!\");",
    "}"
   ],
   bugLine: 2,
   diagnosis: "'==' অবজেক্টের মেমোরি অ্যাড্রেস তুলনা করে (a আছে String Pool-এ, b আছে Heap-এ), তাই false দেয়!",
   fix: "if (a.equals(b)) {\n    System.out.println(\"Matched!\");\n}",
   tip: "স্ট্রিং কনটেন্ট তুলনায় সবসময় .equals() বা .equalsIgnoreCase() ব্যবহার করবে।"
  },
  {
   id: "b3", title: "Static Method Accessing Non-Static Variable", phase: "Mid",
   lines: [
    "class Student {",
    "    String name = \"Rashed\";",
    "    public static void main(String[] args) {",
    "        System.out.println(name);",
    "    }",
    "}"
   ],
   bugLine: 3,
   diagnosis: "static main() মেথডের ভেতর থেকে সরাসরি non-static ফিল্ড 'name' অ্যাক্সেস করা যায় না!",
   fix: "Student s = new Student();\nSystem.out.println(s.name);",
   tip: "non-static ভ্যারিয়েবল অ্যাক্সেস করতে আগে অবজেক্ট (new Student()) বানাতে হয় অথবা ফিল্ডকে static করতে হয়।"
  },
  {
   id: "b4", title: "Interface Method Missing 'public' Modifier", phase: "Mid",
   lines: [
    "interface Drawable { void draw(); }",
    "class Circle implements Drawable {",
    "    void draw() {",
    "        System.out.println(\"Drawing\");",
    "    }",
    "}"
   ],
   bugLine: 2,
   diagnosis: "Interface-এর মেথড ডিফল্টভাবে public abstract হয়; ইমপ্লিমেন্ট করার সময় public না দিলে visibility কমে গিয়ে কম্পাইল এরর দেয়!",
   fix: "public void draw() {\n    System.out.println(\"Drawing\");\n}",
   tip: "ওভাররাইড করার সময় অ্যাক্সেস মডিফায়ার কখনো কমানো যায় না — Interface মেথডে সবসময় public লেখো।"
  },
  {
   id: "b5", title: "Thread.run() Instead of Thread.start()", phase: "Final",
   lines: [
    "class MyTask extends Thread {",
    "    public void run() { System.out.println(\"Running\"); }",
    "}",
    "MyTask t = new MyTask();",
    "t.run();"
   ],
   bugLine: 4,
   diagnosis: "t.run() কল করলে নতুন থ্রেড তৈরি হয় না — এটি শুধু main থ্রেডেই সাধারণ মেথডের মতো চলে!",
   fix: "MyTask t = new MyTask();\nt.start(); // নতুন থ্রেড চালু করে",
   tip: "নতুন কল-স্ট্যাক ও প্যারালাল থ্রেড চালু করতে সবসময় t.start() কল করবে।"
  },
  {
   id: "b6", title: "JDBC ResultSet Missing rs.next() & 0-Index", phase: "Final",
   lines: [
    "ResultSet rs = st.executeQuery(\"SELECT name FROM Student\");",
    "String n = rs.getString(0);",
    "System.out.println(n);"
   ],
   bugLine: 1,
   diagnosis: "ResultSet কার্সর শুরুতে প্রথম রো-এর আগে থাকে (rs.next() লাগবে) এবং JDBC কলাম ইনডেক্স 1 থেকে শুরু হয় (0 নয়)!",
   fix: "if (rs.next()) {\n    String n = rs.getString(1);\n    System.out.println(n);\n}",
   tip: "JDBC-তে ২টা রুল: আগে while(rs.next()), আর কলাম ইনডেক্স শুরু 1 থেকে!"
  }
 ];

 // ---------- DATA: 2. STACK / HEAP LIVE STEPPER ----------
 const TRACES = [
  {
   id: "t1", title: "1. Object Aliasing (Stack Ref → Same Heap Object)",
   code: [
    "Student s1 = new Student(\"Rashed\", 3.2);",
    "Student s2 = s1;",
    "s2.cgpa = 3.9;",
    "System.out.println(s1.cgpa);"
   ],
   steps: [
    { line:0, stack:["s1 ──▶ #101"], heap:["#101 Student { name: \"Rashed\", cgpa: 3.2 }"], out:"", note:"new Student(...) Heap-এ #101 অবজেক্ট বানাল; Stack-এ s1 তার অ্যাড্রেস ধরে রাখল।" },
    { line:1, stack:["s1 ──▶ #101", "s2 ──▶ #101"], heap:["#101 Student { name: \"Rashed\", cgpa: 3.2 }"], out:"", note:"s2 = s1 নতুন অবজেক্ট বানায়নি — শুধু #101 রেফারেন্স কপি করেছে!" },
    { line:2, stack:["s1 ──▶ #101", "s2 ──▶ #101"], heap:["#101 Student { name: \"Rashed\", cgpa: 3.9 }"], out:"", note:"s2.cgpa বদলানো মানেই #101 অবজেক্টের আসল cgpa বদলে 3.9 হয়ে যাওয়া।" },
    { line:3, stack:["s1 ──▶ #101", "s2 ──▶ #101"], heap:["#101 Student { name: \"Rashed\", cgpa: 3.9 }"], out:"3.9", note:"s1 আর s2 একই অবজেক্ট #101 দেখাচ্ছে, তাই s1.cgpa প্রিন্ট হবে 3.9!" }
   ]
  },
  {
   id: "t2", title: "2. String Constant Pool vs Heap (new String)",
   code: [
    "String a = \"LU\";",
    "String b = \"LU\";",
    "String c = new String(\"LU\");",
    "System.out.println((a == b) + \", \" + (a == c) + \", \" + a.equals(c));"
   ],
   steps: [
    { line:0, stack:["a ──▶ Pool#1"], heap:["[String Pool] Pool#1: \"LU\""], out:"", note:"লিটারাল \"LU\" String Constant Pool-এ তৈরি হলো।" },
    { line:1, stack:["a ──▶ Pool#1", "b ──▶ Pool#1"], heap:["[String Pool] Pool#1: \"LU\""], out:"", note:"Pool-এ \"LU\" আগেই আছে, তাই b নতুন অবজেক্ট না বানিয়ে Pool#1-ই শেয়ার করল!" },
    { line:2, stack:["a ──▶ Pool#1", "b ──▶ Pool#1", "c ──▶ Heap#202"], heap:["[String Pool] Pool#1: \"LU\"", "[Heap] Heap#202: \"LU\""], out:"", note:"new String(...) জোর করে Heap-এ আলাদা অবজেক্ট Heap#202 বানাল।" },
    { line:3, stack:["a ──▶ Pool#1", "b ──▶ Pool#1", "c ──▶ Heap#202"], heap:["[String Pool] Pool#1: \"LU\"", "[Heap] Heap#202: \"LU\""], out:"true, false, true", note:"a==b (true: একই Pool#1), a==c (false: ভিন্ন অ্যাড্রেস), a.equals(c) (true: টেক্সট এক)!" }
   ]
  },
  {
   id: "t3", title: "3. Upcasting & Runtime Polymorphism",
   code: [
    "Animal a = new Dog();",
    "a.sound();",
    "if (a instanceof Dog) {",
    "    ((Dog) a).fetch();",
    "}"
   ],
   steps: [
    { line:0, stack:["a (Type: Animal) ──▶ #305"], heap:["#305 Dog Object (extends Animal)"], out:"", note:"Upcasting: Reference টাইপ Animal, কিন্তু Heap-এ আসল অবজেক্ট Dog।" },
    { line:1, stack:["a (Type: Animal) ──▶ #305"], heap:["#305 Dog Object (vtable → Dog.sound)"], out:"Bark!", note:"Dynamic Dispatch: রানটাইমে JVM আসল অবজেক্ট (Dog)-এর sound() চালাবে।" },
    { line:2, stack:["a (Type: Animal) ──▶ #305"], heap:["#305 Dog Object"], out:"Bark!", note:"instanceof Dog সত্য (true), তাই Downcasting নিরাপদ।" },
    { line:3, stack:["a ──▶ #305 (cast as Dog)"], heap:["#305 Dog Object"], out:"Bark!\nFetching ball...", note:"নিরাপদ Downcast-এর পর Dog-এর নিজস্ব fetch() মেথড কল হলো।" }
   ]
  }
 ];

 // ---------- DATA: 3. VISUAL UML PRESETS ----------
 const UML_PRESETS = [
  {
   name: "BankAccount", stereotype: "", parent: "", relation: "",
   fields: "- accountNo: String\n- balance: double\n+ bankName: String {static}",
   methods: "+ BankAccount(no: String, bal: double)\n+ deposit(amount: double): void\n+ getBalance(): double"
  },
  {
   name: "Laptop", stereotype: "", parent: "Device", relation: "extends (IS-A △)",
   fields: "- ramGB: int\n# price: double",
   methods: "+ Laptop(price: double, ram: int)\n+ show(): void"
  },
  {
   name: "Employee", stereotype: "", parent: "Payable", relation: "implements (┄▷)",
   fields: "- id: int\n- baseSalary: double",
   methods: "+ calculatePay(): double\n+ toString(): String"
  },
  {
   name: "Car", stereotype: "", parent: "Engine", relation: "Composition (◆── HAS-A)",
   fields: "- model: String\n- engine: Engine",
   methods: "+ Car(model: String)\n+ startCar(): void"
  }
 ];

 // ---------- DATA: 4. LAB VIVA BOSS BATTLE ----------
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

 let kitTab = "doctor";
 let bugIdx = 0;
 let traceIdx = 0, stepIdx = 0;
 let umlIdx = 0;
 let vivaIdx = 0, vivaScore = 0, vivaTimer = null, vivaSec = 10, vivaShown = false;

 function clearVivaTimer(){ if(vivaTimer){ clearInterval(vivaTimer); vivaTimer = null; } }

 function renderDoctor(){
  const b = BUGS[bugIdx];
  return `<div class="card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem">
    <div><span class="badge ${b.phase==="Mid"?"b-mid":"b-final"}">${b.phase} Trap</span> <strong style="margin-left:.3rem">Bug ${bugIdx+1}/${BUGS.length}: ${esc(b.title)}</strong></div>
    <div class="row" style="gap:.35rem">
     <button type="button" class="btn-outline" id="okBugPrev">◀ Prev</button>
     <button type="button" class="btn-outline" id="okBugNext">Next ▶</button>
    </div>
   </div>
   <p class="small mut" style="margin:.45rem 0 .6rem">নিচের কোডের <strong>ভুল লাইনটার ওপর ক্লিক করো</strong> — সাথে সাথে ডায়াগনসিস ও ফিক্স দেখাবে:</p>
   <div class="olk-codebox">${b.lines.map((ln,i)=>`<button type="button" class="olk-line" data-line="${i}"><span class="olk-lno">${i+1}</span><code>${esc(ln)}</code></button>`).join("")}</div>
   <div id="okBugRes" class="mt"></div>
  </div>`;
 }

 function renderStepper(){
  const tr = TRACES[traceIdx];
  const st = tr.steps[stepIdx];
  return `<div class="card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem">
    <select id="okTraceSel" style="flex:1;min-width:14rem;padding:.45rem .6rem;border-radius:10px;border:1px solid var(--bd);background:var(--bg);color:var(--fg)">
     ${TRACES.map((t,i)=>`<option value="${i}" ${i===traceIdx?"selected":""}>${esc(t.title)}</option>`).join("")}
    </select>
    <div class="row" style="gap:.35rem">
     <button type="button" class="btn-outline" id="okStPrev" ${stepIdx===0?"disabled":""}>◀ Prev</button>
     <button type="button" class="btn-p" id="okStNext" ${stepIdx>=tr.steps.length-1?"disabled":""}>Next Line ▶</button>
     <button type="button" class="btn-outline" id="okStRst">Reset</button>
    </div>
   </div>
   <div class="olk-step-grid mt">
    <div>
     <div class="small mut" style="margin-bottom:.3rem"><strong>Java Code</strong> (Step ${stepIdx+1}/${tr.steps.length})</div>
     <div class="olk-codebox">${tr.code.map((ln,i)=>`<div class="olk-line ${i===st.line?"is-active":""}"><span class="olk-lno">${i+1}</span><code>${esc(ln)}</code></div>`).join("")}</div>
     <p class="small" style="margin:.6rem 0 0;padding:.55rem .7rem;border-radius:10px;background:var(--bg2,rgba(99,102,241,.07))">💡 ${esc(st.note)}</p>
    </div>
    <div class="olk-mem-col">
     <div class="olk-mem-box"><strong>📚 Stack Memory</strong>${st.stack.map(x=>`<div class="olk-mem-item">${esc(x)}</div>`).join("")}</div>
     <div class="olk-mem-box"><strong>🧊 Heap / String Pool</strong>${st.heap.map(x=>`<div class="olk-mem-item">${esc(x)}</div>`).join("")}</div>
     <div class="olk-mem-box"><strong>🖥️ Console Output</strong><pre style="margin:.25rem 0 0;font-size:.82rem">${esc(st.out||"(empty)")}</pre></div>
    </div>
   </div>
  </div>`;
 }

 function buildUmlCard(name, parent, relation, fieldsText, methodsText){
  const fields = fieldsText.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const methods = methodsText.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const javaFields = fields.map(f=>{
   const vis = f.startsWith("+")?"public":f.startsWith("#")?"protected":"private";
   const isStat = /\{static\}/i.test(f) ? " static" : "";
   const clean = f.replace(/^[+\-#]\s*/,"").replace(/\{static\}/ig,"").trim();
   const parts = clean.split(":");
   const fname = (parts[0]||"field").trim(), ftype = (parts[1]||"String").trim();
   return `    ${vis}${isStat} ${ftype} ${fname};`;
  }).join("\n");
  const javaMethods = methods.map(m=>{
   const vis = m.startsWith("-")?"private":m.startsWith("#")?"protected":"public";
   const clean = m.replace(/^[+\-#]\s*/,"").trim();
   const idx = clean.lastIndexOf(":");
   if(idx === -1) return `    ${vis} ${clean} { }`;
   const sig = clean.slice(0, idx).trim(), ret = clean.slice(idx+1).trim();
   return `    ${vis} ${ret} ${sig} { /* TODO */ }`;
  }).join("\n");
  const ext = parent ? (relation.includes("implements") ? ` implements ${parent}` : relation.includes("extends") ? ` extends ${parent}` : "") : "";
  const javaCode = `public class ${name || "MyClass"}${ext} {\n${javaFields}\n\n${javaMethods}\n}`;

  return {
   umlHTML: `<div class="olk-uml-wrap">
    ${parent?`<div class="olk-uml-parent"><strong>${esc(parent)}</strong><span class="small mut">${esc(relation)}</span></div><div class="olk-uml-arrow">▲</div>`:""}
    <div class="olk-uml-box">
     <div class="olk-uml-head">${esc(name||"MyClass")}</div>
     <div class="olk-uml-sec">${fields.map(f=>`<div><code>${esc(f)}</code></div>`).join("")||"<div class='mut small'>(no fields)</div>"}</div>
     <div class="olk-uml-sec">${methods.map(m=>`<div><code>${esc(m)}</code></div>`).join("")||"<div class='mut small'>(no methods)</div>"}</div>
    </div>
   </div>`,
   javaCode
  };
 }

 function renderUml(){
  const p = UML_PRESETS[umlIdx];
  const built = buildUmlCard(p.name, p.parent, p.relation, p.fields, p.methods);
  return `<div class="card">
   <div class="row" style="gap:.4rem;flex-wrap:wrap;margin-bottom:.75rem">
    ${UML_PRESETS.map((x,i)=>`<button type="button" class="${i===umlIdx?"btn-p":"btn-outline"}" data-uml="${i}">${esc(x.name)}</button>`).join("")}
   </div>
   <div class="olk-step-grid">
    <div class="olk-uml-form">
     <label class="small">Class Name<input type="text" id="okUmlName" value="${esc(p.name)}"></label>
     <label class="small">Parent / Related Class (optional)<input type="text" id="okUmlParent" value="${esc(p.parent)}"></label>
     <label class="small">Fields (<code>-</code> private, <code>+</code> public, <code>#</code> protected)<textarea id="okUmlFields" rows="3">${esc(p.fields)}</textarea></label>
     <label class="small">Methods<textarea id="okUmlMethods" rows="3">${esc(p.methods)}</textarea></label>
    </div>
    <div>
     <div id="okUmlDiagram">${built.umlHTML}</div>
     <pre id="okUmlCode" class="olk-java-out mt">${esc(built.javaCode)}</pre>
    </div>
   </div>
  </div>`;
 }

 function renderViva(){
  const v = VIVA_QS[vivaIdx];
  return `<div class="card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem">
    <div><span class="badge ${v.phase==="Mid"?"b-mid":"b-final"}">${v.phase} Viva</span> <strong>Question ${vivaIdx+1}/${VIVA_QS.length}</strong></div>
    <div class="row" style="gap:.5rem;align-items:center">
     <span class="badge b-done">Score: ${vivaScore}/${VIVA_QS.length}</span>
     <span id="okVivaTimer" class="badge b-final">⏱️ ${vivaSec}s</span>
    </div>
   </div>
   <h3 style="margin:.8rem 0 .5rem;font-size:1.1rem">🎙️ "${esc(v.q)}"</h3>
   ${vivaShown
    ? `<div class="olk-viva-ans"><strong>✅ Smart 10-Sec Answer:</strong><p style="margin:.35rem 0 0">${esc(v.a)}</p></div>
       <div class="row mt" style="gap:.45rem;flex-wrap:wrap">
        <button type="button" class="btn-p" id="okVivaWin">😎 পারছি (+1 Point) →</button>
        <button type="button" class="btn-outline" id="okVivaNext">🔁 পরের প্রশ্ন →</button>
       </div>`
    : `<div class="row mt" style="gap:.45rem;flex-wrap:wrap">
        <button type="button" class="btn-p" id="okVivaReveal">উত্তর দেখো (Reveal Answer)</button>
        <button type="button" class="btn-outline" id="okVivaTimerBtn">⏱️ 10s Timer চালু করো</button>
       </div>`}
  </div>`;
 }

 window.oopLabKitHTML = function(){
  const tabs = [
   ["doctor", "🩺 Broken Code Doctor"],
   ["stepper", "🧠 Stack/Heap Stepper"],
   ["uml", "📐 Visual UML Card"],
   ["viva", "⚔️ Viva Boss Battle"]
  ];
  let inner = "";
  if(kitTab==="doctor") inner = renderDoctor();
  else if(kitTab==="stepper") inner = renderStepper();
  else if(kitTab==="uml") inner = renderUml();
  else inner = renderViva();

  return `<div class="olk-wrap">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem;margin-bottom:.75rem">
    <div><h2 style="margin:0">☕ Java OOP Lab Interactive Kit (CSE-3112)</h2><p class="small mut" style="margin:.15rem 0 0">জালাল স্যারের ল্যাব এক্সাম ও ভাইভার জন্য লাইভ ডিবাগিং, মেমোরি ট্রেসিং ও UML প্র্যাকটিস।</p></div>
   </div>
   <div class="hub-subbar">
    ${tabs.map(([id,lbl])=>`<button type="button" class="hub-tab ${kitTab===id?"active":""}" data-olktab="${id}">${lbl}</button>`).join("")}
   </div>
   <div id="olkBody">${inner}</div>
  </div>`;
 };

 window.bindOopLabKit = function(){
  clearVivaTimer();
  const root = document.querySelector(".olk-wrap");
  if(!root) return;
  function rerender(){
   const host = document.getElementById("courseBody");
   if(host){ host.innerHTML = window.oopLabKitHTML(); window.bindOopLabKit(); }
  }
  root.querySelectorAll("[data-olktab]").forEach(b=>b.onclick=()=>{ kitTab = b.dataset.olktab; vivaShown = false; vivaSec = 10; rerender(); });

  // Doctor bindings
  if(kitTab === "doctor"){
   const b = BUGS[bugIdx];
   root.querySelectorAll(".olk-line").forEach(btn=>{
    btn.onclick = ()=>{
     const ln = parseInt(btn.dataset.line, 10);
     const res = root.querySelector("#okBugRes");
     root.querySelectorAll(".olk-line").forEach(x=>x.classList.remove("is-wrong","is-right"));
     if(ln === b.bugLine){
      btn.classList.add("is-right");
      res.innerHTML = `<div class="olk-viva-ans"><strong>✅ একদম ঠিক ধরেছ! (Line ${ln+1})</strong><p style="margin:.35rem 0">${esc(b.diagnosis)}</p><pre class="olk-java-out">${esc(b.fix)}</pre><p class="small mut" style="margin:.4rem 0 0">💡 ${esc(b.tip)}</p></div>`;
     } else {
      btn.classList.add("is-wrong");
      res.innerHTML = `<div class="small" style="color:#ef4444;font-weight:600">❌ Line ${ln+1} ঠিক আছে — আরেকটা লাইন চেক করো!</div>`;
     }
    };
   });
   const bp = root.querySelector("#okBugPrev"), bn = root.querySelector("#okBugNext");
   if(bp) bp.onclick = ()=>{ bugIdx = (bugIdx - 1 + BUGS.length) % BUGS.length; rerender(); };
   if(bn) bn.onclick = ()=>{ bugIdx = (bugIdx + 1) % BUGS.length; rerender(); };
  }

  // Stepper bindings
  if(kitTab === "stepper"){
   const sel = root.querySelector("#okTraceSel");
   if(sel) sel.onchange = ()=>{ traceIdx = parseInt(sel.value, 10)||0; stepIdx = 0; rerender(); };
   const sp = root.querySelector("#okStPrev"), sn = root.querySelector("#okStNext"), sr = root.querySelector("#okStRst");
   if(sp) sp.onclick = ()=>{ if(stepIdx>0){ stepIdx--; rerender(); } };
   if(sn) sn.onclick = ()=>{ if(stepIdx<TRACES[traceIdx].steps.length-1){ stepIdx++; rerender(); } };
   if(sr) sr.onclick = ()=>{ stepIdx = 0; rerender(); };
  }

  // UML bindings
  if(kitTab === "uml"){
   root.querySelectorAll("[data-uml]").forEach(b=>b.onclick=()=>{ umlIdx = parseInt(b.dataset.uml,10)||0; rerender(); });
   const nI = root.querySelector("#okUmlName"), pI = root.querySelector("#okUmlParent"), fI = root.querySelector("#okUmlFields"), mI = root.querySelector("#okUmlMethods");
   function updateUml(){
    const rel = UML_PRESETS[umlIdx]?.relation || "extends (IS-A △)";
    const built = buildUmlCard(nI.value.trim(), pI.value.trim(), rel, fI.value, mI.value);
    root.querySelector("#okUmlDiagram").innerHTML = built.umlHTML;
    root.querySelector("#okUmlCode").textContent = built.javaCode;
   }
   [nI, pI, fI, mI].forEach(el=>{ if(el) el.oninput = updateUml; });
  }

  // Viva bindings
  if(kitTab === "viva"){
   const rev = root.querySelector("#okVivaReveal");
   const tbtn = root.querySelector("#okVivaTimerBtn");
   const win = root.querySelector("#okVivaWin");
   const nxt = root.querySelector("#okVivaNext");
   if(rev) rev.onclick = ()=>{ clearVivaTimer(); vivaShown = true; rerender(); };
   if(tbtn) tbtn.onclick = ()=>{
    clearVivaTimer(); vivaSec = 10;
    const badge = root.querySelector("#okVivaTimer");
    if(badge) badge.textContent = "⏱️ 10s";
    vivaTimer = setInterval(()=>{
     vivaSec--;
     if(badge) badge.textContent = `⏱️ ${Math.max(0,vivaSec)}s`;
     if(vivaSec <= 0){ clearVivaTimer(); vivaShown = true; rerender(); }
    }, 1000);
   };
   if(win) win.onclick = ()=>{ vivaScore = Math.min(VIVA_QS.length, vivaScore+1); vivaIdx = (vivaIdx+1)%VIVA_QS.length; vivaShown = false; vivaSec = 10; rerender(); };
   if(nxt) nxt.onclick = ()=>{ vivaIdx = (vivaIdx+1)%VIVA_QS.length; vivaShown = false; vivaSec = 10; rerender(); };
  }
 };
})();
