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
      hook: "Windows এ লেখা Java কোড কীভাবে Mac আর Linux এও চলে? হুসাইন, আব্দুল্লাহ আর রাশেদের ক্যান্টিন আড্ডায় বুঝে নাও WORA।",
      roadmap: [
        "Write Once, Run Anywhere (WORA) কীভাবে কাজ করে",
        "JDK, JRE এবং JVM এর আসল পার্থক্য",
        "Source Code থেকে Output পর্যন্ত ধাপে ধাপে প্রবাহ",
        "পরীক্ষার সবচেয়ে বড় ফাঁদ: JVM কি platform-independent?"
      ],
      dialogue: [
        { speaker: "Narrator", text: "লিডিং ইউনিভার্সিটির ক্যান্টিনে চা খাচ্ছে হুসাইন, আব্দুল্লাহ আর রাশেদ। রাশেদ মুখ গোমড়া করে ল্যাপটপের দিকে তাকিয়ে আছে।" },
        { speaker: "সাদাত", text: "দোস্ত, কাল রাতে Windows ল্যাপটপে C দিয়ে একটা প্রোগ্রাম বানিয়ে `.exe` ফাইল নিয়ে এলাম। এখন আব্দুল্লাহর MacBook এ চালাতে গিয়ে দেখি ওপেনই হয় না!" },
        { speaker: "আব্দুল্লাহ", text: "হবে কীভাবে? Windows এর `.exe` তো সরাসরি Windows এর মেশিন কোড। Mac সেটা বুঝবে না।" },
        { speaker: "প্রীতম স্যার", text: "ঠিক এখানেই Java এর জাদু। Java এর `javac` কম্পাইলার কখনোই সরাসরি Windows বা Mac এর মেশিন কোড বানায় না। সে বানায় একটা মাঝামাঝি সর্বজনীন ভাষা — যার নাম **Bytecode (`.class` ফাইল)**।" },
        { speaker: "রাশেদ", text: "তাহলে Mac সেই Bytecode বোঝে কীভাবে?" },
        { speaker: "হুসাইন", text: "প্রতিটা অপারেটিং সিস্টেমে আলাদা আলাদা অনুবাদক বসানো থাকে — যার নাম **JVM (Java Virtual Machine)**। তোমার Windows এর JVM বাইটকোড পড়ে Windows কে বোঝায়, আর আব্দুল্লাহর Mac এর JVM সেই একই বাইটকোড পড়ে Mac কে বোঝায়!" },
        { speaker: "আব্দুল্লাহ", text: "তার মানে বাইটকোড সবার জন্য এক, কিন্তু JVM একেক OS এর জন্য একেকটা!" }
      ],
      insight: "Bytecode (`.class`) হলো Platform-Independent, কিন্তু JVM নিজে Platform-Dependent। এই কারণেই Java কোড একবার compile করে যেকোনো OS এ চালানো যায়।",
      steps: [
        "**Source Code থেকে Bytecode:** তুমি `Student.java` লিখলে `javac Student.java` কমান্ড সেটাকে `Student.class` (Bytecode) এ রূপান্তর করে।",
        "**JDK (Java Development Kit):** ডেভেলপারদের পূর্ণাঙ্গ টুলবক্স। এতে থাকে `JRE + javac + debugger + jar`। কোড লিখতে ও কম্পাইল করতে JDK লাগে।",
        "**JRE (Java Runtime Environment):** শুধু Java প্রোগ্রাম চালানোর পরিবেশ। এতে থাকে `JVM + Standard Class Libraries`।",
        "**JVM (Java Virtual Machine):** আসল ইঞ্জিন। এর ভেতর **ClassLoader** `.class` ফাইল লোড করে, **Bytecode Verifier** নিরাপত্তা যাচাই করে, আর **JIT (Just-In-Time) Compiler** বারবার চলা কোডকে সরাসরি নেটিভ মেশিন কোডে রূপান্তর করে গতি বাড়ায়।"
      ],
      table: {
        title: "JDK বনাম JRE বনাম JVM এক নজরে",
        headers: ["উপাদান", "ভেতরে কী থাকে", "কাদের দরকার", "Platform নির্ভরতা"],
        rows: [
          ["JDK", "JRE + javac, debugger, tools", "যারা Java কোড লেখে ও কম্পাইল করে", "Platform-Dependent"],
          ["JRE", "JVM + Core Class Libraries", "যারা শুধু তৈরি Java অ্যাপ চালায়", "Platform-Dependent"],
          ["JVM", "ClassLoader + Verifier + Execution Engine (JIT)", "Bytecode রান করার মূল ইঞ্জিন", "Platform-Dependent"],
          ["Bytecode (.class)", "OS-নিরপেক্ষ মধ্যবর্তী নির্দেশনা", "সব OS এ একই ফাইল চলে", "Platform-Independent"]
        ]
      },
      exampleTitle: "হাতে-কলমে উদাহরণ — Java কোড কম্পাইল ও রান করার ধাপ",
      exampleCode: "public class Student {\n    public static void main(String[] args) {\n        System.out.println(\"Hello from LU CSE-66!\");\n    }\n}\n// ধাপ ১ (Compile): javac Student.java  -> Student.class (Bytecode) তৈরি হবে\n// ধাপ ২ (Run):     java Student        -> JVM main() মেথড চালাবে",
      mistakes: [
        {
          title: "JVM কে Platform-Independent লেখা",
          wrong: "JVM is platform independent, so Java runs everywhere.",
          right: "Bytecode (.class) is platform independent, while JVM is platform dependent.",
          why: "Windows, Linux আর macOS এর জন্য আলাদা আলাদা JVM ইনস্টল করতে হয়। সর্বজনীন হলো কেবল Bytecode।"
        },
        {
          title: "java কমান্ডে .class যোগ করে দেওয়া",
          wrong: "java Student.class",
          right: "java Student",
          why: "রান করার সময় শুধু ক্লাসের নাম দিতে হয়, `.class` এক্সটেনশন দিলে `ClassNotFoundException` আসে।"
        }
      ],
      recap: [
        "`JDK = JRE + Development Tools`, আর `JRE = JVM + Libraries`।",
        "প্রবাহ: `.java` -> `javac` -> `.class` (Bytecode) -> `JVM (ClassLoader + Verifier + JIT)` -> Output।",
        "JIT Compiler ঘনঘন ব্যবহৃত কোডকে নেটিভ কোডে রূপান্তর করে পারফরম্যান্স বাড়ায়।"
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
      hook: "পণ্ডিত শাহাদাত বলল `s2 = s1` করলেই নাকি নতুন অবজেক্ট ক্লোন হয়ে যায়! রাশেদের ট্রল, আব্দুল্লাহর রোস্ট, হুসাইনের সমাধান আর প্রীতম স্যারের ১ লাইন গোল্ডেন রুলে ক্লিয়ার করে নাও পুরো লেকচার।",
      roadmap: [
        "Class (Blueprint) বনাম Object (Real Instance)",
        "Stack Memory আর Heap Memory — কে কী রাখে",
        "Reference Copy (`s2 = s1`) ও Garbage Collector (GC)",
        "Java কেন সবসময় Pass-by-Value (পরীক্ষার সবচেয়ে বড় ট্র্যাপ)"
      ],
      dialogue: [
        { speaker: "Narrator", text: "ল্যাব ৩-এর সামনে ক্লাব ফর্ম পূরণ করতে করতে কোড ট্রেসিং নিয়ে তুমুল তর্ক চলছে।" },
        { speaker: "শাহাদাত", text: "শোন রাশেদ, Java-তে `Student s2 = s1;` লিখলেই ভেতরে ভেতরে একটা ব্র্যান্ড নিউ `Student` অবজেক্ট ক্লোন হয়ে যায়। আর মেথডের ভেতর অবজেক্ট পাঠালে ওটাকে বলে Pass-by-Reference — ভেতরে নতুন অবজেক্ট বানালেই বাইরেরটা বদলে যাবে। এইটুকু না বুঝলে OOP পাস করবি কীভাবে?" },
        { speaker: "রাশেদ", text: "ওহ! তাইলে আমার আর `new Student()` লেখার দরকার নাই? খালি `s2 = s1;` লিখে আমার নাম বসিয়ে দিলেই আলাদা অবজেক্ট হয়ে গেল!" },
        { speaker: "আব্দুল্লাহ", text: "রাশেদ, তুই যদি আমার মেসের রুমের চাবিটা (`s1`) নকল করে আরেকটা চাবি (`s2`) বানাস, তাহলে কি সিলেটে নতুন আরেকটা মেস তৈরি হয়ে যাবে? তুই তোর চাবি দিয়ে রুমে ঢুকে নাম বদলাবি, আর বলবি \"আব্দুল্লাহর রুম তো আলাদা\"! আর ওরে আমাদের পণ্ডিত শাহাদাত — নিজেই নতুন Java বানিয়ে ফেললি, Oracle-কে মেইল করে দে!" },
        { speaker: "রাশেদ", text: "ওই, সবসময় আমাকেই ধরিস কেন? পণ্ডিত শাহাদাতই তো বলল!" },
        { speaker: "শাহাদাত", text: "আরে রোস্ট না করে প্রমাণ দে!" },
        { speaker: "হুসাইন", text: "থাম তোরা! দুটো কনসেপ্টই এক মিনিটে ক্লিয়ার করছি — (১) খালি ফর্মের ডিজাইন হলো **Class**, আর `new Student()` লিখলেই **Heap Memory**-তে আসল রুম (**Object**) তৈরি হয়। `s1` হলো **Stack Memory**-তে রাখা ওই রুমের চাবি (**Reference**)। তাই `s2 = s1;` নতুন অবজেক্ট বানায় না, একই রুমের আরেকটা চাবি বানায়। (২) আর শাহাদাত, Java **কখনই Pass-by-Reference না, সবসময় Pass-by-Value**। মেথডে অবজেক্ট পাঠালে চাবির একটা কপি যায় — কপি চাবি দিয়ে ভেতরের নাম বদলালে (`x.name = \"X\"`) আসল অবজেক্ট বদলায়, কিন্তু মেথড যদি নিজের কপি চাবিটা ফেলে নতুন রুমের চাবি (`x = new Student()`) ধরে, তাতে বাইরের আসল `s1`-এর কিছুই হয় না!" },
        { speaker: "প্রীতম স্যার", text: "হুসাইনের কথাই একদম ঠিক। তোমরা এত পণ্ডিতি আর ঝগড়া না করে শুধু এই এক লাইন মনে রাখো — **`new` ছাড়া নতুন Object হয় না, আর Java-তে সবসময় চাবির কপি (Pass-by-Value) যায়!** ব্যস, আর কোনোদিন এ নিয়ে ঝগড়া লাগবে না।" }
      ],
      insight: "`new` কীওয়ার্ড ছাড়া কখনোই Heap-এ নতুন Object তৈরি হয় না। `s2 = s1` কেবল Stack-এ থাকা ঠিকানা (চাবি) কপি করে, আর মেথডে অবজেক্ট পাঠালেও সেই চাবিরই একটা কপি (Pass-by-Value) যায়।",
      steps: [
        "**Class (Blueprint):** একটি লজিক্যাল নকশা যেখানে ডেটা (fields) এবং আচরণ (methods) লেখা থাকে। Class নিজে Heap-এ কোনো অবজেক্ট জায়গা নেয় না।",
        "**Object (Real Instance):** `new` অপারেটর দিয়ে **Heap Memory**-তে তৈরি বাস্তব ইনস্ট্যান্স। প্রতিটা অবজেক্টের নিজস্ব instance variable থাকে।",
        "**Stack বনাম Heap:** Stack-এ থাকে লোকাল ভেরিয়েবল, মেথড কল ফ্রেম আর অবজেক্টের রেফারেন্স (চাবি)। Heap-এ থাকে আসল অবজেক্ট; কোনো অবজেক্টের দিকে আর কোনো রেফারেন্স না থাকলে **Garbage Collector (GC)** সেটি মুছে দেয়।",
        "**Java সবসময় Pass-by-Value:** মেথডে অবজেক্ট পাঠালে রেফারেন্সের কপি যায়। তাই মেথডের ভেতর `x.name = \"...\"` করলে আসল অবজেক্ট বদলায়, কিন্তু `x = new Student()` করলে বাইরের মূল রেফারেন্স বদলায় না।"
      ],
      table: {
        title: "Stack Memory বনাম Heap Memory",
        headers: ["বৈশিষ্ট্য", "Stack Memory", "Heap Memory"],
        rows: [
          ["কী সংরক্ষণ করে", "Local variables, method calls, object references (চাবি)", "সব Objects এবং Instance variables"],
          ["মেমোরি ব্যবস্থাপনা", "মেথড শেষ হলেই স্বয়ংক্রিয়ভাবে খালি হয় (LIFO)", "কোনো রেফারেন্স না থাকলে Garbage Collector (GC) মোছে"],
          ["গতি ও আকার", "খুব দ্রুত, তুলনামূলক ছোট", "তুলনামূলক ধীর, অনেক বড়"],
          ["ত্রুটি (Error)", "বেশি recursion হলে `StackOverflowError`", "মেমোরি পূর্ণ হলে `OutOfMemoryError`"]
        ]
      },
      exampleTitle: "হাতে-কলমে ট্রেসিং — Reference Copy ও Pass-by-Value (PYQ স্টাইল)",
      exampleCode: "static void changeName(Student x) {\n    x.name = \"Hussain\";   // কপি চাবি দিয়ে আসল অবজেক্ট (@101) বদলাল\n}\nstatic void swapObject(Student x) {\n    x = new Student();    // শুধু লোকাল x নতুন অবজেক্ট (@303) ধরল\n    x.name = \"Shahadat\";  // বাইরের s1 কিন্তু এখনো @101-এই আছে!\n}\npublic static void main(String[] args) {\n    Student s1 = new Student(); // @101\n    s1.name = \"Abdullah\";\n    Student s2 = s1;            // নতুন Object হয়নি, একই @101-এর চাবি!\n    s2.name = \"Rashed\";\n    System.out.println(s1.name); // Output 1: Rashed\n\n    changeName(s1);\n    System.out.println(s1.name); // Output 2: Hussain\n\n    swapObject(s1);\n    System.out.println(s1.name); // Output 3: Hussain (Shahadat নয়!)\n}",
      quiz: [
        {
          q: "নিচের কোডের আউটপুট কী হবে এবং কয়টি অবজেক্ট Garbage Collection-এর যোগ্য হবে?",
          code: "Student s1 = new Student();\ns1.name = \"Rafi\";\nStudent s2 = new Student();\ns2.name = \"Mitu\";\ns1 = s2;\ns2.name = \"Sajid\";\nSystem.out.println(s1.name);",
          options: [
            "Output: Rafi · 0টি অবজেক্ট GC-এর যোগ্য",
            "Output: Sajid · 1টি অবজেক্ট (\"Rafi\") GC-এর যোগ্য",
            "Output: Mitu · 1টি অবজেক্ট GC-এর যোগ্য",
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
          explain: "প্রীতম স্যারের গোল্ডেন রুল: Java সবসময় Pass-by-Value! `x.name = ...` আসল অবজেক্ট বদলায়, কিন্তু `x = new Student()` শুধু মেথডের লোকাল কপি চাবিটা বদলায়।"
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
          right: "শুধু `obj.field = ...` আসল অবজেক্ট বদলায়; `obj = new Student()` কেবল মেথডের লোকাল রেফারেন্স বদলায়।",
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
        title: "🚀 Advance / Deep Dive (সিলেবাসের বাইরে এক্সট্রা — ইন্টারভিউ ও ডিপ মেমোরি)",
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
      hook: "ফিল্ড `private` না রাখলে কী বিপদ হয়? আব্দুল্লাহর বিকাশ ব্যালেন্সের গল্পে শিখে নাও Encapsulation আর Constructor।",
      roadmap: [
        "কেন ফিল্ড `private` রেখে Getter/Setter দিতে হয়",
        "Constructor এর ৩টি কঠিন নিয়ম",
        "Default Constructor কখন অদৃশ্য হয়ে যায়",
        "`this` এবং `this(...)` দিয়ে Constructor Chaining"
      ],
      dialogue: [
        { speaker: "Narrator", text: "ক্লাসের বিরতিতে রাশেদ মজা করে আব্দুল্লাহর খাতায় `abdullah.balance = -5000;` লিখে দিল।" },
        { speaker: "আব্দুল্লাহ", text: "এই! আমার ব্যালেন্স মাইনাস ৫০০০ করে দিলি কেন? ব্যালেন্স কি কখনো নেগেটিভ হয়?" },
        { speaker: "প্রীতম স্যার", text: "দোষ রাশেদের না, দোষ তোর ক্লাস ডিজাইনের! তুই `balance` কে `public` করে রেখেছিস বলেই যে কেউ যা খুশি বসাতে পারছে।" },
        { speaker: "আব্দুল্লাহ", text: "তাহলে কী করব?" },
        { speaker: "হুসাইন", text: "`balance` কে `private` করে তালা মেরে দে (Data Hiding)। আর টাকা জমা বা তোলার জন্য `public deposit()` আর `withdraw()` মেথড দে, যেখানে শর্ত থাকবে — শূন্যের কম টাকা ঢুকতে পারবে না। এটাই **Encapsulation**।" },
        { speaker: "সাদাত", text: "আর অ্যাকাউন্ট খোলার সময় শুরুর ব্যালেন্সটা কে ঠিক করে দেবে?" },
        { speaker: "হুসাইন", text: "ওই কাজটাই করে **Constructor**! অবজেক্ট জন্ম নেওয়ার মুহূর্তেই সে শুরুর মানগুলো নিরাপদভাবে সেট করে দেয়।" }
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
      match: /static|final/,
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
        { speaker: "Narrator", text: "প্রীতম স্যার, আব্দুল্লাহ আর রাশেদ তাদের ইউনিভার্সিটি আইডি কার্ড পাশাপাশি রেখেছে।" },
        { speaker: "রাশেদ", text: "একটা জিনিস দেখ — আমাদের তিনজনের আইডি কার্ডেই 'Leading University' লেখা। প্রোগ্রামে ৩০০০ স্টুডেন্টের অবজেক্টে কি ৩০০০ বার এই নাম সেভ করব?" },
        { speaker: "হুসাইন", text: "কখনোই না! যেটা সবার জন্য এক, সেটাকে `static` করে দাও। তাহলে ক্লাস লেভেলে মাত্র **একটা কপি** থাকবে, সবাই সেটা শেয়ার করবে।" },
        { speaker: "আব্দুল্লাহ", text: "আর আমার Student ID? ওটা তো শুধু আমার, কিন্তু একবার ভর্তি হওয়ার পর আর কখনো বদলাবে না!" },
        { speaker: "হুসাইন", text: "ওটা হবে `final`! মানে একজনের জন্য আলাদা, কিন্তু একবার মান বসে গেলে আর পরিবর্তন করা যাবে না। আর যদি কোনো জিনিস সবার জন্য এক **এবং** অপরিবর্তনীয় হয় (যেমন $\\pi = 3.1416$), তাহলে `static final`!" }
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
      hook: "Reference যদি Parent হয় আর Object যদি Child হয় — কোন মেথড চলবে? রাশেদ আর আব্দুল্লাহর কুইজে সব ধোঁয়াশা কাটাও।",
      roadmap: [
        "Inheritance (`extends`) ও `super` এর কাজ",
        "Method Overloading বনাম Method Overriding",
        "Upcasting ও Dynamic Method Dispatch (Runtime Polymorphism)",
        "পরীক্ষার সবচেয়ে জনপ্রিয় Output Tracing নিয়ম"
      ],
      dialogue: [
        { speaker: "Narrator", text: "পরীক্ষার আগের রাতে গ্রুপ স্টাডিতে একটা লাইন নিয়ে তর্ক লেগেছে: `Person p = new Student(); p.introduce();`" },
        { speaker: "সাদাত", text: "বাম পাশে `Person` লেখা আছে! তাহলে তো `Person` ক্লাসের `introduce()` চলার কথা।" },
        { speaker: "আব্দুল্লাহ", text: "দাঁড়া, ডান পাশে তো `new Student()` আছে। আসল অবজেক্ট তো `Student`!" },
        { speaker: "প্রীতম স্যার", text: "আব্দুল্লাহ ঠিক ধরেছে! মেথডের ক্ষেত্রে Java দেখে **আসল অবজেক্ট** কে (ডান পাশ)। কম্পাইলার শুধু চেক করে `Person` ক্লাসে `introduce()` নামটা আছে কি না। কিন্তু রান করার সময় JVM গিয়ে `Student` এর overridden মেথডটাই চালায়। এটাই **Dynamic Method Dispatch**!" },
        { speaker: "রাশেদ", text: "আর যদি মেথড না হয়ে ভেরিয়েবল হতো? যেমন `p.x`?" },
        { speaker: "হুসাইন", text: "দারুণ প্রশ্ন! ভেরিয়েবল কখনো Override হয় না — ভেরিয়েবলের ক্ষেত্রে সবসময় বাম পাশের Reference Type (`Person`) এর মান আসে!" }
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
          why: "Java তে কেবল non-static, non-private, non-final মেথডেই Dynamic Dispatch কাজ করে; ফিল্ডে নয়।"
        },
        {
          title: "Override করতে গিয়ে Access Modifier ছোট করে ফেলা",
          wrong: "Parent এ `public void run()` থাকলে Child এ `void run()` লেখা।",
          right: "Child এও `public void run()` লিখতে হবে।",
          why: "Override এ access level সমান বা আরও উদার হতে হবে, সংকীর্ণ করা যাবে না।"
        }
      ],
      recap: [
        "Method = Object অনুযায়ী (Runtime); Variable ও Static Method = Reference অনুযায়ী (Compile-time)।",
        "Overloading = Compile-time, Overriding = Runtime Polymorphism।",
        "`super(...)` অবশ্যই Child constructor এর প্রথম লাইন হতে হবে।"
      ],
      tasks: [
        "যদি `Parent` ক্লাসে একটি parameterized constructor থাকে কিন্তু no-arg constructor না থাকে, তবে `Child` ক্লাসে কী ত্রুটি হবে এবং কীভাবে সমাধান করবে?",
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
        { speaker: "Narrator", text: "ল্যাবে প্রজেক্ট ডিজাইন করতে বসে আব্দুল্লাহ আর রাশেদ দ্বিধায় পড়েছে।" },
        { speaker: "আব্দুল্লাহ", text: "হুসাইন, `Shape` ক্লাসে `area()` মেথডের বডি কী লিখব? বৃত্তের ক্ষেত্রফল $\\pi r^2$, আয়তের $l \\times w$ — সাধারণ `Shape` এর তো কোনো সূত্র নেই!" },
        { speaker: "প্রীতম স্যার", text: "তাই তো `Shape` কে বানাবে **Abstract Class** আর `area()` কে `abstract` মেথড! এতে সবার কমন কোড (যেমন `color`) রাখা যাবে, কিন্তু `area()` লেখার দায়িত্ব থাকবে `Circle` আর `Rectangle` এর ঘাড়ে।" },
        { speaker: "রাশেদ", text: "তাহলে **Interface** কখন লাগবে? Abstract Class দিয়েই তো সব হয়ে যেত!" },
        { speaker: "হুসাইন", text: "ধরো একটা ড্রোন উড়তে পারে (`Flyable`) আবার ছবিও তুলতে পারে (`CameraEnabled`)। Java তে একটা ক্লাস দুটো Abstract Class কে `extends` করতে পারে না — কিন্তু দশটা Interface কে `implements` করতে পারে!" }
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
        headers: ["বৈশিষ্ট্য", "Abstract Class", "Interface"],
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
        { speaker: "Narrator", text: "ল্যাব কুইজে সাদাতের কোডে লগইন পাসওয়ার্ড মিলছে না, অথচ সে ঠিক পাসওয়ার্ডই টাইপ করেছে!" },
        { speaker: "রাশেদ", text: "দেখ তো হুসাইন! ইউজার টাইপ করল `\"cse66\"`, আমি চেক করলাম `if (input == \"cse66\")` — তাও `false` দেখাচ্ছে!" },
        { speaker: "প্রীতম স্যার", text: "হা হা! তুই দুইটা আলাদা বাড়ির ঠিকানা তুলনা করছিস! `\"cse66\"` আছে **String Pool** এ, আর Scanner থেকে পাওয়া `input` তৈরি হয়েছে Heap এ। `==` চেক করে ঠিকানা (reference), ভেতরের লেখা নয়!" },
        { speaker: "আব্দুল্লাহ", text: "তাহলে ভেতরের লেখা চেক করতে `input.equals(\"cse66\")` লিখতে হবে।" },
        { speaker: "হুসাইন", text: "একদম! আর মনে রাখিস — `String` হলো **Immutable**। লুপের ভেতর হাজার বার `s = s + i` লিখলে হাজারটা আবর্জনা অবজেক্ট জমে। তখন ব্যবহার করবি `StringBuilder`!" }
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
        headers: ["বৈশিষ্ট্য", "String", "StringBuilder", "StringBuffer"],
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
        { speaker: "Narrator", text: "UML ডায়াগ্রাম আঁকতে গিয়ে রাশেদ ফাঁকা ডায়মন্ড আর ভরাট ডায়মন্ড গুলিয়ে ফেলেছে।" },
        { speaker: "রাশেদ", text: "হুসাইন, Aggregation আর Composition দুটোই তো HAS-A সম্পর্ক! পরীক্ষার খাতায় কোনটা কখন বুঝব?" },
        { speaker: "প্রীতম স্যার", text: "খুব সহজ টেস্ট — বড় জিনিসটা ভেঙে ফেলো! ধরো লিডিং ইউনিভার্সিটির একটা টিচার যদি চাকরি ছাড়ে বা ডিপার্টমেন্ট বন্ধ হয়, টিচার কি মরে যাবে? না, তিনি অন্য কোথাও পড়াতে পারবেন। এটা দুর্বল বন্ধন — **Aggregation** (ফাঁকা ডায়মন্ড)।" },
        { speaker: "আব্দুল্লাহ", text: "আর মানুষের শরীর আর হার্ট? কিংবা বিল্ডিং আর তার রুম? বিল্ডিং ভাঙলে রুমের অস্তিত্বই শেষ!" },
        { speaker: "হুসাইন", text: "একদম! ওটাই শক্ত বন্ধন — **Composition** (ভরাট কালো ডায়মন্ড)।" }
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
        { speaker: "Narrator", text: "আব্দুল্লাহ ক্যালকুলেটর অ্যাপ বানাচ্ছে। সাদাত টেস্ট করতে গিয়ে `10 / 0` চাপতেই পুরো অ্যাপ বন্ধ হয়ে গেল!" },
        { speaker: "রাশেদ", text: "কী অ্যাপ বানালি! শূন্য দিয়ে ভাগ দিতেই পুরো প্রোগ্রাম ক্র্যাশ!" },
        { speaker: "হুসাইন", text: "এটাই Exception এর কাজ। সার্কাসে খেলোয়াড় পড়ে গেলে নিচে যেমন সেফটি নেট থাকে, কোডে ঝুঁকিপূর্ণ লাইনটা রাখতে হয় `try` ব্লকে, আর পড়ে গেলে সামলানোর কাজ করে `catch`।" },
        { speaker: "আব্দুল্লাহ", text: "আর `finally` এর কাজ কী? `catch` এর পরে লিখলেই তো হতো!" },
        { speaker: "প্রীতম স্যার", text: "ধরো `try` এর ভেতরে তুমি একটা ফাইল খুলেছ, তারপর মাঝপথেই Error হলো বা `return` হয়ে গেল। ফাইলটা তো খোলাই থেকে যাবে! `finally` ব্লক Error হোক বা না হোক — সবসময় চলে ফাইল বা ডাটাবেস কানেকশন বন্ধ করে দেয়।" }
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
          ["সংখ্যা", "একবারে কেবল ১টি অবজেক্ট", "কমা দিয়ে একাধিক ক্লাস লেখা যায় (`IOException, SQLException`)"]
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
      hook: "ডুপ্লিকেট বাদ দেবে কীভাবে? আর ID দিয়ে $O(1)$ সময়ে স্টুডেন্ট খুঁজবে কীভাবে? হুসাইন-আব্দুল্লাহর টিকিট কাউন্টার গল্পে শিখো।",
      roadmap: [
        "Generics (`<T>`) কেন টাইপ-সেফটি দেয়",
        "`ArrayList` বনাম `HashSet` বনাম `HashMap`",
        "গুরুত্বপূর্ণ টাইম কমপ্লেক্সিটি তুলনা",
        "কখন কোন কালেকশন বেছে নেবে"
      ],
      dialogue: [
        { speaker: "Narrator", text: "CSE-66 এর পিকনিকের রেজিস্ট্রেশন লিস্ট বানাচ্ছে তিন বন্ধু।" },
        { speaker: "রাশেদ", text: "অ্যারে (`String[50]`) দিয়ে লিস্ট বানালাম, কিন্তু এখন ৫৫ জন নাম লিখিয়েছে! সাইজ তো আর বাড়ানো যাচ্ছে না!" },
        { speaker: "হুসাইন", text: "সেই জন্যই আছে **`ArrayList<String>`**! মানুষ বাড়লে লিস্ট নিজে থেকেই বড় হবে, আর ক্রম (order) ঠিক থাকবে।" },
        { speaker: "আব্দুল্লাহ", text: "কিন্তু রাশেদ তো নিজের নাম দুইবার লিখিয়েছে! ডুপ্লিকেট আটকাবে কে?" },
        { speaker: "প্রীতম স্যার", text: "ডুপ্লিকেট একদম বাদ দিতে চাইলে নাও **`HashSet<String>`** — একই নাম দুবার দিলে সে দ্বিতীয়টা নেবেই না!" },
        { speaker: "আব্দুল্লাহ", text: "আর যদি স্টুডেন্ট ID দিলেই সাথে সাথে তার নাম খুঁজে পেতে চাই?" },
        { speaker: "হুসাইন", text: "তাহলে **`HashMap<Integer, String>`**! ID হলো Key, নাম হলো Value — এক সেকেন্ডে ($O(1)$) খুঁজে দেবে।" }
      ],
      insight: "ক্রম ও ডুপ্লিকেট লাগলে `ArrayList`, ইউনিক আইটেম লাগলে `HashSet`, আর Key-Value ফাস্ট লুকআপ লাগলে `HashMap`।",
      steps: [
        "**Generics (`<T>`):** কম্পাইল সময়েই টাইপ চেক করে নেয়। `ArrayList<Integer>` এ ভুল করে `String` ঢোকাতে গেলে কম্পাইলার সাথে সাথে ধরে ফেলে (ClassCastException এড়ানো যায়)।",
        "**`ArrayList`:** ডাইনামিক অ্যারে। ইনডেক্স দিয়ে পড়া $O(1)$, শেষে যোগ করা amortized $O(1)$, মাঝখানে ঢোকানো/মোছা $O(n)$।",
        "**`HashSet`:** ইউনিক উপাদান রাখে, কোনো নির্দিষ্ট ক্রম রাখে না। যোগ করা ও খোঁজা গড়ে $O(1)$।",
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
          why: "Java Generics কেবল Object টাইপ (Wrapper class) নেয়, `int`, `double` এর মতো primitive নয়।"
        },
        {
          title: "for-each লুপ চলাকালে সরাসরি লিস্ট থেকে রিমুভ করা",
          wrong: "for (String s : list) { if (s.equals(\"x\")) list.remove(s); }",
          right: "`Iterator.remove()` অথবা `list.removeIf(s -> s.equals(\"x\"))` ব্যবহার করো।",
          why: "লুপের ভেতর সরাসরি লিস্ট বদলালে `ConcurrentModificationException` আসে।"
        }
      ],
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
        { speaker: "Narrator", text: "হুসাইন আর সাদাত দুজনেই একই জয়েন্ট অ্যাকাউন্ট থেকে এটিএম বুথে টাকা তুলতে গেছে — অ্যাকাউন্টে আছে মাত্র ১০০০ টাকা।" },
        { speaker: "আব্দুল্লাহ", text: "ধরো ঠিক একই মিলিসেকেন্ডে দুজনেই ব্যালেন্স চেক করল: দুজনেই দেখল ১০০০ টাকা আছে! তারপর দুজনেই ১০০০ করে তুলে নিল — ব্যাংক তো লালবাতি জ্বালিয়ে দেবে!" },
        { speaker: "প্রীতম স্যার", text: "একদম! কম্পিউটার বিজ্ঞানে এটাই **Race Condition** — একাধিক থ্রেড একই শেয়ার করা ডেটা একসাথে বদলাতে গিয়ে গণ্ডগোল পাকায়।" },
        { speaker: "রাশেদ", text: "তাহলে সমাধান কী?" },
        { speaker: "হুসাইন", text: "এটিএম বুথের দরজায় যেমন ছিটকিনি থাকে — একজন ভেতরে ঢুকলে আরেকজন বাইরে অপেক্ষা করে। Java তে সেই ছিটকিনি হলো **`synchronized`**! এক সময়ে মাত্র একটা থ্রেড ওই মেথডে ঢুকতে পারবে।" }
      ],
      insight: "`t.start()` নতুন কল-স্ট্যাক বানিয়ে আলাদা থ্রেড চালু করে; আর `synchronized` একই সময়ে কেবল একটি থ্রেডকে ক্রিটিক্যাল সেকশনে ঢুকতে দেয়।",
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
      exampleCode: "class SafeCounter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public int get() { return count; }\n}\n// থ্রেড চালু করা:\nThread t1 = new Thread(() -> { for (int i = 0; i < 1000; i++) c.increment(); });\nt1.start(); // নতুন থ্রেড শুরু\nt1.join();  // t1 শেষ হওয়া পর্যন্ত অপেক্ষা",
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
      match: /file|io|gui|swing|lambda|stream|jdbc/,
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
        { speaker: "Narrator", text: "রাশেদ একটা Swing বাটনের ক্লিক ইভেন্ট লিখতে গিয়ে ৭ লাইন কোড লিখে হাঁপিয়ে উঠেছে।" },
        { speaker: "রাশেদ", text: "উফ! একটা বাটন ক্লিক করলে 'Hello' প্রিন্ট করার জন্য পুরো `new ActionListener() { public void actionPerformed(...) }` লিখতে হচ্ছে!" },
        { speaker: "হুসাইন", text: "`ActionListener` এ কয়টা abstract মেথড আছে বল তো?" },
        { speaker: "আব্দুল্লাহ", text: "মাত্র একটা! `actionPerformed()`।" },
        { speaker: "প্রীতম স্যার", text: "যে Interface এ মাত্র একটা abstract মেথড থাকে তাকে বলে **Functional Interface**। আর সেখানেই তুমি Java 8 এর **Lambda** বসাতে পারো: `btn.addActionListener(e -> System.out.println(\"Hello\"));` — ব্যস, ১ লাইনেই শেষ!" }
      ],
      insight: "একটিমাত্র abstract মেথড থাকা Interface (Functional Interface) এ Lambda `(params) -> body` লিখে কোড ছোট ও পরিষ্কার করা যায়।",
      steps: [
        "**Byte বনাম Character Stream:** ছবি/অডিও/ভিডিওর মতো বাইনারি ডেটার জন্য `FileInputStream`/`FileOutputStream`; টেক্সট ফাইলের জন্য `FileReader`/`BufferedReader` ও `FileWriter`।",
        "**`try-with-resources`:** `try (BufferedReader br = ...)` লিখলে ব্লক শেষে Error হলেও ফাইল স্বয়ংক্রিয়ভাবে `close()` হয়ে যায় — কোনো রিসোর্স লিক হয় না।",
        "**Lambda Expression:** `(a, b) -> a + b`। এটি কেবল Functional Interface (যেমন `Runnable`, `Comparator`, `ActionListener`) এর সাথে কাজ করে।",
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
          right: "Lambda কেবল ১টি abstract মেথড (Functional Interface) এর জন্য কাজ করে।",
          why: "কম্পাইলার বুঝতে পারে না Lambda কোন মেথডটিকে বাস্তবায়ন করছে।"
        }
      ],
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
        { speaker: "Narrator", text: "OOP মিড ল্যাব টেস্ট চলছে। রাশেদের স্ক্রিনে নাম ইনপুট নেওয়ার আগেই প্রোগ্রাম পরের লাইনে চলে যাচ্ছে!" },
        { speaker: "রাশেদ", text: "(ফিসফিস করে) হুসাইন, `id` ইনপুট দিয়ে Enter চাপলাম, কিন্তু `name` লেখার সুযোগই দিল না!" },
        { speaker: "হুসাইন", text: "ক্লাসিক `Scanner` বাগ! `sc.nextInt()` শুধু সংখ্যাটা পড়ে, কিন্তু Enter এর `\\n` (newline) বাফারে ফেলে রাখে। পরের `sc.nextLine()` সেই খালি `\\n` পড়েই মনে করে নাম দেওয়া শেষ!" },
        { speaker: "আব্দুল্লাহ", text: "তাই `nextInt()` বা `nextDouble()` এর ঠিক পরের লাইনেই একটা বাড়তি `sc.nextLine();` লিখে বাফার পরিষ্কার করে নিতে হয়।" }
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
        { speaker: "Narrator", text: "OOP ফাইনাল ল্যাব পরীক্ষার ১০ মিনিট আগে ল্যাবের বাইরে শেষ ঝালাই চলছে।" },
        { speaker: "আব্দুল্লাহ", text: "দোস্ত, ল্যাবে যদি বলে স্টুডেন্ট ডেটা ফাইলে অ্যাপেন্ড করো আর ইনভ্যালিড মার্কস এলে Custom Exception দেখাও — শুরু করব কোথা থেকে?" },
        { speaker: "প্রীতম স্যার", text: "তিনটা ছোট ব্লক মনে রাখ। এক: `extends Exception` দিয়ে কাস্টম ক্লাস। দুই: `new FileWriter(\"out.txt\", true)` — এই `true` মানেই আগের ডেটা না মুছে নিচে যোগ করা। তিন: JDBC তে অবশ্যই MySQL Connector `.jar` লাইব্রেরিতে অ্যাড করবি!" },
        { speaker: "রাশেদ", text: "আর SQL ইনজেকশন এড়াতে স্যার কিন্তু `Statement` এর বদলে `PreparedStatement` ব্যবহার করতে বলেছেন!" }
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
      id: "cad_von_kmap",
      course: "cad",
      match: /von neumann|boolean|k-map|kmap|logic/,
      tag: "Architecture Basics",
      subtitle: "Von Neumann Bottleneck আর K-Map গ্রুপ করার নিয়ম",
      hook: "CPU এত ফাস্ট হয়েও কেন RAM এর দিকে তাকিয়ে বসে থাকে? আর K-Map এ ৩ বা ৬টা `1` কেন গ্রুপ করা যায় না?",
      roadmap: [
        "Stored-Program Concept ও Von Neumann Bottleneck",
        "Von Neumann বনাম Harvard Architecture",
        "Boolean Algebra ও De Morgan's Laws",
        "K-Map এ $2^n$ গ্রুপিং ও Don't Care (`X`) কৌশল"
      ],
      dialogue: [
        { speaker: "Narrator", text: "সাদাত আর আব্দুল্লাহ ক্যাম্পাসের সরু গেট দিয়ে একসাথে ঢুকতে গিয়ে আটকে গেছে।" },
        { speaker: "আব্দুল্লাহ", text: "এই সরু একটাই গেট! ঢোকার মানুষও এটা দিয়ে, বের হওয়ার মানুষও এটা দিয়ে — জ্যাম তো লাগবেই!" },
        { speaker: "হুসাইন", text: "কনগ্র্যাটস! তোরা মাত্র **Von Neumann Bottleneck** এর লাইভ ডেমো দিলি! Von Neumann আর্কিটেকচারে প্রোগ্রামের Instruction আর Data দুটোই একই মেমোরিতে থাকে আর একই বাস দিয়ে আসে-যায়। CPU ফাস্ট হলেও ওই একটাই বাসের কারণে জ্যাম লাগে।" },
        { speaker: "রাশেদ", text: "তাহলে দুটো আলাদা গেট করে দিলেই তো হয়!" },
        { speaker: "হুসাইন", text: "হ্যাঁ, Instruction আর Data এর জন্য আলাদা মেমোরি ও আলাদা বাস দিলে সেটা হয়ে যায় **Harvard Architecture** — যা মাইক্রোকন্ট্রোলারে ব্যবহার হয়!" }
      ],
      insight: "Von Neumann এ Instruction ও Data একই বাস শেয়ার করে (Bottleneck); আর K-Map এ কেবল $1, 2, 4, 8, 16$ ($2^n$) আকারের সর্বোচ্চ বড় গ্রুপ বানালে সর্বনিম্ন গেট লাগে।",
      steps: [
        "**Von Neumann (Stored-Program):** প্রোগ্রাম ও ডেটা একই মেমোরিতে থাকে এবং একটিমাত্র সিস্টেম বাস শেয়ার করে।",
        "**De Morgan's Laws:** $\\overline{A + B} = \\overline{A}\\cdot\\overline{B}$ এবং $\\overline{A\\cdot B} = \\overline{A} + \\overline{B}$ (রেখা ভাঙো, চিহ্ন বদলাও)।",
        "**K-Map এর স্বর্ণসূত্র:** পাশাপাশি ঘরে **Gray Code** (`00, 01, 11, 10`) থাকে যাতে কেবল ১ বিট বদলায়। গ্রুপের আকার সবসময় $2^n$ ($1, 2, 4, 8$) হতে হবে।",
        "**Wrap-around ও Don't Care (`X`):** K-Map এর উপরের-নিচের ও বাম-ডান প্রান্ত পরস্পর যুক্ত। `X` কে কেবল বড় গ্রুপ বানাতে সাহায্য করলেই `1` ধরবে, নইলে বাদ দেবে।"
      ],
      table: {
        title: "Von Neumann বনাম Harvard Architecture",
        headers: ["বৈশিষ্ট্য", "Von Neumann", "Harvard"],
        rows: [
          ["মেমোরি", "Instruction ও Data এর জন্য একটিই মেমোরি", "Instruction ও Data এর জন্য দুটি আলাদা মেমোরি"],
          ["বাস (Bus)", "একই বাস শেয়ার করে (Bottleneck হয়)", "আলাদা বাস — একসাথে Fetch ও Data Read সম্ভব"],
          ["খরচ ও ব্যবহার", "সহজ ও সাশ্রয়ী (সাধারণ PC/Laptop)", "তুলনামূলক জটিল (Microcontroller, DSP)"]
        ]
      },
      exampleTitle: "হাতে-কলমে K-Map সরলীকরণ — $F(A,B,C) = \\sum m(0, 2, 4, 6)$",
      exampleCode: "// মিনটার্মগুলো: 0(000), 2(010), 4(100), 6(110)\n// লক্ষ করো: চারটি সংখ্যাতেই শেষ বিট C = 0!\n// K-Map এ বাম ও ডান প্রান্ত wrap-around হয়ে ৪টি 1 এর একটি Quad গ্রুপ হয়।\n// A বদলায় (0->1), B বদলায় (0->1), শুধু C=0 স্থির থাকে।\n// তাই সরলীকৃত উত্তর: F = C'",
      mistakes: [
        {
          title: "K-Map এ `00, 01, 10, 11` ক্রমে কলাম লেখা",
          wrong: "কলাম হেডার: 00 | 01 | 10 | 11",
          right: "কলাম হেডার: 00 | 01 | 11 | 10 (Gray Code!)",
          why: "`01` থেকে `10` এ ২ বিট বদলায়, ফলে পাশাপাশি ঘর আর লজিক্যালি সংলগ্ন থাকে না।"
        },
        {
          title: "সব `X` (Don't Care) কে বাধ্যতামূলক গ্রুপ করা",
          wrong: "একটা একা `X` কে আলাদা গ্রুপ বানিয়ে এক্সপ্রেশন বড় করা।",
          right: "`X` শুধু `1` এর গ্রুপ বড় করতে লাগলে নেবে, বাকিগুলো `0` ধরে ছেড়ে দেবে।",
          why: "`X` এর উদ্দেশ্য হলো সার্কিট ছোট করা, বড় করা নয়।"
        }
      ],
      recap: [
        "Von Neumann = Shared Memory + Shared Bus (Bottleneck); Harvard = Separate Memory + Bus।",
        "K-Map কলাম ক্রম: `00, 01, 11, 10` (Gray Code); গ্রুপের আকার কেবল $2^n$।",
        "De Morgan: Break the line, change the sign।"
      ],
      tasks: [
        "৪-ভেরিয়েবল K-Map এ চার কোণার চারটি ঘর `m(0), m(2), m(8), m(10)` একসাথে একটি Quad গ্রুপ হতে পারে কি? হলে এক্সপ্রেশন কী হবে?",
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
        "SR, D, JK ও T Flip-Flop এর বৈশিষ্ট্য",
        "2's Complement দিয়ে ঋণাত্মক সংখ্যা ও বিয়োগ",
        "Signed Overflow ধরার ২-সেকেন্ডের কৌশল",
        "IEEE-754 Single Precision (32-bit) ফ্লোটিং পয়েন্ট"
      ],
      dialogue: [
        { speaker: "Narrator", text: "রাশেদ ৮-বিট বাইনারিতে `-5` লিখতে গিয়ে Sign-Magnitude বনাম 2's Complement নিয়ে গোলমাল পাকিয়েছে।" },
        { speaker: "রাশেদ", text: "প্রীতম স্যার, সামনে একটা `1` বসালেই তো মাইনাস হয়ে যেত! এত কষ্ট করে বিট উল্টিয়ে `+1` যোগ করার কী দরকার?" },
        { speaker: "হুসাইন", text: "দুটো বড় কারণ আছে। এক: সাধারণ Sign-Magnitude এ `+0` (`0000`) আর `-0` (`1000`) দুটো শূন্য তৈরি হয়। দুই: 2's Complement এ CPU এর আলাদা Subtractor সার্কিটই লাগে না — `A - B` মানেই `A + (-B)`!" },
        { speaker: "আব্দুল্লাহ", text: "আর JK Flip-Flop এ $J=1, K=1$ হলে কী হয়?" },
        { speaker: "হুসাইন", text: "SR এ $S=1, R=1$ ছিল নিষিদ্ধ (Invalid), কিন্তু JK সেটিকে দারুণ কাজে লাগিয়ে দিয়েছে — **Toggle** (`0` থাকলে `1`, `1` থাকলে `0`)!" }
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
      exampleTitle: "হাতে-কলমে রূপান্তর — `-6.5` কে IEEE-754 (32-bit) এ প্রকাশ",
      exampleCode: "// ধাপ ১: চিহ্ন ঋণাত্মক, তাই Sign bit S = 1\n// ধাপ ২: 6.5 এর বাইনারি = 110.1\n// ধাপ ৩: Normalize করো -> 1.101 x 2^2  (এখানে true exponent = 2)\n// ধাপ ৪: Biased Exponent E = 2 + 127 = 129 = 10000001\n// ধাপ ৫: Mantissa (দশমিকের পরের অংশ, ২৩ বিট) = 10100000000000000000000\n// চূড়ান্ত 32-bit: 1 | 10000001 | 10100000000000000000000",
      mistakes: [
        {
          title: "Unsigned Carry কে Signed Overflow ভাবা",
          wrong: "শেষ বিট থেকে Carry-out `1` বের হলেই Overflow হয়েছে।",
          right: "Signed 2's Complement এ শেষ Carry-out বাদ দেওয়া হয়; Overflow হয় কেবল $C_{in} \\neq C_{out}$ হলে।",
          why: "যেমন `-1 + (-1)` এ Carry-out `1` আসে কিন্তু উত্তর `-2` একদম সঠিক।"
        },
        {
          title: "IEEE-754 এ Bias 127 যোগ করতে ভুলে যাওয়া",
          wrong: "Exponent 2 এর জন্য সরাসরি `00000010` লেখা।",
          right: "Single Precision এ সবসময় `true_exp + 127` লিখতে হয় (Double Precision এ `+1023`)।",
          why: "Bias ব্যবহার করলে ঋণাত্মক exponent ও ধনাত্মক সংখ্যা হিসেবে সহজে তুলনা করা যায়।"
        }
      ],
      recap: [
        "JK ($1,1$) = Toggle; D = Delay; T = Toggle।",
        "2's Complement শর্টকাট: ডান থেকে প্রথম `1` রেখে বাকি সব উল্টাও।",
        "IEEE-754 (32-bit) = 1 Sign + 8 Exponent (Bias 127) + 23 Mantissa।"
      ],
      tasks: [
        "৪-বিট 2's Complement এ `0110 (+6)` আর `0101 (+5)` যোগ করে দেখো Overflow হয় কি না।",
        "`+12.25` কে IEEE-754 Single Precision ফরম্যাটে রূপান্তর করো।"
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
        { speaker: "Narrator", text: "আব্দুল্লাহ খাতায় ৪টা রেজিস্টারের প্রতিটির সাথে প্রতিটি যুক্ত করতে গিয়ে মাকড়সার জাল বানিয়ে ফেলেছে।" },
        { speaker: "আব্দুল্লাহ", text: "প্রীতম স্যার, মাত্র ৪টা রেজিস্টারেই এতগুলো তার লাগছে! CPU তে ৩২টা রেজিস্টার থাকলে তো বোর্ডে জায়গাই হবে না!" },
        { speaker: "হুসাইন", text: "ঠিক ধরেছিস! শহরের প্রতিটা বাড়ি থেকে প্রতিটা বাড়িতে আলাদা রাস্তা থাকে না — একটা **মেইন রোড (Common Bus)** থাকে। সিলেক্ট লাইন (`S1, S0`) বলে দেয় কোন রেজিস্টার রাস্তায় ডেটা ছাড়বে, আর যার `LD` (Load) পিন `1` সে ডেটা তুলে নেবে!" },
        { speaker: "সাদাত", text: "আর RTL এ `$P: R2 \\leftarrow R1$` মানে কী?" },
        { speaker: "হুসাইন", text: "খুব সোজা — যখন কন্ট্রোল সিগন্যাল $P = 1$ হবে, তখন $R1$ এর কন্টেন্ট $R2$ তে কপি হবে (মনে রাখিস, $R1$ এর মান কিন্তু মুছবে না)!" }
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
        headers: ["ধরন", "অপারেশন", "ফলাফল (`1011` থেকে)", "বৈশিষ্ট্য"],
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
      hook: "মেমোরি থেকে একটা নির্দেশনা এনে CPU কীভাবে চালায়? $T_0, T_1, T_2, T_3$ এর পুরো গল্পটা মুখস্থ নয়, বুঝে নাও।",
      roadmap: [
        "Mano Basic Computer এর মূল রেজিস্টারসমূহ (PC, AR, IR, DR, AC)",
        "১৬-বিট Instruction Format (`I` + `Opcode` + `Address`)",
        "Instruction Cycle এর ৪ ধাপ ($T_0, T_1, T_2, T_3$)",
        "Direct (`I=0`) বনাম Indirect (`I=1`) Addressing"
      ],
      dialogue: [
        { speaker: "Narrator", text: "ক্লাসে Mano বইয়ের Basic Computer এর রেজিস্টারগুলো দেখে রাশেদের মাথা ঘুরছে।" },
        { speaker: "রাশেদ", text: "PC, AR, IR, DR, AC — এত রেজিস্টার! কোনটার কাজ কী মনেই থাকে না!" },
        { speaker: "প্রীতম স্যার", text: "আমাদের লাইব্রেরির কথা ভাবো! **PC (Program Counter)** হলো লিস্ট — পরের কোন তাকের বই আনব। **AR (Address Register)** হলো সেই তাকের ঠিকানা ধরে রাখা হাত। বইটা তুলে এনে পড়ার টেবিলে রাখলে সেটা **IR (Instruction Register)**।" },
        { speaker: "আব্দুল্লাহ", text: "আর বইয়ের ভেতরের ডেটা তুলে আনলে **DR (Data Register)**, আর সব হিসাব-নিকাশ করার খাতা হলো **AC (Accumulator)**!" },
        { speaker: "হুসাইন", text: "একদম! আর যদি তাকের ওই জায়গায় আসল ডেটার বদলে *আরেকটা তাকের ঠিকানা* লেখা থাকে — সেটাই **Indirect Addressing (`I = 1`)**, যার জন্য $T_3$ ধাপে মেমোরি আরেকবার পড়তে হয়!" }
      ],
      insight: "প্রতিটি নির্দেশনা একই ছন্দে চলে: $T_0, T_1$ এ Fetch, $T_2$ এ Decode, $I=1$ হলে $T_3$ এ Indirect Address পড়া, তারপর Execute।",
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
          ["PC (Program Counter)", "12-bit", "পরবর্তী নির্দেশনার মেমোরি ঠিকানা রাখে"],
          ["AR (Address Register)", "12-bit", "মেমোরি অ্যাক্সেসের বর্তমান ঠিকানা ধরে"],
          ["IR (Instruction Register)", "16-bit", "মেমোরি থেকে আনা বর্তমান নির্দেশনা রাখে"],
          ["DR (Data Register)", "16-bit", "মেমোরি থেকে আনা অপারেন্ড ডেটা রাখে"],
          ["AC (Accumulator)", "16-bit", "ALU এর সব হিসাবের ফলাফল এখানে জমা হয়"]
        ]
      },
      exampleTitle: "হাতে-কলমে ট্রেসিং — `ADD` নির্দেশনা (Direct Mode, $D_1=1, I=0$)",
      exampleCode: "T0: AR <- PC                        // ঠিকানা AR এ নেওয়া হলো\nT1: IR <- M[AR],  PC <- PC + 1      // নির্দেশনা Fetch ও PC বৃদ্ধি\nT2: D1 <- Decode(IR[12-14]), AR <- IR[0-11], I <- IR[15]\nT3: (I = 0 তাই Indirect ধাপ লাগবে না)\nD1T4: DR <- M[AR]                   // মেমোরি থেকে অপারেন্ড আনা\nD1T5: AC <- AC + DR, E <- Cout, SC <- 0  // যোগ করে কাউন্টার রিসেট!",
      mistakes: [
        {
          title: "Execute শেষে `SC <- 0` লিখতে ভুলে যাওয়া",
          wrong: "D1T5: AC <- AC + DR (SC রিসেট না করা)",
          right: "D1T5: AC <- AC + DR, E <- Cout, SC <- 0",
          why: "Sequence Counter (`SC`) শূন্য না করলে CPU পরের নির্দেশনা Fetch করতে $T_0$ তে ফিরতে পারবে না।"
        },
        {
          title: "Memory-reference নির্দেশনায় $D_7$ ধরা",
          wrong: "Opcode `111` ($D_7$) কে Memory-reference ভাবা।",
          right: "$D_0$ থেকে $D_6$ হলো Memory-reference; $D_7$ (`111`) হলো Register-reference ($I=0$) বা I/O ($I=1$) নির্দেশনা।",
          why: "এজন্যই Indirect শর্তে $D_7' I T_3$ লেখা হয়।"
        }
      ],
      recap: [
        "$T_0$: `AR <- PC`; $T_1$: `IR <- M[AR], PC <- PC + 1`; $T_2$: Decode।",
        "$D_7' I T_3$: Indirect addressing এ `AR <- M[AR]`।",
        "প্রতিটি নির্দেশনার শেষ ধাপে অবশ্যই `SC <- 0`।"
      ],
      tasks: [
        "`LDA` (Load to AC, $D_2$) নির্দেশনার জন্য $T_4$ ও $T_5$ ধাপের RTL লেখো।",
        "যদি $D_7 = 1$ এবং $I = 0$ হয়, তবে সেটি কোন ধরনের নির্দেশনা?"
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
        { speaker: "Narrator", text: "হুসাইন, আব্দুল্লাহ আর রাশেদ ক্যান্টিনে ভেন্ডিং মেশিন আর রেস্টুরেন্টের শেফের তুলনা করছে।" },
        { speaker: "প্রীতম স্যার", text: "ধরো একটা কফি ভেন্ডিং মেশিন — বাটন চাপলেই ১ সেকেন্ডে কফি চলে আসে। কিন্তু তুমি যদি বলো 'আজকে কফির বদলে খিচুড়ি দাও', পুরো মেশিন ভেঙে নতুন তার জোড়া লাগাতে হবে! এটাই **Hardwired Control Unit**।" },
        { speaker: "আব্দুল্লাহ", text: "আর রেস্টুরেন্টের শেফ? রেসিপি বইয়ে নতুন আইটেম লিখে দিলেই সে রান্না করে দিতে পারবে — যদিও একটু সময় বেশি লাগে।" },
        { speaker: "সাদাত", text: "তার মানে ওই রেসিপি বইটাই হলো **Control Memory**, আর শেফের পদ্ধতিটাই **Microprogrammed Control Unit**!" }
      ],
      insight: "গতি সবচেয়ে জরুরি হলে (যেমন RISC) **Hardwired Control**, আর জটিল নির্দেশনা ও সহজে আপডেট করার সুবিধা চাইলে (যেমন CISC) **Microprogrammed Control**।",
      steps: [
        "**Hardwired Control:** ডিকোডার, কাউন্টার ও লজিক গেট দিয়ে সরাসরি কন্ট্রোল সিগন্যাল তৈরি হয়। খুব দ্রুত, কিন্তু নতুন নির্দেশনা যোগ করতে হার্ডওয়্যার পুনর্গঠন লাগে।",
        "**Microprogrammed Control:** কন্ট্রোল সিগন্যালগুলোকে **Microinstruction** আকারে **Control Memory (ROM)** তে রাখা হয়। **CAR (Control Address Register)** পরের মাইক্রোইন্সট্রাকশনের ঠিকানা ধরে।",
        "**Mapping:** মেইন নির্দেশনার Opcode কে Control Memory এর শুরুর ঠিকানায় রূপান্তর করাকে Mapping বলে।",
        "**Horizontal বনাম Vertical:** Horizontal এ প্রতিটি কন্ট্রোল সিগন্যালের জন্য আলাদা বিট থাকে (বেশি সমান্তরাল কাজ, বড় শব্দ); Vertical এ এনকোড করা থাকে (ছোট মেমোরি, ডিকোডার লাগে)।"
      ],
      table: {
        title: "Hardwired বনাম Microprogrammed Control Unit",
        headers: ["বৈশিষ্ট্য", "Hardwired", "Microprogrammed"],
        rows: [
          ["বাস্তবায়ন", "লজিক গেট ও ফ্লিপ-ফ্লপ সার্কিট", "Control Memory (ROM) এ মাইক্রোপ্রোগ্রাম"],
          ["গতি", "খুব দ্রুত", "মেমোরি পড়তে হয় বলে তুলনামূলক ধীর"],
          ["পরিবর্তনশীলতা", "কঠিন (সার্কিট বদলাতে হয়)", "সহজ (কেবল মাইক্রোকোড আপডেট)"],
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
        { speaker: "Narrator", text: "ক্যাম্পাস লাইব্রেরিতে হুসাইন একটা বই খোঁজার চারটা কায়দা দেখাচ্ছে।" },
        { speaker: "হুসাইন", text: "ধরো আমার হাতেই কলমটা আছে — এটা **Immediate Mode** (ডেটা নির্দেশনার ভেতরেই)। বললাম '৩০০ নম্বর লকারে আছে' — এটা **Direct Mode**।" },
        { speaker: "রাশেদ", text: "আর যদি ৩০০ নম্বর লকারে গিয়ে দেখি একটা চিরকুটে লেখা '৫০০ নম্বর লকারে যাও'?" },
        { speaker: "প্রীতম স্যার", text: "একদম! ওটাই **Indirect Mode** ($EA = M[A]$)! আর যদি বলি 'তুমি যেখানে দাঁড়িয়ে আছো (PC), তার থেকে ৫ কদম সামনে যাও' — ওটা হলো **PC-Relative Mode** ($EA = PC + \\text{Offset}$)!" },
        { speaker: "আব্দুল্লাহ", text: "আচ্ছা, RISC আর CISC এর মূল তফাৎ কী?" },
        { speaker: "হুসাইন", text: "RISC হলো সহজ ও একই মাপের নির্দেশনা — পাইপলাইনে ফটাফট চলে আর পাওয়ার কম খায়। CISC হলো ভারী ও নানা মাপের নির্দেশনা — একটা নির্দেশনায় অনেক কাজ করে।" }
      ],
      insight: "Effective Address (EA) বের করার সময় PC-Relative মোডে **সবসময় updated PC** (অর্থাৎ পরের নির্দেশনার ঠিকানা) এর সাথে Offset যোগ করতে হয়!",
      steps: [
        "**Instruction Formats:** 3-Address (`ADD R1, A, B`), 2-Address (`MOV R1, A; ADD R1, B`), 1-Address (Accumulator: `LOAD A; ADD B`), 0-Address (Stack: `PUSH A; PUSH B; ADD`)।",
        "**Addressing Modes:** Immediate (ডেটাই অ্যাড্রেস ফিল্ডে), Direct ($EA = A$), Indirect ($EA = M[A]$), Indexed ($EA = A + XR$), PC-Relative ($EA = PC_{next} + A$)।",
        "**RISC (Reduced Instruction Set):** Fixed-length instruction, Load/Store architecture (ALU কেবল রেজিস্টারে কাজ করে), বেশি রেজিস্টার, সহজ পাইপলাইন।",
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
          wrong: "নির্দেশনা 200 তে (2-word লম্বা) আর Offset = 50 হলে $EA = 200 + 50 = 250$।",
          right: "Fetch এর পর $PC = 202$, তাই $EA = 202 + 50 = 252$!",
          why: "ডিকোড হওয়ার আগেই PC পরবর্তী নির্দেশনার ঠিকানায় পৌঁছে যায়।"
        },
        {
          title: "RISC এ সরাসরি Memory-to-Memory ADD ভাবা",
          wrong: "RISC সরাসরি দুটো মেমোরি লোকেশন যোগ করে।",
          right: "RISC হলো Load/Store আর্কিটেকচার — আগে রেজিস্টারে `LOAD`, তারপর `ADD`, তারপর `STORE`।",
          why: "এতে প্রতিটি নির্দেশনা ১ ক্লক সাইকেলে শেষ করা সহজ হয়।"
        }
      ],
      recap: [
        "0-Address = Stack, 1-Address = AC, 2/3-Address = General Registers।",
        "PC-Relative: $EA = PC_{\\text{next}} + \\text{Offset}$।",
        "RISC = Fixed-length + Load/Store + Hardwired; CISC = Variable-length + Microprogrammed।"
      ],
      tasks: [
        "ঠিকানা 300 এ থাকা একটি 2-word নির্দেশনার Address ফিল্ড 45 এবং Index Register `XR = 10`। Direct, Indexed ও PC-Relative মোডে EA বের করো।",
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
        { speaker: "Narrator", text: "ক্যালকুলেটর ছাড়া `(-3) x 2` বাইনারিতে গুণ করতে গিয়ে রাশেদ আটকে গেছে।" },
        { speaker: "রাশেদ", text: "সাধারণ শিফট-অ্যান্ড-অ্যাড তো শুধু ধনাত্মক সংখ্যায় কাজ করে! মাইনাস এলেই উত্তর ভুল!" },
        { speaker: "হুসাইন", text: "এজন্যই অ্যান্ড্রু বুথ বানালেন **Booth's Algorithm**! এখানে $Q$ এর শেষ বিট $Q_0$ আর একটা বাড়তি বিট $Q_{-1}$ পাশাপাশি রেখে দেখা হয়।" },
        { speaker: "আব্দুল্লাহ", text: "দুটো একই হলে (`00` বা `11`) কিছুই যোগ-বিয়োগ করতে হয় না — শুধু ডানে Arithmetic Shift! আর `10` দেখলে $A \\leftarrow A - M$, `01` দেখলে $A \\leftarrow A + M$!" },
        { speaker: "প্রীতম স্যার", text: "একদম ঠিক! এতে একটানা অনেকগুলো `1` থাকলে অযথা বারবার যোগ করতে হয় না, আবার Signed সংখ্যাও নির্ভুল গুণ হয়।" }
      ],
      insight: "Booth's Algorithm এ কেবল `10` (বিয়োগ) এবং `01` (যোগ) ধাপে গণনা হয়, আর প্রতিটি ধাপের শেষে বাধ্যতামূলক **Arithmetic Shift Right (`ashr`)** করতে হয়।",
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
      match: /memory|cache|virtual|paging|tlb|mapping/,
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
        { speaker: "Narrator", text: "পরীক্ষার রাতে হুসাইনের পড়ার টেবিলে ৩টা নোটখাতা খোলা, আর বাকি ২০টা বই আলমারিতে তোলা।" },
        { speaker: "আব্দুল্লাহ", text: "সব বই টেবিলে আনিস না কেন?" },
        { speaker: "হুসাইন", text: "টেবিলটা ছোট (এটাই **Cache**), আর আলমারিটা বড় (**RAM**)। এখন যে চ্যাপ্টার পড়ছি সেটা আর তার পরের পাতাগুলো হাতের কাছে রাখলেই ৯৫% সময় আলমারিতে উঠতে হয় না — এটাই **Temporal & Spatial Locality**!" },
        { speaker: "সাদাত", text: "আর Direct Mapping আর Set-Associative এর পার্থক্য কী?" },
        { speaker: "প্রীতম স্যার", text: "Direct Mapping মানে প্রতিটি বইয়ের জন্য টেবিলে নির্দিষ্ট একটাই জায়গা (`Block % Lines`) — একই জায়গায় দুইটা বই পড়লেই ঝগড়া (Conflict Miss)! আর 2-Way Set-Associative মানে প্রতিটি স্লটে ২টা বই রাখার জায়গা আছে, তাই ঝগড়া অনেক কমে!" }
      ],
      insight: "মেমোরি অ্যাড্রেসের বিট সবসময় তিন ভাগে ভাঙে: $\\text{Address Bits} = \\text{Tag} + \\text{Index (Set)} + \\text{Block Offset}$।",
      steps: [
        "**Locality of Reference:** Temporal (এখন ব্যবহৃত ডেটা আবার লাগবে) এবং Spatial (কাছাকাছি ঠিকানার ডেটা শিগগিরই লাগবে)।",
        "**বিট বিভাজনের সূত্র:** $\\text{Offset} = \\log_2(\\text{Block Size})$, $\\text{Index} = \\log_2(\\text{Number of Sets})$, $\\text{Tag} = \\text{Total Bits} - \\text{Index} - \\text{Offset}$।",
        "**AMAT (Average Memory Access Time):** $\\text{AMAT} = \\text{Hit Time} + (\\text{Miss Rate} \\times \\text{Miss Penalty})$।",
        "**Virtual Memory ও TLB:** RAM এর চেয়ে বড় প্রোগ্রাম চালাতে ডিস্ককে ব্যবহার করা হয়। Virtual-to-Physical অনুবাদ দ্রুত করতে Page Table এর ক্যাশ হিসেবে **TLB** কাজ করে।"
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
        { speaker: "Narrator", text: "হোস্টেলে তিন বন্ধু মিলে ১০টা শার্ট ধোয়া, শোকানো আর ইস্ত্রি করার প্ল্যান করছে।" },
        { speaker: "রাশেদ", text: "একটা শার্ট ধুয়ে, শুকিয়ে, ইস্ত্রি শেষ করে তবেই পরেরটা ধরলে তো রাত পার হয়ে যাবে!" },
        { speaker: "হুসাইন", text: "তাই তো **Pipelining**! আমি ১ নম্বর শার্ট ধুয়ে আব্দুল্লাহকে শুকাতে দেব, আর সেই ফাঁকে ২ নম্বর শার্ট ধোয়া শুরু করব! কেউ বসে থাকবে না।" },
        { speaker: "আব্দুল্লাহ", text: "কিন্তু যদি ২ নম্বর শার্টের পকেটে ১ নম্বর শার্টের বেল্ট লাগে, আর ১ নম্বর শার্ট তখনো শুকায়নি?" },
        { speaker: "হুসাইন", text: "ওটাই হলো **Data Hazard (RAW)**! তখন ১ সাইকেল অপেক্ষা (Stall/Bubble) করতে হয়, অথবা কাজ শেষ হওয়ামাত্রই মাঝপথ থেকে হাতে হাতে দিয়ে দেওয়া যায় — যার নাম **Forwarding**!" }
      ],
      insight: "Pipelining একটি নির্দেশনার সময় (Latency) কমায় না, বরং প্রতি সাইকেলে কাজ শেষের হার (**Throughput**) বাড়িয়ে দেয়।",
      steps: [
        "**৫টি ক্লাসিক স্টেজ:** `IF` (Fetch) -> `ID` (Decode) -> `EX` (Execute) -> `MEM` (Memory) -> `WB` (Write Back)।",
        "**মোট সাইকেল ও Speedup:** $k$ স্টেজ এবং $n$ টি নির্দেশনার জন্য মোট সাইকেল $= k + n - 1$। আদর্শ Speedup $S = \\frac{n \\cdot k}{k + n - 1}$, যা $n$ বড় হলে $k$ এর কাছাকাছি যায়।",
        "**৩টি Hazard:** (১) **Structural** — হার্ডওয়্যার সংকট (যেমন একটাই মেমোরি); (২) **Data (RAW)** — আগের নির্দেশনার ফলাফল পরেরটির দরকার; (৩) **Control** — Branch (`BEQ`) কোন দিকে যাবে তা আগে জানা যায় না।",
        "**সমাধান:** Structural -> আলাদা Instruction/Data ক্যাশ; Data -> **Forwarding** (Load-use এ ১টি Stall); Control -> **Branch Prediction**।"
      ],
      table: {
        title: "৩ ধরনের Pipeline Hazard ও সমাধান",
        headers: ["Hazard ধরন", "কেন ঘটে", "প্রধান সমাধান"],
        rows: [
          ["Structural Hazard", "দুটি স্টেজ একসাথে একই হার্ডওয়্যার চায়", "আলাদা I-Cache ও D-Cache"],
          ["Data Hazard (RAW)", "পরের নির্দেশনা আগেরটির রেজিস্টার ফলাফল চায়", "Data Forwarding (Bypassing) / Stall"],
          ["Control Hazard", "Branch এর শর্ত না জানা পর্যন্ত পরের ঠিকানা অনিশ্চিত", "Branch Prediction / Delayed Branch"]
        ]
      },
      exampleTitle: "হাতে-কলমে অঙ্ক — ৫-স্টেজ পাইপলাইনে ১০০টি নির্দেশনার Speedup",
      exampleCode: "// দেওয়া আছে: k = 5 স্টেজ, n = 100 নির্দেশনা\n// Non-pipelined সাইকেল = n x k = 100 x 5 = 500 সাইকেল\n// Pipelined সাইকেল     = k + n - 1 = 5 + 100 - 1 = 104 সাইকেল\n// Speedup S            = 500 / 104 = 4.81x (আদর্শ সর্বোচ্চ 5x এর কাছাকাছি!)",
      mistakes: [
        {
          title: "পাইপলাইন একটি নির্দেশনার Latency কমায় বলে লেখা",
          wrong: "Pipelining প্রতিটি নির্দেশনাকে ৫ গুণ দ্রুত শেষ করে।",
          right: "একটি নির্দেশনার Latency একই (বা ল্যাচের কারণে সামান্য বেশি) থাকে; শুধু Throughput বাড়ে।",
          why: "প্রতিটি নির্দেশনাকে এখনো সবগুলো $k$ স্টেজ পার হতেই হয়।"
        },
        {
          title: "Load-Use Data Hazard এ Forwarding দিলেই ০ Stall ভাবা",
          wrong: "`LW R1, 0(R2)` এর পরের লাইনে `ADD R3, R1, R4` এ কোনো Stall লাগবে না।",
          right: "Load এর ডেটা `MEM` স্টেজের শেষে পাওয়া যায়, তাই Forwarding থাকলেও **১টি Stall (Bubble)** লাগবেই।",
          why: "ALU (`EX`) স্টেজ `MEM` এর আগেই ডেটা চায়।"
        }
      ],
      recap: [
        "মোট সাইকেল $= k + n - 1$; Speedup $= \\frac{nk}{k + n - 1}$।",
        "Hazard ৩টি: Structural (হার্ডওয়্যার), Data (RAW), Control (Branch)।",
        "ALU-to-ALU RAW এ Forwarding দিয়ে ০ Stall; Load-Use এ ১ Stall।"
      ],
      tasks: [
        "৪-স্টেজ পাইপলাইনে ২০টি নির্দেশনা চালাতে কত সাইকেল লাগবে এবং Speedup কত হবে?",
        "RAW, WAR এবং WAW — এই তিনটি Data Dependency এর মধ্যে ক্লাসিক ইন-অর্ডার পাইপলাইনে কোনটি মূল সমস্যা সৃষ্টি করে?"
      ]
    },
    {
      id: "cad_io_dma",
      course: "cad",
      match: /i\/o|io|dma|interrupt|polling/,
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
        { speaker: "Narrator", text: "তিন বন্ধু মিলে হোস্টেলে পিজ্জা অর্ডার করেছে। এখন অপেক্ষার পালা।" },
        { speaker: "রাশেদ", text: "আমি প্রতি ১০ সেকেন্ড পরপর দরজা খুলে দেখব ডেলিভারি ম্যান এলো কি না!" },
        { speaker: "প্রীতম স্যার", text: "তাহলে তো তোর পড়াশোনা লাটে উঠবে! এটাই হলো **Programmed I/O (Polling)** — CPU খালি স্ট্যাটাস বিট চেক করে সময় নষ্ট করে।" },
        { speaker: "আব্দুল্লাহ", text: "তার চেয়ে আমি পড়তে থাকি; ডেলিভারি ম্যান এসে কলিং বেল বাজালে দরজা খুলব!" },
        { speaker: "হুসাইন", text: "দারুণ! কলিং বেলটাই হলো **Interrupt**! আর যদি বাড়ির দারোয়ানকে বলে রাখি 'পিজ্জা এলে সরাসরি টেবিলে রেখে শুধু শেষে একবার জানিও' — তাহলে ওই দারোয়ানই হলো **DMA Controller**! বড় ফাইল ট্রান্সফারে CPU কে একদমই বিরক্ত করে না।" }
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
          ["Programmed I/O (Polling)", "সর্বোচ্চ (Busy-wait)", "0 টি", "অতি ক্ষুদ্র এমবেডেড ডিভাইস"],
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
      recap: [
        "Polling = বারবার চেক (অপচয়); Interrupt = রেডি হলে কলিং বেল; DMA = দারোয়ান (সরাসরি RAM ট্রান্সফার)।",
        "DMA এর দুটি গুরুত্বপূর্ণ সিগন্যাল: `BR` (Bus Request) ও `BG` (Bus Grant)।",
        "Cycle Stealing এ DMA ১ সাইকেল বাস ধার নিয়ে ১ ওয়ার্ড পাঠিয়ে আবার ছেড়ে দেয়।"
      ],
      tasks: [
        "একটি হাই-স্পিড SSD থেকে ১ মেগাবাইট ডেটা RAM এ তুলতে Interrupt-Driven I/O এর বদলে DMA ব্যবহার করা হয় কেন?",
        "Daisy-Chaining Priority Interrupt এ CPU এর সবচেয়ে কাছে থাকা ডিভাইসের অগ্রাধিকার বেশি না কম?"
      ]
    }
  ];

  function getBlogStory(topic) {
    if (!topic) return null;
    const text = ((topic.shortTitle || "") + " " + (topic.title || "") + " " + (topic.folder || "")).toLowerCase();
    for (const s of STORIES) {
      if (s.course === topic.course && s.match.test(text)) return s;
    }
    return STORIES.find((s) => s.course === topic.course) || STORIES[0];
  }

  window.BLOG_STORIES = STORIES;
  window.getBlogStory = getBlogStory;
})();
