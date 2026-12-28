/* CSE-66 Semester 5 Study Hub — Easy-Bangla Detailed Study Blog Data (Part 1: OOP, OOP Lab, CAD).
   Written & Curated by Hussain.
   Dialogue-driven Bangla explanations starring Hussain, Abdullah, and Rashed,
   with step-by-step breakdowns, comparison/trace tables, worked examples,
   common mistakes (wrong vs right), quick summaries, and self-check tasks. */
(function () {
  "use strict";

  const STORIES = [
    // ==================== 01 - OOP (CSE-3111) ====================
    {
      id: "oop_jvm",
      course: "oop",
      match: /jvm|basics|jdk|jre|bytecode/,
      tag: "Java Foundation",
      subtitle: "বাইটকোড আর JVM এর আসল রহস্য",
      hook: "Windows এ লেখা Java কোড কীভাবে Mac আর Linux এও চলে? Hussain, Abdullah আর Rashed-এর ক্যান্টিন আড্ডায় বুঝে নাও WORA।",
      roadmap: [
        "Write Once, Run Anywhere (WORA) কীভাবে কাজ করে",
        "JDK, JRE এবং JVM এর আসল পার্থক্য",
        "Source Code থেকে Output পর্যন্ত ধাপে ধাপে ফ্লো",
        "পরীক্ষার সবচেয়ে বড় ফাঁদ: JVM কি platform-independent?"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্যান্টিনে চা খেতে খেতে Rashed মুখ গোমড়া করে ল্যাপটপের দিকে তাকিয়ে আছে।"
        },
        {
          "speaker": "Shahadat",
          "text": "Java-র JVM-ই তো Platform-Independent! তাই Windows-এ লেখা কোড Mac-এও অটোমেটিক চলে!"
        },
        {
          "speaker": "Rashed",
          "text": "ওহ! তার মানে আমি `java Student.class` লিখলেই Windows-এর JVM সরাসরি Mac-এ গিয়ে কোড চালিয়ে দেবে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, `java Student.class` লিখলে তোমার ল্যাপটপেই `ClassNotFoundException` এরর দেখাবে! আর Shahadat, JVM যদি সব সিস্টেমের জন্য এক হতো, তাহলে ডাউনলোডের সময় Windows, Mac ও Linux-এর জন্য আলাদা ফাইল দেওয়া হতো কেন?"
        },
        {
          "speaker": "Hussain",
          "text": "আসল বিষয়টি একদম সহজ: `javac` কম্পাইলার বানায় **Bytecode (`.class`)**, আর এই **Bytecode-ই হলো Platform-Independent**। কিন্তু **JVM হলো Platform-Dependent** — Windows-এর JVM আলাদা, Mac-এর JVM আলাদা; এরা ওই একই Bytecode পড়ে নিজ নিজ OS-কে বুঝিয়ে দেয়। আর রান করার সময় লিখতে হয় `java Student` (`.class` ছাড়া)!"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain একদম সঠিক ব্যাখ্যা দিয়েছে। মূল বিষয়টি এক লাইনে মনে রাখো — **Bytecode হলো Platform-Independent, কিন্তু JVM হলো Platform-Dependent; আর `JDK > JRE > JVM`!**"
        }
      ],
      insight: "Bytecode (`.class`) হলো Platform-Independent, কিন্তু JVM নিজে Platform-Dependent। এই কারণেই Java কোড একবার compile করে যেকোনো OS এ চালানো যায়।",
      steps: [
        "**Source Code থেকে Bytecode:** তুমি `Student.java` লিখলে `javac Student.java` কমান্ড সেটাকে `Student.class` (Bytecode) এ কনভার্ট করে।",
        "**JDK (Java Development Kit):** ডেভেলপারদের একদম ফুল টুলবক্স। এতে থাকে `JRE + javac + debugger + jar`। কোড লিখতে ও কম্পাইল করতে JDK লাগে।",
        "**JRE (Java Runtime Environment):** শুধু Java প্রোগ্রাম চালানোর এনভায়রনমেন্ট। এতে থাকে `JVM + Standard Class Libraries`।",
        "**JVM (Java Virtual Machine):** আসল ইঞ্জিন। এর ভেতর **ClassLoader** `.class` ফাইল লোড করে, **Bytecode Verifier** সিকিউরিটি চেক করে, আর **JIT (Just-In-Time) Compiler** বারবার চলা কোডকে সরাসরি নেটিভ মেশিন কোডে কনভার্ট করে গতি বাড়ায়।"
      ],
      table: {
        title: "JDK বনাম JRE বনাম JVM এক নজরে",
        headers: ["অংশ", "ভেতরে কী থাকে", "কাদের দরকার", "Platform নির্ভরতা"],
        rows: [
          ["JDK", "JRE + javac, debugger, tools", "যারা Java কোড লেখে ও কম্পাইল করে", "Platform-Dependent"],
          ["JRE", "JVM + Core Class Libraries", "যারা শুধু তৈরি Java অ্যাপ চালায়", "Platform-Dependent"],
          ["JVM", "ClassLoader + Verifier + Execution Engine (JIT)", "Bytecode রান করার মূল ইঞ্জিন", "Platform-Dependent"],
          ["Bytecode (.class)", "OS-নিরপেক্ষ মধ্যবর্তী ইন্সট্রাকশন", "সব OS এ একই ফাইল চলে", "Platform-Independent"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — Java কোড কম্পাইল ও রান করার ধাপ",
      exampleCode: "public class Student {\n    public static void main(String[] args) {\n        System.out.println(\"Hello from LU CSE-66!\");\n    }\n}\n// ধাপ ১ (Compile): javac Student.java  -> Student.class (Bytecode) তৈরি হবে\n// ধাপ ২ (Run):     java Student        -> JVM main() মেথড চালাবে",
      mistakes: [
        {
          title: "JVM কে Platform-Independent লেখা",
          wrong: "JVM is platform independent, so Java runs everywhere.",
          right: "Bytecode (.class) is platform independent, while JVM is platform dependent.",
          why: "Windows, Linux আর macOS এর জন্য আলাদা আলাদা JVM ইনস্টল করতে হয়। সবার জন্য এক হলো শুধু Bytecode।"
        },
        {
          title: "java কমান্ডে .class যোগ করে দেওয়া",
          wrong: "java Student.class",
          right: "java Student",
          why: "রান করার সময় শুধু ক্লাসের নাম দিতে হয়, `.class` এক্সটেনশন দিলে `ClassNotFoundException` আসে।"
        }
      ],
      quiz: [
        {
          "q": "নিচের কোনটি Platform-Independent?",
          "options": [
            "JVM",
            "JDK",
            "Bytecode (.class)",
            "JRE"
          ],
          "answer": 2,
          "explain": "Bytecode (`.class`) সব OS-এ একই থাকে, তাই এটি Platform-Independent। JVM, JRE ও JDK প্রতিটা OS-এর জন্য আলাদা।"
        },
        {
          "q": "`Student.java` কম্পাইল করার পর রান করার সঠিক কমান্ড কোনটি?",
          "options": [
            "`java Student.class`",
            "`javac Student`",
            "`java Student`",
            "`run Student.java`"
          ],
          "answer": 2,
          "explain": "কম্পাইল করতে `javac Student.java`, আর রান করতে শুধু ক্লাসের নাম — `java Student`।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (JIT Compiler ও ClassLoader)",
        "points": [
          "**JIT (Just-In-Time) Compiler:** JVM-এর ভেতরে যে মেথড বারবার চলে (hot spot), JIT সেটিকে রানটাইমে সরাসরি Native Machine Code-এ কনভার্ট করে গতি বাড়ায়।",
          "**ClassLoader-এর ৩ ধাপ:** Loading → Linking (Verify, Prepare, Resolve) → Initialization।"
        ]
      },
      recap: [
        "`JDK = JRE + Development Tools`, আর `JRE = JVM + Libraries`।",
        "ফ্লো: `.java` -> `javac` -> `.class` (Bytecode) -> `JVM (ClassLoader + Verifier + JIT)` -> Output।",
        "JIT Compiler বারবার ইউজ করা কোডকে নেটিভ কোডে কনভার্ট করে পারফরম্যান্স বাড়ায়।"
      ],
      tasks: [
        "বই না দেখে খাতায় JDK, JRE ও JVM এর তিন স্তরের সম্পর্কটা নিজের ভাষায় লেখো।",
        "তুমি যদি শুধু কারো বানানো Java গেম খেলতে চাও কিন্তু কোড না লেখো, তোমার পিসিতে কোনটা থাকলেই চলবে — JDK না JRE?"
      ]
    },
    {
      id: "oop_class_heap",
      course: "oop",
      match: /class.*object|heap|memory/,
      tag: "Core OOP",
      subtitle: "ব্লুপ্রিন্ট, আসল অবজেক্ট, মেমোরি ট্রেসিং ও Pass-by-Value-এর আসল রহস্য",
      hook: "Shahadat বলল `s2 = s1` করলেই নাকি নতুন অবজেক্ট ক্লোন হয়ে যায়! Rashed-এর ট্রল, Abdullah-র রোস্ট, Hussain-এর সমাধান আর Jalal Sir-এর ১ লাইন গোল্ডেন রুলে ক্লিয়ার করে নাও পুরো লেকচার।",
      roadmap: [
        "Class (Blueprint) বনাম Object (Real Instance)",
        "Stack Memory আর Heap Memory — কে কী রাখে",
        "Reference Copy (`s2 = s1`) ও Garbage Collector (GC)",
        "Java কেন সবসময় Pass-by-Value (পরীক্ষার সবচেয়ে বড় ট্র্যাপ)"
      ],
      dialogue: [
        { speaker: "Narrator", text: "ল্যাব ৩-এর সামনে ক্লাব ফর্ম পূরণ করতে করতে কোড ট্রেসিং নিয়ে তুমুল তর্ক চলছে।" },
        { speaker: "Shahadat", text: "Rashed, Java-তে `Student s2 = s1;` লিখলেই ভেতরে ভেতরে একটা ব্র্যান্ড নিউ `Student` অবজেক্ট ক্লোন হয়ে যায়। আর মেথডের ভেতর অবজেক্ট পাঠালে ওটাকে বলে Pass-by-Reference — ভেতরে নতুন অবজেক্ট বানালেই বাইরেরটা বদলে যাবে। এটা তো OOP-এর একদম মৌলিক বিষয়!" },
        { speaker: "Rashed", text: "ওহ! তাহলে কি আর `new Student()` লেখার দরকার নেই? শুধু `s2 = s1;` লিখে নাম বদলালেই আলাদা অবজেক্ট তৈরি হয়ে যাবে?" },
        { speaker: "Abdullah", text: "Rashed, তুমি যদি একটি রুমের চাবি (`s1`) নকল করে আরেকটি চাবি (`s2`) বানাও, তাহলে কি নতুন আরেকটি রুম তৈরি হয়ে যাবে? না—দুটি চাবিই একই রুমের! আর Shahadat, Java-র নিয়মটা আসলে একটু ভিন্ন।" },
        { speaker: "Rashed", text: "সবসময় আমাকে বলছ কেন? Shahadat-ই তো এটা বলল!" },
        { speaker: "Shahadat", text: "ঠাট্টা না করে তাহলে আসল প্রমাণ দেখাও!" },
        { speaker: "Hussain", text: "বিষয় দুটি এক মিনিটে পরিষ্কার করছি — (১) খালি ফর্মের ডিজাইন হলো **Class**, আর `new Student()` লিখলেই **Heap Memory**-তে আসল রুম (**Object**) তৈরি হয়। `s1` হলো **Stack Memory**-তে রাখা ওই রুমের চাবি (**Reference**)। তাই `s2 = s1;` নতুন অবজেক্ট বানায় না, একই রুমের আরেকটা চাবি বানায়। (২) আর Shahadat, Java **কখনই Pass-by-Reference না, সবসময় Pass-by-Value**। মেথডে অবজেক্ট পাঠালে চাবির একটা কপি যায় — কপি চাবি দিয়ে ভেতরের নাম বদলালে (`x.name = \"X\"`) আসল অবজেক্ট বদলায়, কিন্তু মেথড যদি নিজের কপি চাবিটা ফেলে নতুন রুমের চাবি (`x = new Student()`) ধরে, তাতে বাইরের আসল `s1`-এর কিছুই হয় না!" },
        { speaker: "Jalal Sir", text: "Hussain-এর ব্যাখ্যাই সঠিক। মূল বিষয়টি এক লাইনে মনে রাখো — **`new` ছাড়া নতুন Object হয় না, আর Java-তে সবসময় চাবির কপি (Pass-by-Value) যায়!** এইটুকু মনে রাখলে আর কখনো বিভ্রান্তি হবে না।" }
      ],
      insight: "`new` কীওয়ার্ড ছাড়া কখনোই Heap-এ নতুন Object তৈরি হয় না। `s2 = s1` শুধু Stack-এ থাকা ঠিকানা (চাবি) কপি করে, আর মেথডে অবজেক্ট পাঠালেও সেই চাবিরই একটা কপি (Pass-by-Value) যায়।",
      steps: [
        "**Class (Blueprint):** একটি লজিক্যাল নকশা যেখানে ডেটা (fields) এবং আচরণ (methods) লেখা থাকে। Class নিজে Heap-এ কোনো অবজেক্ট জায়গা নেয় না।",
        "**Object (Real Instance):** `new` অপারেটর দিয়ে **Heap Memory**-তে তৈরি বাস্তব ইনস্ট্যান্স। প্রতিটা অবজেক্টের নিজস্ব instance variable থাকে।",
        "**Stack বনাম Heap:** Stack-এ থাকে লোকাল ভেরিয়েবল, মেথড কল ফ্রেম আর অবজেক্টের রেফারেন্স (চাবি)। Heap-এ থাকে আসল অবজেক্ট; কোনো অবজেক্টের দিকে আর কোনো রেফারেন্স না থাকলে **Garbage Collector (GC)** সেটি মুছে দেয়।",
        "**Java সবসময় Pass-by-Value:** মেথডে অবজেক্ট পাঠালে রেফারেন্সের কপি যায়। তাই মেথডের ভেতর `x.name = \"...\"` করলে আসল অবজেক্ট বদলায়, কিন্তু `x = new Student()` করলে বাইরের মূল রেফারেন্স বদলায় না।"
      ],
      table: {
        title: "Stack Memory বনাম Heap Memory",
        headers: ["ফিচার", "Stack Memory", "Heap Memory"],
        rows: [
          ["কী সেভ করে রাখে", "Local variables, method calls, object references (চাবি)", "সব Objects এবং Instance variables"],
          ["মেমোরি ব্যবস্থাপনা", "মেথড শেষ হলেই স্বয়ংক্রিয়ভাবে খালি হয় (LIFO)", "কোনো রেফারেন্স না থাকলে Garbage Collector (GC) মোছে"],
          ["গতি ও আকার", "খুব দ্রুত, তুলনামূলক ছোট", "তুলনামূলক ধীর, অনেক বড়"],
          ["এরর (Error)", "বেশি recursion হলে `StackOverflowError`", "মেমোরি পূর্ণ হলে `OutOfMemoryError`"]
        ]
      },
      exampleTitle: "হাতে-কলমে ট্রেসিং — Reference Copy ও Pass-by-Value (PYQ স্টাইল)",
      exampleCode: "static void changeName(Student x) {\n    x.name = \"Hussain\";   // কপি চাবি দিয়ে আসল অবজেক্ট (@101) বদলাল\n}\nstatic void swapObject(Student x) {\n    x = new Student();    // শুধু লোকাল x নতুন অবজেক্ট (@303) ধরল\n    x.name = \"Shahadat\";  // বাইরের s1 কিন্তু এখনো @101-এই আছে!\n}\npublic static void main(String[] args) {\n    Student s1 = new Student(); // @101\n    s1.name = \"Abdullah\";\n    Student s2 = s1;            // নতুন Object হয়নি, একই @101-এর চাবি!\n    s2.name = \"Rashed\";\n    System.out.println(s1.name); // Output 1: Rashed\n\n    changeName(s1);\n    System.out.println(s1.name); // Output 2: Hussain\n\n    swapObject(s1);\n    System.out.println(s1.name); // Output 3: Hussain (Shahadat নয়!)\n}",
      quiz: [
        {
          q: "নিচের কোডের আউটপুট কী হবে এবং কয়টি অবজেক্ট Garbage Collection-এর যোগ্য হবে?",
          code: "Student s1 = new Student();\ns1.name = \"Rafi\";\nStudent s2 = new Student();\ns2.name = \"Rakib\";\ns1 = s2;\ns2.name = \"Sajid\";\nSystem.out.println(s1.name);",
          options: [
            "Output: Rafi · 0টি অবজেক্ট GC-এর যোগ্য",
            "Output: Sajid · 1টি অবজেক্ট (\"Rafi\") GC-এর যোগ্য",
            "Output: Rakib · 1টি অবজেক্ট GC-এর যোগ্য",
            "Compile Error হবে"
          ],
          answer: 1,
          explain: "`s1 = s2;` করার পর দুজনেই একই অবজেক্ট (@202) ধরে — ফলে আগের \"Rafi\" অবজেক্টটির (@101) কোনো রেফারেন্স না থাকায় সেটি GC-এর যোগ্য হয়। এরপর `s2.name = \"Sajid\"` করলে `s1.name`-ও `Sajid` প্রিন্ট করে!"
        },
        {
          q: "মেথডের ভেতরে `x = new Student(); x.name = \"Shahadat\";` লিখলে `main()`-এর আসল `s1.name` কি বদলে যাবে?",
          options: [
            "হ্যাঁ, কারণ Java হলো Pass-by-Reference",
            "না, কারণ Java-তে রেফারেন্সের কপি (Pass-by-Value) যায় — লোকাল `x` নতুন অবজেক্ট ধরলেও `s1` বদলায় না",
            "NullPointerException আসবে",
            "শুধু `static` ভেরিয়েবল হলে বদলাবে"
          ],
          answer: 1,
          explain: "Jalal Sir-এর গোল্ডেন রুল: Java সবসময় Pass-by-Value! `x.name = ...` আসল অবজেক্ট বদলায়, কিন্তু `x = new Student()` শুধু মেথডের লোকাল কপি চাবিটা বদলায়।"
        }
      ],
      mistakes: [
        {
          title: "Reference Copy-কে Object Copy ভাবা",
          wrong: "`s2 = s1` লিখলে `s2` আলাদা অবজেক্ট হয়, তাই `s2` বদলালে `s1` বদলাবে না।",
          right: "`s2 = s1` একই Heap অবজেক্টকে নির্দেশ করে; আলাদা কপি চাইলে `new` দিয়ে Copy Constructor ব্যবহার করতে হবে।",
          why: "Java-তে অবজেক্ট ভেরিয়েবলে সরাসরি অবজেক্ট থাকে না, থাকে শুধু Heap ঠিকানা (রেফারেন্স)।"
        },
        {
          title: "মেথডে Reassign করলে বাইরের অবজেক্ট বদলাবে ভাবা",
          wrong: "মেথডের ভেতর `obj = new Student()` করলে `main()`-এর `s1`-ও নতুন অবজেক্ট হয়ে যাবে।",
          right: "শুধু `obj.field = ...` আসল অবজেক্ট বদলায়; `obj = new Student()` শুধু মেথডের লোকাল রেফারেন্স বদলায়।",
          why: "Java সবসময় Pass-by-Value — মেথডে রেফারেন্সের একটা কপি পাঠানো হয়।"
        },
        {
          title: "`null` রেফারেন্সে মেথড বা ফিল্ড অ্যাক্সেস করা",
          wrong: "`Student s = null; System.out.println(s.name);`",
          right: "অ্যাক্সেসের আগে `if (s != null)` চেক করতে হবে অথবা `new Student()` দিয়ে ইনস্ট্যান্স বানাতে হবে।",
          why: "রেফারেন্সে কোনো Heap ঠিকানা না থাকলে রানটাইমে `NullPointerException` হয়।"
        }
      ],
      advance: {
        title: "Advance / Deep Dive (সিলেবাসের বাইরে এক্সট্রা — ইন্টারভিউ ও ডিপ মেমোরি)",
        points: [
          "**Class কোথায় থাকে?** Class-এর বাইটকোড ও মেটাডেটা Stack বা Heap-এ নয়, JVM-এর **Metaspace**-এ (Java 8+) লোড হয়।",
          "**একটি Object GC-এর যোগ্য হওয়ার ৪টি উপায়:** (১) রেফারেন্স `null` করা (`s = null`), (২) রেফারেন্স অন্য অবজেক্টে পয়েন্ট করানো (`s1 = s2`), (৩) মেথডের ভেতর তৈরি লোকাল অবজেক্ট — মেথড শেষ হয়ে যাওয়া, (৪) Anonymous object (`new Student();`)।",
          "**Island of Isolation:** দুটো অবজেক্ট যদি একে অপরকে রেফার করে (`a.ref = b; b.ref = a;`), কিন্তু বাইরের Stack থেকে কারো রেফারেন্স না থাকে — তবুও JVM-এর Garbage Collector দুটোকেই পরিষ্কার করে দেয়।"
        ],
        code: "// লাইন-বাই-লাইন মেমোরি অ্যাড্রেস ট্রেস:\n// Student a = new Student();  -> Stack: a(@101) | Heap: @101{A}\n// Student b = a;              -> Stack: a(@101), b(@101)\n// a = new Student();          -> Stack: a(@202), b(@101) | Heap: @101{A}, @202{B}\n// b = null;                   -> Stack: a(@202), b(null) | @101 এখন GC-এর যোগ্য!"
      },
      recap: [
        "Class = নকশা (Blueprint), Object = `new` দিয়ে Heap-এ তৈরি বাস্তব ইনস্ট্যান্স।",
        "Stack-এ থাকে reference (চাবি), Heap-এ থাকে আসল object; রেফারেন্স শূন্য হলে GC মেমোরি ফ্রি করে।",
        "Java সবসময় **Pass-by-Value** — মেথডে চাবির কপি যায় (`x.name` বদলায়, কিন্তু `x = new ...` বাইরের `s1` বদলায় না)।"
      ],
      tasks: [
        "উপরের `swapObject(s1)` মেথডে যদি আগে `x.name = \"Rashed\";` এবং পরের লাইনে `x = new Student(); x.name = \"Shahadat\";` লেখা হয়, তাহলে `main()`-এ `s1.name` কী প্রিন্ট করবে? খাতায় এঁকে বের করো।",
        "কোন অবস্থায় একটি Heap অবজেক্ট Garbage Collection-এর যোগ্য হয় — দুটি উপায় লেখো।"
      ]
    },
    {
      id: "oop_encap",
      course: "oop",
      match: /encapsul|construct/,
      tag: "Encapsulation",
      subtitle: "ডেটা সুরক্ষা আর Constructor চেনিং",
      hook: "ফিল্ড `private` না রাখলে কী বিপদ হয়? Abdullah-র বিকাশ ব্যালেন্সের গল্পে শিখে নাও Encapsulation আর Constructor।",
      roadmap: [
        "কেন ফিল্ড `private` রেখে Getter/Setter দিতে হয়",
        "Constructor এর ৩টি কঠিন নিয়ম",
        "Default Constructor কখন অদৃশ্য হয়ে যায়",
        "`this` এবং `this(...)` দিয়ে Constructor Chaining"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ল্যাব ৩-এ প্রজেক্ট সাবমিশনের আগে Shahadat-এর কোডে সবার `cgpa = -5.0` হয়ে গেছে!"
        },
        {
          "speaker": "Shahadat",
          "text": "`private` দিয়ে অযথা কোড বড় করার কী দরকার? আমি ভেরিয়েবল `public` রেখেছি আর উপরে কমেন্টে লিখে দিয়েছি `// Please negative value diben na` — এটাই তো প্রফেশনাল এনক্যাপসুলেশন!"
        },
        {
          "speaker": "Rashed",
          "text": "দারুণ আইডিয়া! আর Constructor-এরও তো দরকার নেই, আমি `void Student()` লিখে মেথড বানিয়ে রেখেছি — অবজেক্ট বানালেই অটো কল হয়ে যাবে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Shahadat, শুধু কমেন্ট লিখে রাখলে তো ভেরিয়েবল সুরক্ষিত হয় না—এটা অনেকটা ব্যাংকের ভল্টে তালা না লাগিয়ে নোটিশ টাঙানোর মতো! আর Rashed, `void` দিলে সেটি আর Constructor থাকে না, সাধারণ মেথড হয়ে যায় এবং নিজে থেকে কল হয় না।"
        },
        {
          "speaker": "Hussain",
          "text": "দুটি নিয়ম খুব স্পষ্টভাবে মনে রাখো: (১) **Encapsulation** মানে ফিল্ড `private` রেখে `getter/setter`-এর ভেতর ভ্যালিডেশন দেওয়া (যেমন `if (cgpa >= 0 && cgpa <= 4.0)`), যাতে কেউ অবৈধ ডেটা ঢোকাতে না পারে। (২) **Constructor**-এর নাম ক্লাসের নামের মতোই হবে, কোনো **return type (এমনকি `void`-ও) থাকবে না**, আর তুমি নিজে একটা parameterized constructor লিখলেই Java-র default constructor গায়েব হয়ে যায়!"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain-এর ব্যাখ্যাই সম্পূর্ণ সঠিক। এক লাইনে মনে রাখো — **ডেটা রাখো `private` তালায়, দরজা দাও Setter-এ, আর Constructor-এ কখনোই `void` বা return type দিয়ো না!**"
        }
      ],
      insight: "Encapsulation মানে শুধু `private` করা নয় — `private` ডেটার ওপর `public` মেথডের মাধ্যমে নিয়ন্ত্রিত ও যাচাইকৃত অ্যাক্সেস দেওয়া।",
      steps: [
        "**Encapsulation এর সূত্র:** সব instance variable থাকবে `private`, আর বাইরে থেকে পড়তে বা বদলাতে থাকবে validated `public` getter/setter।",
        "**Constructor এর পরিচয়:** নাম অবশ্যই Class এর নামের হুবহু সমান হতে হবে এবং কোনো return type (এমনকি `void` ও) থাকবে না।",
        "**Default Constructor এর ফাঁদ:** ক্লাসে কোনো constructor না লিখলে Java নিজে একটা 0-argument constructor দেয়। কিন্তু তুমি যেইমাত্র একটা parameterized constructor লিখবে, Java আর ফ্রি default constructor দেবে না!",
        "**`this` এবং `this(...)`:** `this.balance` বর্তমান অবজেক্টের ফিল্ড বোঝায়। আর `this(0)` একই ক্লাসের অন্য constructor কে ডাকে — তবে এটি অবশ্যই constructor এর **প্রথম লাইন** হতে হবে।"
      ],
      table: {
        title: "Constructor বনাম সাধারণ Method",
        headers: ["বিষয়", "Constructor", "Method"],
        rows: [
          ["নাম", "Class এর নামের হুবহু সমান", "যেকোনো বৈধ নাম হতে পারে"],
          ["Return Type", "কোনোটিই নয় (void ও না)", "অবশ্যই থাকতে হবে (void বা ডেটা টাইপ)"],
          ["কখন চলে", "`new` দিয়ে অবজেক্ট তৈরির সময় স্বয়ংক্রিয়ভাবে", "অবজেক্ট বা ক্লাস দিয়েexplicitly কল করলে"],
          ["Inherit হয়?", "না (তবে `super()` দিয়ে ডাকা যায়)", "হ্যাঁ (`private` ছাড়া)"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — নিরাপদ Account ক্লাস ও Constructor Chaining",
      exampleCode: "class Account {\n    private double balance;\n\n    Account() {\n        this(100.0); // Constructor Chaining (প্রথম লাইন হতেই হবে)\n    }\n    Account(double initial) {\n        this.balance = initial >= 0 ? initial : 0;\n    }\n    public void deposit(double amt) {\n        if (amt > 0) this.balance += amt;\n    }\n    public double getBalance() { return balance; }\n}",
      mistakes: [
        {
          title: "Constructor এর আগে void লিখে ফেলা",
          wrong: "public void Account() { balance = 0; }",
          right: "public Account() { balance = 0; }",
          why: "`void` লিখলে সেটি আর Constructor থাকে না, সাধারণ মেথড হয়ে যায় — `new Account()` এর সময় কল হয় না।"
        },
        {
          title: "Parameterized Constructor লিখে no-arg অবজেক্ট বানানো",
          wrong: "Account(double b) লিখে পরে `new Account()` কল করা।",
          right: "দুটো দরকার হলে `Account()` ও `Account(double b)` দুটোই আলাদা করে লিখে দিতে হবে।",
          why: "নিজের constructor লিখলেই কম্পাইলার স্বয়ংক্রিয় default constructor দেওয়া বন্ধ করে দেয়।"
        }
      ],
      quiz: [
        {
          "q": "একটি ক্লাসে তুমি শুধু `Student(String name)` কনস্ট্রাক্টর লিখলে, এরপর `new Student()` কল করলে কী হবে?",
          "options": [
            "Java অটোমেটিক default constructor চালাবে",
            "Compile Error হবে, কারণ parameterized constructor লিখলে default constructor আর তৈরি হয় না",
            "name = null নিয়ে রান হবে",
            "Runtime Exception আসবে"
          ],
          "answer": 1,
          "explain": "তুমি নিজে কোনো Constructor লিখলে Java আর Default (no-arg) Constructor বানায় না। তাই `new Student()` চাইলে আলাদা করে no-arg constructor লিখতে হবে।"
        },
        {
          "q": "`public void Student()` — এটি কী?",
          "options": [
            "Default Constructor",
            "Copy Constructor",
            "সাধারণ একটি মেথড (Constructor নয়)",
            "Static Block"
          ],
          "answer": 2,
          "explain": "Constructor-এর কোনো return type থাকে না। `void` লিখলেই সেটি সাধারণ মেথড হয়ে যায়।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (`this()` Chaining ও Immutable Class)",
        "points": [
          "**`this(...)` নিয়ম:** এক কনস্ট্রাক্টর থেকে আরেক কনস্ট্রাক্টর কল করতে `this(...)` অবশ্যই **প্রথম লাইন** হতে হবে, এবং `this()` ও `super()` একসাথে লেখা যায় না।",
          "**Immutable Class:** সব ফিল্ড `private final`, কোনো setter নেই — এভাবেই Java-র `String` ক্লাস বানানো।"
        ]
      },
      recap: [
        "Encapsulation = `private` fields + validated `public` methods।",
        "Constructor এর return type নেই; নাম ক্লাসের সমান।",
        "`this(...)` অবশ্যই প্রথম স্টেটমেন্ট হতে হবে।"
      ],
      tasks: [
        "`withdraw(double amt)` মেথডটি নিজে লেখো যেন ব্যালেন্সের চেয়ে বেশি টাকা তুলতে চাইলে বাধা দেয়।",
        "একই Constructor এর ভেতরে `this()` আর `super()` দুটোই একসাথে লেখা যাবে না কেন?"
      ]
    },
    {
      id: "oop_static_final",
      course: "oop",
      match: /\bstatic\b|\bfinal\b/,
      tag: "Modifiers",
      subtitle: "ক্লাসের শেয়ার করা মেমোরি বনাম অপরিবর্তনীয় ধ্রুবক",
      hook: "Mid পরীক্ষায় `static` আর `final` থেকে ট্রেসিং প্রশ্ন আসবেই। CSE-66 এর আইডি কার্ডের গল্পে পুরো কনসেপ্ট পরিষ্কার করো।",
      roadmap: [
        "`static` ভেরিয়েবল কীভাবে মেমোরি বাঁচায়",
        "`static` মেথড ও `static` ব্লকের নিয়ম",
        "`final` ভেরিয়েবল, মেথড ও ক্লাসের ৩টি আলাদা অর্থ",
        "পরীক্ষার সবচেয়ে বেশি আসা ট্রেসিং প্যাটার্ন"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্যাম্পাস বাসের পেছনের সিটে বসে `static` আর `final` নিয়ে তুমুল তর্ক।"
        },
        {
          "speaker": "Shahadat",
          "text": "Rashed, `static` মানেই হলো ভেরিয়েবলটা পাথরের মতো ফিক্সড — একবার মান বসালে আর বদলানো যায় না!"
        },
        {
          "speaker": "Rashed",
          "text": "তাহলে কি `final` মানে কী? ওটা কি কোডের একদম শেষ লাইনে লিখতে হয়?"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, `final`-এর অর্থ তা নয়! আর Shahadat, `static` ও `final`-এর কাজ আসলে আলাদা—একটার সাথে আরেকটা গুলিয়ে ফেলো না।"
        },
        {
          "speaker": "Hussain",
          "text": "সহজ ব্যাখ্যা: **`static`** হলো সবার শেয়ার করা ক্লাসের সম্পত্তি (যেমন `static String uni = \"LU\"`) — অবজেক্ট ১০০টা হলেও মেমোরিতে কপি থাকবে ১টাই, তবে মান বদলানো যায়। আর **`final`** হলো আসল তালা — `final` ভেরিয়েবলের মান বদলানো যায় না, `final` মেথড override করা যায় না, `final` ক্লাস inherit করা যায় না।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain একদম সঠিক বলেছে। এক লাইনে মনে রাখো — **`static` মানে সবার জন্য এক কপি (Class-level), আর `final` মানে লক (বদলানো/ওভাররাইড/ইনহেরিট বন্ধ)!**"
        }
      ],
      insight: "`static` মানে সবার জন্য একটাই শেয়ার করা কপি (Class-level); আর `final` মানে একবার ঠিক হলে আর বদলানো বা ওভাররাইড করা যাবে না।",
      steps: [
        "**`static` variable:** Method Area তে একবার তৈরি হয়; সব অবজেক্ট একই ভেরিয়েবল শেয়ার করে।",
        "**`static` method:** অবজেক্ট না বানিয়েই `ClassName.method()` দিয়ে কল করা যায়। এর ভেতর সরাসরি non-static ভেরিয়েবল, `this`, বা `super` ব্যবহার করা যায় না।",
        "**`static { ... }` block:** ক্লাস মেমোরিতে লোড হওয়ার সাথে সাথে `main()` চলারও আগে মাত্র একবার চলে।",
        "**`final` এর ৩ রূপ:** `final` variable = constant; `final` method = subclass এ override করা যাবে না; `final` class = inherit (`extends`) করা যাবে না (যেমন `String`)।"
      ],
      table: {
        title: "`static` বনাম `final` তুলনা",
        headers: ["কীওয়ার্ড", "ভেরিয়েবলে দিলে", "মেথডে দিলে", "ক্লাসে দিলে"],
        rows: [
          ["static", "সব অবজেক্ট একটিই কপি শেয়ার করে", "অবজেক্ট ছাড়াই কল করা যায়; Override হয় না (Method Hiding)", "শুধু Nested Class এ দেওয়া যায়"],
          ["final", "মান একবারের বেশি দেওয়া যায় না (Constant)", "Subclass এটিকে Override করতে পারে না", "কোনো ক্লাস এটিকে `extends` করতে পারে না"]
        ]
      },
      exampleTitle: "হাতে-কলমে ট্রেসিং — Shared Counter বনাম Final ID",
      exampleCode: "class Counter {\n    static int count = 0; // সবার জন্য একটিই কপি\n    final int id;         // প্রতিটা অবজেক্টের জন্য স্থায়ী\n\n    static { System.out.println(\"Class Loaded!\"); }\n\n    Counter() {\n        count++;\n        id = count;\n    }\n}\n// new Counter() -> id=1, count=1\n// new Counter() -> id=2, count=2 (count সবার জন্য বেড়েছে!)",
      mistakes: [
        {
          title: "Static মেথড থেকে সরাসরি non-static ফিল্ড অ্যাক্সেস",
          wrong: "static void show() { System.out.println(id); }",
          right: "static void show(Counter c) { System.out.println(c.id); }",
          why: "`static` মেথড কোনো নির্দিষ্ট অবজেক্ট ছাড়াই চলে, তাই সে জানে না কোন অবজেক্টের `id` প্রিন্ট করবে।"
        },
        {
          title: "Static মেথডকে Override ভাবা",
          wrong: "Subclass এ একই static মেথড লিখলে Runtime Polymorphism হবে।",
          right: "Static মেথড Override হয় না, এটাকে Method Hiding বলে — Reference type অনুযায়ী কল হয়।",
          why: "Static মেথড compile-time এ ক্লাসের সাথে বাঁধা থাকে।"
        }
      ],
      quiz: [
        {
          "q": "একটি `static` মেথডের ভেতর থেকে কি সরাসরি non-static (instance) ভেরিয়েবল অ্যাক্সেস করা যায়?",
          "options": [
            "হ্যাঁ, সবসময় যায়",
            "না — অবজেক্ট ছাড়া non-static ফিল্ড সরাসরি অ্যাক্সেস করলে Compile Error হয়",
            "শুধু `final` হলে যায়",
            "শুধু `private` হলে যায়"
          ],
          "answer": 1,
          "explain": "`static` মেথড অবজেক্ট ছাড়াই ক্লাস নামে চলে, তাই এর ভেতরে `this` বা কোনো নির্দিষ্ট অবজেক্টের instance variable সরাসরি পাওয়া যায় না।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Static Block ও Blank Final)",
        "points": [
          "**Execution Order:** Class লোড হওয়ার সাথে সাথে `static { ... }` ব্লক সবার আগে মাত্র একবার চলে — এমনকি `main()` চালারও আগে।",
          "**Blank `final`:** ডিক্লেয়ারের সময় মান না দিয়ে সরাসরি Constructor-এর ভেতরে একবার মান সেট করা যায় (`final int id;`)।"
        ]
      },
      recap: [
        "`static` = ক্লাস লেভেলের শেয়ার করা সম্পদ; `static` ব্লক `main()` এর আগে চলে।",
        "`final` variable = ধ্রুবক, `final` method = no override, `final` class = no inheritance।",
        "Static মেথডে `this` বা `super` ব্যবহার নিষিদ্ধ।"
      ],
      tasks: [
        "যদি উপরের `Counter` ক্লাসের ৩টি অবজেক্ট বানানো হয়, তবে প্রথম অবজেক্টের `c1.count` আর `c1.id` এর মান কত হবে?",
        "Java তে `String` ক্লাসকে `final` করে রাখা হয়েছে কেন — এক লাইনে ব্যাখ্যা করো।"
      ]
    },
    {
      id: "oop_inherit_poly",
      course: "oop",
      match: /inherit|poly|overrid|super|pyq.*tracing/,
      tag: "Polymorphism",
      subtitle: "উত্তরাধিকার আর Dynamic Method Dispatch",
      hook: "Reference যদি Parent হয় আর Object যদি Child হয় — কোন মেথড চলবে? Rashed আর Abdullah-র কুইজে সব ধোঁয়াশা কাটাও।",
      roadmap: [
        "Inheritance (`extends`) ও `super` এর কাজ",
        "Method Overloading বনাম Method Overriding",
        "Upcasting ও Dynamic Method Dispatch (Runtime Polymorphism)",
        "পরীক্ষার সবচেয়ে জনপ্রিয় Output Tracing নিয়ম"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "পরীক্ষার আগের রাতে চায়ের দোকানে `Animal a = new Dog();` লাইনটা নিয়ে ঝগড়া।"
        },
        {
          "speaker": "Shahadat",
          "text": "এটা তো সহজ—বাম পাশে তো `Animal` লেখা আছে, তাই `a.sound()` কল করলে সবসময় `Animal`-এর মেথডই চলবে! আর Java-তে `class C extends A, B` লিখে Multiple Inheritance করা যায়!"
        },
        {
          "speaker": "Rashed",
          "text": "আর Method Overloading আর Overriding তো একই জিনিস — দুটোতেই মেথডের নাম এক!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, দুটির ক্ষেত্রেই মেথডের নাম এক হলেও কাজের ধরন সম্পূর্ণ আলাদা। আর Shahadat, Java-তে ক্লাস দিয়ে Multiple Inheritance করতে গেলে Diamond Problem-এর কারণে কম্পাইলার এরর দেবে।"
        },
        {
          "speaker": "Hussain",
          "text": "বিষয় দুটি পরিষ্কার করে দিচ্ছি: (১) **Overloading** = একই ক্লাসে একই নাম, ভিন্ন প্যারামিটার (Compile-time)। **Overriding** = Child ক্লাসে একই সিগনেচারে নতুন বডি (Runtime)। (২) `Animal a = new Dog();` — একে বলে **Upcasting / Dynamic Method Dispatch**। বাম পাশ (`Animal`) ঠিক করে কোন মেথড কল করা যাবে, আর ডান পাশের আসল অবজেক্ট (`new Dog()`) রানটাইমে ঠিক করে কার মেথড চলবে!"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain একদম সঠিক বলেছে। মূল নিয়মটি এক লাইনে মনে রাখো — **Reference দেখে Compile-time, আর আসল `new` Object দেখে Runtime-এ Overridden মেথড চলে!**"
        }
      ],
      insight: "Upcasting এ (`Parent p = new Child()`): Overridden **Method** চলে Object (Child) অনুযায়ী, কিন্তু **Variable** আর **Static Method** চলে Reference (Parent) অনুযায়ী।",
      steps: [
        "**Inheritance (`extends`):** Child ক্লাস Parent এর সব non-private ফিল্ড ও মেথড পায় (IS-A সম্পর্ক)। Java ক্লাসের ক্ষেত্রে Multiple Inheritance সাপোর্ট করে না (Diamond Problem এড়াতে)।",
        "**`super` কীওয়ার্ড:** `super.method()` দিয়ে Parent এর মেথড আর `super(...)` দিয়ে Parent এর constructor কল করা হয় (constructor এর প্রথম লাইনে)।",
        "**Method Overloading (Compile-time):** একই ক্লাসে একই নাম, কিন্তু parameter সংখ্যা/ধরন/ক্রম ভিন্ন।",
        "**Method Overriding (Runtime):** Child ক্লাসে Parent এর একই signature এর মেথড নতুন করে লেখা। Visibility কমানো যাবে না (`protected` -> `public` বৈধ, উল্টোটা অবৈধ)।"
      ],
      table: {
        title: "Overloading বনাম Overriding",
        headers: ["বিষয়", "Method Overloading", "Method Overriding"],
        rows: [
          ["কোথায় ঘটে", "একই ক্লাসের ভেতরে", "Parent-Child (Inheritance) সম্পর্কে"],
          ["Parameter List", "অবশ্যই ভিন্ন হতে হবে", "অবশ্যই হুবহু সমান হতে হবে"],
          ["কোন Polymorphism", "Compile-time (Static binding)", "Runtime (Dynamic Method Dispatch)"],
          ["Return Type", "ভিন্ন হতে পারে (তবে শুধু return type বদলে overload হয় না)", "একই বা Covariant (subclass) হতে হবে"]
        ]
      },
      exampleTitle: "হাতে-কলমে ট্রেসিং — Method বনাম Variable",
      exampleCode: "class Parent {\n    int x = 10;\n    void show() { System.out.println(\"Parent\"); }\n}\nclass Child extends Parent {\n    int x = 20;\n    @Override\n    void show() { System.out.println(\"Child\"); }\n}\n// Parent p = new Child();\n// p.show();           -> Output: Child  (Object অনুযায়ী)\n// System.out.println(p.x); -> Output: 10 (Reference অনুযায়ী!)",
      mistakes: [
        {
          title: "ভেরিয়েবলকেও Runtime Polymorphism ভাবা",
          wrong: "`Parent p = new Child();` এ `p.x` এর মান 20 হবে।",
          right: "`p.x` এর মান 10 হবে (Reference Type অনুযায়ী)।",
          why: "Java তে শুধু non-static, non-private, non-final মেথডেই Dynamic Dispatch কাজ করে; ফিল্ডে নয়।"
        },
        {
          title: "Override করতে গিয়ে Access Modifier ছোট করে ফেলা",
          wrong: "Parent এ `public void run()` থাকলে Child এ `void run()` লেখা।",
          right: "Child এও `public void run()` লিখতে হবে।",
          why: "Override এ access level সমান বা আরও উদার হতে হবে, সংকীর্ণ করা যাবে না।"
        }
      ],
      quiz: [
        {
          "q": "`Parent p = new Child(); p.show();` — উভয় ক্লাসে `show()` মেথড থাকলে কার `show()` চলবে?",
          "options": [
            "Parent-এর `show()`",
            "Child-এর `show()` (Dynamic Method Dispatch)",
            "দুটোই চলবে",
            "Compile Error হবে"
          ],
          "answer": 1,
          "explain": "Overridden মেথড রানটাইমে আসল অবজেক্ট (`new Child()`) অনুযায়ী কল হয়।"
        },
        {
          "q": "Java-তে ক্লাস দিয়ে Multiple Inheritance কেন নিষিদ্ধ?",
          "options": [
            "মেমোরি বেশি লাগে তাই",
            "Diamond Problem (দুই Parent-এ একই মেথড থাকলে কোনটা নেবে সেই অস্পষ্টতা) এড়াতে",
            "Constructor কাজ করে না তাই",
            "Java-তে Interface নেই তাই"
          ],
          "answer": 1,
          "explain": "Diamond Problem এড়াতে ক্লাস শুধু একটি ক্লাস `extends` করতে পারে, তবে একাধিক `interface` `implements` করতে পারে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Method Hiding বনাম Overriding)",
        "points": [
          "**`static` মেথড Override হয় না:** Parent ও Child-এ একই `static` মেথড থাকলে তাকে **Method Hiding** বলে — এটি Runtime নয়, বাম পাশের Reference টাইপ দেখে Compile-time-এ ঠিক হয়!",
          "**Covariant Return Type:** Overriding মেথডে Parent-এর return type-এর Subclass রিটার্ন করা যায়।"
        ]
      },
      recap: [
        "Method = Object অনুযায়ী (Runtime); Variable ও Static Method = Reference অনুযায়ী (Compile-time)।",
        "Overloading = Compile-time, Overriding = Runtime Polymorphism।",
        "`super(...)` অবশ্যই Child constructor এর প্রথম লাইন হতে হবে।"
      ],
      tasks: [
        "যদি `Parent` ক্লাসে একটি parameterized constructor থাকে কিন্তু no-arg constructor না থাকে, তবে `Child` ক্লাসে কী এরর হবে এবং কীভাবে সমাধান করবে?",
        "`@Override` অ্যানোটেশন ব্যবহার করলে প্রোগ্রামারের কী সুবিধা হয়?"
      ]
    },
    {
      id: "oop_abstract_interface",
      course: "oop",
      match: /abstract|interface/,
      tag: "Abstraction",
      subtitle: "আংশিক নকশা বনাম ১০০% চুক্তি (Contract)",
      hook: "Abstract Class আর Interface দুটোই যখন সরাসরি অবজেক্ট বানাতে দেয় না, তাহলে দুটোরই দরকার কেন? গাড়ির উদাহরণে বুঝে নাও।",
      roadmap: [
        "Abstraction কী এবং কেন বাস্তব সফটওয়্যারে জরুরি",
        "Abstract Class কখন ব্যবহার করবে (IS-A)",
        "Interface কীভাবে Multiple Inheritance সমাধান করে (CAN-DO)",
        "Java 8+ এর `default` ও `static` মেথড"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্লাসরুমের শেষ বেঞ্চে Abstract Class আর Interface নিয়ে তর্ক জমে উঠেছে।"
        },
        {
          "speaker": "Shahadat",
          "text": "Abstract Class-এ তো কোনো Constructor থাকতেই পারে না — কারণ ওর তো অবজেক্ট বানানো যায় না! আর Interface-এ কখনোই মেথডের বডি লেখা যায় না!"
        },
        {
          "speaker": "Rashed",
          "text": "তাহলে কি `abstract` ক্লাস বানালে `new Shape()` লিখে টেস্ট করতে পারব না?"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, অসম্পূর্ণ নকশা দিয়ে বাড়ি বানানো যায়? `new Shape()` লিখলেই কম্পাইল-টাইম এরর দেখাবে! আর Shahadat, Java 8-এর নিয়ম অনুযায়ী Interface-এ `default` আর `static` মেথডের বডি থাকে, আর Abstract ক্লাসে Constructor-ও থাকে!"
        },
        {
          "speaker": "Hussain",
          "text": "বিষয়টি পরিষ্কার করে দিই: (১) **Abstract Class**-এর সরাসরি `new` অবজেক্ট বানানো যায় না, তবে এর **Constructor থাকে** (Child-এর `super()` দিয়ে কল হয়) এবং সাধারণ + abstract দুই ধরনের মেথডই থাকতে পারে। (২) **Interface** হলো ১০০% চুক্তি (`implements`), এর সব ফিল্ড বাই-ডিফল্ট `public static final`, আর এর মাধ্যমেই Java-তে Multiple Inheritance করা যায়।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain-এর ব্যাখ্যাই সঠিক। এক লাইনে মনে রাখো — **আংশিক নকশা ও শেয়ার্ড স্টেট হলে Abstract Class (`extends`), আর ১০০% চুক্তি বা Multiple Inheritance হলে Interface (`implements`)!**"
        }
      ],
      insight: "শেয়ার করা কোড ও স্টেট থাকলে **Abstract Class** (`IS-A`), আর ভিন্ন ভিন্ন ক্লাসের মধ্যে কমন ক্ষমতা বা চুক্তি জুড়ে দিতে **Interface** (`CAN-DO`)।",
      steps: [
        "**Abstract Class:** এতে `abstract` (বডিহীন) এবং সাধারণ (concrete) — উভয় ধরনের মেথড, কনস্ট্রাক্টর ও ইনস্ট্যান্স ফিল্ড থাকতে পারে। সরাসরি `new` করা যায় না।",
        "**Interface:** এটি একটি চুক্তি (Contract)। এর সব ফিল্ড স্বয়ংক্রিয়ভাবে `public static final` (ধ্রুবক) এবং সাধারণ মেথডগুলো `public abstract`।",
        "**Multiple Inheritance:** একটি ক্লাস একসাথে একাধিক Interface `implements` করতে পারে — যেমন `class SmartPhone implements Camera, GPS`।",
        "**Java 8+ আপডেট:** পুরোনো কোড না ভেঙে নতুন সুবিধা যোগ করতে Interface এ এখন `default` এবং `static` মেথড লেখা যায়।"
      ],
      table: {
        title: "Abstract Class বনাম Interface",
        headers: ["ফিচার", "Abstract Class", "Interface"],
        rows: [
          ["কীওয়ার্ড", "`extends` (একটির বেশি নয়)", "`implements` (একাধিক সম্ভব)"],
          ["Constructor", "থাকতে পারে (Child এর জন্য)", "থাকে না"],
          ["Variables", "যেকোনো (private, protected, non-final)", "স্বয়ংক্রিয়ভাবে `public static final`"],
          ["সম্পর্কের ধরন", "IS-A (যেমন Dog is an Animal)", "CAN-DO (যেমন Drone can Fly)"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — Abstract Class + Interface একসাথে",
      exampleCode: "interface Printable { void print(); }\n\nabstract class Shape {\n    String color = \"Blue\";\n    abstract double area();\n}\n\nclass Circle extends Shape implements Printable {\n    double r;\n    Circle(double r) { this.r = r; }\n    double area() { return Math.PI * r * r; }\n    public void print() { System.out.println(color + \" area=\" + area()); }\n}",
      mistakes: [
        {
          title: "Interface মেথড implement করতে গিয়ে public বাদ দেওয়া",
          wrong: "void print() { ... } (default access হয়ে যায়)",
          right: "public void print() { ... }",
          why: "Interface এর মেথড স্বয়ংক্রিয়ভাবে `public`; তাই implement করার সময় `public` না লিখলে Compile Error হয়।"
        },
        {
          title: "Abstract Class এর সরাসরি অবজেক্ট বানানো",
          wrong: "Shape s = new Shape();",
          right: "Shape s = new Circle(5);",
          why: "Abstract ক্লাস অসম্পূর্ণ, তাই এর সরাসরি ইনস্ট্যান্স তৈরি করা যায় না।"
        }
      ],
      quiz: [
        {
          "q": "একটি Abstract Class-এ কি Constructor থাকতে পারে?",
          "options": [
            "না, কখনোই না",
            "হ্যাঁ — সরাসরি অবজেক্ট বানানো না গেলেও Subclass থেকে `super()` দিয়ে কল হয়",
            "শুধু `private` হলে পারে",
            "শুধু `static` হলে পারে"
          ],
          "answer": 1,
          "explain": "Abstract Class-এর ফিল্ড ইনিশিয়ালাইজ করার জন্য Constructor থাকে, যা Child অবজেক্ট তৈরির সময় `super()` দিয়ে চলে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Java 8+ Interface Features)",
        "points": [
          "**`default` ও `static` মেথড (Java 8):** পুরনো ইমপ্লিমেন্টিং ক্লাস না ভেঙে Interface-এ নতুন মেথড যোগ করতে `default` মেথড ব্যবহার হয়।",
          "**`private` মেথড (Java 9):** Interface-এর ভেতরের `default` মেথডগুলোর কমন কোড শেয়ার করতে `private` helper মেথড লেখা যায়।"
        ]
      },
      recap: [
        "Abstract Class = আংশিক বাস্তবায়ন + কমন ফিল্ড + কনস্ট্রাক্টর।",
        "Interface = ১০০% চুক্তি + একাধিক `implements` (Multiple Inheritance)।",
        "Interface মেথড ওভাররাইড করলে অবশ্যই `public` লিখতে হবে।"
      ],
      tasks: [
        "Abstract Class এর সরাসরি অবজেক্ট বানানো যায় না, তবুও এতে Constructor থাকে কেন?",
        "Payment সিস্টেমে `Bkash`, `Nagad`, `Card` এর জন্য Abstract Class না Interface কোনটি ভালো হবে এবং কেন?"
      ]
    },
    {
      id: "oop_wrapper_array_string",
      course: "oop",
      match: /wrapper|array|string/,
      tag: "Strings & Arrays",
      subtitle: "String Pool, Immutability আর `==` বনাম `.equals()`",
      hook: "`\"LU\" == new String(\"LU\")` কেন `false` হয়? আর লুপের ভেতর `String` যোগ করলে প্রোগ্রাম ধীর হয় কেন?",
      roadmap: [
        "String Constant Pool এবং Immutability",
        "`==` (ঠিকানা তুলনা) বনাম `.equals()` (মান তুলনা)",
        "`String` বনাম `StringBuilder` বনাম `StringBuffer`",
        "Wrapper Class ও Autoboxing"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ল্যাবে বসে Rashed `s1 == s2` লিখে `false` দেখে চিৎকার করছে।"
        },
        {
          "speaker": "Shahadat",
          "text": "`String` তো `int`-এর মতোই! `s1.concat(\" World\")` লিখলেই `s1` বদলে যাবে, আর দুটো স্ট্রিং সমান কিনা দেখতে সবসময় `==` ব্যবহার করতে হয়!"
        },
        {
          "speaker": "Rashed",
          "text": "আমি তো তাই দিলাম! `String a = new String(\"LU\"); String b = new String(\"LU\");` — দুটোতেই `LU` আছে, তবু `a == b` আমাকে `false` দেখায় কেন?!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, তোমার ও Shahadat-এর কাছে দুটি আলাদা ১০০ টাকার নোট আছে — মান এক হলেও নোট দুটো কি এক? `==` দেখে ঠিকানা (Address), আর `.equals()` দেখে ভেতরের লেখা!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম ঠিক। (১) **`String` Immutable** — `s.concat(...)` পুরনো স্ট্রিং বদলায় না, নতুন স্ট্রিং রিটার্ন করে। লুপে বারবার জোড়া লাগাতে হলে **`StringBuilder`** ব্যবহার করতে হয়। (২) লিটারাল `\"LU\"` যায় **String Constant Pool**-এ, কিন্তু `new String(\"LU\")` বানায় নতুন Heap অবজেক্ট। তাই কন্টেন্ট তুলনায় সবসময় `.equals()` ব্যবহার করবে।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain-এর ব্যাখ্যাই যথাযথ। এক লাইনে মনে রাখো — **`==` মাপে ঠিকানা, `.equals()` মাপে মান; আর লুপে স্ট্রিং জোড়া লাগালে সবসময় `StringBuilder`!**"
        }
      ],
      insight: "অবজেক্ট বা String এর ভেতরের মান তুলনা করতে সবসময় `.equals()` ব্যবহার করো; `==` শুধু মেমোরি ঠিকানা (reference) চেক করে।",
      steps: [
        "**String Pool:** লিটারাল (`String a = \"LU\"`) String Constant Pool এ থাকে যাতে একই টেক্সট বারবার মেমোরি না নেয়। কিন্তু `new String(\"LU\")` জোর করে Heap এ নতুন অবজেক্ট বানায়।",
        "**Immutability:** `String` একবার তৈরি হলে বদলায় না। `s.concat(\"66\")` নতুন একটা String রিটার্ন করে, পুরোনো `s` অপরিবর্তিত থাকে।",
        "**StringBuilder বনাম StringBuffer:** দুটোই পরিবর্তনযোগ্য (mutable)। `StringBuilder` দ্রুত (non-synchronized), আর `StringBuffer` thread-safe (synchronized)।",
        "**Wrapper & Autoboxing:** `ArrayList<int>` চলে না, লাগে `ArrayList<Integer>`। `int` থেকে স্বয়ংক্রিয়ভাবে `Integer` হওয়াকে **Autoboxing** আর উল্টোটাকে **Unboxing** বলে।"
      ],
      table: {
        title: "String বনাম StringBuilder বনাম StringBuffer",
        headers: ["ফিচার", "String", "StringBuilder", "StringBuffer"],
        rows: [
          ["পরিবর্তনযোগ্য (Mutable)?", "না (Immutable)", "হ্যাঁ (Mutable)", "হ্যাঁ (Mutable)"],
          ["Thread-Safe?", "হ্যাঁ (Immutable বলে)", "না", "হ্যাঁ (Synchronized)"],
          ["গতি (লুপে যোগ করলে)", "খুব ধীর ($O(n^2)$)", "সবচেয়ে দ্রুত ($O(n)$)", "মাঝারি দ্রুত"],
          ["কখন ব্যবহার করবে", "সাধারণ টেক্সট/কী", "সিঙ্গেল থ্রেডে বেশি এডিট", "মাল্টি-থ্রেডে শেয়ার্ড টেক্সট"]
        ]
      },
      exampleTitle: "হাতে-কলমে ট্রেসিং — String Pool বনাম Heap",
      exampleCode: "String a = \"LU\";\nString b = \"LU\";               // একই String Pool ঠিকানা\nString c = new String(\"LU\");   // Heap এ নতুন অবজেক্ট\n\nSystem.out.println(a == b);      // true  (একই Pool reference)\nSystem.out.println(a == c);      // false (ভিন্ন reference!)\nSystem.out.println(a.equals(c)); // true  (ভেতরের লেখা সমান)",
      mistakes: [
        {
          title: "String তুলনায় `==` ব্যবহার করা",
          wrong: "if (userInput == \"yes\")",
          right: "if (\"yes\".equals(userInput))",
          why: "`==` ঠিকানা দেখে; আর `\"yes\".equals(userInput)` লিখলে `userInput` যদি `null` হয় তবুও `NullPointerException` হয় না।"
        },
        {
          title: "`s.toUpperCase()` লিখে রিটার্ন ভ্যালু সেভ না করা",
          wrong: "String s = \"cse\"; s.toUpperCase(); System.out.println(s);",
          right: "s = s.toUpperCase(); System.out.println(s);",
          why: "`String` Immutable, তাই রিটার্ন মান পুনরায় অ্যাসাইন না করলে `s` ছোট হাতেরই থেকে যায়।"
        }
      ],
      quiz: [
        {
          "q": "`String a = \"LU\"; String b = new String(\"LU\");` — নিচের কোনটি `true` দেবে?",
          "options": [
            "`a == b`",
            "`a.equals(b)`",
            "দুটোই `false`",
            "Compile Error"
          ],
          "answer": 1,
          "explain": "`a` থাকে String Pool-এ আর `b` থাকে নতুন Heap অবজেক্টে — তাই `a == b` হবে `false`, কিন্তু কন্টেন্ট এক হওয়ায় `a.equals(b)` হবে `true`।"
        },
        {
          "q": "লুপের ভেতর ১০০০ বার স্ট্রিং জোড়া লাগাতে কোনটি সবচেয়ে ফাস্ট?",
          "options": [
            "`String` (+ অপারেটর)",
            "`StringBuilder`",
            "`Object`",
            "`Integer`"
          ],
          "answer": 1,
          "explain": "`String` Immutable হওয়ায় প্রতিবার নতুন অবজেক্ট বানায়; `StringBuilder` Mutable হওয়ায় একই বাফারে দ্রুত আপডেট করে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Integer Cache ও StringBuffer)",
        "points": [
          "**Integer Cache (`-128` থেকে `127`):** `Integer x = 100, y = 100;` এর জন্য `x == y` হয় `true` (cached), কিন্তু `200`-এর জন্য হয় `false`! তাই Wrapper-এও `.equals()` নিরাপদ।",
          "**`StringBuilder` vs `StringBuffer`:** `StringBuffer` হলো Thread-Safe (`synchronized`), তাই একটু ধীর; সিঙ্গেল থ্রেডে সবসময় `StringBuilder`।"
        ]
      },
      recap: [
        "`==` = ঠিকানা তুলনা, `.equals()` = মান তুলনা।",
        "লুপের ভেতর স্ট্রিং জোড়া লাগাতে `StringBuilder` ব্যবহার করো।",
        "Autoboxing: `int -> Integer`; Unboxing: `Integer -> int`।"
      ],
      tasks: [
        "`Integer x = 100, y = 100; System.out.println(x == y);` সত্য হয়, কিন্তু `200` দিলে মিথ্যা হয় কেন? (ইঙ্গিত: Integer Cache -128 থেকে 127)",
        "নিচের কোডের আউটপুট কী হবে: `String s = \"Hi\"; s.concat(\" LU\"); System.out.println(s);`"
      ]
    },
    {
      id: "oop_packages_assoc_obj",
      course: "oop",
      match: /package|access|assoc|object class/,
      tag: "Design & Modifiers",
      subtitle: "Access Modifiers আর Aggregation বনাম Composition",
      hook: "একই প্যাকেজ বনাম ভিন্ন প্যাকেজের সাবক্লাসে কোন মেম্বার দেখা যায়? আর ডিপার্টমেন্ট ভেঙে গেলে ইউনিভার্সিটির কী হয়?",
      roadmap: [
        "৪টি Access Modifier এর সম্পূর্ণ দৃশ্যমানতা ছক",
        "Association, Aggregation ও Composition এর পার্থক্য",
        "`Object` ক্লাসের `toString()`, `equals()` ও `hashCode()`",
        "ডিজাইন ও UML প্রশ্নের শর্টকাট"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "লাইব্রেরির কোনায় বসে `protected` আর Composition নিয়ে তর্ক।"
        },
        {
          "speaker": "Shahadat",
          "text": "`protected` মানে শুধু একই প্যাকেজে কাজ করবে — অন্য প্যাকেজে গেলে শেষ! আর Aggregation আর Composition-এর মধ্যে কোনো পার্থক্য নেই, দুটোই `HAS-A`!"
        },
        {
          "speaker": "Rashed",
          "text": "হ্যাঁ, আর আমার `Student` ক্লাসে `System.out.println(s)` লিখলে তো অটোমেটিক সুন্দর করে নাম প্রিন্ট হয়ে যাবে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, `toString()` override না করলে আউটপুটে `Student@6d06d69c`-এর মতো হ্যাশকোড দেখাবে! আর Shahadat, `protected` অন্য প্যাকেজের **Subclass**-এও কাজ করে!"
        },
        {
          "speaker": "Hussain",
          "text": "দুটোই বিষয়টি পরিষ্কার করে দিই: (১) **Access Scope:** `private` (নিজ ক্লাস) < default (নিজ প্যাকেজ) < `protected` (নিজ প্যাকেজ + অন্য প্যাকেজের Subclass) < `public` (সব জায়গা)। (২) **Aggregation (দুর্বল HAS-A):** যেমন `Department` ও `Teacher` — ডিপার্টমেন্ট বন্ধ হলেও টিচার থাকেন। **Composition (শক্ত HAS-A):** যেমন `House` ও `Room` — বাড়ি ভাঙলে রুমও শেষ!"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain খুব সুন্দর উদাহরণ দিয়েছে। এক লাইনে মনে রাখো — **আলাদা বাঁচতে পারলে Aggregation, মালিক মরলে শেষ হলে Composition!**"
        }
      ],
      insight: "অংশটা আলাদাভাবে বাঁচতে পারলে **Aggregation** (weak HAS-A); মূল অবজেক্ট ধ্বংস হলে অংশটাও শেষ হয়ে গেলে **Composition** (strong HAS-A)।",
      steps: [
        "**Package:** সম্পর্কিত ক্লাসগুলোকে ফোল্ডারের মতো গুছিয়ে রাখে এবং একই নামের ক্লাসের সংঘর্ষ (naming collision) ঠেকায়।",
        "**Access Modifiers (কম থেকে বেশি):** `private` -> `default` (package-private) -> `protected` -> `public`।",
        "**`Object` ক্লাস:** Java এর প্রতিটি ক্লাসের আদি পিতা `java.lang.Object`। `System.out.println(obj)` লিখলে স্বয়ংক্রিয়ভাবে `obj.toString()` কল হয়।",
        "**`equals()` ও `hashCode()` চুক্তি:** দুটো অবজেক্ট যদি `.equals()` অনুযায়ী সমান হয়, তবে তাদের `hashCode()` অবশ্যই সমান হতে হবে (বিশেষত `HashMap`/`HashSet` এ)।"
      ],
      table: {
        title: "৪টি Access Modifier এর দৃশ্যমানতা (Visibility Matrix)",
        headers: ["Modifier", "একই ক্লাস", "একই প্যাকেজ", "ভিন্ন প্যাকেজ (Subclass)", "সর্বত্র"],
        rows: [
          ["private", "হ্যাঁ", "না", "না", "না"],
          ["default (কিছু না)", "হ্যাঁ", "হ্যাঁ", "না", "না"],
          ["protected", "হ্যাঁ", "হ্যাঁ", "হ্যাঁ", "না"],
          ["public", "হ্যাঁ", "হ্যাঁ", "হ্যাঁ", "হ্যাঁ"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — `toString()` ও `equals()` ওভাররাইড",
      exampleCode: "class Book {\n    String isbn;\n    Book(String isbn) { this.isbn = isbn; }\n\n    @Override\n    public String toString() { return \"Book[\" + isbn + \"]\"; }\n\n    @Override\n    public boolean equals(Object o) {\n        if (!(o instanceof Book)) return false;\n        return this.isbn.equals(((Book) o).isbn);\n    }\n}",
      mistakes: [
        {
          title: "`protected` আর `default` গুলিয়ে ফেলা",
          wrong: "`protected` শুধু একই প্যাকেজেই দেখা যায়।",
          right: "`protected` একই প্যাকেজ ছাড়াও ভিন্ন প্যাকেজের Subclass এ দেখা যায়।",
          why: "এটাই `default` (package-private) ও `protected` এর মূল পার্থক্য।"
        },
        {
          title: "`toString()` ওভাররাইড না করে অবজেক্ট প্রিন্ট করা",
          wrong: "`System.out.println(book)` লিখলে ভেতরের ডেটা প্রিন্ট হবে ভাবা।",
          right: "ওভাররাইড না করলে `Book@3f99bd52` এর মতো ক্লাস-নাম ও হ্যাশকোড প্রিন্ট হয়।",
          why: "`Object.toString()` এর ডিফল্ট আচরণ হলো `ClassName@HexHashCode` দেখানো।"
        }
      ],
      quiz: [
        {
          "q": "নিচের কোনটি Composition (Strong HAS-A)-এর উদাহরণ?",
          "options": [
            "Library এবং Student",
            "Human Body এবং Heart (শরীর না থাকলে হার্টও বাঁচে না)",
            "Department এবং Teacher",
            "Team এবং Player"
          ],
          "answer": 1,
          "explain": "Composition-এ অংশটি (Heart) পুরোটির (Body) ওপর পুরোপুরি নির্ভরশীল।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Shallow বনাম Deep Cloning ও `hashCode`)",
        "points": [
          "**`equals()` ও `hashCode()` চুক্তি:** দুটো অবজেক্ট `.equals()`-এ সমান হলে তাদের `hashCode()` অবশ্যই সমান হতে হবে — নইলে `HashMap`/`HashSet` ঠিকমতো কাজ করবে না।",
          "**Shallow vs Deep Copy:** `Object.clone()` শুধু প্রিমিটিভ কপি করে কিন্তু ভেতরের অবজেক্টের রেফারেন্স শেয়ার করে (Shallow); আলাদা কপি চাইলে ভেতরের অবজেক্টও `new` করতে হয় (Deep)।"
        ]
      },
      recap: [
        "Visibility ক্রম: `private` < `default` < `protected` < `public`।",
        "Aggregation = স্বাধীন অস্তিত্ব (ফাঁকা ডায়মন্ড); Composition = নির্ভরশীল অস্তিত্ব (ভরাট ডায়মন্ড)।",
        "`equals()` ওভাররাইড করলে `hashCode()` ওভাররাইড করা উত্তম অভ্যাস।"
      ],
      tasks: [
        "`Car` এবং `Engine` এর সম্পর্ক কি Aggregation না Composition? যুক্তি দাও।",
        "একই প্যাকেজের অন্য ক্লাস থেকে `default` মেথড কল করা যাবে কি? ভিন্ন প্যাকেজের Subclass থেকে?"
      ]
    },
    {
      id: "oop_exceptions",
      course: "oop",
      match: /exception|try|catch|throw/,
      tag: "Error Handling",
      subtitle: "প্রোগ্রাম ক্র্যাশ ঠেকানোর নিরাপদ জাল",
      hook: "`throw` আর `throws` এর পার্থক্য কী? আর `finally` ব্লক কি `return` থাকলেও চলে? চলো বুঝে নিই।",
      roadmap: [
        "Checked বনাম Unchecked Exception",
        "`try-catch-finally` চলার সঠিক ক্রম",
        "`throw` বনাম `throws` এর পার্থক্য",
        "Custom Exception বানানোর নিয়ম"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ল্যাবে কোড ক্র্যাশ করে লাল টেক্সট ভরে গেছে, সবাই গোল হয়ে দাঁড়িয়েছে।"
        },
        {
          "speaker": "Shahadat",
          "text": "`try`-এর ভেতর `return` থাকলে `finally` আর চলে না! আর `throw` আর `throws` তো বানানের পার্থক্য মাত্র — যেখানে খুশি যেটা ব্যবহার করলেই হয়!"
        },
        {
          "speaker": "Rashed",
          "text": "আমি তো `catch (Exception e)` সবার ওপরে লিখেছি আর নিচে `catch (ArithmeticException e)` দিয়েছি — এখন কম্পাইলার রাগ করছে কেন?"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, বড় জাল (`Exception`) ওপরে বিছিয়ে দিলে নিচের ছোট জাল (`ArithmeticException`) কখনোই কোনো Exception ধরতে পারবে না — ওটা Unreachable Code! আর Shahadat, `try`-এ `return` থাকলেও `finally` চলে!"
        },
        {
          "speaker": "Hussain",
          "text": "সহজে ৩টি নিয়ম মনে রাখো: (১) **Specific catch আগে, General (`Exception`) সবার শেষে।** (২) **`throw`** দিয়ে মেথডের ভেতর নিজে একটা Exception ছোড়া হয় (`throw new AgeException()`), আর **`throws`** মেথডের সিগনেচারে লিখে সতর্ক করা হয়। (৩) **`finally`** ব্লক Exception হোক বা না হোক (এমনকি `return` থাকলেও) সবসময় চলে — শুধু `System.exit(0)` না থাকলে।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain-এর ব্যাখ্যাই সঠিক। এক লাইনে মনে রাখো — **ছোট Catch ওপরে, বড় Catch নিচে; `throw` ছুড়ে মারে, `throws` আগে সতর্ক করে, আর `finally` সবসময় চলে!**"
        }
      ],
      insight: "Exception Handling প্রোগ্রামকে হঠাৎ ক্র্যাশ হওয়া থেকে বাঁচায় এবং `finally` রিসোর্স (ফাইল/কানেকশন) বন্ধ হওয়া নিশ্চিত করে।",
      steps: [
        "**Checked Exception (Compile-time):** কম্পাইলার বাধ্য করে হ্যান্ডেল করতে (`try-catch` বা `throws`), যেমন `IOException`, `SQLException`।",
        "**Unchecked Exception (Runtime):** `RuntimeException` এর সাবক্লাস — যেমন `ArithmeticException`, `NullPointerException`, `ArrayIndexOutOfBoundsException`।",
        "**একাধিক `catch` ব্লকের নিয়ম:** সবসময় নির্দিষ্ট (Subclass) এক্সেপশন আগে এবং সাধারণ (`Exception`) শেষে লিখতে হবে; নইলে Compile Error হবে।",
        "**`throw` বনাম `throws`:** `throw` মেথডের ভেতর থেকে একটা এক্সেপশন অবজেক্ট ছুঁড়ে মারে; `throws` মেথডের হেডারে সতর্কতা ঘোষণা করে।"
      ],
      table: {
        title: "`throw` বনাম `throws`",
        headers: ["বিষয়", "throw", "throws"],
        rows: [
          ["অবস্থান", "মেথডের বডির ভেতরে", "মেথডের সিগনেচারে (হেডারে)"],
          ["কাজ", "সরাসরি একটি Exception অবজেক্ট ছোঁড়ে", "কলারকে সতর্ক করে যে এই মেথড Exception ছুঁড়তে পারে"],
          ["সংখ্যা", "একবারে শুধু ১টি অবজেক্ট", "কমা দিয়ে একাধিক ক্লাস লেখা যায় (`IOException, SQLException`)"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — Custom Exception ও `try-catch-finally`",
      exampleCode: "class LowBalanceException extends Exception {\n    LowBalanceException(String msg) { super(msg); }\n}\n\nstatic void withdraw(int bal, int amt) throws LowBalanceException {\n    if (amt > bal) throw new LowBalanceException(\"টাকা কম আছে!\");\n    System.out.println(\"সফল উত্তোলন: \" + amt);\n}\n// কল করার সময়:\ntry {\n    withdraw(500, 800);\n} catch (LowBalanceException e) {\n    System.out.println(e.getMessage());\n} finally {\n    System.out.println(\"সেশন বন্ধ হলো।\");\n}",
      mistakes: [
        {
          title: "`catch (Exception e)` সবার উপরে লিখে ফেলা",
          wrong: "catch (Exception e) { ... } catch (ArithmeticException e) { ... }",
          right: "catch (ArithmeticException e) { ... } catch (Exception e) { ... }",
          why: "`Exception` হলো সবার প্যারেন্ট; এটা উপরে থাকলে নিচের `ArithmeticException` কখনোই পৌঁছাবে না (Unreachable code error)।"
        },
        {
          title: "`finally` কখনো চলে না ভাবা যখন `return` থাকে",
          wrong: "`try` ব্লকে `return 1;` থাকলে `finally` স্কিপ হয়।",
          right: "`try` এ `return` থাকলেও `finally` চলে (শুধু `System.exit(0)` করলে চলে না)।",
          why: "JVM মেথড থেকে বের হওয়ার ঠিক আগে `finally` চালানো নিশ্চিত করে।"
        }
      ],
      quiz: [
        {
          "q": "`try` ব্লকের ভেতর `return 10;` থাকলে `finally` ব্লক কি এক্সিকিউট হবে?",
          "options": [
            "না, `return` দেখলেই মেথড বের হয়ে যাবে",
            "হ্যাঁ, রিটার্ন করার আগেই `finally` অবশ্যই চলবে",
            "শুধু Exception এলে চলবে",
            "Compile Error হবে"
          ],
          "answer": 1,
          "explain": "JVM মেথড থেকে বের হওয়ার আগে `finally` ব্লক নিশ্চিতভাবে চালায় (একমাত্র ব্যতিক্রম `System.exit(0)` বা JVM ক্র্যাশ)।"
        },
        {
          "q": "Checked Exception (যেমন `IOException`) কখন চেক হয়?",
          "options": [
            "Runtime-এ",
            "Compile-time-এ",
            "শুধু `finally`-তে",
            "কখনোই চেক হয় না"
          ],
          "answer": 1,
          "explain": "Checked Exception কম্পাইল টাইমেই `try-catch` বা `throws` দিয়ে হ্যান্ডেল করতে বাধ্য করে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Try-with-Resources ও Custom Exception)",
        "points": [
          "**Try-with-Resources (Java 7+):** `try (Scanner sc = new Scanner(file)) { ... }` লিখলে `finally`-তে আলাদা করে `sc.close()` লিখতে হয় না — `AutoCloseable` অটো ক্লোজ করে।",
          "**Custom Exception:** Checked বানাতে `extends Exception`, আর Unchecked বানাতে `extends RuntimeException`।"
        ]
      },
      recap: [
        "Checked = Compile-time (`IOException`); Unchecked = Runtime (`NullPointerException`)।",
        "অর্ডার: Specific `catch` আগে -> General `Exception` পরে -> `finally` শেষে।",
        "`throw` ছোঁড়ে (ভেতরে), `throws` ঘোষণা করে (হেডারে)।"
      ],
      tasks: [
        "`try` ব্লকে `int a = 5 / 0;` থাকলে `catch` এবং `finally` কোন ক্রমে প্রিন্ট করবে?",
        "নিজে একটি `InvalidAgeException` বানাও যা বয়স ১৮ এর কম হলে throw করবে।"
      ]
    },
    {
      id: "oop_generics_collections",
      course: "oop",
      match: /generic|collection|list|map|set/,
      tag: "Collections & Generics",
      subtitle: "ArrayList, HashSet আর HashMap — কোনটা কখন?",
      hook: "ডুপ্লিকেট বাদ দেবে কীভাবে? আর ID দিয়ে $O(1)$ সময়ে স্টুডেন্ট খুঁজবে কীভাবে? Hussain-Abdullah-র টিকিট কাউন্টার গল্পে শিখো।",
      roadmap: [
        "Generics (`<T>`) কেন টাইপ-সেফটি দেয়",
        "`ArrayList` বনাম `HashSet` বনাম `HashMap`",
        "গুরুত্বপূর্ণ টাইম কমপ্লেক্সিটি তুলনা",
        "কখন কোন কালেকশন বেছে নেবে"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ফাইনাল প্রিপারেশনের সময় Collection Framework নিয়ে মাথা গরম।"
        },
        {
          "speaker": "Shahadat",
          "text": "`ArrayList<int>` লিখে দিলেই ফাস্ট লিস্ট হয়ে যাবে! আর `HashSet`-এ যে অর্ডারে ডেটা ঢোকাবে, ঠিক সেই অর্ডারেই বের হবে!"
        },
        {
          "speaker": "Rashed",
          "text": "আর `HashMap`-এ একই Key দুইবার `put` করলে নিশ্চয়ই দুটো ভ্যালু পাশাপাশি সেভ হয়ে থাকবে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, একই রোল নম্বরের বিপরীতে নতুন নাম বসালে আগের নামটা মুছে নতুনটা বসে — `HashMap`-এও একই Key দিলে পুরনো ভ্যালু **overwrite** হয়! আর Shahadat, Generics-এ `int` (primitive) চলে না, `Integer` (Wrapper) লাগে!"
        },
        {
          "speaker": "Hussain",
          "text": "তিনটির কাজ পরিষ্কারভাবে মনে রাখো: (১) **`ArrayList`:** ডুপ্লিকেট রাখে, ইনডেক্স/অর্ডার বজায় রাখে। (২) **`HashSet`:** কোনো ডুপ্লিকেট রাখে না, অর্ডারের গ্যারান্টি নেই। (৩) **`HashMap<K, V>`:** Key-Value জোড়া, Key ইউনিক (একই Key দিলে ভ্যালু আপডেট হয়)। আর Generics-এ সবসময় Wrapper Class (`Integer`, `Double`) দিতে হয়।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain-এর ব্যাখ্যাই সঠিক। এক লাইনে মনে রাখো — **অর্ডার+ডুপ্লিকেট হলে `ArrayList`, ইউনিক চাইলে `HashSet`, আর Key-Value খোঁজায় `HashMap`!**"
        }
      ],
      insight: "ক্রম ও ডুপ্লিকেট লাগলে `ArrayList`, ইউনিক আইটেম লাগলে `HashSet`, আর Key-Value ফাস্ট লুকআপ লাগলে `HashMap`।",
      steps: [
        "**Generics (`<T>`):** কম্পাইল সময়েই টাইপ চেক করে নেয়। `ArrayList<Integer>` এ ভুল করে `String` ঢোকাতে গেলে কম্পাইলার সাথে সাথে ধরে ফেলে (ClassCastException এড়ানো যায়)।",
        "**`ArrayList`:** ডাইনামিক অ্যারে। ইনডেক্স দিয়ে পড়া $O(1)$, শেষে যোগ করা amortized $O(1)$, মাঝখানে ঢোকানো/মোছা $O(n)$।",
        "**`HashSet`:** ইউনিক অংশ রাখে, কোনো নির্দিষ্ট ক্রম রাখে না। যোগ করা ও খোঁজা গড়ে $O(1)$।",
        "**`HashMap`:** `Key -> Value` জোড়া রাখে। Key ইউনিক হতে হয় (একই Key আবার `put` করলে পুরোনো Value বদলে যায়)।"
      ],
      table: {
        title: "ArrayList বনাম HashSet বনাম HashMap",
        headers: ["কালেকশন", "ডুপ্লিকেট অনুমোদিত?", "ক্রম বজায় রাখে?", "খোঁজার সময় (গড়ে)"],
        rows: [
          ["ArrayList<E>", "হ্যাঁ", "হ্যাঁ (Insertion order)", "$O(n)$ (ইনডেক্স দিয়ে $O(1)$)"],
          ["HashSet<E>", "না (সব ইউনিক)", "না", "$O(1)$"],
          ["HashMap<K,V>", "Key না, Value হ্যাঁ", "না", "$O(1)$ (Key দিয়ে)"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — HashMap দিয়ে স্টুডেন্ট ডিরেক্টরি",
      exampleCode: "Map<Integer, String> students = new HashMap<>();\nstudents.put(101, \"Hussain\");\nstudents.put(102, \"Abdullah\");\nstudents.put(103, \"Rashed\");\nstudents.put(102, \"Abdullah Al Mamun\"); // 102 এর মান আপডেট হবে\n\nSystem.out.println(students.get(102));  // Abdullah Al Mamun\nSystem.out.println(students.size());    // 3 (ডুপ্লিকেট Key হয়নি)",
      mistakes: [
        {
          title: "Generics এ primitive টাইপ দেওয়া",
          wrong: "ArrayList<int> list = new ArrayList<>();",
          right: "ArrayList<Integer> list = new ArrayList<>();",
          why: "Java Generics শুধু Object টাইপ (Wrapper class) নেয়, `int`, `double` এর মতো primitive নয়।"
        },
        {
          title: "for-each লুপ চলাকালে সরাসরি লিস্ট থেকে রিমুভ করা",
          wrong: "for (String s : list) { if (s.equals(\"x\")) list.remove(s); }",
          right: "`Iterator.remove()` অথবা `list.removeIf(s -> s.equals(\"x\"))` ব্যবহার করো।",
          why: "লুপের ভেতর সরাসরি লিস্ট বদলালে `ConcurrentModificationException` আসে।"
        }
      ],
      quiz: [
        {
          "q": "একটি `HashSet`-এ `\"LU\"`, `\"CSE\"`, `\"LU\"` অ্যাড করলে `set.size()` কত হবে?",
          "options": [
            "3",
            "2",
            "1",
            "Exception আসবে"
          ],
          "answer": 1,
          "explain": "`HashSet` ডুপ্লিকেট এলিমেন্ট রাখে না, তাই দ্বিতীয় `\"LU\"` বাদ পড়ে সাইজ হবে `2`।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Type Erasure ও Wildcards)",
        "points": [
          "**Type Erasure:** কম্পাইল হয়ে Bytecode-এ যাওয়ার পর Java Generics-এর `<String>` তথ্য মুছে `Object` হয়ে যায় — তাই রানটাইমে `new T()` করা যায় না।",
          "**Wildcards:** `? extends Number` (পড়ার জন্য — Producer), `? super Integer` (লেখার জন্য — Consumer) — একে PECS রুল বলে।"
        ]
      },
      recap: [
        "Generics `<T>` = Compile-time type safety (primitive নিষিদ্ধ, Wrapper লাগবে)।",
        "`ArrayList` = ordered + duplicates; `HashSet` = unique; `HashMap` = unique Key -> Value।",
        "লুপে মুছতে হলে `removeIf` বা `Iterator` ব্যবহার করো।"
      ],
      tasks: [
        "একটা প্যারাগ্রাফে কোন শব্দ কতবার আছে তা গুনতে কোন Collection সবচেয়ে উপযোগী এবং তার Key-Value টাইপ কী হবে?",
        "`HashMap` এ একই Key দিয়ে দুইবার `put()` করলে কী ঘটে?"
      ]
    },
    {
      id: "oop_threads",
      course: "oop",
      match: /thread|concurren|sync|multithread/,
      tag: "Concurrency",
      subtitle: "`start()` বনাম `run()` আর Race Condition",
      hook: "দুটো থ্রেড একসাথে একই অ্যাকাউন্ট থেকে টাকা তুলতে গেলে কী বিপর্যয় ঘটে? আর `t.run()` কল করলে নতুন থ্রেড তৈরি হয় না কেন?",
      roadmap: [
        "Thread তৈরির ২টি উপায় (`extends Thread` বনাম `implements Runnable`)",
        "`t.start()` এবং `t.run()` এর বিশাল পার্থক্য",
        "Thread Lifecycle এর ৬টি ধাপ",
        "Race Condition ও `synchronized` তালা"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ল্যাবে মাল্টিথ্রেডিং রান করতে গিয়ে Rashed-এর দুটো থ্রেড একটার পর একটা চলছে!"
        },
        {
          "speaker": "Shahadat",
          "text": "`t.start()` আর `t.run()` তো একই! `t.run()` কল করলেই তো নতুন থ্রেড চালু হয়ে প্যারালাল চলবে!"
        },
        {
          "speaker": "Rashed",
          "text": "আমি তো `t.run()` দিলাম, কিন্তু প্যারালাল হচ্ছে না কেন? আর দুটো থ্রেড একসাথে `count++` করলে তো ঠিকঠাক ২০০০-ই হওয়ার কথা!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, `t.run()` কল করা মানে সাধারণ মেথড কল করা — কোনো নতুন থ্রেডই জন্মায়নি! আর দুজন মিলে একই খাতায় একসাথে নম্বর যোগ করলে যে গণ্ডগোল হয়, ওটাকেই বলে **Race Condition**!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম! (১) নতুন থ্রেড চালু করতে সবসময় **`t.start()`** কল করতে হবে — JVM নিজেই নতুন Call Stack বানিয়ে ভেতর থেকে `run()` চালাবে। (২) শেয়ার্ড ডেটায় Race Condition ঠেকাতে মেথড বা ব্লকে **`synchronized`** তালা দিতে হয়। (৩) দুটো থ্রেড একে অপরের লকের জন্য অপেক্ষা করে আটকে গেলে তাকে বলে **Deadlock**।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain-এর ব্যাখ্যাই সঠিক। এক লাইনে মনে রাখো — **নতুন থ্রেড মানেই `start()`, সাধারণ মেথড মানেই `run()`, আর শেয়ার্ড ডেটায় তালা হলো `synchronized`!**"
        }
      ],
      insight: "`t.start()` নতুন কল-স্ট্যাক বানিয়ে আলাদা থ্রেড চালু করে; আর `synchronized` একই সময়ে শুধু একটি থ্রেডকে ক্রিটিক্যাল সেকশনে ঢুকতে দেয়।",
      steps: [
        "**`Runnable` কেন ভালো:** Java তে একটি ক্লাস মাত্র একটি ক্লাস `extends` করতে পারে। তাই `implements Runnable` করলে ক্লাসটি অন্য কোনো ক্লাসকেও `extends` করতে পারে।",
        "**`start()` বনাম `run()`:** `t.start()` JVM কে বলে নতুন থ্রেড বানিয়ে তার ভেতর `run()` চালাতে। সরাসরি `t.run()` কল করলে কোনো নতুন থ্রেড হয় না, `main` থ্রেডেই সাধারণ মেথডের মতো চলে।",
        "**Thread Lifecycle:** `NEW` -> `RUNNABLE` -> `RUNNING` -> (`BLOCKED` / `WAITING` / `TIMED_WAITING`) -> `TERMINATED`।",
        "**`join()` এবং `synchronized`:** `t.join()` বর্তমান থ্রেডকে `t` শেষ না হওয়া পর্যন্ত অপেক্ষা করায়; `synchronized` রেস কন্ডিশন ঠেকায়।"
      ],
      table: {
        title: "`t.start()` বনাম `t.run()`",
        headers: ["বিষয়", "t.start()", "t.run()"],
        rows: [
          ["নতুন থ্রেড তৈরি হয়?", "হ্যাঁ (আলাদা Call Stack)", "না (বর্তমান থ্রেডেই চলে)"],
          ["সমান্তরাল (Concurrent) কাজ", "সম্ভব", "সম্ভব নয় (Sequential)"],
          ["দুইবার কল করলে", "`IllegalThreadStateException` হয়", "সাধারণ মেথডের মতো দুইবারই চলে"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — Thread-Safe Counter",
      exampleCode: "class SafeCounter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public int get() { return count; }\n}\n// main()-এর ভেতর দুটি থ্রেড চালু করা:\nSafeCounter c = new SafeCounter();\nThread t1 = new Thread(() -> { for (int i = 0; i < 1000; i++) c.increment(); });\nThread t2 = new Thread(() -> { for (int i = 0; i < 1000; i++) c.increment(); });\nt1.start(); t2.start(); // দুটি নতুন থ্রেড একসাথে শুরু\nt1.join();  t2.join();  // দুটি শেষ হওয়া পর্যন্ত অপেক্ষা\nSystem.out.println(\"Final count: \" + c.get()); // Output: Final count: 2000",
      mistakes: [
        {
          title: "নতুন থ্রেড চালাতে `t.run()` লিখে ফেলা",
          wrong: "Thread t = new MyThread(); t.run();",
          right: "Thread t = new MyThread(); t.start();",
          why: "`run()` সরাসরি ডাকলে কোনো মাল্টিথ্রেডিং হয় না।"
        },
        {
          title: "একই থ্রেড অবজেক্টে দুবার `start()` কল করা",
          wrong: "t.start(); t.start();",
          right: "আবার চালাতে হলে নতুন `Thread` অবজেক্ট বানাতে হবে।",
          why: "একটি থ্রেড একবার `TERMINATED` হলে তা পুনরায় চালু করা যায় না।"
        }
      ],
      quiz: [
        {
          "q": "একই থ্রেড অবজেক্টে `t.start()` দুইবার কল করলে কী হবে?",
          "options": [
            "থ্রেডটা দুইবার চলবে",
            "`IllegalThreadStateException` আসবে",
            "কিছুই হবে না",
            "Compile Error হবে"
          ],
          "answer": 1,
          "explain": "একটি থ্রেড একবার `start()` হয়ে গেলে আবার `start()` করা যায় না — রানটাইমে `IllegalThreadStateException` আসে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (`Runnable` বনাম `Thread` ও `ExecutorService`)",
        "points": [
          "**কেন `implements Runnable` ভালো?** Java-তে একটা ক্লাস শুধু একটাই ক্লাস `extends` করতে পারে; `Runnable` ব্যবহার করলে অন্য ক্লাসও `extends` করা যায়।",
          "**Thread Pool (`ExecutorService`):** বারবার নতুন থ্রেড না বানিয়ে ফিক্সড পুল রিইউজ করলে মেমোরি ও CPU বাঁচে।"
        ]
      },
      recap: [
        "সবসময় `implements Runnable` অগ্রাধিকার দাও এবং `t.start()` কল করো।",
        "`synchronized` দিয়ে Race Condition ঠেকাও, `join()` দিয়ে শেষ হওয়ার অপেক্ষা করো।",
        "Lifecycle: NEW -> RUNNABLE -> BLOCKED/WAITING -> TERMINATED।"
      ],
      tasks: [
        "দুটো থ্রেড যদি `synchronized` ছাড়া একই `count++` ১০০০ বার করে, ফলাফল ২০০০ এর কম আসতে পারে কেন?",
        "`sleep(1000)` এবং `wait()` এর মধ্যে মনিটর লক (lock) নিয়ে মূল পার্থক্য কী?"
      ]
    },
    {
      id: "oop_file_gui_lambda",
      course: "oop",
      match: /\b(file|io|gui|swing|lambda|stream|jdbc)\b|i\/o/,
      tag: "I/O, GUI & Modern Java",
      subtitle: "File I/O, Lambda Expression আর Swing ইভেন্ট",
      hook: "৫ লাইনের Anonymous Class কীভাবে ১ লাইনের Lambda হয়ে গেল? আর `try-with-resources` কেন ফাইলের জন্য বাধ্যতামূলক?",
      roadmap: [
        "Byte Stream বনাম Character Stream",
        "`try-with-resources` দিয়ে অটো-ক্লোজ ফাইল হ্যান্ডলিং",
        "Functional Interface ও Lambda Expression (`->`)",
        "Java Swing এ Event-Driven Programming"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ফাইনাল প্রজেক্টের রাতে Swing বাটন আর FileWriter নিয়ে হুলুস্থুল।"
        },
        {
          "speaker": "Shahadat",
          "text": "`new FileWriter(\"a.txt\")` লিখলেই আগের লেখার নিচে নতুন লেখা অটো যোগ হয়ে যাবে! আর Lambda Expression যেকোনো ক্লাসের জন্যই লেখা যায়!"
        },
        {
          "speaker": "Rashed",
          "text": "আমার `a.txt` ফাইলের আগের সব ডেটা মুছে গেল কেন?! আর বাটনে ক্লিক করলে কিছু হচ্ছে না!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, দ্বিতীয় প্যারামিটার `true` না দেওয়ায় তোমার ফাইলটি ওভাররাইট হয়ে আগের সব লেখা মুছে গেছে! append করতে `new FileWriter(\"a.txt\", true)` লাগে!"
        },
        {
          "speaker": "Hussain",
          "text": "চিন্তার কিছু নেই, তিনটি সহজ নিয়ম মনে রাখো: (১) **File Append:** `new FileWriter(\"a.txt\", true)` এবং শেষে `close()` (বা try-with-resources)। (২) **Lambda `(x) -> ...`** শুধু **Functional Interface** (যে ইন্টারফেসে ঠিক ১টি abstract মেথড থাকে, যেমন `ActionListener`, `Runnable`)-এ কাজ করে। (৩) **Swing Event:** বাটনে `btn.addActionListener(e -> ...)` জুড়ে দিলেই ক্লিকে কাজ করবে।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain খুব সুন্দরভাবে গুছিয়ে বলেছে। এক লাইনে মনে রাখো — **Append চাইলে `true`, Lambda মানেই ঠিক ১টি abstract মেথড (Functional Interface), আর বাটনের কান হলো `ActionListener`!**"
        }
      ],
      insight: "মাত্র একটা abstract মেথড থাকা Interface (Functional Interface) এ Lambda `(params) -> body` লিখে কোড ছোট ও পরিষ্কার করা যায়।",
      steps: [
        "**Byte বনাম Character Stream:** ছবি/অডিও/ভিডিওর মতো বাইনারি ডেটার জন্য `FileInputStream`/`FileOutputStream`; টেক্সট ফাইলের জন্য `FileReader`/`BufferedReader` ও `FileWriter`।",
        "**`try-with-resources`:** `try (BufferedReader br = ...)` লিখলে ব্লক শেষে Error হলেও ফাইল স্বয়ংক্রিয়ভাবে `close()` হয়ে যায় — কোনো রিসোর্স লিক হয় না।",
        "**Lambda Expression:** `(a, b) -> a + b`। এটি শুধু Functional Interface (যেমন `Runnable`, `Comparator`, `ActionListener`) এর সাথে কাজ করে।",
        "**Swing GUI:** `JFrame` (উইন্ডো) এর ভেতর `JPanel`, `JButton`, `JTextField` সাজানো হয় Layout Manager (`FlowLayout`, `BorderLayout`, `GridLayout`) দিয়ে।"
      ],
      table: {
        title: "Java I/O Stream নির্বাচন গাইড",
        headers: ["কাজের ধরন", "পড়ার ক্লাস (Read)", "লেখার ক্লাস (Write)"],
        rows: [
          ["টেক্সট ফাইল (লাইন বাই লাইন)", "`BufferedReader` + `FileReader`", "`BufferedWriter` + `FileWriter`"],
          ["বাইনারি ফাইল (ছবি/PDF)", "`FileInputStream`", "`FileOutputStream`"],
          ["অবজেক্ট সেভ (Serialization)", "`ObjectInputStream`", "`ObjectOutputStream`"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — Try-with-Resources + Lambda",
      exampleCode: "// ১. নিরাপদ ফাইল পড়া (স্বয়ংক্রিয় close হবে)\ntry (BufferedReader br = new BufferedReader(new FileReader(\"notes.txt\"))) {\n    String line;\n    while ((line = br.readLine()) != null) {\n        System.out.println(line);\n    }\n} catch (IOException e) { e.printStackTrace(); }\n\n// ২. Lambda দিয়ে বাটন ক্লিক\nJButton btn = new JButton(\"Save\");\nbtn.addActionListener(e -> System.out.println(\"Saved!\"));",
      mistakes: [
        {
          title: "ফাইল খোলার পর close() না করা",
          wrong: "FileWriter fw = new FileWriter(\"a.txt\"); fw.write(\"Hi\"); // close নেই!",
          right: "`try (FileWriter fw = new FileWriter(\"a.txt\")) { fw.write(\"Hi\"); }` ব্যবহার করো।",
          why: "close না করলে বাফারের লেখা ডিস্কে ফ্লাশ নাও হতে পারে এবং ফাইল লক হয়ে থাকে।"
        },
        {
          title: "একাধিক abstract মেথড থাকা Interface এ Lambda দেওয়া",
          wrong: "২টি abstract মেথড থাকা Interface এ `() -> ...` লেখা।",
          right: "Lambda শুধু ১টি abstract মেথড (Functional Interface) এর জন্য কাজ করে।",
          why: "কম্পাইলার বুঝতে পারে না Lambda কোন মেথডটিকে বাস্তবায়ন করছে।"
        }
      ],
      quiz: [
        {
          "q": "Lambda Expression ব্যবহার করতে ইন্টারফেসে কয়টি abstract মেথড থাকতে হবে?",
          "options": [
            "যত খুশি",
            "ঠিক ১টি (Functional Interface)",
            "কমপক্ষে ২টি",
            "০টি"
          ],
          "answer": 1,
          "explain": "Functional Interface-এ ঠিক ১টি abstract মেথড থাকে বলেই কম্পাইলার Lambda-কে ওই মেথডের সাথে ম্যাপ করতে পারে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Serialization ও Stream API)",
        "points": [
          "**`transient` কীওয়ার্ড:** `Serializable` অবজেক্ট ফাইলে সেভ করার সময় পাসওয়ার্ড বা গোপন ফিল্ড বাদ দিতে `transient` ব্যবহার হয়।",
          "**Stream API:** `list.stream().filter(...).map(...).toList()` দিয়ে লুপ ছাড়াই ক্লিন ডেটা প্রসেসিং করা যায়।"
        ]
      },
      recap: [
        "টেক্সট ফাইলে `BufferedReader`/`FileWriter`, বাইনারিতে `FileInputStream`/`FileOutputStream`।",
        "সবসময় `try-with-resources` দিয়ে ফাইল খোলো।",
        "Functional Interface (১টি abstract মেথড) = Lambda ব্যবহারের শর্ত।"
      ],
      tasks: [
        "`new FileWriter(\"log.txt\", true)` এখানে দ্বিতীয় প্যারামিটার `true` না দিলে আগের লেখার কী হবে?",
        "`Comparator<Integer>` দিয়ে দুটি সংখ্যা বড় থেকে ছোট সাজানোর একটি ১-লাইনের Lambda লেখো।"
      ]
    },

    // ==================== 02 - OOP LAB (CSE-3112) ====================
    {
      id: "ooplab_mid",
      course: "oopLab",
      match: /exp-1|exp-2|exp-3|exp-4|exp-5|basic|class|inherit|poly|abstract|lab-1|lab-2|lab-3|lab-4|lab-5/,
      tag: "OOP Lab (Mid)",
      subtitle: "Scanner ফাঁদ আর ল্যাব কোডিং চিটশিট",
      hook: "ল্যাব টেস্টে `sc.nextInt()` এর পর `sc.nextLine()` কেন স্কিপ হয়ে যায়? সাদাতের ল্যাব বিপর্যয় থেকে বাঁচতে জেনে নাও।",
      roadmap: [
        "`Scanner` এর newline বাফার বাগ ও তার ১-লাইনের সমাধান",
        "Class, Constructor, Encapsulation ল্যাব প্যাটার্ন",
        "Parent অ্যারে দিয়ে Polymorphism ডেমো",
        "ল্যাব টেস্ট ও ভাইভার সাধারণ ভুল"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "মিড ল্যাব পরীক্ষার ১০ মিনিট আগে Rashed-এর `Scanner` ইনপুট স্কিপ হয়ে যাচ্ছে!"
        },
        {
          "speaker": "Shahadat",
          "text": "এটা কিবোর্ডের সমস্যা নয় কি? `sc.nextInt()`-এর পর `sc.nextLine()` দিলে তো নাম নেওয়ারই কথা — ওখানে আবার এক্সট্রা `sc.nextLine()` দেওয়ার কী দরকার?"
        },
        {
          "speaker": "Rashed",
          "text": "আমি আইডি দিলাম `101` আর Enter চাপলাম—নাম নেওয়ার আগেই প্রোগ্রাম শেষ হয়ে গেল! ল্যাবে এমন হলে তো নম্বর কাটা যাবে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Shahadat, এটি কিবোর্ডের নয়, ইনপুট বাফারের সমস্যা! `nextInt()` শুধু `101` পড়ে, কিন্তু Enter (`\\n`) বাফারে রেখে যায়—পরের `nextLine()` সেই খালি নিউলাইনটি পড়ে নিয়েই শেষ হয়ে যায়!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম সঠিক! `sc.nextInt()` বা `sc.nextDouble()`-এর পর যখনই `sc.nextLine()` নেবে, মাঝখানে একটি খালি **`sc.nextLine();`** দিয়ে বাফার পরিষ্কার করে নেবে। আর ল্যাবে অবজেক্টের অ্যারে (`Student[] arr = new Student[3];`) বানালে প্রতিটি ইনডেক্সে আলাদা করে `arr[i] = new Student();` লিখতে ভুলবে না — নইলে `NullPointerException`!"
        },
        {
          "speaker": "Jalal Sir",
          "text": "ল্যাবে এই দুটো ভুলেই সবচেয়ে বেশি সময় নষ্ট হয়। সুতরাং এক লাইনে মনে রাখো — **`nextInt()`-এর পর `nextLine()` বাফার ক্লিন, আর অবজেক্ট অ্যারেতে প্রতি ঘরে `new`!**"
        }
      ],
      insight: "`nextInt()`/`nextDouble()` এর পর কখনো `nextLine()` নিলে মাঝখানে একটি অতিরিক্ত `sc.nextLine();` দিয়ে newline পরিষ্কার করতে হয়।",
      steps: [
        "**ফাইলের নাম:** যে ক্লাসে `public class` থাকবে, `.java` ফাইলের নাম হুবহু (case-sensitive) সেই নামে হতে হবে।",
        "**Safe Scanner Pattern:** সংখ্যা পড়ার পর স্ট্রিং পড়তে হলে মাঝখানে `sc.nextLine();` দাও।",
        "**Polymorphism ল্যাব প্যাটার্ন:** `Shape[] list = { new Circle(3), new Rect(4, 5) };` বানিয়ে লুপ চালিয়ে `s.area()` কল করো।",
        "**`@Override` ব্যবহার:** ল্যাবে মেথড ওভাররাইড করার সময় সবসময় `@Override` লিখবে, বানান ভুল হলে IDE সাথে সাথে ধরিয়ে দেবে।"
      ],
      table: {
        title: "Scanner মেথড গাইড (ল্যাব টেস্টের জন্য)",
        headers: ["মেথড", "কী পড়ে", "সতর্কতা"],
        rows: [
          ["`sc.nextInt()`", "একটি পূর্ণসংখ্যা", "Enter (`\\n`) বাফারে রেখে দেয়"],
          ["`sc.next()`", "স্পেস পর্যন্ত একটি শব্দ", "পুরো নাম (যেমন 'Md Rashed') পড়তে পারে না"],
          ["`sc.nextLine()`", "স্পেসসহ পুরো লাইন", "`nextInt()` এর পর দিলে আগে একটি `sc.nextLine()` লাগবে"]
        ]
      },
      exampleTitle: "ল্যাব প্যাটার্ন — নিরাপদ Scanner ইনপুট",
      exampleCode: "Scanner sc = new Scanner(System.in);\nSystem.out.print(\"ID: \");\nint id = sc.nextInt();\nsc.nextLine(); // অবশিষ্ট newline পরিষ্কার করা হলো!\nSystem.out.print(\"Full Name: \");\nString name = sc.nextLine();\nSystem.out.println(id + \" - \" + name);",
      mistakes: [
        {
          title: "ফাইলের নাম আর public class এর নাম না মেলানো",
          wrong: "ফাইলের নাম `lab1.java`, ভেতরে `public class Student`।",
          right: "ফাইলের নাম অবশ্যই `Student.java` হতে হবে।",
          why: "Java কম্পাইলার `public class` এর নাম ও ফাইলের নাম হুবহু মিল না পেলে কম্পাইল করে না।"
        },
        {
          title: "স্পেসওয়ালা নামের জন্য `sc.next()` দেওয়া",
          wrong: "String fullName = sc.next(); // 'Abdullah' পড়ে থেমে যাবে",
          right: "String fullName = sc.nextLine();",
          why: "`next()` প্রথম স্পেস দেখলেই পড়া বন্ধ করে দেয়।"
        }
      ],
      quiz: [
        {
          "q": "`Student[] s = new Student[5]; s[0].name = \"Rafi\";` — এই কোড রান করলে কী হবে?",
          "options": [
            "ঠিকঠাক রান হবে",
            "`NullPointerException` আসবে",
            "Compile Error হবে",
            "`ArrayIndexOutOfBoundsException` আসবে"
          ],
          "answer": 1,
          "explain": "`new Student[5]` শুধু ৫টি খালি রেফারেন্স বক্স বানায় (`null`), কোনো `Student` অবজেক্ট বানায় না। আগে `s[0] = new Student();` লিখতে হবে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Lab Viva Rapid-Fire)",
        "points": [
          "**`next()` বনাম `nextLine()`:** `next()` স্পেস দেখলেই থেমে যায় (শুধু ১ শব্দ নেয়), আর `nextLine()` পুরো লাইন নেয়।",
          "**Fast I/O টিপস:** কনটেস্ট বা বড় ইনপুটে `Scanner`-এর বদলে `BufferedReader` + `StringTokenizer` ব্যবহার করলে অনেক ফাস্ট হয়।"
        ]
      },
      recap: [
        "`nextInt()` এর পর `nextLine()` নিলে মাঝখানে বাফার ক্লিয়ার করো।",
        "`public class` এর নাম = ফাইলের নাম।",
        "Polymorphism দেখাতে `Parent[]` অ্যারেতে `Child` অবজেক্ট রেখে লুপ চালাও।"
      ],
      tasks: [
        "৩ জন স্টুডেন্টের ID ও পূর্ণ নাম `Scanner` দিয়ে ইনপুট নিয়ে প্রিন্ট করার কোড লেখো।",
        "ভুল করে `toString()` এর বানান `tostring()` লিখলে `@Override` কী করবে?"
      ]
    },
    {
      id: "ooplab_final",
      course: "oopLab",
      match: /exp-6|exp-7|exp-8|exception|generic|collection|file|thread|jdbc/,
      tag: "OOP Lab (Final)",
      subtitle: "Exception, File I/O, Thread ও JDBC ফাইনাল ল্যাব",
      hook: "ফাইনাল ল্যাব টেস্টে ফাইল সেভ, কাস্টম এক্সেপশন আর JDBC — ১০ মিনিটে রান করার পরিষ্কার টেমপ্লেট।",
      roadmap: [
        "Custom Exception বানানো ও throw করা",
        "`try-with-resources` দিয়ে ফাইলে Append করা",
        "Runnable ও Lambda দিয়ে দ্রুত Thread বানানো",
        "JDBC `PreparedStatement` ও JAR ক্লাসপাথ"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ফাইনাল ল্যাব পরীক্ষার আগে JDBC আর Thread কোড নিয়ে টেনশন।"
        },
        {
          "speaker": "Shahadat",
          "text": "JDBC-তে `SELECT` আর `INSERT` দুটোতেই `executeQuery()` চালালেই হয়ে যায়! এত মেথড মুখস্থ করার দরকার কী?"
        },
        {
          "speaker": "Rashed",
          "text": "আমি তো `INSERT`-এ `executeQuery()` দিয়েছি আর ডেটাবেস এরর মারছে! সাথে `finally`-তে `br.close()` না দিয়েই ফাইল খালি আসছে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, `INSERT`-এ `executeQuery()` দিলে তো এরর আসবেই! ডেটা পড়তে `executeQuery()`, আর ডেটা বদলাতে (`INSERT/UPDATE/DELETE`) `executeUpdate()` লাগে!"
        },
        {
          "speaker": "Hussain",
          "text": "ল্যাব ফাইনালের ৩টা মাস্ট-নো রুল: (১) **JDBC:** `SELECT` → `executeQuery()` (রিটার্ন করে `ResultSet`), আর `INSERT/UPDATE/DELETE` → `executeUpdate()` (রিটার্ন করে affected rows)। (২) **File I/O:** লেখার পর অবশ্যই `close()` বা `try-with-resources` দাও, নইলে বাফার ফ্লাশ হয়ে ফাইলে সেভ হবে না। (৩) **Custom Exception:** `if (bal < amt) throw new InsufficientBalanceException(...)`।"
        },
        {
          "speaker": "Jalal Sir",
          "text": "Hussain পরীক্ষার জন্য প্রয়োজনীয় চেকলিস্ট দিয়েছে। এক লাইনে মনে রাখো — **পড়লে `executeQuery()`, বদলালে `executeUpdate()`, আর ফাইলে সবসময় `close()`!**"
        }
      ],
      insight: "ল্যাব টেস্টে `try-with-resources` (File I/O) এবং `PreparedStatement` (JDBC) ব্যবহার করলে কোড নিরাপদ ও ভাইভায় পূর্ণ নম্বর পাওয়া সহজ।",
      steps: [
        "**Custom Exception:** `class InvalidMarkException extends Exception { InvalidMarkException(String m){ super(m); } }`।",
        "**File Append:** `new FileWriter(\"data.txt\", true)` — দ্বিতীয় প্যারামিটার `true` না দিলে পুরোনো লেখা মুছে যায়।",
        "**Quick Thread:** `new Thread(() -> System.out.println(\"Done\")).start();`।",
        "**JDBC ৪ ধাপ:** `DriverManager.getConnection(...)` -> `prepareStatement(\"INSERT INTO student VALUES (?, ?)\")` -> `setInt`/`setString` -> `executeUpdate()`।"
      ],
      table: {
        title: "JDBC `executeQuery` বনাম `executeUpdate`",
        headers: ["মেথড", "কোন SQL এর জন্য", "কী রিটার্ন করে"],
        rows: [
          ["`executeQuery()`", "`SELECT`", "`ResultSet` (সারি ধরে পড়া যায়)"],
          ["`executeUpdate()`", "`INSERT`, `UPDATE`, `DELETE`", "`int` (কতগুলো সারি পরিবর্তিত হলো)"]
        ]
      },
      exampleTitle: "ফাইনাল ল্যাব টেমপ্লেট — File Append + Exception",
      exampleCode: "try (BufferedWriter bw = new BufferedWriter(new FileWriter(\"cse66.txt\", true))) {\n    bw.write(\"Hussain, Abdullah, Rashed\\n\");\n} catch (IOException e) {\n    System.out.println(\"File Error: \" + e.getMessage());\n}\n// JDBC PreparedStatement:\n// PreparedStatement ps = con.prepareStatement(\"INSERT INTO stu VALUES (?, ?)\");\n// ps.setInt(1, 66); ps.setString(2, \"Hussain\"); ps.executeUpdate();",
      mistakes: [
        {
          title: "MySQL Connector JAR অ্যাড না করে JDBC রান করা",
          wrong: "কোড ঠিক রেখেই সরাসরি Run চাপা -> `ClassNotFoundException`।",
          right: "প্রজেক্টের Libraries / Classpath এ `mysql-connector-j.jar` যুক্ত করো।",
          why: "Java এর ভেতর ডিফল্টভাবে MySQL ড্রাইভার থাকে না।"
        },
        {
          title: "`SELECT` কুয়েরিতে `executeUpdate()` কল করা",
          wrong: "ps.executeUpdate(); // SELECT এর জন্য",
          right: "ResultSet rs = ps.executeQuery();",
          why: "ডেটা পড়তে সবসময় `executeQuery()` এবং বদলাতে `executeUpdate()` লাগে।"
        }
      ],
      quiz: [
        {
          "q": "JDBC-তে `DELETE FROM students WHERE id = 5` চালানোর জন্য কোন মেথড ব্যবহার করতে হবে?",
          "options": [
            "`executeQuery()`",
            "`executeUpdate()`",
            "`getResultSet()`",
            "`connect()`"
          ],
          "answer": 1,
          "explain": "`INSERT`, `UPDATE`, `DELETE` — ডেটা পরিবর্তনকারী সব SQL কোয়েরির জন্য `executeUpdate()` কাজে লাগে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (SQL Injection ও `PreparedStatement`)",
        "points": [
          "**`Statement` বনাম `PreparedStatement`:** ইউজার ইনপুট সরাসরি SQL-এ যোগ করলে SQL Injection ঝুঁকি থাকে; `PreparedStatement`-এর `?` প্লেসহোল্ডার এটি ১০০% নিরাপদ করে।"
        ]
      },
      recap: [
        "Append মোডের জন্য `FileWriter(file, true)` দাও।",
        "`SELECT` -> `executeQuery()`; `INSERT/UPDATE/DELETE` -> `executeUpdate()`।",
        "JDBC চালানোর আগে Connector `.jar` যুক্ত আছে কি না যাচাই করো।"
      ],
      tasks: [
        "`PreparedStatement` কেন সাধারণ `Statement` এর চেয়ে বেশি নিরাপদ — ভাইভার জন্য ২ লাইনে উত্তর সাজাও।",
        "`rs.next()` লুপ দিয়ে `ResultSet` থেকে `id` ও `name` প্রিন্ট করার কোড লেখো।"
      ]
    },

    // ==================== 03 - CAD (CSE-2215) ====================
    {
      id: "cad_von_neumann",
      course: "cad",
      match: /von neumann|flynn|basics.*instruction/,
      tag: "Computer Architecture",
      subtitle: "Stored-Program Concept, Von Neumann Bottleneck বনাম Harvard Architecture",
      hook: "CPU এত ফাস্ট হয়েও কেন RAM-এর দিকে তাকিয়ে বসে থাকে? একই বাস দিয়ে Instruction আর Data গেলে কী জ্যাম লাগে?",
      roadmap: [
        "Stored-Program Concept ও Von Neumann Architecture",
        "Von Neumann Bottleneck কেন তৈরি হয়",
        "Von Neumann বনাম Harvard Architecture তুলনা",
        "Flynn's Taxonomy ও Instruction Format পরিচিতি"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "CAD ক্লাসে বিপুল স্যার বোর্ডে Von Neumann আর Harvard আর্কিটেকচারের বাস ডায়াগ্রাম আঁকতেই পেছনের বেঞ্চে তর্ক শুরু।"
        },
        {
          "speaker": "Shahadat",
          "text": "Von Neumann আর Harvard আর্কিটেকচার তো একই জিনিস — দুটোতেই CPU একটা মেমোরি থেকেই একসাথে Instruction আর Data টেনে আনে!"
        },
        {
          "speaker": "Rashed",
          "text": "হ্যাঁ, আর CPU-এর স্পিড বাড়িয়ে দিলেই তো প্রোগ্রাম ডাবল ফাস্ট হয়ে যাবে — বাস একটা থাকুক বা দুইটা, তাতে কী আসে যায়!"
        },
        {
          "speaker": "Abdullah",
          "text": "ভেবে দেখো—এক লেনের ব্রিজে যদি একসাথে বাস আর ট্রাক ঢোকে, ট্রাফিক জ্যাম লাগবে না? CPU যত ফাস্টই হোক, রাস্তা একটাই হলে তো অপেক্ষা করতেই হবে!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম ঠিক। **Von Neumann Architecture**-এ Instruction ও Data একই Main Memory-তে থাকে এবং মাত্র **একটা Shared System Bus** ব্যবহার করে। তাই CPU এক ক্লক সাইকেলে একসাথে Instruction Fetch আর Data Read/Write করতে পারে না — এই স্পিড-জ্যামটাই **Von Neumann Bottleneck**। অন্যদিকে **Harvard Architecture**-এ Instruction ও Data-র জন্য **আলাদা মেমোরি ও আলাদা বাস** থাকে, ফলে দুটো কাজ একসাথে (parallel) করা যায়।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "এক লাইনে মনে রাখো — **Von Neumann = Shared Memory + Single Shared Bus (ফলে Bottleneck হয়); Harvard = Separate Memory + Separate Bus (কোনো বাস-জ্যাম নেই, তবে হার্ডওয়্যার খরচ বেশি)।**"
        }
      ],
      insight: "Von Neumann-এ Instruction ও Data একই মেমোরি ও বাস শেয়ার করে বলে Bottleneck তৈরি হয়; Harvard-এ আলাদা বাস থাকায় একসাথে Fetch ও Data Access সম্ভব।",
      steps: [
        "**Stored-Program Concept:** প্রোগ্রামের Instruction এবং Data দুটোই বাইনারি আকারে একই Main Memory-তে সংরক্ষিত থাকে।",
        "**Von Neumann Bottleneck:** CPU-এর প্রসেসিং স্পিড RAM ও System Bus-এর ট্রান্সফার স্পিডের চেয়ে অনেক বেশি; তার ওপর একটি মাত্র বাস থাকায় Fetch ও Data Read পালাক্রমে করতে হয়।",
        "**Harvard Architecture:** Instruction Memory ও Data Memory সম্পূর্ণ আলাদা এবং প্রতিটির নিজস্ব বাস আছে — তাই CPU একই সাইকেলে পরের Instruction আনতে আনতে আগের ডেটা প্রসেস করতে পারে।",
        "**Bottleneck কমানোর উপায়:** আধুনিক কম্পিউটারে **Cache Memory (L1/L2/L3)**, **Pipelining**, এবং **Modified Harvard (Split L1 I-Cache ও D-Cache)** ব্যবহার করা হয়।"
      ],
      table: {
        title: "Von Neumann বনাম Harvard Architecture",
        headers: ["ফিচার", "Von Neumann", "Harvard"],
        rows: [
          ["মেমোরি", "Instruction ও Data-র জন্য একটিই শেয়ার্ড মেমোরি", "Instruction ও Data-র জন্য দুটি আলাদা মেমোরি"],
          ["বাস (Bus)", "একই বাস শেয়ার করে (Von Neumann Bottleneck হয়)", "আলাদা বাস — একসাথে Fetch ও Data Read সম্ভব"],
          ["খরচ ও ব্যবহার", "সহজ ও সাশ্রয়ী (সাধারণ PC, Laptop)", "তুলনামূলক জটিল ও ব্যয়বহুল (Microcontroller, DSP)"]
        ]
      },
      exampleTitle: "হাতে-কলমে বাস-সাইকেল ট্রেস — ADD R1, [200] (Von Neumann বনাম Harvard)",
      exampleCode: "// Instruction: ADD R1, [200]  (মেমোরি 200 থেকে ডেটা এনে R1-এ যোগ করো)\n\n// [1] Von Neumann (Single Shared Bus):\n//   Cycle 1: Bus ব্যবহার করে Instruction Fetch (Memory -> IR)\n//   Cycle 2: Bus খালি হওয়ার পর Data Read from [200] (Memory -> DR)\n//   Cycle 3: ALU Execute (R1 <- R1 + DR)\n//   => মোট 2 আলাদা Memory Bus Cycle লাগে (Bottleneck!)\n\n// [2] Harvard (Separate Instruction Bus & Data Bus):\n//   Cycle 1: Instruction Bus দিয়ে Fetch + Data Bus দিয়ে আগের ডেটা প্যারালেল Access\n//   => Throughput অনেক বেশি হয়।",
      mistakes: [
        {
          title: "Von Neumann Bottleneck মানে CPU স্লো — এটা ভাবা",
          wrong: "CPU ধীরগতির হওয়ার কারণেই Von Neumann Bottleneck হয়।",
          right: "CPU অনেক ফাস্ট, কিন্তু Shared Bus ও Memory-এর সীমিত ব্যান্ডউইথের কারণে CPU-কে বসে থাকতে হয়।",
          why: "Bottleneck সবসময় CPU ও Memory-এর মধ্যকার Shared Bus ট্রাফিক জ্যামের কারণে হয়।"
        },
        {
          title: "সাধারণ PC-কে Pure Harvard বলা",
          wrong: "আধুনিক ল্যাপটপ পুরোপুরি Harvard Architecture ব্যবহার করে।",
          right: "সাধারণ PC মূলত Von Neumann (Modified Harvard: L1-এ আলাদা I-Cache ও D-Cache থাকলেও Main RAM একটাই)।",
          why: "Main Memory শেয়ার্ড থাকে, শুধু CPU-এর ভেতরের L1 ক্যাশ আলাদা করা হয়।"
        }
      ],
      quiz: [
        {
          "q": "Von Neumann Bottleneck মূলত কেন তৈরি হয়?",
          "options": [
            "CPU-তে কোনো ALU না থাকায়",
            "Instruction ও Data একই মেমোরি ও সিঙ্গেল বাস শেয়ার করায়",
            "হার্ডডিস্ক না থাকায়",
            "ক্লক সিগন্যাল না থাকায়"
          ],
          "answer": 1,
          "explain": "একটি মাত্র শেয়ার্ড বাস দিয়ে Instruction Fetch ও Data Access একসাথে করা যায় না বলেই Von Neumann Bottleneck তৈরি হয়।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Modified Harvard ও Flynn's Taxonomy)",
        "points": [
          "**Modified Harvard:** আধুনিক x86/ARM CPU-তে Main RAM একটাই (Von Neumann), কিন্তু L1 Cache-কে `L1i` (Instruction) ও `L1d` (Data) হিসেবে আলাদা রাখা হয় যাতে গতি বাড়ে।",
          "**Flynn's Taxonomy:** Instruction ও Data স্ট্রিমের সংখ্যা অনুযায়ী ৪ ভাগ — `SISD`, `SIMD` (GPU/Vector), `MISD`, এবং `MIMD` (Multi-core CPU)।"
        ]
      },
      recap: [
        "Von Neumann = Shared Memory + Single Shared Bus → Von Neumann Bottleneck তৈরি হয়।",
        "Harvard = Separate Instruction & Data Memory + Separate Bus → Parallel Fetch ও Data Read সম্ভব।",
        "Cache (L1i/L1d) ও Pipelining ব্যবহার করে বাস্তব কম্পিউটারে Bottleneck কমানো হয়।"
      ],
      tasks: [
        "Von Neumann Bottleneck কমাতে Cache Memory কীভাবে সাহায্য করে — ৩ লাইনে লেখো।",
        "Flynn's Taxonomy-এর SISD, SIMD এবং MIMD-এর একটি করে বাস্তব উদাহরণ দাও।"
      ]
    },
    {
      id: "cad_kmap",
      course: "cad",
      match: /boolean|k-map|kmap|logic gates/,
      tag: "Digital Logic & K-Map",
      subtitle: "Boolean Algebra, Gray Code ও K-Map গ্রুপ করার নিয়ম",
      hook: "K-Map-এ ৩ বা ৬টা `1` কেন একসাথে গ্রুপ করা যায় না? আর কলাম হেডার `00, 01, 10, 11` লিখলে উত্তর ভুল হয় কেন?",
      roadmap: [
        "Boolean Algebra ও De Morgan's Laws",
        "K-Map কলাম/রো-তে Gray Code (`00, 01, 11, 10`) ব্যবহারের কারণ",
        "$2^n$ গ্রুপিং রুল, Wrap-Around ও Overlapping",
        "Don't Care (`X`) ব্যবহার করে সর্বনিম্ন গেট বের করা"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ডিজিটাল লজিক ও K-Map প্র্যাকটিস সেশনে ৪-ভেরিয়েবল ম্যাপে `1` গ্রুপ করতে গিয়ে আটকে গেছে শাহাদাত ও রাশেদ।"
        },
        {
          "speaker": "Shahadat",
          "text": "K-Map-এ ৩টা `1` পাশাপাশি থাকলে ৩টির একটি গ্রুপ করা যায় — আর কোনাকুনি `1` থাকলে ডায়াগোনাল গ্রুপ করলেই তো এক্সপ্রেশন শর্ট হয়ে যাবে!"
        },
        {
          "speaker": "Rashed",
          "text": "আর কলামের নাম তো নরমাল বাইনারিতে `00, 01, 10, 11` লিখলেই হয় — মাঝখানে `11` আগে আনার দরকার কী?"
        },
        {
          "speaker": "Abdullah",
          "text": "এই নিয়মে করলে পরীক্ষায় উত্তর ভুল হবে! `01` আর `10`-এর মাঝে তো ২ বিট বদলে যায়, তখন পাশাপাশি ঘর কমন ভেরিয়েবল হারাবে! আর ৩টার গ্রুপ করলে কোনো ভেরিয়েবলই কাটাকাটি যাবে না!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম সঠিক কথা! **K-Map-এর ৪টা গোল্ডেন রুল:** (১) কলাম/রো সবসময় **Gray Code (`00, 01, 11, 10`)**-এ লিখতে হয় যাতে পাশাপাশি দুই ঘরে মাত্র ১ বিট বদলায়। (২) গ্রুপের সাইজ সবসময় **$2^n$ (`1, 2, 4, 8, 16`)** এবং আয়তাকার হবে — **ডায়াগোনাল গ্রুপ নিষিদ্ধ**। (৩) উপরের-নিচের ও বাম-ডান প্রান্ত (এবং চার কোনা) **wrap-around** করে গ্রুপ করা যায়। (৪) **Don't Care (`X`)** শুধু গ্রুপ বড় করতে সাহায্য করলেই নেবে।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "এক লাইনে মনে রাখো — **K-Map হেডার সবসময় Gray Code (`00, 01, 11, 10`), গ্রুপ সাইজ শুধু $2^n$ (ডায়াগোনাল নিষিদ্ধ), আর গ্রুপ যত বড় করবে তত বেশি ভেরিয়েবল বাদ যাবে!**"
        }
      ],
      insight: "K-Map-এ Gray Code পাশাপাশি ঘরে ১ বিট পরিবর্তন নিশ্চিত করে; তাই শুধু $1, 2, 4, 8, 16$ ($2^n$) আকারের সর্বোচ্চ বড় আয়তাকার গ্রুপ বানালে সর্বনিম্ন লজিক গেট লাগে।",
      steps: [
        "**De Morgan's Laws:** $\\overline{A + B} = \\overline{A}\\cdot\\overline{B}$ এবং $\\overline{A\\cdot B} = \\overline{A} + \\overline{B}$ (রেখা ভাঙো, চিহ্ন বদলাও)।",
        "**Gray Code হেডার:** K-Map-এর পাশাপাশি ঘরে `00, 01, 11, 10` ক্রম বসাতে হয় যাতে কেবল ১টি বিট পরিবর্তিত হয়।",
        "**$2^n$ গ্রুপিং ও ভেরিয়েবল বাদ:** ২-ঘরের গ্রুপ (Pair) ১টি, ৪-ঘরের গ্রুপ (Quad) ২টি, এবং ৮-ঘরের গ্রুপ (Octet) ৩টি ভেরিয়েবল বাদ দেয়।",
        "**Wrap-around ও Don't Care (`X`):** K-Map-এর বাম-ডান ও উপর-নিচ প্রান্ত পরস্পর সংলগ্ন। `X`-কে শুধু বড় গ্রুপ বানাতে সাহায্য করলেই `1` ধরবে, নইলে `0` ধরে ছেড়ে দেবে।"
      ],
      table: {
        title: "K-Map গ্রুপ সাইজ ও বাদ পড়া ভেরিয়েবল",
        headers: ["গ্রুপের নাম", "সেলের সংখ্যা ($2^n$)", "কয়টি ভেরিয়েবল বাদ পড়ে?", "বৈধ কি না"],
        rows: [
          ["Single", "1 ($2^0$)", "0 টি (সব ভেরিয়েবল থাকে)", "বৈধ"],
          ["Pair", "2 ($2^1$)", "1 টি ভেরিয়েবল বাদ পড়ে", "বৈধ"],
          ["Quad", "4 ($2^2$)", "2 টি ভেরিয়েবল বাদ পড়ে", "বৈধ"],
          ["Octet", "8 ($2^3$)", "3 টি ভেরিয়েবল বাদ পড়ে", "বৈধ"],
          ["3, 6 বা Diagonal", "2-এর ঘাত নয়", "ভেরিয়েবল কাটাকাটি হয় না", "অবৈধ (নিষিদ্ধ)"]
        ]
      },
      exampleTitle: "হাতে-কলমে K-Map সরলীকরণ — $F(A,B,C) = \\sum m(0, 2, 4, 6)$",
      exampleCode: "// ধাপ ১: মিনটার্মগুলো বাইনারিতে লেখো:\n//   m(0)=000, m(2)=010, m(4)=100, m(6)=110\n//\n// ধাপ ২: 3-Variable K-Map (BC কলাম Gray Code: 00 | 01 | 11 | 10):\n//         BC=00  BC=01  BC=11  BC=10\n//   A=0 |  [1]     0      0     [1]   (m0, m2)\n//   A=1 |  [1]     0      0     [1]   (m4, m6)\n//\n// ধাপ ৩: বাম কলাম (00) ও ডান কলাম (10) Wrap-Around হয়ে ৪টি 1-এর একটি Quad গ্রুপ!\n//   A বদলায় (0->1), B বদলায় (0->1), শুধু C = 0 স্থির থাকে।\n//\n// চূড়ান্ত সরলীকৃত উত্তর: F(A,B,C) = C'",
      mistakes: [
        {
          title: "K-Map-এ `00, 01, 10, 11` ক্রমে কলাম লেখা",
          wrong: "কলাম হেডার: 00 | 01 | 10 | 11",
          right: "কলাম হেডার: 00 | 01 | 11 | 10 (Gray Code!)",
          why: "`01` থেকে `10`-এ ২ বিট বদলায়, ফলে পাশাপাশি ঘর আর লজিক্যালি সংলগ্ন থাকে না।"
        },
        {
          title: "সব `X` (Don't Care)-কে বাধ্যতামূলক গ্রুপ করা",
          wrong: "একটা একা `X`-কে আলাদা গ্রুপ বানিয়ে এক্সপ্রেশন বড় করা।",
          right: "`X` শুধু `1`-এর গ্রুপ বড় করতে লাগলে নেবে, বাকিগুলো `0` ধরে ছেড়ে দেবে।",
          why: "`X`-এর উদ্দেশ্য হলো সার্কিট ছোট করা, বাড়তি টার্ম যোগ করা নয়।"
        }
      ],
      quiz: [
        {
          "q": "K-Map-এ নিচের কোন গ্রুপ সাইজটি বৈধ নয়?",
          "options": [
            "2",
            "4",
            "6",
            "8"
          ],
          "answer": 2,
          "explain": "K-Map গ্রুপ শুধু $2^n$ (1, 2, 4, 8, 16) হতে পারে — তাই 6 অবৈধ।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Prime Implicant ও Essential Prime Implicant)",
        "points": [
          "**Prime Implicant (PI):** এমন সর্বোচ্চ বড় $2^n$ গ্রুপ যাকে আর বড় কোনো গ্রুপের ভেতরে ঢোকানো যায় না।",
          "**Essential Prime Implicant (EPI):** যে Prime Implicant অন্তত এমন একটি `1` কভার করে যা অন্য কোনো গ্রুপে নেই — চূড়ান্ত উত্তরে সব EPI রাখতেই হবে।"
        ]
      },
      recap: [
        "K-Map কলাম ও রো ক্রম সবসময় Gray Code: `00, 01, 11, 10`।",
        "গ্রুপের আকার শুধু $2^n$ (`1, 2, 4, 8, 16`), আয়তাকার, এবং ডায়াগোনাল নিষিদ্ধ।",
        "De Morgan's Law: রেখা ভাঙো, চিহ্ন বদলাও (Break the line, change the sign)।"
      ],
      tasks: [
        "৪-ভেরিয়েবল K-Map-এ চার কোণার চারটি ঘর `m(0), m(2), m(8), m(10)` একসাথে একটি Quad গ্রুপ হতে পারে কি? হলে এক্সপ্রেশন কী হবে?",
        "Universal Gate কোন দুটি এবং কেন তাদের Universal বলা হয়?"
      ]
    },
    {
      id: "cad_ff_numbers",
      course: "cad",
      match: /flip-flop|counter|number|twos|2's|complement|ieee/,
      tag: "Sequential & Numbers",
      subtitle: "JK Flip-Flop, 2's Complement আর IEEE-754",
      hook: "কম্পিউটারে মাইনাস সংখ্যা কীভাবে জমা থাকে? আর `1 + 1` যোগ করলে Overflow কখন হয়? চলো হাতে-কলমে শিখি।",
      roadmap: [
        "SR, D, JK ও T Flip-Flop এর ফিচার",
        "2's Complement দিয়ে ঋণাত্মক সংখ্যা ও বিয়োগ",
        "Signed Overflow ধরার ২-সেকেন্ডের কৌশল",
        "IEEE-754 Single Precision (32-bit) ফ্লোটিং পয়েন্ট"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্যান্টিনের টেবিলে 2's Complement আর JK Flip-Flop নিয়ে হিসাব চলছে।"
        },
        {
          "speaker": "Shahadat",
          "text": "JK Flip-Flop-এ `J=1, K=1` দিলে আউটপুট `Invalid` হয়ে যায় (SR-এর মতো)! আর `-5`-এর 2's Complement মানে শুধু সামনে একটা `1` বসিয়ে দেওয়া!"
        },
        {
          "speaker": "Rashed",
          "text": "হ্যাঁ, আমি `0101`-এর সামনে `1` বসিয়ে `1101` লিখে দিয়েছি — এটাই তো `-5`!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, তুমি ওটা Sign-Magnitude বানিয়েছ, 2's Complement নয়! `0101`-এর 1's Complement হলো `1010`, তার সাথে `+1` করলে হয় `1011`! আর Shahadat, `J=1, K=1` হলে JK **Toggle** করে, Invalid হয় না!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম পরিষ্কার: (১) **JK Flip-Flop** SR-এর Invalid সমস্যা দূর করে — `J=1, K=1`-এ আউটপুট উল্টে যায় (**Toggle**)। (২) **2's Complement:** সব বিট উল্টে (`1's`) `+1` যোগ করো (এতে `+0` ও `-0`-এর ঝামেলা নেই)। (৩) **IEEE-754 Single Precision (32-bit):** 1-bit Sign + 8-bit Exponent (Bias 127) + 23-bit Mantissa।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain-এর ব্যাখ্যাই সঠিক। এক লাইনে মনে রাখো — **`J=1, K=1` মানে Toggle, 2's Complement মানে বিট উল্টে +1, আর IEEE-754 হলো `1 + 8 + 23`!**"
        }
      ],
      insight: "2's Complement এ শূন্য একটাই, বিয়োগ হয় যোগ দিয়েই, আর একই চিহ্নের দুটি সংখ্যা যোগ করে বিপরীত চিহ্নের উত্তর এলেই **Overflow** ঘটে।",
      steps: [
        "**Flip-Flop সারসংক্ষেপ:** D (Data/Delay: $Q_{next}=D$), T (Toggle: $T=1$ এ উল্টায়), JK ($00$=Hold, $01$=Reset, $10$=Set, $11$=Toggle)।",
        "**2's Complement বের করা:** সব বিট উল্টাও (1's complement) এবং `+1` যোগ করো। শর্টকাট: ডান দিক থেকে প্রথম `1` পর্যন্ত অপরিবর্তিত রাখো, তারপরের সব বিট উল্টিয়ে দাও!",
        "**Overflow শর্ত:** দুটি ধনাত্মক সংখ্যা যোগ করে ঋণাত্মক ফল এলে, অথবা দুটি ঋণাত্মক যোগ করে ধনাত্মক এলে Overflow হয় ($C_{in} \\oplus C_{out} = 1$)।",
        "**IEEE-754 (32-bit):** `1-bit Sign (S)` + `8-bit Biased Exponent (E = true exp + 127)` + `23-bit Mantissa (M)`।"
      ],
      table: {
        title: "JK Flip-Flop Characteristic Table",
        headers: ["J", "K", "$Q(t+1)$", "অপারেশন"],
        rows: [
          ["0", "0", "$Q(t)$", "No Change (Hold)"],
          ["0", "1", "0", "Reset (Clear)"],
          ["1", "0", "1", "Set"],
          ["1", "1", "$\\overline{Q(t)}$", "Toggle"]
        ]
      },
      exampleTitle: "হাতে-কলমে কনভার্ট — `-6.5` কে IEEE-754 (32-bit) এ প্রকাশ",
      exampleCode: "// ধাপ ১: চিহ্ন ঋণাত্মক, তাই Sign bit S = 1\n// ধাপ ২: 6.5 এর বাইনারি = 110.1\n// ধাপ ৩: Normalize করো -> 1.101 x 2^2  (এখানে true exponent = 2)\n// ধাপ ৪: Biased Exponent E = 2 + 127 = 129 = 10000001\n// ধাপ ৫: Mantissa (দশমিকের পরের অংশ, ২৩ বিট) = 10100000000000000000000\n// চূড়ান্ত 32-bit: 1 | 10000001 | 10100000000000000000000",
      mistakes: [
        {
          title: "Unsigned Carry কে Signed Overflow ভাবা",
          wrong: "শেষ বিট থেকে Carry-out `1` বের হলেই Overflow হয়েছে।",
          right: "Signed 2's Complement এ শেষ Carry-out বাদ দেওয়া হয়; Overflow হয় শুধু $C_{in} \\neq C_{out}$ হলে।",
          why: "যেমন `-1 + (-1)` এ Carry-out `1` আসে কিন্তু উত্তর `-2` একদম সঠিক।"
        },
        {
          title: "IEEE-754 এ Bias 127 যোগ করতে ভুলে যাওয়া",
          wrong: "Exponent 2 এর জন্য সরাসরি `00000010` লেখা।",
          right: "Single Precision এ সবসময় `true_exp + 127` লিখতে হয় (Double Precision এ `+1023`)।",
          why: "Bias ব্যবহার করলে ঋণাত্মক exponent ও ধনাত্মক সংখ্যা হিসেবে সহজে তুলনা করা যায়।"
        }
      ],
      quiz: [
        {
          "q": "JK Flip-Flop-এ `J = 1` এবং `K = 1` দিলে ক্লক পালসে কী ঘটবে?",
          "options": [
            "No Change",
            "Reset (0)",
            "Toggle (আগের মান উল্টে যাবে)",
            "Invalid / Forbidden"
          ],
          "answer": 2,
          "explain": "SR Flip-Flop-এ `1,1` অবৈধ হলেও JK Flip-Flop-এ `1,1` দিলে আউটপুট Toggle হয় ($Q_{next} = \\bar{Q}$)|"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Overflow Detection)",
        "points": [
          "**Signed Overflow রুল:** দুটো ধনাত্মক সংখ্যা যোগ করে ঋণাত্মক (বা দুটো ঋণাত্মক যোগ করে ধনাত্মক) এলেই Overflow হয় — হার্ডওয়্যারে $C_{in} \\oplus C_{out} = 1$ দিয়ে এটি ধরা হয়।"
        ]
      },
      recap: [
        "JK ($1,1$) = Toggle; D = Delay; T = Toggle।",
        "2's Complement শর্টকাট: ডান থেকে প্রথম `1` রেখে বাকি সব উল্টাও।",
        "IEEE-754 (32-bit) = 1 Sign + 8 Exponent (Bias 127) + 23 Mantissa।"
      ],
      tasks: [
        "৪-বিট 2's Complement এ `0110 (+6)` আর `0101 (+5)` যোগ করে দেখো Overflow হয় কি না।",
        "`+12.25` কে IEEE-754 Single Precision ফরম্যাটে কনভার্ট করো।"
      ]
    },
    {
      id: "cad_rtl_bus_alu",
      course: "cad",
      match: /rtl|bus|alu|register transfer|microoperation/,
      tag: "RTL & Bus System",
      subtitle: "রেজিস্টার ট্রান্সফার আর Common Bus সিস্টেম",
      hook: "সবার সাথে সবার সরাসরি তার না জুড়ে মাত্র ১টা Common Bus দিয়ে সব রেজিস্টার কীভাবে ডেটা আদান-প্রদান করে?",
      roadmap: [
        "Register Transfer Language (RTL) এর সিনট্যাক্স",
        "Multiplexer দিয়ে Common Bus ডিজাইন",
        "Arithmetic, Logic ও Shift Microoperations",
        "Arithmetic Shift (`ashr`) বনাম Logical Shift (`shr`)"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ল্যাবের বাইরে Common Bus-এর ডায়াগ্রাম দেখে Rashed হতভম্ব।"
        },
        {
          "speaker": "Shahadat",
          "text": "৮টা ১৬-বিট রেজিস্টার একসাথে কানেক্ট করতে আলাদা আলাদা তার লাগালেই তো সবচেয়ে কম খরচ! Common Bus-এ তো ৮টা রেজিস্টার একসাথে ডেটা পাঠাতে পারে!"
        },
        {
          "speaker": "Rashed",
          "text": "তার মানে এক ক্লক পালসে `R1` আর `R2` দুজনেই বাসে ডেটা ছাড়তে পারবে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, এক লেনের রাস্তায় দুই দিক থেকে দুইটা ট্রাক ঢোকালে এক্সিডেন্ট হবে না? Common Bus-এ এক ক্লকে **একটাই** সোর্স বাসে ডেটা ছাড়তে পারে (MUX বা Tri-state buffer দিয়ে)!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম ঠিক। ৮টা $n$-বিট রেজিস্টারের জন্য Common Bus বানাতে **$n$-টা `8×1` MUX** এবং **৩টি Select লাইন ($S_2, S_1, S_0$)** লাগে (কারণ $2^3 = 8$)। আর RTL-এ `T: R2 <- R1` মানে কন্ট্রোল সিগন্যাল `T = 1` হলে ক্লক এজে `R1`-এর কপি `R2`-তে যাবে (`R1` মুছবে না)।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain বিষয়টি একদম স্পষ্টভাবে বলেছে। এক লাইনে মনে রাখো — **Common Bus-এ এক ক্লকে ১ সোর্স, আর $k$টা রেজিস্টারের জন্য $\\log_2 k$ সিলেক্ট লাইন!**"
        }
      ],
      insight: "Common Bus এ $k$টি $n$-bit রেজিস্টারের জন্য লাগে $n$টি $k \\times 1$ MUX — প্রতিটি MUX প্রতিটি রেজিস্টারের একই অবস্থানবিশিষ্ট বিট নির্বাচন করে।",
      steps: [
        "**RTL নোটেশন:** $T_1: R2 \\leftarrow R1$ মানে কন্ট্রোল ফাংশন $T_1=1$ হলে ক্লক পালসে $R1$ এর ডেটা $R2$ তে যাবে।",
        "**MUX গণনার সূত্র:** $k$টি রেজিস্টার (প্রতিটি $n$ বিটের) হলে Common Bus বানাতে লাগে **$n$টি MUX**, এবং প্রতিটির সাইজ **$k \\times 1$** (সিলেক্ট লাইন $\\log_2 k$ টি)।",
        "**Logical বনাম Circular Shift:** Logical Shift (`shl`/`shr`) এ খালি জায়গায় `0` ঢোকে; Circular Shift (`cil`/`cir`) এ এক প্রান্তের বিট ঘুরে অন্য প্রান্তে ঢোকে।",
        "**Arithmetic Shift Right (`ashr`):** Signed সংখ্যার চিহ্ন (MSB) অক্ষত রেখে ডানে সরায় (২ দিয়ে ভাগ করার সমতুল্য)।"
      ],
      table: {
        title: "৪ ধরনের Shift Microoperation (উদাহরণ: `1011`)",
        headers: ["ধরন", "অপারেশন", "ফলাফল (`1011` থেকে)", "ফিচার"],
        rows: [
          ["Logical Right", "`shr`", "`0101`", "বামে `0` ঢোকে"],
          ["Arithmetic Right", "`ashr`", "`1101`", "MSB (`1`) কপি হয়ে চিহ্ন ঠিক রাখে"],
          ["Circular Right", "`cir`", "`1101`", "ডানের বিট ঘুরে বামে আসে"],
          ["Logical Left", "`shl`", "`0110`", "ডানে `0` ঢোকে"]
        ]
      },
      exampleTitle: "হাতে-কলমে হিসাব — ৮টি ১৬-বিট রেজিস্টারের Common Bus",
      exampleCode: "// দেওয়া আছে: k = 8 টি রেজিস্টার, প্রতিটির সাইজ n = 16 বিট\n// ১. প্রতিটি MUX এর সাইজ = k x 1 = 8 x 1 MUX\n// ২. মোট MUX সংখ্যা     = n = 16 টি MUX\n// ৩. Select Line সংখ্যা = log2(8) = 3 টি (S2, S1, S0)",
      mistakes: [
        {
          title: "MUX সংখ্যা আর MUX সাইজ উল্টিয়ে ফেলা",
          wrong: "৮টি ১৬-বিট রেজিস্টারে ৮টি ১৬×১ MUX লাগে।",
          right: "১৬টি ৮×১ MUX লাগে (বিট সংখ্যা = MUX সংখ্যা, রেজিস্টার সংখ্যা = MUX ইনপুট)।",
          why: "প্রতিটি বিট পজিশনের জন্য একটি করে MUX থাকে।"
        },
        {
          title: "`ashr` এ বামে `0` বসিয়ে দেওয়া",
          wrong: "`1010` কে `ashr` করলে `0101` হবে।",
          right: "`1101` হবে — কারণ MSB (Sign bit = 1) অবশ্যই অক্ষত রাখতে হবে।",
          why: "বামে `0` বসালে ঋণাত্মক সংখ্যা ভুল করে ধনাত্মক হয়ে যায়।"
        }
      ],
      quiz: [
        {
          "q": "১৬-বিট সাইজের ৮টি রেজিস্টারের জন্য Common Bus বানাতে কয়টি এবং কোন সাইজের MUX লাগবে?",
          "options": [
            "৮টি `16×1` MUX",
            "১৬টি `8×1` MUX",
            "৩টি `8×1` MUX",
            "১টি `16×1` MUX"
          ],
          "answer": 1,
          "explain": "প্রতি বিটের জন্য ১টি করে `8×1` MUX লাগে — তাই ১৬ বিটের জন্য ১৬টি `8×1` MUX (এবং ৩টি Select লাইন)।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Tri-State Buffer Bus)",
        "points": [
          "**Tri-State Buffer:** MUX-এর বদলে High-Impedance (`Z`) স্টেটওয়ালা Tri-State Buffer + একটি Decoder দিয়েও Common Bus বানানো যায়, যাতে একসময়ে শুধু একটি বাফার Enable থাকে।"
        ]
      },
      recap: [
        "$k$টি $n$-bit রেজিস্টার -> $n$টি ($k \\times 1$) MUX + $\\log_2 k$ সিলেক্ট লাইন।",
        "$P: R2 \\leftarrow R1$ এ $R1$ এর মান অক্ষুণ্ণ থাকে।",
        "`ashr` চিহ্ন (MSB) অক্ষত রাখে; `shr` বামে `0` বসায়।"
      ],
      tasks: [
        "৪টি ৮-বিট রেজিস্টারের জন্য Common Bus বানাতে কয়টি এবং কত সাইজের MUX লাগবে?",
        "বাইনারি `1100` (-4) এর ওপর `ashr` প্রয়োগ করলে যে সংখ্যা পাওয়া যায় তার দশমিক মান কত?"
      ]
    },
    {
      id: "cad_basic_computer",
      course: "cad",
      match: /basic computer|instruction cycle|mano|fetch|decode|indirect/,
      tag: "Mano Basic Computer",
      subtitle: "Fetch, Decode, Execute — এক চক্রে CPU এর ভেতর কী ঘটে",
      hook: "মেমোরি থেকে একটা ইন্সট্রাকশন এনে CPU কীভাবে চালায়? $T_0, T_1, T_2, T_3$ এর পুরো গল্পটা মুখস্থ নয়, বুঝে নাও।",
      roadmap: [
        "Mano Basic Computer এর মূল রেজিস্টারসমূহ (PC, AR, IR, DR, AC)",
        "১৬-বিট Instruction Format (`I` + `Opcode` + `Address`)",
        "Instruction Cycle এর ৪ ধাপ ($T_0, T_1, T_2, T_3$)",
        "Direct (`I=0`) বনাম Indirect (`I=1`) Addressing"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "মরিস ম্যানোর Basic Computer চ্যাপ্টার খুলে সবাই মাথা চুলকাচ্ছে।"
        },
        {
          "speaker": "Shahadat",
          "text": "`PC` (Program Counter) তো বর্তমান ইনস্ট্রাকশন ধরে রাখে, আর `IR` (Instruction Register) পরের ইনস্ট্রাকশনের অ্যাড্রেস ধরে!"
        },
        {
          "speaker": "Rashed",
          "text": "তাহলে `T0`-তে কি সরাসরি মেমোরি থেকে ডেটা `AC`-তে চলে আসে?"
        },
        {
          "speaker": "Abdullah",
          "text": "Shahadat, তুমি ঠিক উল্টোটা বলেছ! **`PC`** রাখে **পরের ইনস্ট্রাকশনের ঠিকানা**, আর **`IR`** রাখে **বর্তমানে ফেচ করা ইনস্ট্রাকশন**!"
        },
        {
          "speaker": "Hussain",
          "text": "Fetch-Decode-Execute চক্রটি ৩ ধাপে দেখো: (১) `T0`: `AR <- PC` (ঠিকানা পাঠাও)। (২) `T1`: `IR <- M[AR], PC <- PC + 1` (ইনস্ট্রাকশন আনো ও `PC` বাড়াও)। (৩) `T2`: `D0..D7 <- Decode IR(12-14)`, `AR <- IR(0-11)`, `I <- IR(15)`। এরপর `I=1` হলে Indirect cycle (`T3: AR <- M[AR]`), নইলে সরাসরি Execute!"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain-এর বলা `T0–T2` ধাপগুলো পরীক্ষার জন্য সবচেয়ে গুরুত্বপূর্ণ। এক লাইনে মনে রাখো — **`T0` ঠিকানা (`AR<-PC`), `T1` ফেচ (`IR<-M[AR]`), `T2` ডিকোড — এই ৩ ধাপেই সব ইনস্ট্রাকশন শুরু হয়!**"
        }
      ],
      insight: "প্রতিটি ইন্সট্রাকশন একই ছন্দে চলে: $T_0, T_1$ এ Fetch, $T_2$ এ Decode, $I=1$ হলে $T_3$ এ Indirect Address পড়া, তারপর Execute।",
      steps: [
        "**Instruction Format (16-bit):** বিট 15 = `I` (0=Direct, 1=Indirect), বিট 14–12 = `Opcode` (3 বিট), বিট 11–0 = `Address` (12 বিট, অর্থাৎ $2^{12} = 4096$ ওয়ার্ড মেমোরি)।",
        "**Fetch ($T_0, T_1$):** $T_0: AR \\leftarrow PC$, তারপর $T_1: IR \\leftarrow M[AR],\\ PC \\leftarrow PC + 1$।",
        "**Decode ($T_2$):** $D_0\\dots D_7 \\leftarrow \\text{Decode } IR(12\\text{--}14)$, $AR \\leftarrow IR(0\\text{--}11)$, $I \\leftarrow IR(15)$।",
        "**Indirect ($T_3$):** যদি $D_7' I T_3$ সত্য হয় (Memory-reference + Indirect), তবে $AR \\leftarrow M[AR]$।"
      ],
      table: {
        title: "Mano Basic Computer এর প্রধান রেজিস্টার",
        headers: ["রেজিস্টার", "সাইজ", "মূল দায়িত্ব"],
        rows: [
          ["PC (Program Counter)", "12-bit", "পরবর্তী ইন্সট্রাকশনর মেমোরি ঠিকানা রাখে"],
          ["AR (Address Register)", "12-bit", "মেমোরি অ্যাক্সেসের বর্তমান ঠিকানা ধরে"],
          ["IR (Instruction Register)", "16-bit", "মেমোরি থেকে আনা বর্তমান ইন্সট্রাকশন রাখে"],
          ["DR (Data Register)", "16-bit", "মেমোরি থেকে আনা অপারেন্ড ডেটা রাখে"],
          ["AC (Accumulator)", "16-bit", "ALU এর সব হিসাবের ফলাফল এখানে জমা হয়"]
        ]
      },
      exampleTitle: "হাতে-কলমে ট্রেসিং — `ADD` ইন্সট্রাকশন (Direct Mode, $D_1=1, I=0$)",
      exampleCode: "T0: AR <- PC                        // ঠিকানা AR এ নেওয়া হলো\nT1: IR <- M[AR],  PC <- PC + 1      // নির্দেশনা Fetch ও PC বৃদ্ধি\nT2: D1 <- Decode(IR[12-14]), AR <- IR[0-11], I <- IR[15]\nT3: (I = 0 তাই Indirect ধাপ লাগবে না)\nD1T4: DR <- M[AR]                   // মেমোরি থেকে অপারেন্ড আনা\nD1T5: AC <- AC + DR, E <- Cout, SC <- 0  // যোগ করে কাউন্টার রিসেট!",
      mistakes: [
        {
          title: "Execute শেষে `SC <- 0` লিখতে ভুলে যাওয়া",
          wrong: "D1T5: AC <- AC + DR (SC রিসেট না করা)",
          right: "D1T5: AC <- AC + DR, E <- Cout, SC <- 0",
          why: "Sequence Counter (`SC`) শূন্য না করলে CPU পরের ইন্সট্রাকশন Fetch করতে $T_0$ তে ফিরতে পারবে না।"
        },
        {
          title: "Memory-reference ইন্সট্রাকশনয় $D_7$ ধরা",
          wrong: "Opcode `111` ($D_7$) কে Memory-reference ভাবা।",
          right: "$D_0$ থেকে $D_6$ হলো Memory-reference; $D_7$ (`111`) হলো Register-reference ($I=0$) বা I/O ($I=1$) ইন্সট্রাকশন।",
          why: "এজন্যই Indirect শর্তে $D_7' I T_3$ লেখা হয়।"
        }
      ],
      quiz: [
        {
          "q": "Basic Computer-এ কোন রেজিস্টারটি সবসময় **পরবর্তী ইনস্ট্রাকশনের মেমোরি অ্যাড্রেস** ধরে রাখে?",
          "options": [
            "IR (Instruction Register)",
            "AC (Accumulator)",
            "PC (Program Counter)",
            "DR (Data Register)"
          ],
          "answer": 2,
          "explain": "Program Counter (`PC`) পরের ইনস্ট্রাকশনের ঠিকানা ধরে রাখে এবং `T1`-এ `PC <- PC + 1` হয়ে যায়।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Direct বনাম Indirect Addressing)",
        "points": [
          "**`I = 0` (Direct):** `IR(0–11)`-এ সরাসরি ডেটার ঠিকানা থাকে। **`I = 1` (Indirect):** `IR(0–11)`-এ থাকে পয়েন্টারের ঠিকানা, তাই `T3`-এ আরেকবার মেমোরি পড়ে (`AR <- M[AR]`) আসল ঠিকানা আনতে হয়।"
        ]
      },
      recap: [
        "$T_0$: `AR <- PC`; $T_1$: `IR <- M[AR], PC <- PC + 1`; $T_2$: Decode।",
        "$D_7' I T_3$: Indirect addressing এ `AR <- M[AR]`।",
        "প্রতিটি ইন্সট্রাকশনর শেষ ধাপে অবশ্যই `SC <- 0`।"
      ],
      tasks: [
        "`LDA` (Load to AC, $D_2$) ইন্সট্রাকশনর জন্য $T_4$ ও $T_5$ ধাপের RTL লেখো।",
        "যদি $D_7 = 1$ এবং $I = 0$ হয়, তবে সেটি কোন ধরনের ইন্সট্রাকশন?"
      ]
    },
    {
      id: "cad_control_unit",
      course: "cad",
      match: /control unit|microprogram|hardwired/,
      tag: "Control Unit",
      subtitle: "Hardwired বনাম Microprogrammed Control Unit",
      hook: "CPU এর কন্ট্রোল সিগন্যাল কি হার্ডওয়্যার গেট দিয়ে বানানো ভালো নাকি মেমোরিতে প্রোগ্রাম করে? দুটোর আসল ট্রেড-অফ বুঝে নাও।",
      roadmap: [
        "Control Unit এর কাজ কী",
        "Hardwired Control: দ্রুত কিন্তু পরিবর্তন কঠিন",
        "Microprogrammed Control: Control Memory ও CAR",
        "Horizontal বনাম Vertical Microinstruction"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "চায়ের কাপে চুমুক দিতে দিতে Hardwired আর Microprogrammed Control Unit নিয়ে তর্ক।"
        },
        {
          "speaker": "Shahadat",
          "text": "Microprogrammed Control Unit তো হার্ডওয়্যার গেট দিয়ে বানানো, তাই ওটাই সবচেয়ে ফাস্ট! আর Hardwired-এ নাকি কোড বদলে সহজে নতুন ইনস্ট্রাকশন যোগ করা যায়!"
        },
        {
          "speaker": "Rashed",
          "text": "তাহলে তো RISC প্রসেসরে Microprogrammed আর CISC-এ Hardwired ব্যবহার হয়!"
        },
        {
          "speaker": "Abdullah",
          "text": "তোমরা দুজনই ঠিক উল্টো কথা বলছ! নামেই তো লেখা **Hardwired** (তার ও গেট দিয়ে ফিক্সড) = ফাস্ট কিন্তু বদলানো কঠিন!"
        },
        {
          "speaker": "Hussain",
          "text": "মূল পার্থক্য: **Hardwired Control** সরাসরি লজিক গেট/ডিকোডার দিয়ে বানানো → **খুব দ্রুত** (RISC-এ ইউজ করা), কিন্তু ডিজাইন বদলাতে হলে সার্কিট বদলাতে হয়। **Microprogrammed Control** কন্ট্রোল মেমোরিতে (ROM) মাইক্রো-ইনস্ট্রাকশন হিসেবে থাকে → তুলনামূলক **ধীর**, কিন্তু খুব **নমনীয় (Flexible)**, তাই CISC-এ কাজে লাগে।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain একদম সঠিক বলেছে। এক লাইনে মনে রাখো — **Hardwired = ফাস্ট ও ফিক্সড (RISC), আর Microprogrammed = ধীর কিন্তু ফ্লেক্সিবল (CISC)!**"
        }
      ],
      insight: "গতি সবচেয়ে জরুরি হলে (যেমন RISC) **Hardwired Control**, আর জটিল ইন্সট্রাকশন ও সহজে আপডেট করার সুবিধা চাইলে (যেমন CISC) **Microprogrammed Control**।",
      steps: [
        "**Hardwired Control:** ডিকোডার, কাউন্টার ও লজিক গেট দিয়ে সরাসরি কন্ট্রোল সিগন্যাল তৈরি হয়। খুব দ্রুত, কিন্তু নতুন ইন্সট্রাকশন যোগ করতে হার্ডওয়্যার পুনর্গঠন লাগে।",
        "**Microprogrammed Control:** কন্ট্রোল সিগন্যালগুলোকে **Microinstruction** আকারে **Control Memory (ROM)** তে রাখা হয়। **CAR (Control Address Register)** পরের মাইক্রোইন্সট্রাকশনের ঠিকানা ধরে।",
        "**Mapping:** মেইন ইন্সট্রাকশনর Opcode কে Control Memory এর শুরুর ঠিকানায় কনভার্ট করাকে Mapping বলে।",
        "**Horizontal বনাম Vertical:** Horizontal এ প্রতিটি কন্ট্রোল সিগন্যালের জন্য আলাদা বিট থাকে (বেশি সমান্তরাল কাজ, বড় শব্দ); Vertical এ এনকোড করা থাকে (ছোট মেমোরি, ডিকোডার লাগে)।"
      ],
      table: {
        title: "Hardwired বনাম Microprogrammed Control Unit",
        headers: ["ফিচার", "Hardwired", "Microprogrammed"],
        rows: [
          ["বাস্তবায়ন", "লজিক গেট ও ফ্লিপ-ফ্লপ সার্কিট", "Control Memory (ROM) এ মাইক্রোপ্রোগ্রাম"],
          ["গতি", "খুব দ্রুত", "মেমোরি পড়তে হয় বলে তুলনামূলক ধীর"],
          ["বদলানো যায়তা", "কঠিন (সার্কিট বদলাতে হয়)", "সহজ (শুধু মাইক্রোকোড আপডেট)"],
          ["প্রচলিত ব্যবহার", "RISC প্রসেসর", "CISC প্রসেসর"]
        ]
      },
      exampleTitle: "হাতে-কলমে হিসাব — Control Memory সাইজ নির্ণয়",
      exampleCode: "// ধরো Control Memory তে 128 টি ওয়ার্ড আছে, প্রতি ওয়ার্ড 20 বিট:\n// ১. CAR (Control Address Register) সাইজ = log2(128) = 7 বিট\n// ২. Control Memory মোট সাইজ = 128 x 20 = 2560 বিট\n// ৩. Mapping উদাহরণ: 4-bit Opcode (XXXX) -> 7-bit CAR (0 XXXX 00)",
      mistakes: [
        {
          title: "Control Memory আর Main Memory গুলিয়ে ফেলা",
          wrong: "Microprogram ইউজারের RAM (Main Memory) এ থাকে।",
          right: "Microprogram থাকে CPU এর ভেতরের বিশেষ **Control Memory (ROM)** তে।",
          why: "এটি ইউজার প্রোগ্রাম থেকে সম্পূর্ণ আলাদা এবং শুধু কন্ট্রোল সিগন্যাল জেনারেট করে।"
        },
        {
          title: "Horizontal কে ছোট ও Vertical কে বড় মনে করা",
          wrong: "Vertical microinstruction এ বিট সংখ্যা বেশি।",
          right: "Horizontal এ বিট বেশি (সরাসরি কন্ট্রোল, দ্রুত), Vertical এ বিট কম (এনকোডেড, ডিকোডার লাগে)।",
          why: "Horizontal মানে প্রশস্ত (লম্বা বিট ওয়ার্ড)।"
        }
      ],
      quiz: [
        {
          "q": "নতুন ইনস্ট্রাকশন সহজে যোগ বা মডিফাই করার জন্য কোন Control Unit বেশি সুবিধাজনক?",
          "options": [
            "Hardwired Control Unit",
            "Microprogrammed Control Unit",
            "দুটোই সমান",
            "কোনোটিই নয়"
          ],
          "answer": 1,
          "explain": "Microprogrammed Control-এ শুধু Control Memory-র মাইক্রোপ্রোগ্রাম আপডেট করলেই হয়, হার্ডওয়্যার বদলাতে হয় না।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Horizontal বনাম Vertical Microprogramming)",
        "points": [
          "**Horizontal:** প্রতিটি কন্ট্রোল সিগন্যালের জন্য আলাদা বিট — শব্দ লম্বা কিন্তু ডিকোডার লাগে না, তাই ফাস্ট।",
          "**Vertical:** এনকোডেড শর্ট বিট — মেমোরি কম লাগে কিন্তু ডিকোডার লাগায় কিছুটা ধীর।"
        ]
      },
      recap: [
        "Hardwired = দ্রুত, গেট-ভিত্তিক (RISC); Microprogrammed = নমনীয়, Control Memory-ভিত্তিক (CISC)।",
        "CAR পরবর্তী মাইক্রোইন্সট্রাকশনের ঠিকানা রাখে।",
        "Horizontal = লম্বা ওয়ার্ড + ফাস্ট; Vertical = ছোট ওয়ার্ড + ডিকোডার।"
      ],
      tasks: [
        "যদি Control Memory তে 256টি ওয়ার্ড থাকে, তবে CAR রেজিস্টারটি কত বিটের হবে?",
        "একটি নতুন মেশিন ইনস্ট্রাকশন যোগ করতে হলে কোন Control Unit এ কাজটি সহজ হবে এবং কেন?"
      ]
    },
    {
      id: "cad_cpu_addressing_risc",
      course: "cad",
      match: /cpu|addressing|risc|cisc|stack|instruction format/,
      tag: "CPU & ISA",
      subtitle: "Addressing Modes আর RISC বনাম CISC",
      hook: "অপারেন্ড খুঁজতে CPU কতভাবে ঠিকানা হিসাব করে? আর মোবাইল ফোনে CISC এর বদলে RISC (ARM) ব্যবহার হয় কেন?",
      roadmap: [
        "0, 1, 2 ও 3-Address Instruction Format",
        "গুরুত্বপূর্ণ Addressing Modes ও Effective Address (EA) সূত্র",
        "RISC বনাম CISC এর ৫টি মূল পার্থক্য",
        "পরীক্ষার Effective Address অঙ্ক"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "CAD মিড-টার্মের আগে Addressing Modes নিয়ে গ্রুপ স্টাডি।"
        },
        {
          "speaker": "Shahadat",
          "text": "Immediate Addressing মানে হলো ডেটা RAM থেকে তাড়াতাড়ি নিয়ে আসা! আর RISC প্রসেসরে নাকি অনেক জটিল ও বড় বড় ইনস্ট্রাকশন থাকে!"
        },
        {
          "speaker": "Rashed",
          "text": "আর Register Addressing-এ তো ডেটা হার্ডডিস্ক থেকে আসে, তাই না?"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, এখানে হার্ডডিস্কের কোনো বিষয় নেই! Register মানে CPU-র নিজের পকেট! আর Shahadat, Immediate মানে ডেটা মেমোরিতেই নেই — ইনস্ট্রাকশনের ভেতরেই সরাসরি লেখা (`ADD #5`)!"
        },
        {
          "speaker": "Hussain",
          "text": "বিষয়টি পরিষ্কার করে দিই: (১) **Immediate:** ডেটা ইনস্ট্রাকশনের ভেতরেই। **Direct:** ইনস্ট্রাকশনে ডেটার মেমোরি ঠিকানা। **Indirect:** ঠিকানার ভেতর আরেক ঠিকানা। **Register:** ডেটা CPU রেজিস্টারে (সবচেয়ে দ্রুত)। (২) **RISC** = অল্প, ফিক্সড-দৈর্ঘ্যের সহজ ইনস্ট্রাকশন, অনেক রেজিস্টার, পাইপলাইনিং সহজ। **CISC** = অনেক জটিল ও ভ্যারিয়েবল-দৈর্ঘ্যের ইনস্ট্রাকশন।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain-এর ব্যাখ্যাই সঠিক। এক লাইনে মনে রাখো — **Immediate-এ মান সাথেই থাকে, Register-এ মেমোরি লাগে না, আর RISC মানে ফিক্সড সাইজ + ফাস্ট পাইপলাইন!**"
        }
      ],
      insight: "Effective Address (EA) বের করার সময় PC-Relative মোডে **সবসময় updated PC** (অর্থাৎ পরের ইন্সট্রাকশনর ঠিকানা) এর সাথে Offset যোগ করতে হয়!",
      steps: [
        "**Instruction Formats:** 3-Address (`ADD R1, A, B`), 2-Address (`MOV R1, A; ADD R1, B`), 1-Address (Accumulator: `LOAD A; ADD B`), 0-Address (Stack: `PUSH A; PUSH B; ADD`)।",
        "**Addressing Modes:** Immediate (ডেটাই অ্যাড্রেস ফিল্ডে), Direct ($EA = A$), Indirect ($EA = M[A]$), Indexed ($EA = A + XR$), PC-Relative ($EA = PC_{next} + A$)।",
        "**RISC (Reduced Instruction Set):** Fixed-length instruction, Load/Store architecture (ALU শুধু রেজিস্টারে কাজ করে), বেশি রেজিস্টার, সহজ পাইপলাইন।",
        "**CISC (Complex Instruction Set):** Variable-length instruction, মেমোরি-টু-মেমোরি অপারেশন সম্ভব, কম রেজিস্টার, Microprogrammed control।"
      ],
      table: {
        title: "Addressing Modes — Effective Address (EA) চিটশিট",
        headers: ["Addressing Mode", "Effective Address / Operand", "মেমোরি অ্যাক্সেস"],
        rows: [
          ["Immediate", "Operand = Address field", "0 বার"],
          ["Direct", "$EA = A$", "1 বার"],
          ["Indirect", "$EA = M[A]$", "2 বার"],
          ["Indexed", "$EA = A + XR$", "1 বার"],
          ["PC-Relative", "$EA = PC_{\\text{next}} + A$", "1 বার"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — $X = (A + B) \\times (C + D)$ এর 0-Address (Stack) কোড",
      exampleCode: "PUSH A    // TOS <- A\nPUSH B    // TOS <- B\nADD       // TOS <- A + B\nPUSH C    // TOS <- C\nPUSH D    // TOS <- D\nADD       // TOS <- C + D\nMUL       // TOS <- (A + B) * (C + D)\nPOP X     // M[X] <- TOS",
      mistakes: [
        {
          title: "PC-Relative এ বর্তমান PC যোগ করে ফেলা",
          wrong: "ইন্সট্রাকশন 200 তে (2-word লম্বা) আর Offset = 50 হলে $EA = 200 + 50 = 250$।",
          right: "Fetch এর পর $PC = 202$, তাই $EA = 202 + 50 = 252$!",
          why: "ডিকোড হওয়ার আগেই PC পরবর্তী ইন্সট্রাকশনর ঠিকানায় পৌঁছে যায়।"
        },
        {
          title: "RISC এ সরাসরি Memory-to-Memory ADD ভাবা",
          wrong: "RISC সরাসরি দুটো মেমোরি লোকেশন যোগ করে।",
          right: "RISC হলো Load/Store আর্কিটেকচার — আগে রেজিস্টারে `LOAD`, তারপর `ADD`, তারপর `STORE`।",
          why: "এতে প্রতিটি ইন্সট্রাকশন ১ ক্লক সাইকেলে শেষ করা সহজ হয়।"
        }
      ],
      quiz: [
        {
          "q": "কোন Addressing Mode-এ অপারেন্ডের জন্য কোনো মেমোরি অ্যাক্সেসের লাগে না?",
          "options": [
            "Direct Addressing",
            "Indirect Addressing",
            "Immediate ও Register Addressing",
            "Indexed Addressing"
          ],
          "answer": 2,
          "explain": "Immediate-এ মান ইনস্ট্রাকশনেই থাকে আর Register-এ CPU রেজিস্টারে থাকে — তাই অতিরিক্ত মেমোরি রিড লাগে না।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Effective Address ফর্মুলা)",
        "points": [
          "**PC-Relative:** $EA = PC + \\text{Offset}$ (পজিশন-ইন্ডিপেন্ডেন্ট কোড ও ব্রাঞ্চিং-এ ইউজ করা)।",
          "**Indexed:** $EA = \\text{Base Address} + \\text{Index Register}$ (অ্যারে ট্রাভার্সালের জন্য সেরা)।"
        ]
      },
      recap: [
        "0-Address = Stack, 1-Address = AC, 2/3-Address = General Registers।",
        "PC-Relative: $EA = PC_{\\text{next}} + \\text{Offset}$।",
        "RISC = Fixed-length + Load/Store + Hardwired; CISC = Variable-length + Microprogrammed।"
      ],
      tasks: [
        "ঠিকানা 300 এ থাকা একটি 2-word ইন্সট্রাকশনর Address ফিল্ড 45 এবং Index Register `XR = 10`। Direct, Indexed ও PC-Relative মোডে EA বের করো।",
        "একই কাজ করতে RISC এ বেশি লাইন কোড লাগলেও এটি CISC এর চেয়ে দ্রুত হতে পারে কীভাবে?"
      ]
    },
    {
      id: "cad_booth",
      course: "cad",
      match: /booth|arithmetic|multipl|divis/,
      tag: "Computer Arithmetic",
      subtitle: "Signed গুণের জাদুকরী অ্যালগরিদম — Booth's Algorithm",
      hook: "ধনাত্মক আর ঋণাত্মক যেকোনো Signed বাইনারি সংখ্যা এক নিয়মেই গুণ করা যায় কীভাবে? ৪টি বিট-জোড়ার টেবিলেই পুরো Booth!",
      roadmap: [
        "কেন সাধারণ গুণ Signed সংখ্যায় কাজ করে না",
        "রেজিস্টার সেটআপ: $A$, $Q$, $Q_{-1}$ এবং $M$",
        "$Q_0 Q_{-1}$ দেখে ৪টি কাজ (`00, 01, 10, 11`)",
        "সম্পূর্ণ ধাপে ধাপে Trace টেবিল"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "বোর্ডের সামনে দাঁড়িয়ে Booth's Algorithm-এর `Q0 Q-1` টেবিল নিয়ে সবার মাথা ঘুরছে।"
        },
        {
          "speaker": "Shahadat",
          "text": "Booth-এ `01` দেখলেই `AC - M` বিয়োগ করতে হয়, আর `10` দেখলে `AC + M` যোগ করতে হয়—আর শিফট করার সময় সবসময় বাঁয়ে `0` বসাতে হয়!"
        },
        {
          "speaker": "Rashed",
          "text": "হ্যাঁ, আমি তো `Logical Right Shift` দিয়ে বাঁয়ে `0` বসালাম, এখন নেগেটিভ সংখ্যার উত্তর পজিটিভ হয়ে গেছে!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, বাঁয়ে `0` বসালে তো সাইন-বিট বদলে নেগেটিভ সংখ্যা পজিটিভ হবেই! এখানে **Arithmetic Shift Right (ASHR)** লাগে, যেখানে সাইন-বিট কপি হয়! আর Shahadat, `10`-এ বিয়োগ আর `01`-এ যোগ — উল্টো নিয়মে করলে পুরো উত্তর ভুল হয়ে যাবে!"
        },
        {
          "speaker": "Hussain",
          "text": "Booth's Algorithm-এর ৪টা কেস একদম সোজা: `Q0 Q-1` দেখো — **`10`** হলে `AC = AC - M` (বিয়োগ), **`01`** হলে `AC = AC + M` (যোগ), আর **`00` বা `11`** হলে কোনো যোগ-বিয়োগ নয়, সরাসরি **Arithmetic Shift Right (ASHR)**! এতে সাইন-বিট অক্ষত থাকে এবং Signed (2's complement) গুণ নির্ভুল হয়।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain-এর নিয়মটি মনে রাখলে পরীক্ষায় পূর্ণ নম্বর পাওয়া সহজ হবে। এক লাইনে মনে রাখো — **`10`-এ বিয়োগ (`-M`), `01`-এ যোগ (`+M`), `00/11`-এ সরাসরি ASHR!**"
        }
      ],
      insight: "Booth's Algorithm এ শুধু `10` (বিয়োগ) এবং `01` (যোগ) ধাপে গণনা হয়, আর প্রতিটি ধাপের শেষে বাধ্যতামূলক **Arithmetic Shift Right (`ashr`)** করতে হয়।",
      steps: [
        "**শুরুর মান:** $A = 0$, $Q_{-1} = 0$, $M$ = Multiplicand (2's complement এ), $Q$ = Multiplier, এবং ধাপ সংখ্যা $n$ = বিট সংখ্যা।",
        "**জোড়া পরীক্ষা ($Q_0 Q_{-1}$):** `00` বা `11` -> কোনো যোগ/বিয়োগ নয়; `10` -> $A \\leftarrow A - M$; `01` -> $A \\leftarrow A + M$।",
        "**Arithmetic Shift Right:** $(A, Q, Q_{-1})$ পুরোটা এক ঘর ডানে সরাও — তবে $A$ এর সবচেয়ে বামের বিট (MSB) কপি করে নিজের জায়গায় রেখে দাও!",
        "**চূড়ান্ত উত্তর:** $n$ ধাপ শেষে $(A, Q)$ জোড়া লাগালেই $2n$-bit 2's Complement গুণফল পাওয়া যাবে।"
      ],
      table: {
        title: "Booth's Algorithm ট্রেস: $M = 3\\ (0011)$, $Q = -2\\ (1110)$, $-M = 1101$",
        headers: ["ধাপ", "$Q_0 Q_{-1}$", "অপারেশন", "A", "Q", "$Q_{-1}$"],
        rows: [
          ["শুরু", "—", "Initialize", "`0000`", "`1110`", "`0`"],
          ["ধাপ ১", "`00`", "শুধু `ashr`", "`0000`", "`0111`", "`0`"],
          ["ধাপ ২", "`10`", "$A \\leftarrow A - M$ (`1101`), তারপর `ashr`", "`1110`", "`1011`", "`1`"],
          ["ধাপ ৩", "`11`", "শুধু `ashr`", "`1111`", "`0101`", "`1`"],
          ["ধাপ ৪", "`11`", "শুধু `ashr`", "`1111`", "`1010`", "`1`"]
        ]
      },
      exampleTitle: "উত্তর যাচাই — $(A, Q) = 1111\\,1010_2$",
      exampleCode: "// ফলাফল (A, Q) = 1111 1010 (MSB = 1, অর্থাৎ ঋণাত্মক সংখ্যা)\n// 2's Complement নিলে: 0000 0101 + 1 = 0000 0110 = 6\n// তাই উত্তর = -6  (যাচাই: 3 x (-2) = -6, একদম সঠিক!)",
      mistakes: [
        {
          title: "`ashr` এর বদলে Logical Shift (`0` ঢোকানো) করে ফেলা",
          wrong: "`1101` কে ডানে শিফট করে `0110` লেখা।",
          right: "`1110` লিখতে হবে — $A$ এর MSB (চিহ্ন বিট) সবসময় কপি হয়!",
          why: "একবার চিহ্ন বিট নষ্ট হলে পুরো টেবিলের বাকি সব ধাপ ভুল হয়ে যাবে।"
        },
        {
          title: "বিট সংখ্যা কম নেওয়া (যেমন 4-bit এ +8 বা -9)",
          wrong: "+8 কে ৪-বিট 2's complement এ `1000` ধরে নেওয়া।",
          right: "৪-বিট Signed রেঞ্জ মাত্র `-8` থেকে `+7`; তাই `+8` এর জন্য ৫-বিট (`01000`) নিতে হবে।",
          why: "রেঞ্জ ছাড়িয়ে গেলে সাইন বিট উল্টে যায়।"
        }
      ],
      quiz: [
        {
          "q": "Booth's Algorithm-এ `Q0 Q-1 = 10` হলে কী অপারেশন করতে হয়?",
          "options": [
            "`AC = AC + M`, তারপর ASHR",
            "`AC = AC - M`, তারপর ASHR",
            "শুধু ASHR (কোনো যোগ-বিয়োগ নয়)",
            "Logical Shift Left"
          ],
          "answer": 1,
          "explain": "`10` (1-এর ব্লক শুরু) হলে `AC = AC - M`, আর `01` (ব্লক শেষ) হলে `AC = AC + M`, এরপর ASHR।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Booth কখন স্লো হয়?)",
        "points": [
          "**Worst Case:** মাল্টিপ্লায়ারে যদি অল্টারনেটিং বিট থাকে (যেমন `01010101`), তাহলে প্রতি ধাপে যোগ বা বিয়োগ করতে হয় — তখন সাধারণ গুণের চেয়ে সুবিধা কমে যায়।"
        ]
      },
      recap: [
        "`00` / `11` -> শুধু `ashr`; `10` -> `A = A - M`, `ashr`; `01` -> `A = A + M`, `ashr`।",
        "শিফট অবশ্যই **Arithmetic Shift Right** (MSB অক্ষত থাকবে)।",
        "$n$ ধাপ পর $(A, Q)$ এর মানই 2's complement গুণফল।"
      ],
      tasks: [
        "Booth's Algorithm ব্যবহার করে $M = -3\\ (1101)$ এবং $Q = 2\\ (0010)$ এর ৪-বিট গুণ ট্রেস করো।",
        "যদি Multiplier হয় `00111110`, সাধারণ গুণের চেয়ে Booth এ যোগ-বিয়োগ কম হয় কেন?"
      ]
    },
    {
      id: "cad_cache_vm",
      course: "cad",
      match: /\bcache\b|\bvirtual\b|\bpaging\b|\btlb\b|\bmapping\b|associative memory|memory organization/,
      tag: "Memory Hierarchy",
      subtitle: "Cache Mapping, AMAT আর Virtual Memory",
      hook: "ছোট্ট Cache কীভাবে পুরো কম্পিউটারকে দ্রুত করে? আর Tag, Index, Offset বিট ভাগ করার সবচেয়ে সহজ সূত্র কী?",
      roadmap: [
        "Locality of Reference (Temporal ও Spatial)",
        "Direct, Associative ও Set-Associative Cache Mapping",
        "Tag / Index / Offset বিট বিভাজন ও AMAT অঙ্ক",
        "Virtual Memory, Page Table ও TLB"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ফাইনাল পরীক্ষার আগে Cache Mapping আর AMAT ফর্মুলা নিয়ে আড্ডা।"
        },
        {
          "speaker": "Shahadat",
          "text": "Direct Mapping-এ নাকি যেকোনো মেমোরি ব্লক ক্যাশের যেকোনো লাইনে বসতে পারে! আর Cache Miss হলে তো `AMAT = Hit Rate × Hit Time`!"
        },
        {
          "speaker": "Rashed",
          "text": "আর Virtual Memory মানে কি RAM-এর ভেতর আরেকটা ভার্চুয়াল চিপ?"
        },
        {
          "speaker": "Abdullah",
          "text": "Shahadat, যেকোনো জায়গায় বসতে পারা হলো **Fully Associative**, Direct Mapping-এ তো প্রতিটা ব্লকের ঘর ফিক্সড (`Block % CacheLines`)! আর Miss Penalty বাদ দিলে AMAT হিসাব হবে কীভাবে?"
        },
        {
          "speaker": "Hussain",
          "text": "তিনটা মূল কথা: (১) **Direct Mapping:** ফিক্সড লাইন (দ্রুত কিন্তু Conflict Miss বেশি); **Fully Associative:** যেকোনো লাইন (খরচ বেশি); **Set-Associative:** দুটোর ব্যালেন্স। (২) **$AMAT = \\text{Hit Time} + (\\text{Miss Rate} \\times \\text{Miss Penalty})$**। (৩) **Virtual Memory:** ডিস্কের জায়গাকে RAM-এর এক্সটেনশন হিসেবে ব্যবহার করে Page Table (+ TLB) দিয়ে বড় প্রোগ্রাম চালানো।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain বিষয়টি খুব পরিষ্কারভাবে বলেছে। এক লাইনে মনে রাখো — **$AMAT = \\text{Hit Time} + \\text{Miss Rate} \\times \\text{Miss Penalty}$, আর TLB হলো Page Table-এর ক্যাশ!**"
        }
      ],
      insight: "মেমোরি অ্যাড্রেসের বিট সবসময় তিন ভাগে ভাঙে: $\\text{Address Bits} = \\text{Tag} + \\text{Index (Set)} + \\text{Block Offset}$।",
      steps: [
        "**Locality of Reference:** Temporal (এখন ইউজ করা ডেটা আবার লাগবে) এবং Spatial (কাছাকাছি ঠিকানার ডেটা শিগগিরই লাগবে)।",
        "**বিট বিভাজনের সূত্র:** $\\text{Offset} = \\log_2(\\text{Block Size})$, $\\text{Index} = \\log_2(\\text{Number of Sets})$, $\\text{Tag} = \\text{Total Bits} - \\text{Index} - \\text{Offset}$।",
        "**AMAT (Average Memory Access Time):** $\\text{AMAT} = \\text{Hit Time} + (\\text{Miss Rate} \\times \\text{Miss Penalty})$।",
        "**Virtual Memory ও TLB:** RAM এর চেয়ে বড় প্রোগ্রাম চালাতে ডিস্ককে ইউজ করা হয়। Virtual-to-Physical অনুবাদ দ্রুত করতে Page Table এর ক্যাশ হিসেবে **TLB** কাজ করে।"
      ],
      table: {
        title: "৩ ধরনের Cache Mapping তুলনা",
        headers: ["Mapping ধরন", "ব্লক কোথায় বসবে", "Conflict Miss", "হার্ডওয়্যার খরচ"],
        rows: [
          ["Direct Mapped", "নির্দিষ্ট ১টি লাইনে (`Block mod N`)", "বেশি", "সবচেয়ে কম"],
          ["Fully Associative", "ক্যাশের যেকোনো লাইনে", "শূন্য", "সবচেয়ে বেশি (সব Tag একসাথে চেক)"],
          ["$k$-Way Set-Associative", "নির্দিষ্ট Set এর যেকোনো $k$টি লাইনে", "খুব কম", "মাঝারি (বাস্তবে সবচেয়ে জনপ্রিয়)"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — Tag, Index, Offset এবং AMAT",
      exampleCode: "// প্রশ্ন ১: 32-bit Address, Cache = 16 KB, Block = 64 Bytes, 4-Way Set-Associative\n// Offset = log2(64) = 6 bits\n// মোট Lines = 16 KB / 64 B = 256 lines\n// মোট Sets  = 256 / 4 = 64 sets -> Index = log2(64) = 6 bits\n// Tag       = 32 - 6 - 6 = 20 bits\n\n// প্রশ্ন ২: Hit Time = 2 ns, Hit Rate = 95% (Miss = 5%), Miss Penalty = 40 ns\n// AMAT = 2 + (0.05 x 40) = 2 + 2 = 4 ns",
      mistakes: [
        {
          title: "Set-Associative এ Lines সংখ্যা দিয়ে Index বের করা",
          wrong: "256 lines দেখে $\\log_2(256) = 8$ বিট Index লেখা।",
          right: "আগে `Sets = Lines / k` বের করো (`256 / 4 = 64`), তারপর $\\log_2(64) = 6$ বিট!",
          why: "Index সবসময় Set কে চিহ্নিত করে, আলাদা লাইনকে নয়।"
        },
        {
          title: "AMAT সূত্রে Hit Rate বসিয়ে দেওয়া",
          wrong: "$\\text{AMAT} = 2 + 0.95 \\times 40$",
          right: "Miss Rate বসাতে হবে: $1 - 0.95 = 0.05$, অর্থাৎ $2 + 0.05 \\times 40 = 4\\text{ ns}$।",
          why: "মিস হলে তবেই পেনাল্টি দিতে হয়, হিট হলে নয়।"
        }
      ],
      quiz: [
        {
          "q": "Hit Time = 2 ns, Miss Rate = 10% (0.1), Miss Penalty = 50 ns হলে AMAT কত?",
          "options": [
            "5 ns",
            "7 ns",
            "52 ns",
            "2.5 ns"
          ],
          "answer": 1,
          "explain": "$AMAT = 2 + (0.1 \\times 50) = 2 + 5 = 7\\text{ ns}$।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Write-Through বনাম Write-Back)",
        "points": [
          "**Write-Through:** ক্যাশ ও মেইন মেমোরি একসাথে আপডেট হয় (সহজ কিন্তু ধীর)।",
          "**Write-Back:** শুধু ক্যাশ আপডেট করে `Dirty Bit = 1` রাখে; ব্লক বের হওয়ার সময় মেইন মেমোরিতে লেখে (ফাস্ট)।"
        ]
      },
      recap: [
        "$\\text{Offset} = \\log_2(\\text{Block})$, $\\text{Index} = \\log_2(\\text{Sets})$, $\\text{Tag} = \\text{Total} - \\text{Index} - \\text{Offset}$।",
        "$\\text{AMAT} = \\text{Hit Time} + \\text{Miss Rate} \\times \\text{Miss Penalty}$।",
        "TLB হলো Page Table এর হাই-স্পিড ক্যাশ।"
      ],
      tasks: [
        "Direct-Mapped ক্যাশে 32-bit Address, 8 KB Cache এবং 32-Byte Block হলে Tag, Index ও Offset কত বিট করে হবে?",
        "Write-Through আর Write-Back পলিসির মধ্যে কোনটি মেমোরি ট্র্যাফিক কমায়?"
      ]
    },
    {
      id: "cad_pipeline",
      course: "cad",
      match: /pipelin|hazard|speedup|throughput/,
      tag: "Pipelining",
      subtitle: "৫-স্টেজ পাইপলাইন, Speedup আর ৩ ধরনের Hazard",
      hook: "লন্ড্রি দোকানের গল্পে বুঝে নাও কীভাবে ৫-স্টেজ পাইপলাইন কাজ করে এবং Data Hazard হলে Forwarding কীভাবে সময় বাঁচায়।",
      roadmap: [
        "Non-pipelined বনাম Pipelined কাজের ধরন",
        "সাইকেল সংখ্যা ($k + n - 1$) ও Speedup সূত্র",
        "৩ ধরনের Hazard: Structural, Data ও Control",
        "Forwarding (Bypassing) বনাম Stall (Bubble)"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ল্যাবের সিঁড়িতে বসে ৫-স্টেজ পাইপলাইন আর Speedup নিয়ে তর্ক।"
        },
        {
          "speaker": "Shahadat",
          "text": "পাইপলাইন করলে একটা সিঙ্গেল ইনস্ট্রাকশন ৫ গুণ দ্রুত শেষ হয়ে যায়! আর `RAW` (Read After Write) তো Control Hazard!"
        },
        {
          "speaker": "Rashed",
          "text": "তাহলে ৫-স্টেজ পাইপলাইনে ১০টা ইনস্ট্রাকশন চালাতে কি মাত্র ১০টা ক্লক সাইকেলই লাগবে?"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, কাপড় ধোয়া-শুকানো-ইস্ত্রি করা পাইপলাইনে করলে প্রথম শার্টের সময় কমে না, কিন্তু প্রতি মিনিটে একটা করে শার্ট বের হয় (Throughput বাড়ে)! আর ১০টা ইনস্ট্রাকশনে লাগবে `k + (n - 1) = 5 + 9 = 14` সাইকেল!"
        },
        {
          "speaker": "Hussain",
          "text": "একদম ঠিক। (১) পাইপলাইন একটা ইনস্ট্রাকশনের Latency কমায় না, **Throughput** বাড়ায়; $k$-স্টেজে $n$ ইনস্ট্রাকশনের সাইকেল = **$k + n - 1$**। (২) **৩ ধরনের Hazard:** হার্ডওয়্যার নিয়ে কাড়াকাড়ি = **Structural**, আগের রেজাল্টের অপেক্ষা (`RAW`) = **Data Hazard** (সমাধান: Forwarding/Stalling), আর `if/branch` জাম্প = **Control Hazard** (সমাধান: Branch Prediction)।"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain-এর ব্যাখ্যাই সঠিক। এক লাইনে মনে রাখো — **পাইপলাইন সাইকেল = $k + n - 1$, আর ৩ হ্যাজার্ড হলো Structural (হার্ডওয়্যার), Data (`RAW`), Control (ব্রাঞ্চ)!**"
        }
      ],
      insight: "Pipelining একটি ইন্সট্রাকশনর সময় (Latency) কমায় না, বরং প্রতি সাইকেলে কাজ শেষের হার (**Throughput**) বাড়িয়ে দেয়।",
      steps: [
        "**৫টি ক্লাসিক স্টেজ:** `IF` (Fetch) -> `ID` (Decode) -> `EX` (Execute) -> `MEM` (Memory) -> `WB` (Write Back)।",
        "**মোট সাইকেল ও Speedup:** $k$ স্টেজ এবং $n$ টি ইন্সট্রাকশনর জন্য মোট সাইকেল $= k + n - 1$। আদর্শ Speedup $S = \\frac{n \\cdot k}{k + n - 1}$, যা $n$ বড় হলে $k$ এর কাছাকাছি যায়।",
        "**৩টি Hazard:** (১) **Structural** — হার্ডওয়্যার সংকট (যেমন একটাই মেমোরি); (২) **Data (RAW)** — আগের ইন্সট্রাকশনর ফলাফল পরেরটির দরকার; (৩) **Control** — Branch (`BEQ`) কোন দিকে যাবে তা আগে জানা যায় না।",
        "**সমাধান:** Structural -> আলাদা Instruction/Data ক্যাশ; Data -> **Forwarding** (Load-use এ ১টি Stall); Control -> **Branch Prediction**।"
      ],
      table: {
        title: "৩ ধরনের Pipeline Hazard ও সমাধান",
        headers: ["Hazard ধরন", "কেন ঘটে", "প্রধান সমাধান"],
        rows: [
          ["Structural Hazard", "দুটি স্টেজ একসাথে একই হার্ডওয়্যার চায়", "আলাদা I-Cache ও D-Cache"],
          ["Data Hazard (RAW)", "পরের ইন্সট্রাকশন আগেরটির রেজিস্টার ফলাফল চায়", "Data Forwarding (Bypassing) / Stall"],
          ["Control Hazard", "Branch এর শর্ত না জানা পর্যন্ত পরের ঠিকানা অনিশ্চিত", "Branch Prediction / Delayed Branch"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — ৫-স্টেজ পাইপলাইনে ১০০টি ইন্সট্রাকশনর Speedup",
      exampleCode: "// দেওয়া আছে: k = 5 স্টেজ, n = 100 নির্দেশনা\n// Non-pipelined সাইকেল = n x k = 100 x 5 = 500 সাইকেল\n// Pipelined সাইকেল     = k + n - 1 = 5 + 100 - 1 = 104 সাইকেল\n// Speedup S            = 500 / 104 = 4.81x (আদর্শ সর্বোচ্চ 5x এর কাছাকাছি!)",
      mistakes: [
        {
          title: "পাইপলাইন একটি ইন্সট্রাকশনর Latency কমায় বলে লেখা",
          wrong: "Pipelining প্রতিটি ইন্সট্রাকশনকে ৫ গুণ দ্রুত শেষ করে।",
          right: "একটি ইন্সট্রাকশনর Latency একই (বা ল্যাচের কারণে সামান্য বেশি) থাকে; শুধু Throughput বাড়ে।",
          why: "প্রতিটি ইন্সট্রাকশনকে এখনো সবগুলো $k$ স্টেজ পার হতেই হয়।"
        },
        {
          title: "Load-Use Data Hazard এ Forwarding দিলেই ০ Stall ভাবা",
          wrong: "`LW R1, 0(R2)` এর পরের লাইনে `ADD R3, R1, R4` এ কোনো Stall লাগবে না।",
          right: "Load এর ডেটা `MEM` স্টেজের শেষে পাওয়া যায়, তাই Forwarding থাকলেও **১টি Stall (Bubble)** লাগবেই।",
          why: "ALU (`EX`) স্টেজ `MEM` এর আগেই ডেটা চায়।"
        }
      ],
      quiz: [
        {
          "q": "৫-স্টেজ পাইপলাইনে (হ্যাজার্ড ছাড়া) ২০টি ইনস্ট্রাকশন শেষ হতে কয়টি ক্লক সাইকেল লাগবে?",
          "options": [
            "20",
            "24",
            "25",
            "100"
          ],
          "answer": 1,
          "explain": "ফর্মুলা: $k + n - 1 = 5 + 20 - 1 = 24$ ক্লক সাইকেল।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Data Forwarding / Bypassing)",
        "points": [
          "**Forwarding:** আগের ইনস্ট্রাকশনের ALU রেজাল্ট রেজিস্টারে লেখার (`WB`) অপেক্ষা না করে সরাসরি `EX/MEM` বাফার থেকে পরের ইনস্ট্রাকশনের `EX` স্টেজে পাঠিয়ে দিলে স্টল (bubble) বাঁচে।"
        ]
      },
      recap: [
        "মোট সাইকেল $= k + n - 1$; Speedup $= \\frac{nk}{k + n - 1}$।",
        "Hazard ৩টি: Structural (হার্ডওয়্যার), Data (RAW), Control (Branch)।",
        "ALU-to-ALU RAW এ Forwarding দিয়ে ০ Stall; Load-Use এ ১ Stall।"
      ],
      tasks: [
        "৪-স্টেজ পাইপলাইনে ২০টি ইন্সট্রাকশন চালাতে কত সাইকেল লাগবে এবং Speedup কত হবে?",
        "RAW, WAR এবং WAW — এই তিনটি Data Dependency এর মধ্যে ক্লাসিক ইন-অর্ডার পাইপলাইনে কোনটি মূল সমস্যা সৃষ্টি করে?"
      ]
    },
    {
      id: "cad_io_dma",
      course: "cad",
      match: /\bi\/o\b|\bdma\b|direct memory access|interrupt|polling/,
      tag: "I/O Systems",
      subtitle: "Polling, Interrupt আর DMA — CPU এর সময় বাঁচানোর গল্প",
      hook: "পিজ্জা ডেলিভারির গল্পে ১ মিনিটে বুঝে নাও Programmed I/O (Polling), Interrupt আর DMA এর পার্থক্য।",
      roadmap: [
        "Programmed I/O (Polling) কেন CPU নষ্ট করে",
        "Interrupt-Driven I/O ও ISR কীভাবে কাজ করে",
        "DMA (Direct Memory Access) ও Cycle Stealing",
        "কখন কোন I/O পদ্ধতি সেরা"
      ],
      dialogue: [
        {
          "speaker": "Narrator",
          "text": "ক্যাম্পাস গেটে চা খেতে খেতে DMA আর Interrupt নিয়ে তর্ক।"
        },
        {
          "speaker": "Shahadat",
          "text": "বড় ফাইল ডিস্ক থেকে RAM-এ আনতে Programmed I/O (Polling)-ই সবচেয়ে ফাস্ট — কারণ CPU সারাক্ষণ দাঁড়িয়ে থেকে চেক করে!"
        },
        {
          "speaker": "Rashed",
          "text": "হ্যাঁ, আর DMA-তে তো প্রতিটা বাইট CPU-র ভেতর দিয়েই RAM-এ যায়!"
        },
        {
          "speaker": "Abdullah",
          "text": "Rashed, CPU যদি গেটে দাঁড়িয়ে প্রতিটা ট্রাক নিজে নামায় তাহলে প্রোগ্রাম চালাবে কে?! Polling-এ CPU-র ৯৯% সময় নষ্ট হয়!"
        },
        {
          "speaker": "Hussain",
          "text": "তিনটির পার্থক্য দেখো: (১) **Polling (Programmed I/O):** CPU বারবার চেক করে (*\"রেডি হইছোস?\"*) — সময় নষ্ট। (২) **Interrupt-Driven I/O:** ডিভাইস রেডি হলে CPU-কে কলিং বেল (Interrupt) দেয় — ছোট ডেটায় ভালো। (৩) **DMA (Direct Memory Access):** বড় ব্লক ডেটার জন্য DMA কন্ট্রোলার CPU-কে ছাড়াই সরাসরি **I/O ↔ RAM** ট্রান্সফার করে, শেষে শুধু ১টা Interrupt দেয়!"
        },
        {
          "speaker": "Bipul Sir",
          "text": "Hussain-এর উদাহরণটি খুব কার্যকর। এক লাইনে মনে রাখো — **Polling মানে CPU-র অপেক্ষা, Interrupt মানে কলিং বেল, আর বড় ডেটায় CPU ফ্রি রাখতে DMA!**"
        }
      ],
      insight: "বড় ডেটা ব্লক ট্রান্সফারে **DMA** সরাসরি Device ও RAM এর মধ্যে ডেটা আদান-প্রদান করে এবং পুরো ব্লক শেষ হলে CPU কে মাত্র **একটি** Interrupt দেয়।",
      steps: [
        "**Programmed I/O (Polling):** CPU লুপের ভেতর বারবার ডিভাইসের ready ফ্ল্যাগ চেক করে (Busy-waiting)। সবচেয়ে সহজ কিন্তু CPU এর বিশাল অপচয়।",
        "**Interrupt-Driven I/O:** ডিভাইস রেডি হলে Interrupt সিগন্যাল দেয় -> CPU বর্তমান `PC` ও রেজিস্টার Stack এ সেভ করে -> **ISR (Interrupt Service Routine)** চালায় -> আবার আগের কাজে ফেরে।",
        "**DMA (Direct Memory Access):** CPU শুধু DMA কন্ট্রোলারকে `Start Address`, `Word Count` আর `Read/Write` বলে দিয়ে নিজের কাজে চলে যায়। DMA পুরো ব্লক সরাসরি RAM এ পাঠায়।",
        "**Burst Mode বনাম Cycle Stealing:** Burst এ DMA পুরো ব্লক শেষ না হওয়া পর্যন্ত বাস দখল রাখে; Cycle Stealing এ DMA একেকবারে ১ ওয়ার্ড ট্রান্সফার করে বাস ছেড়ে দেয় যাতে CPU থেমে না থাকে।"
      ],
      table: {
        title: "Polling বনাম Interrupt বনাম DMA",
        headers: ["পদ্ধতি", "CPU এর ব্যস্ততা", "Interrupt সংখ্যা (1000 ওয়ার্ডে)", "উপযুক্ত ব্যবহার"],
        rows: [
          ["Programmed I/O (Polling)", "সর্বোচ্চ (Busy-wait)", "0 টি", "অতি একদম সামান্য এমবেডেড ডিভাইস"],
          ["Interrupt-Driven I/O", "মাঝারি (প্রতি ওয়ার্ডে থামে)", "1000 টি", "কীবোর্ড, মাউস (ধীর ডিভাইস)"],
          ["DMA", "সর্বনিম্ন (শুধু শুরু ও শেষে)", "মাত্র 1 টি", "হার্ডডিস্ক, SSD, নেটওয়ার্ক কার্ড"]
        ]
      },
      exampleTitle: "হাতে-কলমে ধাপ — DMA ট্রান্সফারের ৪টি কন্ট্রোল সিগন্যাল",
      exampleCode: "// ১. CPU -> DMA: Address, Word Count, Mode (Read/Write) সেট করে দেয়\n// ২. DMA -> CPU: BR (Bus Request) সিগন্যাল পাঠিয়ে বাস চায়\n// ৩. CPU -> DMA: BG (Bus Grant) দিয়ে বাসের নিয়ন্ত্রণ DMA কে দেয়\n// ৪. DMA সরাসরি Device <-> RAM ডেটা পাঠায়, শেষে CPU কে INT (Interrupt) দেয়!",
      mistakes: [
        {
          title: "DMA চলাকালে CPU আর DMA একই সাথে মেমোরি বাস ব্যবহার করে ভাবা",
          wrong: "DMA আর CPU একসাথে RAM পড়ে।",
          right: "বাস একবারে একজনই ব্যবহার করতে পারে (তাই BR/BG হ্যান্ডশেক বা Cycle Stealing হয়)।",
          why: "একই সিস্টেম বাসে একসাথে দুজন লিখলে ডেটা নষ্ট হয়ে যাবে।"
        },
        {
          title: "Interrupt এ `PC` সেভ না করেই ISR এ যাওয়া",
          wrong: "CPU সরাসরি ISR এ জাম্প করে।",
          right: "আগে রিটার্ন ঠিকানা (`PC`) ও স্ট্যাটাস রেজিস্টার Stack এ পুশ করতে হয়।",
          why: "নইলে ISR শেষে CPU জানবে না মূল প্রোগ্রামের কোন লাইন থেকে আবার শুরু করবে।"
        }
      ],
      quiz: [
        {
          "q": "হার্ডডিস্ক থেকে RAM-এ বড় ডেটা ব্লক দ্রুত স্থানান্তরের জন্য কোন পদ্ধতিটি সবচেয়ে কার্যকর?",
          "options": [
            "Programmed I/O (Polling)",
            "Interrupt-Driven I/O",
            "DMA (Direct Memory Access)",
            "Busy Waiting"
          ],
          "answer": 2,
          "explain": "DMA-তে CPU প্রতিটা বাইট ট্রান্সফারে ব্যস্ত থাকে না; DMA কন্ট্রোলার সরাসরি মেমোরি বাসে ব্লক ট্রান্সফার করে।"
        }
      ],
      advance: {
        "title": "Advance / Deep Dive (Cycle Stealing বনাম Burst Mode)",
        "points": [
          "**Burst Mode:** DMA পুরো ব্লক শেষ না হওয়া পর্যন্ত বাস ধরে রাখে। **Cycle Stealing:** DMA প্রতিবার ১টি ওয়ার্ড পাঠিয়ে বাস ছেড়ে দেয়, যাতে CPU পুরোপুরি থেমে না থাকে।"
        ]
      },
      recap: [
        "Polling = বারবার চেক (অপচয়); Interrupt = রেডি হলে কলিং বেল; DMA = দারোয়ান (সরাসরি RAM ট্রান্সফার)।",
        "DMA এর দুটি গুরুত্বপূর্ণ সিগন্যাল: `BR` (Bus Request) ও `BG` (Bus Grant)।",
        "Cycle Stealing এ DMA ১ সাইকেল বাস ধার নিয়ে ১ ওয়ার্ড পাঠিয়ে আবার ছেড়ে দেয়।"
      ],
      tasks: [
        "একটি হাই-স্পিড SSD থেকে ১ মেগাবাইট ডেটা RAM এ তুলতে Interrupt-Driven I/O এর বদলে DMA ইউজ করা হয় কেন?",
        "Daisy-Chaining Priority Interrupt এ CPU এর সবচেয়ে কাছে থাকা ডিভাইসের অগ্রাধিকার বেশি না কম?"
      ]
    }
  ];

  const STORY_PRIORITY = {
    oop_exceptions: 20, oop_threads: 18, oop_generics_collections: 18, oop_file_gui_lambda: 18,
    oop_abstract_interface: 16, oop_wrapper_array_string: 16, oop_packages_assoc_obj: 15,
    oop_inherit_poly: 14, oop_encap: 14, oop_class_heap: 14, oop_static_final: 12, oop_jvm: 10,
    cad_io_dma: 22, cad_kmap: 20, cad_von_neumann: 18, cad_pipeline: 18, cad_booth: 18,
    cad_cache_vm: 16, cad_control_unit: 16, cad_basic_computer: 16, cad_ff_numbers: 15,
    cad_rtl_bus_alu: 14, cad_cpu_addressing_risc: 12,
    eee_zener: 25, eee_opamp: 25, eee_clipper_clamper: 22, eee_rectifier_filter: 20,
    eee_fet: 20, eee_bjt_ac: 18, eee_bjt_dc: 18, eee_diode: 8,
    stat_normal_hyp: 24, stat_dist: 22, stat_markov: 22, stat_dispersion: 20,
    stat_moments_skew: 18, stat_corr_reg: 18, stat_prob_bayes: 14, stat_central: 8,
    dbms_final_core: 18, dbms_mid_core: 10
  };

  const TOPIC_STORY_MAP = {
    // OOP exact fixes (prevent regex priority hijacking)
    oop_9: "oop_static_final",
    oop_5: "oop_packages_assoc_obj",
    oop_6: "oop_inherit_poly",
    oop_25: "oop_file_gui_lambda",
    // CAD exact fixes (prevent cad_booth & cad_basic_computer hijacking)
    cad_36: "cad_rtl_bus_alu",
    cad_41: "cad_rtl_bus_alu",
    cad_42: "cad_rtl_bus_alu",
    cad_30: "cad_rtl_bus_alu",
    cad_53: "cad_pipeline",
    cad_56: "cad_cpu_addressing_risc",
    // EEE exact fixes (prevent BJT/Diode/Zener cross-contamination)
    eee_67: "eee_diode",
    eee_70: "eee_rectifier_filter",
    eee_73: "eee_bjt_dc",
    // Stat exact fixes
    stat_95: "stat_central",
    stat_110: "stat_corr_reg",
    // DBMS Mid vs Final phase fixes
    dbms_3: "dbms_mid_core",
    dbms_4: "dbms_mid_core",
    dbms_16: "dbms_final_core",
    // OOP Lab Final topics (were hijacked by ooplab_mid)
    oopLab_f4: "ooplab_final", oopLab_f5: "ooplab_final", oopLab_f6: "ooplab_final",
    oopLab_f7: "ooplab_final", oopLab_f8: "ooplab_final", oopLab_f9: "ooplab_final",
    oopLab_f10: "ooplab_final", oopLab_f11: "ooplab_final", oopLab_f12: "ooplab_final",
    oopLab_f13: "ooplab_final", oopLab_f14: "ooplab_final",
    // EEE Lab Final topics (were falling back to eeelab_mid)
    eeeLab_f7: "eeelab_final", eeeLab_f8: "eeelab_final",
    eeeLab_f12: "eeelab_final", eeeLab_f13: "eeelab_final"
  };

  function getBlogStory(topic) {
    if (!topic) return null;
    // 1. Direct story binding via story.topicIds (used by dedicated per-topic stories)
    const direct = STORIES.find((s) => Array.isArray(s.topicIds) && s.topicIds.includes(topic.id));
    if (direct) return direct;
    // 2. Explicit topic-ID override map (prevents regex collision & Mid/Final mismatch)
    const mappedId = TOPIC_STORY_MAP[topic.id];
    if (mappedId) {
      const mapped = STORIES.find((s) => s.id === mappedId);
      if (mapped) return mapped;
    }
    // 3. Regex match within the same course + priority tie-break
    const text = ((topic.shortTitle || "") + " " + (topic.title || "")).toLowerCase();
    const cands = STORIES.filter((s) => s.course === topic.course && s.match && s.match.test(text));
    if (cands.length === 1) return cands[0];
    if (cands.length > 1) {
      cands.sort((a, b) => (STORY_PRIORITY[b.id] || 10) - (STORY_PRIORITY[a.id] || 10));
      return cands[0];
    }
    return STORIES.find((s) => s.course === topic.course) || STORIES[0];
  }

  function getStudyPackStory(topic) {
    if (!topic) return null;
    const primary = getBlogStory(topic);
    if (primary && (primary.steps || primary.table || primary.quiz || primary.examAnswers || primary.exampleCode)) {
      return primary;
    }
    const coreStories = STORIES.filter((s) => s.course === topic.course && (s.steps || s.table || s.quiz || s.examAnswers || s.exampleCode));
    if (!coreStories.length) return primary;
    const mappedId = TOPIC_STORY_MAP[topic.id];
    if (mappedId) {
      const mapped = coreStories.find((s) => s.id === mappedId);
      if (mapped) return mapped;
    }
    const text = ((topic.shortTitle || "") + " " + (topic.title || "")).toLowerCase();
    const cands = coreStories.filter((s) => s.match && s.match.test(text));
    if (cands.length === 1) return cands[0];
    if (cands.length > 1) {
      cands.sort((a, b) => (STORY_PRIORITY[b.id] || 10) - (STORY_PRIORITY[a.id] || 10));
      return cands[0];
    }
    if (/final/i.test(topic.phase || "")) {
      const fin = coreStories.find((s) => /final/i.test(s.id));
      if (fin) return fin;
    }
    return coreStories[0];
  }

  window.BLOG_STORIES = STORIES;
  window.TOPIC_STORY_MAP = TOPIC_STORY_MAP;
  window.getBlogStory = getBlogStory;
  window.getStudyPackStory = getStudyPackStory;
})();
