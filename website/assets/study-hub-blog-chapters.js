/* Chained Story-Concept Blog Chapters (v289)
   Flow per blog:
   Story Part 1 (Separate-Paragraph Classroom Dialogue) -> Clear Sub-Topic 1 + Commented Core Code
   -> Story Part 2 (same conversation continues) -> Sub-Topic 2 + Code
   -> Story Part 3 (same conversation continues) -> Sub-Topic 3 + Code
   -> পুরো Recap -> একনজরে (Exam-Night Sheet) */
(function(){
  window.BLOG_STORY_CHAPTERS = {
    /* ==================== 1. oop_jvm (oop_1: JVM & Basics) ==================== */
    oop_jvm: {
      storyTitle: "ল্যাবের ১ম দিন: এক কোড কীভাবে উইন্ডোজ আর লিনাক্স দুই জায়গাতেই চলে?",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "OOP ল্যাবের প্রথম দিন। রাশেদ পেনড্রাইভ থেকে বাসায় বানানো C প্রোগ্রামের `.exe` ফাইলটা ল্যাবের লিনাক্স পিসিতে চালাতে গিয়ে বারবার এরর খাচ্ছে।" },
            { speaker: "Rashed", text: "ধূর! বাসার উইন্ডোজ পিসিতে তো একদম ঠিকঠাক চলল, ল্যাবের লিনাক্সে এসে `.exe` ওপেনই হচ্ছে না কেন?" },
            { speaker: "Abdullah", text: "কারণ C-এর `.exe` সরাসরি উইন্ডোজের মেশিন কোড! লিনাক্স ওই ভাষা বুঝবে কীভাবে?" },
            { speaker: "Hussain", text: "এই ঝামেলা মেটাতেই তো স্যার আমাদের জাভা পড়াচ্ছেন। জাভা সরাসরি `.exe` বানায় না — আগে বানায় **Bytecode (`.class`)**, যা সব OS-এর নিজস্ব **JVM** চালাতে পারে।" },
            { speaker: "Jalal Sir", text: "ঠিক বলেছ! এটাই জাভার **WORA — Write Once, Run Anywhere**। চলো JDK, JRE আর JVM-এর পার্থক্যটা পরিষ্কার করে বুঝি।" }
          ],
          topicTitle: "JDK, JRE, JVM এবং Bytecode (WORA)",
          explanation: "C বা C++ কোড কম্পাইল করলে সরাসরি নির্দিষ্ট OS-এর মেশিন কোড (`.exe`) তৈরি হয়, তাই উইন্ডোজের `.exe` লিনাক্সে চলে না। কিন্তু জাভায় `javac` কম্পাইলার `.java` সোর্স কোডকে সরাসরি মেশিন কোডে না বানিয়ে **Bytecode (`.class`)** বানায়। পরে প্রতিটি OS-এর নিজস্ব **JVM** সেই Bytecode-কে লাইন-বাই-লাইন বা JIT দিয়ে মেশিন কোডে চালিয়ে দেয়। এটাই **Write Once, Run Anywhere (WORA)**।",
          bullets: [
            "**JDK (Java Development Kit)**: ডেভেলপারের পুরো টুলবক্স (`javac` কম্পাইলার + JRE + ডিবাগার)।",
            "**JRE (Java Runtime Environment)**: প্রোগ্রাম চালানোর পরিবেশ (JVM + স্ট্যান্ডার্ড লাইব্রেরি)।",
            "**JVM (Java Virtual Machine)**: Bytecode চালায় এবং মেমোরি/Garbage Collection সামলায় — JVM নিজে প্ল্যাটফর্ম-নির্ভর, কিন্তু Bytecode প্ল্যাটফর্ম-স্বাধীন!"
          ],
          code: "// 1. সোর্স কোড লেখা: Hello.java\npublic class Hello {\n  // 2. javac Hello.java -> তৈরি হবে Hello.class (Bytecode)\n  // 3. java Hello       -> JVM Bytecode রান করবে\n  public static void main(String[] args) {\n    System.out.println(\"CSE-66 Ready!\");\n  }\n}",
          lang: "java",
          output: "CSE-66 Ready!"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "রাশেদ `javac Hello.java` আর `java Hello` চালিয়ে স্ক্রিনে আউটপুট দেখে খুশি হলো, কিন্তু হঠাৎ প্রথম লাইনের দিকে তাকিয়ে ভ্রু কুঁচকাল।" },
            { speaker: "Rashed", text: "আচ্ছা হুসাইন, একটা লাইন প্রিন্ট করতে `public static void main(String[] args)` এত বড় মন্ত্র লিখতে হয় কেন? এর থেকে `static` বাদ দিলে কী হবে?" },
            { speaker: "Shahadat", text: "হ্যাঁ, আমিও ভাবছিলাম! শুধু `void main()` লিখলে কি JVM মানবে না?" },
            { speaker: "Hussain", text: "একদম মানবে না! কারণ JVM প্রোগ্রাম চালুর সময় কোনো অবজেক্ট না বানিয়েই সরাসরি ক্লাসের নাম ধরে `main()` কল করে — তাই `static` আর `public` দুটোই বাধ্যতামূলক।" },
            { speaker: "Abdullah", text: "এই লাইনটার প্রতিটা শব্দের ব্যাখ্যা আর `System.out.println()`-এর ভেতরের গল্প কিন্তু মিডে সরাসরি আসে!" }
          ],
          topicTitle: "`public static void main(String[] args)` ও `System.out.println()`-এর ব্যবচ্ছেদ",
          explanation: "JVM যখন প্রোগ্রাম শুরু করে, তখন সে নির্দিষ্ট এই সিগনেচারটাই খোঁজে। প্রতিটি শব্দের আলাদা দায়িত্ব আছে — একটাও ভুল হলে রানটাইমে `Main method not found` এরর দেখাবে।",
          bullets: [
            "**public**: JVM ক্লাসের বাইরে থেকে এই মেথড কল করে, তাই `public` না হলে অ্যাক্সেস পাবে না।",
            "**static**: কোনো অবজেক্ট (`new Hello()`) না বানিয়েই JVM সরাসরি `Hello.main()` চালাতে পারে।",
            "**void**: `main()` JVM-কে কোনো মান রিটার্ন করে না।",
            "**String[] args**: টার্মিনাল থেকে পাঠানো কমান্ড-লাইন আর্গুমেন্ট ধরে রাখে।",
            "**System.out.println()**: `System` (ক্লাস) → `out` (`PrintStream`-এর `static` অবজেক্ট) → `println()` (প্রিন্ট করে নতুন লাইন দেয়)।"
          ],
          code: "import java.util.Scanner;\n\npublic class InputDemo {\n  public static void main(String[] args) {\n    // System.in = কীবোর্ড থেকে স্ট্যান্ডার্ড ইনপুট স্ট্রিম\n    Scanner sc = new Scanner(System.in);\n    int roll = sc.nextInt(); // কীবোর্ড থেকে পূর্ণসংখ্যা নেওয়া\n    System.out.println(\"Roll: \" + roll);\n  }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "ল্যাব শেষে খাতা গোছাতে গোছাতে শাহাদাত আগের কুইজের প্রশ্নপত্রটা বের করে সবার সামনে ধরল।" },
            { speaker: "Shahadat", text: "সব তো বুঝলাম, কিন্তু গত কুইজে True/False-এ এসেছিল `String` কি primitive data type? আমি `int`, `double`-এর পাশে দেখে True দাগিয়েছিলাম — স্যার জিরো দিয়ে দিয়েছেন!" },
            { speaker: "Rashed", text: "আরে! `String` প্রিমিটিভ না? আমরা তো রোজ `int`-এর মতোই `String name = \"Rashed\";` লিখি!" },
            { speaker: "Hussain", text: "ওখানেই তো ফাঁদ! খেয়াল কর, ৮টা Primitive টাইপের প্রথম অক্ষর ছোট হাতের (`int`, `double`, `boolean`), কিন্তু `String`-এর `S` বড় হাতের — কারণ `String` আসলে একটা **Class (Reference Type)**!" }
          ],
          topicTitle: "Primitive বনাম Reference Data Types ও Type Casting",
          explanation: "জাভায় **৮টি Primitive টাইপ** (`byte, short, int, long, float, double, char, boolean`) সরাসরি মান (value) ধরে রাখে এবং ছোট হাতের অক্ষরে শুরু হয়। অন্যদিকে **`String`, Array, Class, Interface** হলো **Reference Type** (বড় হাতের অক্ষরে শুরু হয়, Heap-এ অবজেক্ট হিসেবে থাকে)।",
          bullets: [
            "**Widening (Implicit Casting)**: ছোট থেকে বড় টাইপে অটোমেটিক হয় (`int → long → double`), ডেটা লস হয় না।",
            "**Narrowing (Explicit Casting)**: বড় থেকে ছোট টাইপে জোর করে করতে হয় (`(int) 9.8` → `9`), দশমিক অংশ বাদ পড়ে।"
          ],
          code: "int marks = 85;\ndouble d = marks;        // Widening: অটোমেটিক (85.0)\ndouble avg = 85.75;\nint rounded = (int) avg; // Narrowing: ম্যানুয়াল কাস্ট (85, .75 বাদ)\nString name = \"Rashed\";  // Reference type (Primitive নয়!)",
          lang: "java"
        }
      ],
      fullRecap: "পুরো গল্পে আমরা দেখলাম: রাশেদের `.exe` ফাইল অন্য OS-এ না চললেও জাভার `javac` কম্পাইলার সোর্স কোডকে প্ল্যাটফর্ম-স্বাধীন **Bytecode (`.class`)** বানায়, যা প্রতিটি OS-এর নিজস্ব **JVM** চালায়। প্রোগ্রাম চালু হতে JVM সরাসরি `public static void main(String[] args)` খোঁজে, ইনপুট নেয় `System.in` (`Scanner`) দিয়ে আর আউটপুট দেয় `System.out.println()` দিয়ে। সবশেষে বুঝলাম `int`/`double`-এর মতো ৮টি Primitive টাইপের সাথে `String` (Reference Type)-কে গুলিয়ে ফেলা যাবে না।",
      atAGlance: {
        title: "একনজরে — JVM & Basics (পরীক্ষার রাতের শিট)",
        points: [
          "**JDK = JRE + Dev Tools (`javac`)**; **JRE = JVM + Libraries**।",
          "**Bytecode** প্ল্যাটফর্ম-স্বাধীন, কিন্তু **JVM** প্ল্যাটফর্ম-নির্ভর।",
          "`public static void main(String[] args)` — `static` বাদ দিলে JVM অবজেক্ট ছাড়া কল করতে পারবে না।",
          "`System` = final class, `out` = `PrintStream` static field, `println()` = method; `System.in` = কীবোর্ড ইনপুট স্ট্রিম।",
          "**Trap:** `String` কোনো Primitive নয় — এটি Reference Type (Class)!"
        ]
      }
    },

    /* ==================== 2. oop_class_heap (oop_7: Class, Object & Heap) ==================== */
    oop_class_heap: {
      storyTitle: "একই বাড়ির দুই চাবি: Stack বনাম Heap আর `s1 = s2` রহস্য",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্যান্টিনে চায়ের কাপ হাতে বসে আব্দুল্লাহ টিস্যু পেপারে একটা বাড়ির নকশা আঁকল, আর রাশেদের দিকে বাড়িয়ে দিল।" },
            { speaker: "Abdullah", text: "রাশেদ, ধর এটা একটা ডুপ্লেক্স বাড়ির ব্লুপ্রিন্ট। এখন বল তো, এই কাগজের ভেতর কি তুই থাকতে পারবি?" },
            { speaker: "Rashed", text: "পাগল নাকি! কাগজে আবার থাকা যায়? এই নকশা দেখে ইট-বালু দিয়ে আসল বাড়ি বানাতে হবে!" },
            { speaker: "Hussain", text: "একদম ঠিক! কাগজের নকশাটা হলো **Class**, আর `new` দিয়ে **Heap Memory**-তে যে আসল বাড়িটা তৈরি হয় সেটাই হলো **Object**। আর তোর পকেটের চাবিটা (`s1`) থাকে **Stack**-এ!" }
          ],
          topicTitle: "Class, Object এবং `new` কীওয়ার্ডের কাজ",
          explanation: "**Class** হলো লজিক্যাল নকশা (Blueprint), যা মেমোরিতে অবজেক্টের জায়গা নেয় না। যখন `new Student()` লেখা হয়, তখন **Heap Memory**-তে আসল **Object** তৈরি হয় এবং তার ইনস্ট্যান্স ভ্যারিয়েবলগুলো ডিফল্ট মান (`int=0, String=null`) পায়।",
          bullets: [
            "**Reference Variable (`s1`)**: অবজেক্টের আসল ডেটা রাখে না, শুধু Heap-এ থাকা অবজেক্টের **ঠিকানা (Address)** রাখে Stack মেমোরিতে।",
            "**Anonymous Object**: `new Car().drive();` — কোনো রেফারেন্স ভ্যারিয়েবল ছাড়াই একবার ব্যবহারের জন্য তৈরি অবজেক্ট।"
          ],
          code: "class Student {\n  String name; // Instance variable -> Heap-এ থাকবে\n  int id;\n}\n// main()-এর ভেতর:\nStudent s1 = new Student(); // s1 (Stack) -> নতুন Student অবজেক্ট (Heap)\ns1.name = \"Rafi\";",
          lang: "java"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "চাবি আর বাড়ির উদাহরণটা বোঝার পর হুসাইন ব্যাগ থেকে Fall 2025-এর মিড প্রশ্নপত্র বের করে টেবিলে রাখল।" },
            { speaker: "Hussain", text: "আচ্ছা রাশেদ, এবার দেখি চাবির হিসাব সত্যি বুঝছিস কি না! `s1.name = \"Rafi\"`, `s2.name = \"Mitu\"`। এরপর লিখলাম `s1 = s2;` আর `s2.name = \"Sajid\"`। বল তো `s1.name` কী প্রিন্ট করবে?" },
            { speaker: "Rashed", text: "সহজ তো! `s1`-এ তো আগে `Rafi` ছিল, তাহলে `Rafi` অথবা বড়জোর `Mitu` হবে?" },
            { speaker: "Shahadat", text: "আমারও তো `Mitu` মনে হচ্ছে! কারণ `s1 = s2` করার পর না `s2`-এর নাম বদলানো হলো!" },
            { speaker: "Hussain", text: "দুজনেই ধরা খাইছিস! `s1 = s2;` মানে নতুন বাড়ি কপি হওয়া না — `s2`-এর চাবিটা `s1`-কে দিয়ে দেওয়া! এখন দুটো চাবিই **একই বাড়ির**, তাই `s2` দিয়ে নাম বদলালে `s1.name`-ও `Sajid` হয়ে যাবে!" }
          ],
          topicTitle: "Reference Copy (`s1 = s2`), Aliasing ও Garbage Collection",
          explanation: "`s1 = s2;` করলে কোনো নতুন অবজেক্ট কপি হয় না! বরং `s2`-এর ভেতরের **ঠিকানাটা (Reference)** কপি হয়ে `s1`-এ চলে আসে। ফলে `s1` এবং `s2` দুজনেই Heap-এ থাকা **একই অবজেক্ট** (যার আগে নাম ছিল `Mitu`) নির্দেশ করে। এখন `s2.name = \"Sajid\"` করলে সেই শেয়ার্ড অবজেক্টটাই বদলে যায়, তাই `s1.name`-ও `Sajid` দেখায়!",
          bullets: [
            "**Garbage Collection**: আগের `\"Rafi\"` অবজেক্টটার দিকে আর কোনো রেফারেন্স নেই — তাই JVM-এর Garbage Collector সেটিকে মেমোরি থেকে মুছে ফেলার জন্য চিহ্নিত করে।"
          ],
          code: "Student s1 = new Student(); s1.name = \"Rafi\";\nStudent s2 = new Student(); s2.name = \"Mitu\";\ns1 = s2;            // s1 এখন s2-এর অবজেক্টকেই পয়েন্ট করছে (Rafi অবজেক্ট অনাথ!)\ns2.name = \"Sajid\";  // শেয়ার্ড অবজেক্টের নাম বদলাল\nSystem.out.println(s1.name); // Output: Sajid",
          lang: "java",
          output: "Sajid"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "চাবির গল্পে মজা পেয়ে রাশেদ পরের প্রশ্নটার দিকে আঙুল তুলে আরেকটা দারুণ সন্দেহ করল।" },
            { speaker: "Rashed", text: "তাহলে তো কোনো মেথডে `s1` পাঠিয়ে মেথডের ভেতর `c = new Student();` লিখলে বাইরের আসল `s1`-ও নতুন বাড়িতে চলে যাবে, তাই না?" },
            { speaker: "Abdullah", text: "ওয়েট! Fall 2025-এর `Citizen` প্রশ্নে ঠিক এই লাইনটাই ছিল — আমি ভেবেছিলাম বাইরেরটা বদলে যাবে!" },
            { speaker: "Hussain", text: "একদম না! মেথডে চাবির একটা **ডুপ্লিকেট কপি (`c`)** যায়। ওই কপি দিয়ে ঘরের ভেতরের জিনিস (`c.name`) বদলানো যায়, কিন্তু `c = new Student()` করে কপি চাবিটা আরেক বাড়িতে লাগালে বাইরের আসল `s1` আগের বাড়িতেই থাকবে!" }
          ],
          topicTitle: "মেথডে অবজেক্ট পাস করা (Pass-by-Value Trap)",
          explanation: "জাভায় সবকিছুই **Pass-by-Value**। অবজেক্ট পাস করলে তার রেফারেন্সের একটা **কপি** মেথডের লোকাল প্যারামিটার `c`-তে যায়। তাই `c.name = \"Changed\"` করলে আসল অবজেক্ট বদলায়, কিন্তু `c = new Student()` করলে শুধু লোকাল `c` নতুন ঠিকানায় চলে যায় — বাইরের `s1` আগের জায়গাতেই থাকে!",
          bullets: [
            "**Field বদলালে (`c.action += ...`)**: আসল অবজেক্টের মান বদলায়।",
            "**Parameter রি-অ্যাসাইন করলে (`c = new ...`)**: কলারের মূল রেফারেন্সের কোনো পরিবর্তন হয় না (Fall 2025 Mid `Citizen` প্রশ্ন)!"
          ],
          code: "void update(Student c) {\n  c.name = \"Updated\";   // আসল অবজেক্ট বদলাবে!\n  c = new Student();     // শুধু লোকাল c নতুন অবজেক্টে গেল\n  c.name = \"Ignored\";   // বাইরের অবজেক্টে কোনো প্রভাব পড়বে না\n}",
          lang: "java"
        }
      ],
      fullRecap: "বাড়ির নকশার গল্প থেকে শুরু করে আমরা দেখলাম: Class হলো ব্লুপ্রিন্ট আর `new` দিয়ে Heap-এ তৈরি হয় আসল Object, যার ঠিকানা থাকে Stack-এর রেফারেন্স ভ্যারিয়েবলে। `s1 = s2` লিখলে অবজেক্ট কপি হয় না — দুটি রেফারেন্স একই অবজেক্ট শেয়ার করে আর পুরোনো অবজেক্ট Garbage Collector-এর হাতে চলে যায়। একইভাবে মেথডে অবজেক্ট পাস করলে ফিল্ড মডিফাই করা যায়, কিন্তু প্যারামিটারে `new` বসালে বাইরের রেফারেন্স বদলায় না।",
      atAGlance: {
        title: "একনজরে — Class, Object & Heap",
        points: [
          "**Stack** = লোকাল ভ্যারিয়েবল ও অবজেক্টের রেফারেন্স (ঠিকানা); **Heap** = `new` দিয়ে তৈরি আসল অবজেক্ট ও ইনস্ট্যান্স ফিল্ড।",
          "`s1 = s2` → Aliasing (একই অবজেক্টে দুই রেফারেন্স); আগের অবজেক্ট রেফারেন্সহীন হলে Garbage Collected হয়।",
          "**Java is ALWAYS Pass-by-Value**: `c.field = x` বাইরে প্রভাব ফেলে, কিন্তু `c = new ...` বাইরে প্রভাব ফেলে না।",
          "**Anonymous Object**: `new Car().run();` — রেফারেন্স ভ্যারিয়েবল ছাড়াই একবার ব্যবহার।"
        ]
      }
    },

    /* ==================== 3. oop_encap (oop_8: Encapsulation & Constructors) ==================== */
    oop_encap: {
      storyTitle: "ব্যাংক ভল্টের তালা: Encapsulation, Getter/Setter ও Constructor Overloading",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ল্যাব অ্যাসাইনমেন্টে রাশেদ একটা `BankAccount` ক্লাস বানিয়ে `public double balance;` রেখে দিয়েছে। পাশ থেকে শাহাদাত ওর কীবোর্ডে হাত রেখে মজা করে এক লাইন লিখে দিল।" },
            { speaker: "Shahadat", text: "এই নে — `acc.balance = -99999;` লিখে দিলাম! তোর ব্যাংক অ্যাকাউন্ট এখন লাখ টাকা ঋণে!" },
            { speaker: "Rashed", text: "আরে! যে কেউ বাইরে থেকে ঢুকে মাইনাস ব্যালেন্স বসিয়ে দিলে তো আমার পুরো সিস্টেম শেষ!" },
            { speaker: "Hussain", text: "ব্যাংকের ভল্ট কি কেউ খোলা রাখে? `balance`-কে `private` করে তালা দে, আর ঢোকার গেট হিসেবে `public` **Setter** বানা — যাতে নেগেটিভ টাকা ঢুকতেই না পারে! এটাই **Encapsulation**।" }
          ],
          topicTitle: "Encapsulation: `private` ফিল্ড + `public` Getter/Setter",
          explanation: "**Encapsulation** হলো ডেটা (`private` fields) এবং সেই ডেটা নিয়ন্ত্রণকারী কোড (`public` methods) একসাথে ক্লাসের ভেতর বেঁধে রাখা। ফিল্ড `public` রাখলে যে কেউ অবৈধ মান বসাতে পারে; কিন্তু `private` করে **Setter**-এ শর্ত (`if`) বসালে ভুল ডেটা ঢুকতেই পারবে না।",
          bullets: [
            "**Data Hiding**: বাইরের ক্লাস থেকে সরাসরি `acc.balance` অ্যাক্সেস করলে Compile-time Error আসবে।",
            "**Validation**: Setter-এ `if (amount > 0)` বা পাসওয়ার্ড ম্যাচ (`password.equals(pass)`) চেক করা যায়।",
            "**Read-only / Write-only**: শুধু Getter দিলে Read-only, শুধু Setter দিলে Write-only করা সম্ভব।"
          ],
          code: "class BankAccount {\n  private double balance; // তালা দেওয়া (বাইরে থেকে সরাসরি অ্যাক্সেস বন্ধ)\n\n  public void setBalance(double b) {\n    if (b >= 0) this.balance = b; // ভ্যালিডেশন: নেগেটিভ মান আটকাবে\n  }\n  public double getBalance() { return this.balance; }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "সব ফিল্ড `private` করে Getter/Setter লেখার পর রাশেদ ১০টা ইউজার অবজেক্ট বানাতে গিয়ে হাঁপিয়ে উঠল।" },
            { speaker: "Rashed", text: "উফ! প্রতিবার `new User()` বানিয়ে তারপর আলাদা লাইনে `setAddress()`, `setPassword()` কল করতে বিরক্ত লাগছে! অবজেক্ট বানানোর মুহূর্তেই কি ডেটা দেওয়া যায় না?" },
            { speaker: "Abdullah", text: "যায় তো! সেই জন্যই তো **Constructor** আছে — `new User(\"Sylhet\", \"1234\")` লিখলেই সাথে সাথে সেট হয়ে যাবে!" },
            { speaker: "Hussain", text: "শুধু একটা ট্র্যাপ মাথায় রাখবি: Parameterized Constructor লিখলে Java কিন্তু আর ফ্রি Default No-Arg Constructor দেয় না! আর ফিল্ডের নাম এক হলে `this.address = address;` লিখতে ভুলবি না।" }
          ],
          topicTitle: "Constructor, Default Constructor ও `this` কীওয়ার্ড",
          explanation: "**Constructor** হলো ক্লাসের নামের হুবহু সমান নামের একটি বিশেষ ব্লক, যার **কোনো return type থাকে না** (এমনকি `void`-ও নয়)। `new` দিয়ে অবজেক্ট বানালেই এটি অটোমেটিক কল হয়।",
          bullets: [
            "**Default Constructor Trap**: ক্লাসে কোনো কনস্ট্রাক্টর না লিখলে জাভা অটোমেটিক নো-আর্গ কনস্ট্রাক্টর দেয়। কিন্তু তুমি যদি একটা Parameterized Constructor লেখো, জাভা আর ডিফল্টটা দেয় না!",
            "**`this.balance = balance;`**: প্যারামিটার আর ইনস্ট্যান্স ফিল্ডের নাম এক হলে `this` বর্তমান অবজেক্টের ফিল্ডকে আলাদা করে চেনায়।"
          ],
          code: "class User {\n  private String address, password;\n  public User(String address, String password) {\n    this.address = address;   // this -> বর্তমান অবজেক্টের ফিল্ড\n    this.password = password;\n  }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "ঠিক তখনই জালাল স্যার বোর্ডে ল্যাবের ফাইনাল টাস্কটা লিখে দিলেন।" },
            { speaker: "Jalal Sir", text: "এমন একটা `Rectangle` ক্লাস বানাও, যাতে কেউ `new Rectangle()`, কেউ বর্গক্ষেত্রের জন্য `new Rectangle(5)`, আবার কেউ `new Rectangle(4, 6)` — তিনভাবেই অবজেক্ট বানাতে পারে!" },
            { speaker: "Shahadat", text: "তিনটা কনস্ট্রাক্টর লিখতে গেলে তো একই কোড বারবার কপি-পেস্ট করতে হবে না?" },
            { speaker: "Rashed", text: "না রে! এটাই তো **Constructor Overloading** — আর কোড কপি না করে প্রথম লাইনে `this(1, 1)` বা `this(side, side)` দিয়ে বড় কনস্ট্রাক্টরটাকেই কল করে দেব!" }
          ],
          topicTitle: "Constructor Overloading ও `this(...)` Chaining",
          explanation: "একই ক্লাসে ভিন্ন সংখ্যা বা টাইপের প্যারামিটার দিয়ে একাধিক কনস্ট্রাক্টর লেখাকে **Constructor Overloading** বলে। আর এক কনস্ট্রাক্টর থেকে আরেক কনস্ট্রাক্টর কল করতে `this(...)` ব্যবহার করা হয় — যা অবশ্যই কনস্ট্রাক্টরের **প্রথম লাইন** হতে হবে।",
          bullets: [
            "কোনো কোড রিপিট না করে `Rectangle()` থেকে `this(1, 1)` আর `Rectangle(double s)` থেকে `this(s, s)` কল করা সবচেয়ে স্মার্ট উপায়।"
          ],
          code: "class Rectangle {\n  double w, h;\n  Rectangle() { this(1, 1); }               // ১ম লাইনে this(...) চেইনিং\n  Rectangle(double side) { this(side, side); } // বর্গক্ষেত্র\n  Rectangle(double w, double h) { this.w = w; this.h = h; }\n  double area() { return w * h; }\n}",
          lang: "java"
        }
      ],
      fullRecap: "ব্যাংক ভল্টের গল্প দিয়ে আমরা দেখলাম: ডেটা সুরক্ষিত রাখতে ফিল্ড `private` করে `public` Getter/Setter দিতে হয় (Encapsulation), যাতে অবৈধ মান বা পাসওয়ার্ড ছাড়া অ্যাক্সেস আটকানো যায়। অবজেক্ট তৈরির মুহূর্তেই ইনিশিয়ালাইজ করতে লাগে Constructor (কোনো return type নেই), আর একাধিক উপায়ে অবজেক্ট বানাতে Constructor Overloading ও `this(...)` chaining ব্যবহার করা হয়।",
      atAGlance: {
        title: "একনজরে — Encapsulation & Constructors",
        points: [
          "**Encapsulation** = `private` fields + `public` getters/setters (all public fields = NOT encapsulated)।",
          "`String` পাসওয়ার্ড বা টেক্সট তুলনায় `==` নয়, সবসময় `.equals()` ব্যবহার করবে।",
          "**Constructor**-এর return type (`void`-ও) থাকে না; এটি `static` বা `final` হতে পারে না।",
          "Parameterized constructor লিখলে Java আর default no-arg constructor অটো-জেনারেট করে না।",
          "`this(...)` constructor chaining অবশ্যই কনস্ট্রাক্টরের **১ম স্টেটমেন্ট** হতে হবে।"
        ]
      }
    },

    /* ==================== 4. oop_static_final (oop_9: Static & Final) ==================== */
    oop_static_final: {
      storyTitle: "ক্লাসের সবার একটাই হোয়াইটবোর্ড: `static`, `final` আর Execution Order",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্লাসরুমে ঢুকে সবার গলায় আইডি কার্ড দেখে শাহাদাতের মাথায় হঠাৎ একটা দারুণ প্রশ্ন এলো।" },
            { speaker: "Shahadat", text: "আচ্ছা, আমাদের ব্যাচের ৬০ জনের সবার নাম-আইডি আলাদা, কিন্তু বিশ্ববিদ্যালয়ের নাম `Leading University` কি ৬০টা অবজেক্টের জন্য ৬০ বার মেমোরিতে রাখা দরকার?" },
            { speaker: "Rashed", text: "তাই তো! তাহলে তো ফালতু মেমোরি নষ্ট হবে!" },
            { speaker: "Hussain", text: "ঠিক ধরেছিস! যেটা পুরো ক্লাসের সবার শেয়ার্ড — যেমন ক্লাসরুমের হোয়াইটবোর্ড — জাভায় সেটাই **`static`**। মেমোরিতে মাত্র একবার তৈরি হয়, আর অবজেক্ট ছাড়াই `Student.uni` দিয়ে অ্যাক্সেস করা যায়।" },
            { speaker: "Abdullah", text: "কিন্তু সাবধান! `static` মেথডের ভেতর থেকে কখনো সরাসরি `non-static` ভ্যারিয়েবল অ্যাক্সেস করবি না — ওটা কিন্তু পরীক্ষার ফেভারিট এরর!" }
          ],
          topicTitle: "`static` Variable, `static` Method ও Memory Efficiency",
          explanation: "সাধারণ (Instance) ভ্যারিয়েবল প্রতিটা অবজেক্টের জন্য Heap-এ নতুন করে জায়গা নেয়। কিন্তু **`static` ভ্যারিয়েবল (Class Variable)** ক্লাস লোড হওয়ার সময় মেমোরিতে মাত্র **একবার** তৈরি হয় এবং সব অবজেক্ট সেটাই শেয়ার করে — এতে মেমোরি বাঁচে।",
          bullets: [
            "**Class দিয়ে কল**: `Student.uniName` বা `Math.max(5, 9)` — অবজেক্ট না বানিয়েই অ্যাক্সেস করা যায়।",
            "**বড় Trap (Exam Favourite)**: `static` মেথড থেকে সরাসরি **non-static** ফিল্ড বা মেথড কল করা যায় না! কারণ `static` মেথড অবজেক্ট ছাড়াই চলতে পারে, কিন্তু non-static মেম্বার অবজেক্ট ছাড়া অস্তিত্ব রাখে না।",
            "**No Overriding**: `static` মেথড ওভাররাইড হয় না; সাবক্লাসে লিখলে সেটা **Method Hiding** হয়।"
          ],
          code: "class Student {\n  String name;                        // প্রতি অবজেক্টের আলাদা (Heap)\n  static String uni = \"LU\";           // সবার একটাই কপি (Class-level)\n  static int count = 0;\n\n  Student(String n) { name = n; count++; }\n  static void showCount() {\n    // System.out.println(name); // ERROR! static থেকে non-static অ্যাক্সেস নিষেধ\n    System.out.println(uni + \" Total: \" + count);\n  }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "আলোচনার মাঝেই রাশেদ Fall 2024 মিড-এর আউটপুট ট্রেসিং প্রশ্নটা খুলে বেঞ্চের ওপর রাখল।" },
            { speaker: "Rashed", text: "দোস্ত, এই কোডটা দেখ তো! এখানে `static {}` ব্লক, `static int x = init()`, `main()`, আবার দুবার `new Test()` আছে। আগে কি `main()` চলবে নাকি `static` ব্লক?" },
            { speaker: "Shahadat", text: "সব প্রোগ্রাম তো `main()` দিয়ে শুরু হয়! তাহলে `main()` আগে না?" },
            { speaker: "Abdullah", text: "না রে! ক্লাস লোড হওয়ার সময় **`main()` শুরুর আগেই** সব `static` ব্লক আর `static` ভ্যারিয়েবল ওপর থেকে নিচে মাত্র **একবার** চলে নেয়। এরপর `main()`, আর প্রতিটা `new Test()`-এ কনস্ট্রাক্টর!" }
          ],
          topicTitle: "`static` Block এবং Execution Order",
          explanation: "ক্লাস মেমোরিতে লোড হওয়ার সাথে সাথে **`main()` চলার আগেই** সব `static` ব্লক এবং `static` ভ্যারিয়েবল ইনিশিয়ালাইজার **উপর থেকে নিচে** ঠিক **একবার** চলে। এরপর `main()` শুরু হয়, আর যতবার `new Test()` কল হবে, ততবার কনস্ট্রাক্টর চলবে।",
          bullets: [
            "**ক্রম**: `static` block / `static` initializer (উপর থেকে নিচে, ১ বার) → `main()` → প্রতি `new` কলে Constructor।"
          ],
          code: "class Test {\n  static { System.out.println(\"1. Static block\"); }\n  static int x = init();\n  static int init() { System.out.println(\"2. Static var\"); return 10; }\n  Test() { System.out.println(\"4. Constructor\"); }\n  public static void main(String[] args) {\n    System.out.println(\"3. Main starts\");\n    new Test(); // 4. Constructor\n    new Test(); // 4. Constructor (static আর চলবে না!)\n  }\n}",
          lang: "java",
          output: "1. Static block\n2. Static var\n3. Main starts\n4. Constructor\n4. Constructor"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "এবার হুসাইন Summer 2025 মিড-এর Q4c প্রশ্নটা খুলে রাশেদের দিকে তাকাল।" },
            { speaker: "Hussain", text: "সবশেষে আরেকটা ভয়ংকর ট্র্যাপ দেখ! `final int id;` লিখে কনস্ট্রাক্টরে `this.id = id;` দিলে কোনো এরর নেই। কিন্তু `static final String COUNTRY;` কনস্ট্রাক্টরে সেট করলে কেন কম্পাইলার লাল দাগ দেয়?" },
            { speaker: "Rashed", text: "কারণ `final` ভ্যারিয়েবল তো বদলানো যায় না — কিন্তু কনস্ট্রাক্টরে তো প্রথমবার মান দিচ্ছি!" },
            { speaker: "Hussain", text: "আরে, কনস্ট্রাক্টর তো প্রতিটা অবজেক্ট বানানোর সময় বারবার চলে! কিন্তু `static final` পুরো ক্লাসের একটাই ধ্রুবক — তাই ওটা কনস্ট্রাক্টরে নয়, ডিক্লেয়ারেশনের সময় অথবা **`static {}` ব্লকে** দিতে হয়!" }
          ],
          topicTitle: "`final` (Variable, Method, Class) ও Blank Final Trap",
          explanation: "`final` মানে 'চূড়ান্ত — আর বদলানো যাবে না'। এটি তিন জায়গায় বসে: **variable** (মান বদলানো যাবে না = constant), **method** (সাবক্লাস override করতে পারবে না), এবং **class** (কেউ `extends` করতে পারবে না, যেমন `String`)।",
          bullets: [
            "**Blank `final` instance variable (`final int age;`)**: কনস্ট্রাক্টরের ভেতরে একবার মান দেওয়া **বৈধ**।",
            "**Blank `static final` (`static final int age;`)**: কনস্ট্রাক্টরে মান দেওয়া **অবৈধ (Compile Error)**! এটি ডিক্লেয়ারেশনের সময় অথবা `static { ... }` ব্লকে দিতে হবে।"
          ],
          code: "class Person {\n  final int id;                 // Blank final -> Constructor-এ সেট করা VALID\n  static final String COUNTRY;  // Static final -> শুধু static block-এ VALID\n  static { COUNTRY = \"BD\"; }\n  Person(int id) {\n    this.id = id;               // OK!\n    // COUNTRY = \"UK\";          // Compile Error!\n  }\n}",
          lang: "java"
        }
      ],
      fullRecap: "ক্লাসরুমের শেয়ার্ড হোয়াইটবোর্ডের উদাহরণে আমরা বুঝলাম: `static` মেম্বার ক্লাসের সবার জন্য একটাই কপি রাখে (মেমোরি সাশ্রয়ী), `static` ব্লক `main()`-এর আগেই মাত্র একবার চলে, এবং `static` মেথড থেকে সরাসরি non-static মেম্বার অ্যাক্সেস করা যায় না। আর `final` দিয়ে constant (`public static final`), un-overridable method ও un-inheritable class বানানো হয় — যেখানে `final` ইনস্ট্যান্স ফিল্ড কনস্ট্রাক্টরে সেট করা গেলেও `static final` শুধু ডিক্লেয়ারেশন বা `static {}` ব্লকে সেট করতে হয়।",
      atAGlance: {
        title: "একনজরে — Static & Final",
        points: [
          "Constant ডিক্লেয়ারেশন: `public static final double PI = 3.1416;`।",
          "`static` মেথড কখনো **non-static** ফিল্ড/মেথড বা `this`/`super` সরাসরি অ্যাক্সেস করতে পারে না।",
          "Constructor কখনো `static` হতে পারে না; `static` মেথড ওভাররাইড হয় না (**Method Hiding** হয়)।",
          "**Execution Order**: `static` block/var (top-to-bottom, once) → `main()` → Constructor (every `new`)।",
          "`final int x;` কনস্ট্রাক্টরে ইনিশিয়ালাইজ করা যায়, কিন্তু `static final int x;` কনস্ট্রাক্টরে করলে **Compile Error**!"
        ]
      }
    },

    /* ==================== 5. oop_inherit_poly (oop_10: Inheritance & Polymorphism) ==================== */
    oop_inherit_poly: {
      storyTitle: "ফোনের আপগ্রেড গল্প: `extends`, `super`, Runtime Polymorphism ও Field Hiding",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "প্রজেক্টের কোড লিখতে গিয়ে রাশেদ একটা `Phone` ক্লাস বানিয়ে, তারপর `IPhone` আর `GalaxyS25` ক্লাসে সেই একই কোড হুবহু কপি-পেস্ট করছে।" },
            { speaker: "Hussain", text: "আরে রাশেদ, থাম! এক কোড তিন জায়গায় কপি-পেস্ট করছিস কেন? `IPhone` তো আসলে এক ধরনের `Phone` (**IS-A** রিলেশন)!" },
            { speaker: "Rashed", text: "তা তো বটেই, কিন্তু `IPhone`-এর ডিসপ্লে আর ফিচার তো আলাদা, তাই নতুন করে লিখছিলাম।" },
            { speaker: "Abdullah", text: "`class IPhone extends Phone` লিখে দে! কমন সব অটো চলে আসবে, আর শুধু বদলানো মেথডটা `@Override` করে দিবি। আর চাইল্ডের অবজেক্ট বানালে `super()` দিয়ে আগে প্যারেন্ট কনস্ট্রাক্টর চলবে!" }
          ],
          topicTitle: "Inheritance (`extends`), `super(...)` ও Constructor Chaining",
          explanation: "**Inheritance** দিয়ে চাইল্ড ক্লাস প্যারেন্ট ক্লাসের ফিল্ড ও মেথড পুনর্ব্যবহার করে। চাইল্ডের অবজেক্ট বানালে আগে **প্যারেন্টের কনস্ট্রাক্টর** চলে, তারপর চাইল্ডের কনস্ট্রাক্টর চলে। প্যারেন্টের প্যারামিটারযুক্ত কনস্ট্রাক্টর কল করতে চাইল্ডের কনস্ট্রাক্টরের **১ম লাইনে** `super(...)` লিখতে হয়।",
          bullets: [
            "**Multiple Inheritance নিষেধ (ক্লাসে)**: `class C extends A, B` জাভায় অবৈধ — কারণ `A` ও `B` দুজনেই একই মেথড দিলে **Diamond Problem (Ambiguity)** তৈরি হয়।",
            "**`private` মেম্বার**: সাবক্লাস প্যারেন্টের `private` মেথড ওভাররাইড করতে পারে না!"
          ],
          code: "class Phone {\n  int price = 15000;\n  Phone() { System.out.println(\"Phone created\"); }\n  void display() { System.out.println(\"Basic Display\"); }\n}\nclass IPhone extends Phone {\n  int price = 160000; // Field Hiding!\n  IPhone() { super(); } // প্যারেন্ট কনস্ট্রাক্টর আগে চলবে\n  @Override void display() { System.out.println(\"Liquid Crystal Display\"); }\n  void dualVideo() { System.out.println(\"Dual Video\"); }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "রাশেদ `extends` দিয়ে কোড ক্লিন করার পর আব্দুল্লাহ ওর ল্যাপটপেই একটা ট্রিকি লাইন টাইপ করল: `Phone p = new IPhone();`" },
            { speaker: "Abdullah", text: "বল তো রাশেদ, এখন `p.display()` কল করলে কোনটা প্রিন্ট হবে? আর `p.dualVideo()` কল করলে কি চলবে?" },
            { speaker: "Rashed", text: "অবজেক্ট তো `IPhone`-এর, তাহলে দুটোই `IPhone`-এরটা চলা উচিত না?" },
            { speaker: "Hussain", text: "অর্ধেক ঠিক, অর্ধেক ভুল! `p.display()` রানটাইমে `IPhone`-এরটা চালাবে (**Dynamic Method Dispatch**)। কিন্তু কম্পাইলার আগে রেফারেন্স টাইপ (`Phone`) চেক করে — `Phone`-এ `dualVideo()` না থাকায় ওটা **Compile Error** দেবে!" }
          ],
          topicTitle: "Upcasting & Runtime Polymorphism (Dynamic Method Dispatch)",
          explanation: "`Phone p = new IPhone();` হলো **Upcasting** (প্যারেন্ট রেফারেন্সে চাইল্ড অবজেক্ট)। এখানে দুটি গোল্ডেন রুল কাজ করে:\n১. **Compile-time check**: কম্পাইলার রেফারেন্স টাইপ (`Phone`) দেখে চেক করে মেথডটা `Phone`-এ আছে কি না। `dualVideo()` যেহেতু `Phone`-এ নেই, তাই `p.dualVideo()` দিলে **Compile-time Error** আসবে!\n২. **Runtime execution (Dynamic Method Dispatch)**: রানটাইমে JVM আসল অবজেক্ট (`IPhone`) দেখে ওভাররাইড করা `IPhone.display()` চালাবে!",
          bullets: [
            "**Overloading** = Compile-time Polymorphism (একই নাম, ভিন্ন প্যারামিটার)।",
            "**Overriding** = Runtime Polymorphism (সাবক্লাসে প্যারেন্টের মেথড নতুন করে লেখা; return type সমান বা Covariant হতে পারে)।"
          ],
          code: "Phone p = new IPhone(); // Upcasting\np.display();            // Runtime Polymorphism -> \"Liquid Crystal Display\"\n// p.dualVideo();       // Compile Error! Phone রেফারেন্সে dualVideo() নেই",
          lang: "java",
          output: "Liquid Crystal Display"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "সবচেয়ে বড় শকটা দিতে হুসাইন Summer 2025 মিড Q2-এর মতো `price` ফিল্ডের লাইনটা যোগ করল।" },
            { speaker: "Hussain", text: "ঠিক আছে, `p.display()` তো `IPhone`-এরটা প্রিন্ট করল। এবার বল `System.out.println(p.price);` কী প্রিন্ট করবে — `160000` নাকি `15000`?" },
            { speaker: "Rashed", text: "এবার আর ভুল করব না! অবজেক্ট `IPhone`, তাই `160000`!" },
            { speaker: "Shahadat", text: "হ্যাঁ, `160000`-ই তো হওয়ার কথা!" },
            { speaker: "Hussain", text: "আবার ধরা! **ফিল্ড/ভ্যারিয়েবলে কখনো Polymorphism হয় না!** মেথড দেখে আসল অবজেক্ট, কিন্তু ফিল্ড (`p.price`) সবসময় দেখে রেফারেন্স টাইপ (`Phone`) — তাই উত্তর **`15000`**! আর `dualVideo()` চালাতে হলে `instanceof` চেক করে Downcast করতে হবে।" }
          ],
          topicTitle: "Field Hiding Trap এবং Safe Downcasting (`instanceof`)",
          explanation: "**ভ্যারিয়েবল/ফিল্ডে কখনো Polymorphism কাজ করে না!** মেথড দেখে আসল অবজেক্ট (`IPhone`), কিন্তু ফিল্ড (`p.price`) সবসময় দেখে **রেফারেন্স টাইপ (`Phone`)**। তাই `p.price` প্রিন্ট করবে **`15000`**!\nআর `p` দিয়ে `dualVideo()` চালাতে হলে **Downcasting** করতে হয়, তবে আগে অবশ্যই `instanceof` দিয়ে চেক করতে হয় যাতে `ClassCastException` না আসে।",
          bullets: [
            "`Phone p2 = new Phone();` — একে `(IPhone) p2` করলে রানটাইমে **`ClassCastException`** ক্র্যাশ করবে!"
          ],
          code: "Phone p = new IPhone();\nSystem.out.println(p.price); // 15000 (রেফারেন্স টাইপ Phone-এর ফিল্ড!)\n\nif (p instanceof IPhone) {   // Safe Downcasting\n  IPhone ip = (IPhone) p;\n  ip.dualVideo();            // এখন কল করা যাবে!\n}",
          lang: "java",
          output: "15000\nDual Video"
        }
      ],
      fullRecap: "ফোনের আপগ্রেড গল্পে আমরা দেখলাম: `extends` দিয়ে কোড পুনর্ব্যবহার হয় এবং `super()` দিয়ে আগে প্যারেন্ট কনস্ট্রাক্টর চলে (ক্লাসে Multiple Inheritance নিষেধ কারণ Diamond Problem)। `Phone p = new IPhone()` (Upcasting)-এ ওভাররাইড করা মেথড রানটাইমে চাইল্ডেরটা চলে (Dynamic Method Dispatch), কিন্তু চাইল্ডের নিজস্ব মেথড কল করলে Compile Error আসে আর ফিল্ড (`p.price`) সবসময় প্যারেন্ট রেফারেন্সের মান দেয়। চাইল্ডের মেথড পেতে হলে `instanceof` চেক করে Safe Downcasting করতে হয়।",
      atAGlance: {
        title: "একনজরে — Inheritance & Polymorphism",
        points: [
          "**Methods are polymorphic (Object type দেখে)**; **Fields are NOT polymorphic (Reference type দেখে)**।",
          "`Animal a = new Dog(); a.fetch();` → **Compile Error** (`Animal`-এ `fetch()` নেই)।",
          "**Downcasting** করার আগে `if (p instanceof Child)` না চেক করলে `ClassCastException` হতে পারে।",
          "Java-তে ক্লাস দিয়ে Multiple Inheritance হয় না (**Diamond Problem**); Interface দিয়ে হয়।",
          "Overridden মেথডের return type সমান অথবা **Covariant** (সাবক্লাস) হতে পারে; `private`/`static`/`final` মেথড ওভাররাইড হয় না।"
        ]
      }
    },

    /* ==================== 6. oop_abstract_interface (oop_11: Abstract & Interface) ==================== */
    oop_abstract_interface: {
      storyTitle: "গাড়ির স্টিয়ারিং আর কন্ট্রাক্ট: Abstract Class, Interface ও `default` Conflict",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ল্যাবে পেমেন্ট গেটওয়ে প্রজেক্ট করতে বসে রাশেদ `Payment` ক্লাসের `pay()` মেথডের কার্লি ব্র্যাকেটের দিকে তাকিয়ে চুপ করে বসে আছে।" },
            { speaker: "Rashed", text: "ভাই, bKash-এর পেমেন্ট নিয়ম এক রকম, Card-এর আরেক রকম। তাহলে প্যারেন্ট `Payment` ক্লাসের `pay()` মেথডের ভেতরে আমি কী কোড লিখব?" },
            { speaker: "Hussain", text: "কিছুই লিখবি না! `Payment`-কে **`abstract class`** বানা আর `abstract void pay();` লিখে সেমিকোলন দিয়ে ছেড়ে দে!" },
            { speaker: "Abdullah", text: "তাতে সুবিধা কী? `Payment`-এর ভেতর কমন `amount` ফিল্ড, কনস্ট্রাক্টর আর `receipt()` মেথড রাখতে পারবি, কিন্তু সরাসরি `new Payment()` কেউ করতে পারবে না — আর প্রতিটা চাইল্ডকে বাধ্য হয়ে নিজের `pay()` লিখতেই হবে!" }
          ],
          topicTitle: "Abstract Class ও Partial Abstraction",
          explanation: "**Abstract Class** হলো অসম্পূর্ণ নকশা — এতে বডিহীন `abstract` মেথডের পাশাপাশি সাধারণ (concrete) মেথড, কনস্ট্রাক্টর ও ইনস্ট্যান্স ফিল্ড সবই থাকতে পারে। যেহেতু এটি অসম্পূর্ণ, তাই সরাসরি `new Payment()` করা যায় না।",
          bullets: [
            "কোনো সাবক্লাস যদি প্যারেন্টের **সব** `abstract` মেথড ওভাররাইড না করে, তবে সেই সাবক্লাসকেও `abstract` ডিক্লেয়ার করতে হবে — নাহলে Compile Error আসবে।",
            "কখন Abstract Class বেছে নেবে? যখন সম্পর্কিত ক্লাসগুলোর মধ্যে কমন স্টেট (non-final field) বা কনস্ট্রাক্টর শেয়ার করতে হবে।"
          ],
          code: "abstract class Payment {\n  double amount; // ইনস্ট্যান্স ফিল্ড ও কনস্ট্রাক্টর থাকতে পারে\n  Payment(double a) { this.amount = a; }\n  abstract void pay(); // বডি নেই — চাইল্ডকে লিখতেই হবে\n  void receipt() { System.out.println(\"Paid: \" + amount); } // সাধারণ মেথড\n}\nclass Bkash extends Payment {\n  Bkash(double a) { super(a); }\n  @Override void pay() { System.out.println(\"bKash PIN verified\"); }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "পাশের পিসি থেকে শাহাদাত নিজের `SmartPhone` প্রজেক্টের এরর দেখিয়ে ডাক দিল।" },
            { speaker: "Shahadat", text: "আমার `SmartPhone` তো একই সাথে `Camera` আর `GPS` দুইটারই কাজ করে! `extends Camera, GPS` লিখতেই জাভা লাল দাগ দেখাচ্ছে কেন?" },
            { speaker: "Rashed", text: "আগেই তো দেখলাম, ক্লাস একটার বেশি `extends` করতে পারে না!" },
            { speaker: "Abdullah", text: "এখানেই **Interface**-এর ম্যাজিক! `Camera` আর `GPS`-কে `interface` বানা, তারপর `class SmartPhone implements Camera, GPS` লিখে দে — যত খুশি কন্ট্রাক্ট একসাথে ইমপ্লিমেন্ট করতে পারবি!" }
          ],
          topicTitle: "Interface (Contract) ও Multiple Inheritance",
          explanation: "**Interface** হলো ১০০% চুক্তি (Contract) — এটি বলে *কী কাজ করতে হবে*, কিন্তু সাধারণত *কীভাবে* করবে তা বলে না। ইন্টারফেসের সব ভ্যারিয়েবল অটোমেটিক **`public static final`** (কনস্ট্যান্ট) এবং সাধারণ মেথডগুলো **`public abstract`** হয়।",
          bullets: [
            "**কোনো Constructor নেই**: ইন্টারফেসে কনস্ট্রাক্টর থাকে না এবং `new Camera()` করা যায় না।",
            "**Java 8+ আপডেট**: ইন্টারফেসেও `default` এবং `static` মেথডের বডি থাকতে পারে!"
          ],
          code: "interface Camera { void snap(); } // অটোমেটিক public abstract\ninterface GPS    { void locate(); }\n\nclass SmartPhone implements Camera, GPS {\n  public void snap()   { System.out.println(\"Photo taken\"); }\n  public void locate() { System.out.println(\"Sylhet, BD\"); }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "কিন্তু ইন্টারফেসের `default` মেথড শুনেই রাশেদ Summer 2025 মিড-এর Q3 প্রশ্নটা বের করে সবাইকে চ্যালেঞ্জ করল।" },
            { speaker: "Rashed", text: "আচ্ছা, Java 8-এ যেহেতু ইন্টারফেসে `default` মেথডের বডি থাকে, তাহলে `interface A` আর `interface B` দুইটাতেই `default void greet()` থাকলে `MyClass implements A, B` তো আবার Diamond Conflict হয়ে গেল!" },
            { speaker: "Jalal Sir", text: "চমৎকার প্রশ্ন! কম্পাইলার তখন `MyClass`-কে বাধ্য করে `greet()` ওভাররাইড করতে — আর ভেতরে `A.super.greet();` লিখে বলে দিতে হয় কোন ইন্টারফেসেরটা চালাবে।" },
            { speaker: "Hussain", text: "আর ওই প্রশ্নের ২য় পার্টটাও মনে রাখিস: `default`-এর বদলে **`static`** করে দিলে ওটা আর ইনহেরিটই হয় না — তখন `obj.greet()` নয়, সরাসরি `A.greet();` দিয়ে কল করতে হয়!" }
          ],
          topicTitle: "Interface `default` Diamond Conflict ও `static` Method Trap",
          explanation: "দুটি ইন্টারফেসে একই নামের `default` মেথড থাকলে জাভা কম্পাইলার `MyClass`-কে জোর করে `greet()` ওভাররাইড করতে বলে। তখন ভেতরে `A.super.greet();` বা `B.super.greet();` লিখে স্পষ্ট করে দিতে হয় কোনটা চলবে!",
          bullets: [
            "**`static` করে দিলে কী হবে?**: ইন্টারফেসের `static` মেথড কখনো ইনহেরিট বা ওভাররাইড হয় না! তাই `MyClass`-এ `@Override` দিলে বা `obj.greet()` কল করলে **Compile Error** আসবে — কল করতে হবে `A.greet();` দিয়ে।"
          ],
          code: "interface A { default void greet() { System.out.println(\"Hello from A\"); } }\ninterface B { default void greet() { System.out.println(\"Hello from B\"); } }\n\nclass MyClass implements A, B {\n  @Override\n  public void greet() {\n    A.super.greet(); // Conflict resolved! Output: Hello from A\n  }\n}",
          lang: "java",
          output: "Hello from A"
        }
      ],
      fullRecap: "পেমেন্ট ও স্মার্টফোনের গল্পে আমরা দেখলাম: কমন ফিল্ড, কনস্ট্রাক্টর ও আংশিক অ্যাবস্ট্রাকশনের জন্য **Abstract Class** (`extends`), আর একাধিক চুক্তি (Multiple Inheritance) ও Loose Coupling-এর জন্য **Interface** (`implements`)। দুটি ইন্টারফেসের `default` মেথড ক্ল্যাশ করলে `InterfaceName.super.method()` দিয়ে সমাধান করতে হয়, আর ইন্টারফেসের `static` মেথড ইনহেরিট না হওয়ায় ইন্টারফেসের নাম দিয়েই কল করতে হয়।",
      atAGlance: {
        title: "একনজরে — Abstract Class vs Interface",
        points: [
          "**Abstract Class**: `extends` (১টি), কনস্ট্রাক্টর ও non-final ফিল্ড থাকতে পারে, abstract + concrete উভয় মেথড।",
          "**Interface**: `implements` (একাধিক), কনস্ট্রাক্টর নেই, সব ফিল্ড `public static final`, Java 8+ থেকে `default` ও `static` বডি থাকতে পারে।",
          "সাবক্লাস সব abstract মেথড ওভাররাইড না করলে তাকেও `abstract` করতে হবে।",
          "দুই ইন্টারফেসের `default` মেথড conflict সমাধান: `A.super.greet();`।",
          "ইন্টারফেসের `static` মেথড কখনো ওভাররাইড/ইনহেরিট হয় না — কল করতে হয় `A.greet()`।"
        ]
      }
    },

    /* ==================== 7. cad_von_neumann (cad_29: Von Neumann, Harvard & Flynn) ==================== */
    cad_von_neumann: {
      storyTitle: "এক লেনের ব্রিজ আর ডাবল হাইওয়ে: Von Neumann, Harvard ও Flynn's Taxonomy",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "CAD ক্লাসে বিপুল স্যার হোয়াইটবোর্ডে CPU আর RAM-এর মাঝখানে মাত্র একটা কানেক্টিং বাস আঁকতেই পেছনের বেঞ্চ থেকে রাশেদ হাত তুলল।" },
            { speaker: "Rashed", text: "স্যার, CPU-এর ক্লক স্পিড যদি 5 GHz করে দিই, তাহলে তো প্রোগ্রাম এমনিই ডাবল ফাস্ট হয়ে যাবে! মাঝখানে বাস একটা থাকুক বা দুইটা, তাতে কী আসে যায়?" },
            { speaker: "Abdullah", text: "দোস্ত, সুরমা ব্রিজে এক লেনের রাস্তায় যদি একসাথে বাস আর ট্রাক ঢোকে, তোর ফেরারি গাড়িও তো জ্যামে বসে থাকবে!" },
            { speaker: "Bipul Sir", text: "একদম বাস্তব উদাহরণ! Von Neumann-এ Instruction আর Data একই মেমোরি আর একই বাস শেয়ার করে। ফলে CPU ফাস্ট হলেও বাসের জন্য অপেক্ষা করতে হয় — এটাই **Von Neumann Bottleneck**।" }
          ],
          topicTitle: "Stored-Program Concept এবং Von Neumann Bottleneck",
          explanation: "**Von Neumann Architecture**-এর মূল ভিত্তি হলো **Stored-Program Concept** — অর্থাৎ প্রোগ্রামের Instruction এবং Data দুটোই বাইনারি আকারে **একই Main Memory**-তে থাকে এবং CPU-এর সাথে মাত্র **একটি Shared System Bus** দিয়ে যুক্ত থাকে।\nসমস্যাটা এখানেই: CPU অত্যন্ত দ্রুত, কিন্তু একটিমাত্র বাস হওয়ায় এক ক্লক সাইকেলে CPU একসাথে *Instruction Fetch* আর *Data Read/Write* করতে পারে না। পালাক্রমে অপেক্ষা করার এই জ্যামটাই **Von Neumann Bottleneck**।",
          bullets: [
            "**৩টি মূল অংশ:** CPU (Control Unit + ALU + Registers), Main Memory (Shared), এবং I/O System।",
            "**Bottleneck-এর আসল কারণ:** CPU স্লো নয় — বরং CPU ও মেমোরির মধ্যকার Shared Bus-এর সীমিত ব্যান্ডউইথ।"
          ],
          code: "// Instruction: ADD R1, [200] (মেমোরি 200-এর ডেটা R1-এ যোগ করো)\n// Von Neumann (Single Shared Bus):\n// Cycle 1: Bus ব্যবহার করে Instruction Fetch (Memory -> IR)\n// Cycle 2: Bus খালি হওয়ার পর Data Read [200] (Memory -> DR)\n// Cycle 3: ALU Execute (R1 <- R1 + DR)\n// => ২ আলাদা Memory Bus Cycle লাগে (Traffic Jam / Bottleneck!)",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "জ্যামের উদাহরণ শুনে রাশেদ সাথে সাথে খাতায় আরেকটা লাইন এঁকে ফেলল।" },
            { speaker: "Rashed", text: "তাহলে এই জ্যাম ছাড়ানো তো খুব সোজা! Instruction-এর জন্য একটা রাস্তা আর Data-র জন্য আরেকটা আলাদা রাস্তা বানিয়ে দিলেই তো হয়!" },
            { speaker: "Hussain", text: "কংগ্র্যাটস! তুই ঠিক এইমাত্র **Harvard Architecture** আবিষ্কার করে ফেললি — আলাদা Instruction Memory, আলাদা Data Memory, আর দুটো আলাদা বাস!" },
            { speaker: "Shahadat", text: "তাহলে আমাদের ল্যাপটপে Pure Harvard ব্যবহার করে না কেন?" },
            { speaker: "Hussain", text: "কারণ পুরো RAM দুই ভাগ করা অনেক ব্যয়বহুল! তাই আধুনিক PC-তে ব্যবহার হয় **Modified Harvard** — মেইন RAM একটাই, কিন্তু CPU-এর ভেতরের L1 Cache দুই ভাগ: `L1i` আর `L1d`!" }
          ],
          topicTitle: "Harvard Architecture ও আধুনিক Modified Harvard",
          explanation: "**Harvard Architecture**-এ Instruction Memory এবং Data Memory সম্পূর্ণ আলাদা, এবং তাদের জন্য **আলাদা বাস** থাকে। ফলে CPU একই ক্লক সাইকেলে বর্তমান ইনস্ট্রাকশনের ডেটা প্রসেস করতে করতেই পরের ইনস্ট্রাকশন Fetch করে আনতে পারে!\nতবে পুরো RAM দুই ভাগ করা ব্যয়বহুল, তাই আধুনিক Intel/AMD/ARM প্রসেসরে ব্যবহার হয় **Modified Harvard** — মেইন RAM একটাই (Von Neumann), কিন্তু CPU-এর ভেতরের **L1 Cache** দুই ভাগ করা থাকে: `L1i` (Instruction Cache) ও `L1d` (Data Cache)।",
          bullets: [
            "**Von Neumann ব্যবহার:** সাধারণ Desktop, Laptop, Server (সাশ্রয়ী ও নমনীয়)।",
            "**Pure Harvard ব্যবহার:** Microcontroller (Arduino/AVR), DSP (Digital Signal Processor) — যেখানে রিয়েল-টাইম স্পিড দরকার।"
          ],
          code: "// Harvard Architecture (Separate I-Bus & D-Bus):\n// Cycle 1: [I-Bus] Fetch Next Instruction  ||  [D-Bus] Read Data [200]\n// => একই সাইকেলে Parallel কাজ হয় — কোনো Bus Bottleneck নেই!\n//\n// আধুনিক CPU (Modified Harvard):\n// Main RAM (Shared) -> L2/L3 Cache -> Split L1i (Instruction) + L1d (Data)",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "ক্লাস শেষের ৫ মিনিট আগে বিপুল স্যার গেমিং ল্যাপটপের প্রসঙ্গ টেনে বোর্ডে ৪টা বক্স আঁকলেন।" },
            { speaker: "Bipul Sir", text: "আচ্ছা, এখন তো একটা কোর নয় — তোমাদের ল্যাপটপে ৮টা CPU কোর আর GPU-তে হাজারটা কোর! এদের আর্কিটেকচার কীভাবে আলাদা করে ক্লাসিফাই করা হয়?" },
            { speaker: "Shahadat", text: "স্যার, কয়টা Instruction Stream আর কয়টা Data Stream একসাথে চলছে তা গুনেই তো — **Flynn's Taxonomy**!" },
            { speaker: "Abdullah", text: "হ্যাঁ! একটাই ইনস্ট্রাকশন অনেক পিক্সেলে চালালে সেটা **SIMD (GPU)**, আর অনেক কোর আলাদা আলাদা প্রোগ্রাম চালালে সেটা **MIMD (Multi-core CPU)**!" }
          ],
          topicTitle: "Flynn's Taxonomy (SISD, SIMD, MISD, MIMD) ও Instruction Format",
          explanation: "মাইকেল ফ্লিন কম্পিউটারকে Instruction Stream (I) ও Data Stream (D)-এর সংখ্যা অনুযায়ী ৪ ভাগে ভাগ করেছেন। পাশাপাশি CPU-তে এক্সপ্রেশন যেমন `X = (A + B) * (C + D)` চালাতে **3-Address, 2-Address, 1-Address (Accumulator) ও 0-Address (Stack)** ইনস্ট্রাকশন ফরম্যাট ব্যবহার হয়।",
          bullets: [
            "**SISD:** ১টি ইনস্ট্রাকশন, ১টি ডেটা (পুরোনো সিঙ্গেল-কোর CPU)।",
            "**SIMD:** ১টি ইনস্ট্রাকশন একসাথে অনেক ডেটায় চলে (GPU, Vector Processor, Image Processing)।",
            "**MISD:** অনেক ইনস্ট্রাকশন একই ডেটায় (বাস্তবে বিরল; Fault-tolerant ফ্লাইট কন্ট্রোল)।",
            "**MIMD:** অনেক ইনস্ট্রাকশন, অনেক ডেটা (আধুনিক Multi-core CPU, Supercomputer)।"
          ],
          code: "// Expression: X = (A + B) * (C + D)\n// [3-Address] ADD R1, A, B  ; ADD R2, C, D  ; MUL X, R1, R2\n// [0-Address / Stack]:\nPUSH A\nPUSH B\nADD       // Stack top = A+B\nPUSH C\nPUSH D\nADD       // Stack top = C+D\nMUL       // Stack top = (A+B)*(C+D)\nPOP X",
          lang: "text"
        }
      ],
      fullRecap: "এক লেনের ব্রিজের গল্পে আমরা দেখলাম: **Von Neumann**-এ Instruction ও Data একই মেমোরি ও সিঙ্গেল বাস শেয়ার করায় **Von Neumann Bottleneck** তৈরি হয়। **Harvard**-এ আলাদা মেমোরি ও বাস থাকায় Parallel Fetch+Data সম্ভব, আর আধুনিক PC-তে **Modified Harvard** (Split L1i/L1d Cache + Shared RAM) ব্যবহৃত হয়। শেষে **Flynn's Taxonomy** (SISD/SIMD/MISD/MIMD) দিয়ে সিঙ্গেল-কোর থেকে GPU ও Multi-core CPU আলাদা করা হয়।",
      atAGlance: {
        title: "একনজরে — Von Neumann, Harvard & Flynn",
        points: [
          "**Von Neumann:** Shared Memory + Single Bus → Bottleneck হয় (PC/Laptop)।",
          "**Harvard:** Separate Instruction & Data Memory + Separate Bus → Parallel Access (Microcontroller/DSP)।",
          "**Bottleneck কমানোর ৩ উপায়:** Split L1 Cache (`L1i`/`L1d`), Pipelining, এবং Wide Memory Bus।",
          "**Flynn's Taxonomy:** `SISD` (Single-core), `SIMD` (GPU/Vector), `MISD` (Fault-tolerant/Rare), `MIMD` (Multi-core)।",
          "**Instruction Format:** 3-Address (সবচেয়ে কম লাইন, বড় ইনস্ট্রাকশন) বনাম 0-Address Stack (PUSH/POP/ADD, ছোট ইনস্ট্রাকশন)।"
        ]
      }
    },

    /* ==================== 8. cad_kmap (cad_37: Boolean Algebra & K-Map) ==================== */
    cad_kmap: {
      storyTitle: "ভুল কলাম হেডারে কাটা মার্কস: Boolean, Gray Code ও K-Map মাস্টারি",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "মিড-এর আগে লাইব্রেরিতে বসে ৪-ভেরিয়েবল K-Map সলভ করতে গিয়ে রাশেদ কলামের ওপরে `00, 01, 10, 11` লিখে ফেলেছে। উত্তর না মেলায় সে মাথা চুলকাচ্ছে।" },
            { speaker: "Rashed", text: "কী আজব! আমার গ্রুপ করা তো ঠিকই আছে, তবু বইয়ের উত্তরের সাথে মিলছে না কেন?" },
            { speaker: "Abdullah", text: "তোর কলামের মাথাটা দেখ! `01`-এর পরে তুই `10` লিখেছিস — ওখানে তো ২টা বিট একসাথে বদলে গেছে!" },
            { speaker: "Hussain", text: "K-Map-এর জান হলো **Gray Code (`00, 01, 11, 10`)**! পাশাপাশি দুই ঘরে ঠিক ১টা বিট বদলালেই কেবল একটা ভেরিয়েবল কাটাকাটি যায়। `11` আর `10` উল্টালেই পুরো অঙ্ক ভুল!" }
          ],
          topicTitle: "Boolean Algebra, De Morgan's Law ও Gray Code (`00, 01, 11, 10`)",
          explanation: "বড় লজিক সার্কিটে গেট কমাতে প্রথমে **Boolean Algebra** ও **De Morgan's Law** (রেখা ভাঙো, চিহ্ন বদলাও: $(A+B)' = A'B'$ এবং $(AB)' = A'+B'$) কাজে লাগে। কিন্তু ৩ বা ৪ ভেরিয়েবলের ফাংশন দ্রুত মিনিমাইজ করার সেরা টুল হলো **Karnaugh Map (K-Map)**।\nK-Map-এ পাশাপাশি দুই ঘরের মধ্যে **ঠিক ১টি বিট** বদলাতে হয়, যাতে একটি ভেরিয়েবল ($X + X' = 1$) বাদ পড়ে। এজন্যই কলাম ও রো-তে সবসময় **Gray Code (`00, 01, 11, 10`)** লেখা বাধ্যতামূলক!",
          bullets: [
            "**কেন `00, 01, 10, 11` ভুল?** `01` থেকে `10`-এ দুটি বিটই বদলে যায়, ফলে পাশাপাশি ঘর লজিক্যালি সংলগ্ন থাকে না।",
            "**Universal Gates:** `NAND` এবং `NOR` — শুধু এই দুটি দিয়েই যেকোনো লজিক গেট (AND, OR, NOT) বানানো যায়।"
          ],
          code: "// De Morgan's Laws (Break the line, change the sign):\n// (A + B)' = A' . B'\n// (A . B)' = A' + B'\n\n// 4-Variable K-Map Gray Code Order (অবশ্যই মুখস্থ!):\n//       CD=00  CD=01  CD=11  CD=10\n// AB=00 | m0  |  m1  |  m3  |  m2\n// AB=01 | m4  |  m5  |  m7  |  m6\n// AB=11 | m12 | m13 | m15 | m14\n// AB=10 | m8  |  m9  | m11 | m10",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "কলাম হেডার ঠিক করার পর এবার শাহাদাত নিজের খাতায় ৩টা `1` পাশাপাশি দেখে ৩-ঘরের একটা গ্রুপ, আর কোনাকুনি ২টা `1` দেখে ডায়াগোনাল একটা গোল দাগ দিয়ে দিল।" },
            { speaker: "Shahadat", text: "দেখ তো হুসাইন, আমি তিনটা `1` একসাথে নিয়ে বড় গ্রুপ বানিয়েছি — গেট আরও কমবে না?" },
            { speaker: "Hussain", text: "স্টপ! খাতা থেকে এখনই ওটা মোছ! K-Map-এ `3` বা `6` ঘরের গ্রুপ আর ডায়াগোনাল গ্রুপ ১০০% নিষিদ্ধ — গ্রুপ সাইজ শুধু **$2^n$ (`1, 2, 4, 8, 16`)** হতে পারে!" },
            { speaker: "Abdullah", text: "তবে মজার ব্যাপার কী জানিস? চার কোণার চারটা `1` (`m0, m2, m8, m10`) কিন্তু **Wrap-Around** হয়ে একসাথে একটা বৈধ Quad বানায়!" }
          ],
          topicTitle: "$2^n$ গ্রুপিং রুল, Wrap-Around এবং চার কোণার ম্যাজিক",
          explanation: "K-Map-এ প্রতিটি গ্রুপের সাইজ অবশ্যই **$2^n$ (`1, 2, 4, 8, 16`)** হতে হবে। গ্রুপ যত বড় হবে, তত বেশি ভেরিয়েবল কাটাকাটি যাবে:\n- **Pair (2 ঘর):** ১টি ভেরিয়েবল বাদ\n- **Quad (4 ঘর):** ২টি ভেরিয়েবল বাদ\n- **Octet (8 ঘর):** ৩টি ভেরিয়েবল বাদ\nআর K-Map-টাকে সমতল কাগজ নয়, বরং গোল সিলিন্ডার বা ডোনাট ভাবো — বাম প্রান্ত ডান প্রান্তের সাথে, ওপরের প্রান্ত নিচের প্রান্তের সাথে, এমনকি **চার কোণার চারটি ঘর (`m0, m2, m8, m10`)** একসাথে মিলে একটি বৈধ Quad গ্রুপ বানায়!",
          bullets: [
            "**Overlapping বৈধ:** একটা `1` একাধিক বড় গ্রুপের অংশ হতে পারে যদি তা নতুন কোনো `1` কভার করে।",
            "**Redundant Group নিষিদ্ধ:** কোনো গ্রুপের সব `1` যদি অন্য গ্রুপগুলোতে আগেই কভার হয়ে থাকে, তবে ওই গ্রুপ নেবে না।"
          ],
          code: "// Example: F(A,B,C,D) = Sum m(0, 2, 8, 10)  [চার কোণার Quad!]\n// m0 = 0000, m2 = 0010, m8 = 1000, m10 = 1010\n// লক্ষ্য করো: A বদলায় (0->1), C বদলায় (0->1)\n// স্থির থাকে শুধু B = 0 (B') এবং D = 0 (D')\n//\n// চূড়ান্ত মিনিমাইজড উত্তর: F(A,B,C,D) = B'D'",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "পরের অঙ্কে `F(A,B,C) = Σm(0, 2, 4) + d(6)` দেখে রাশেদ আবার থমকে গেল।" },
            { speaker: "Rashed", text: "এই `+ d(6)` জিনিসটা কী? সব `X` বা Don't Care গুলোকে কি বাধ্য হয়ে `1` ধরে আলাদা গ্রুপ বানাতে হবে?" },
            { speaker: "Hussain", text: "না রে! `X` হলো তাসের জকার কার্ডের মতো — শুধু তোর `1`-এর গ্রুপটাকে বড় (যেমন Pair থেকে Quad) করতে সাহায্য করলেই ওকে `1` ধরবি।" },
            { speaker: "Bipul Sir", text: "একদম ঠিক! যে `X` কোনো `1`-এর গ্রুপ বড় করছে না, তাকে `0` ধরে ফেলে দেবে — একা `X` নিয়ে কখনো গ্রুপ বানাবে না।" }
          ],
          topicTitle: "Don't Care (`X`), Prime Implicant (PI) ও Essential PI (EPI)",
          explanation: "অনেক ডিজিটাল সার্কিটে (যেমন BCD থেকে 7-Segment) কিছু ইনপুট কম্বিনেশন (`1010` থেকে `1111`) কখনোই আসে না — ওগুলোই **Don't Care (`X`)**। `X`-কে প্রয়োজনমতো `1` ধরলে গ্রুপ বড় হয় এবং গেট কমে, কিন্তু **একা `X` নিয়ে কখনো গ্রুপ বানানো যাবে না**।\nআর পরীক্ষার খাতায় সবচেয়ে পরিষ্কার উত্তর পাওয়ার নিয়ম: আগে সব **Essential Prime Implicant (EPI)** খুঁজে নাও (যে গ্রুপে অন্তত একটা এমন `1` আছে যা আর কোনো গ্রুপে পড়ে না), তারপর বাকি `1` গুলো কভার করো।",
          bullets: [
            "**SOP (Sum of Products):** `1` গুলো গ্রুপ করো (`A'B + CD`)।",
            "**POS (Product of Sums):** `0` গুলো গ্রুপ করো (`(A + B')(C' + D)`)।"
          ],
          code: "// F(A,B,C) = Sum m(0, 2, 4) + d(6)\n// m0=000, m2=010, m4=100, d6=110 (এখানে d6 = X)\n// X (m6)-কে 1 ধরলে {m0, m2, m4, m6} মিলে Wrap-Around Quad হয়!\n// Quad থেকে A ও B বাদ পড়ে, শুধু C = 0 থাকে -> F = C'\n// (X না নিলে ২টি Pair লাগত: A'C' + B'C' — গেট বেশি লাগত!)",
          lang: "text"
        }
      ],
      fullRecap: "ভুল কলাম হেডারের গল্পে আমরা শিখলাম: K-Map-এ সবসময় **Gray Code (`00, 01, 11, 10`)** ব্যবহার করতে হয় যাতে পাশাপাশি ঘরে ১ বিট বদলায়। গ্রুপ সাইজ শুধু **$2^n$ (`1, 2, 4, 8, 16`)** ও আয়তাকার হবে (ডায়াগোনাল নিষিদ্ধ), চার কোণা ও প্রান্ত **Wrap-around** করে গ্রুপ করা যায়, আর **Don't Care (`X`)** শুধু `1`-এর গ্রুপ বড় করতে সাহায্য করলেই নিতে হয়।",
      atAGlance: {
        title: "একনজরে — Boolean & K-Map Rules",
        points: [
          "**Gray Code ক্রম:** `00, 01, 11, 10` (কখনো `10, 11` নয়!)।",
          "**বৈধ গ্রুপ সাইজ:** শুধু `1, 2, 4, 8, 16` ($2^n$) — `3, 6` বা Diagonal সম্পূর্ণ অবৈধ।",
          "**ভেরিয়েবল বাদ:** Pair → ১টি, Quad → ২টি, Octet → ৩টি ভেরিয়েবল বাদ পড়ে।",
          "**Don't Care (`X`):** শুধু `1`-এর গ্রুপ বড় করতে সাহায্য করলেই নাও; একা `X` গ্রুপ করো না।",
          "**De Morgan's Law:** $(A+B)' = A'B'$, $(AB)' = A'+B'$; Universal Gate = `NAND`, `NOR`।"
        ]
      }
    },

    /* ==================== 9. cad_ff_numbers (cad_38/39/40: Flip-Flops, 2's Complement & IEEE-754) ==================== */
    cad_ff_numbers: {
      storyTitle: "ক্যান্টিনের বিল আর মাইনাস সংখ্যার রহস্য: Flip-Flop, 2's Complement ও IEEE-754",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্যান্টিনে নাস্তা করতে করতেই CAD প্র্যাকটিস চলছে। রাশেদ খাতায় `-5`-কে ৪-বিট 2's Complement বানাতে গিয়ে `0101`-এর সামনে শুধু `1` বসিয়ে `1101` লিখে ফেলল।" },
            { speaker: "Abdullah", text: "আরে দোস্ত, `1101` তো তুই Sign-Magnitude বানাইছিস! 2's Complement-এ `-5` হলো `1011`!" },
            { speaker: "Rashed", text: "হায়! প্রতিবার ১'স কমপ্লিমেন্ট করে আবার `+1` করতে গিয়ে আমার গুলিয়ে যায়!" },
            { speaker: "Hussain", text: "২-সেকেন্ডের শর্টকাট শেখ: `0101`-এর ডান থেকে প্রথম `1` পাওয়া পর্যন্ত যা আছে তাই রাখ, আর তার বামের সব বিট উল্টে দে — `010` উল্টে `101`, ব্যাস `1011`! আর যোগ করার সময় পজিটিভ+পজিটিভ = নেগেটিভ এলেই বুঝবি **Signed Overflow**!" }
          ],
          topicTitle: "1's ও 2's Complement এবং Signed Overflow ট্র্যাপ",
          explanation: "কম্পিউটারে আলাদা বিয়োগ সার্কিট থাকে না — **2's Complement** ব্যবহার করে বিয়োগকে যোগ (`A - B = A + (-B)`) বানিয়ে ফেলা হয়! এতে `+0` ও `-0` দুইটা জিরো থাকার ঝামেলাও নেই।\n**2's Complement-এর ২-সেকেন্ড শর্টকাট:** ডান দিক থেকে প্রথম `1` পাওয়া পর্যন্ত যা আছে তাই রাখো, তার বামের সব বিট উল্টে দাও! যেমন `+5 = 0101` → ডানের প্রথম `1` রেখে বামের `010` উল্টালে **`1011` (`-5`)**।",
          bullets: [
            "**Signed Overflow রুল:** দুটো পজিটিভ যোগ করে নেগেটিভ এলে, বা দুটো নেগেটিভ যোগ করে পজিটিভ এলেই Overflow হয় ($C_{in} \\oplus C_{out} = 1$)।",
            "**সাবধান:** Unsigned Carry-out `1` হলেই Signed Overflow হয় না! যেমন `-1 + (-1)` এ Carry `1` এলেও উত্তর `-2` একদম সঠিক।"
          ],
          code: "// 4-bit Signed 2's Complement Range: -8 (1000) থেকে +7 (0111)\n// উদাহরণ ১ (No Overflow): +6 - 5 = 0110 + 1011\n//   0110 (+6) + 1011 (-5) = (1) 0001 (+1)  [End carry 1 বাদ যাবে]\n//\n// উদাহরণ ২ (OVERFLOW!): +6 + (+5) = 0110 + 0101\n//   0110 (+6) + 0101 (+5) = 1011 (-5!!) -> পজিটিভ+পজিটিভ = নেগেটিভ => OVERFLOW!",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "2's Complement-এর শর্টকাট শুনে শাহাদাত এবার চায়ের কাপ নামিয়ে পরের টপিকটা টেনে আনল।" },
            { speaker: "Shahadat", text: "পূর্ণসংখ্যা না হয় 2's Complement-এ রাখলাম, কিন্তু `-6.5`-এর মতো দশমিক সংখ্যা ৩২ বিটে কীভাবে জমা থাকে? এই অঙ্ক দেখলেই আমার ভয় লাগে!" },
            { speaker: "Hussain", text: "ভয়ের কিছুই নেই — শুধু তিনটা সংখ্যা মনে রাখ: **`1 + 8 + 23 = 32`**! ১ বিট Sign, ৮ বিট Biased Exponent (`E + 127`), আর ২৩ বিট Mantissa।" },
            { speaker: "Rashed", text: "ওহ! তার মানে `6.5 = 110.1` কে নরমালাইজ করে `1.101 × 2^2` বানিয়ে এক্সপোনেন্ট `2`-এর সাথে `127` যোগ করলেই `129` হয়ে গেল!" }
          ],
          topicTitle: "IEEE-754 Floating-Point (32-bit Single ও 64-bit Double)",
          explanation: "বৈজ্ঞানিক নোটেশনের মতো বাইনারি দশমিক সংখ্যাকে `±1.M × 2^E` আকারে সাজানো হয় (দশমিকের আগের `1` লুকানো থাকে, একে *Implicit/Hidden Bit* বলে)।\n- **Single Precision (32-bit):** 1-bit Sign (`0`=+, `1`=-) + **8-bit Biased Exponent (`E + 127`)** + 23-bit Mantissa।\n- **Double Precision (64-bit):** 1-bit Sign + **11-bit Biased Exponent (`E + 1023`)** + 52-bit Mantissa।",
          bullets: [
            "**কেন Bias 127 যোগ করা হয়?** যাতে নেগেটিভ এক্সপোনেন্টকেও পজিটিভ বাইনারি সংখ্যা হিসেবে সহজে তুলনা করা যায়।",
            "**ভগ্নাংশ বাইনারি:** `0.5 = .1`, `0.25 = .01`, `0.75 = .11`, `0.125 = .001` — এগুলো মুখে মুখে মনে রাখলে অঙ্ক ৩০ সেকেন্ডে হবে!"
          ],
          code: "// Convert -6.5 to IEEE-754 Single Precision (32-bit):\n// 1. Sign (S)   : ঋণাত্মক, তাই S = 1\n// 2. Binary     : 6 = 110, 0.5 = .1  =>  6.5 = 110.1\n// 3. Normalize  : 1.101 x 2^2        =>  True Exponent = 2\n// 4. Biased Exp : 2 + 127 = 129      =>  10000001 (8 bits)\n// 5. Mantissa   : 10100000000000000000000 (23 bits)\n// Final 32-bit  : 1 | 10000001 | 10100000000000000000000",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "ক্যান্টিন থেকে বের হওয়ার সময় বিপুল স্যার পাশ দিয়ে যাচ্ছিলেন; শাহাদাত তখনই ল্যাবের Flip-Flop শীটটা বের করে স্যারকে ধরল।" },
            { speaker: "Shahadat", text: "স্যার, SR Flip-Flop-এ `S=1, R=1` দিলে যেমন Invalid হয়, JK Flip-Flop-এও কি `J=1, K=1` দিলে Invalid হবে?" },
            { speaker: "Bipul Sir", text: "একদম না! JK Flip-Flop বানানোই হয়েছে SR-এর ওই Invalid সমস্যাটা দূর করতে — `J=1, K=1` দিলে আউটপুট **Toggle ($Q'$)** হয়ে যায়!" },
            { speaker: "Abdullah", text: "আর সহজ করে মনে রাখ: রেজিস্টার বানাতে লাগে **D Flip-Flop**, আর কাউন্টার বানাতে লাগে **T Flip-Flop**!" }
          ],
          topicTitle: "Sequential Circuits: SR, D, JK ও T Flip-Flop",
          explanation: "Combinational সার্কিটের কোনো মেমোরি নেই, কিন্তু **Sequential Circuit** (Flip-Flop, Register, Counter) ক্লক পালসে ১ বিট ডেটা মনে রাখতে পারে!\n- **SR Flip-Flop:** `00`=Hold, `01`=Reset, `10`=Set, **`11`=Invalid/Forbidden**।\n- **JK Flip-Flop:** `11`-এ Invalid নয়, বরং **Toggle** ($Q_{next} = \\overline{Q}$)।\n- **D (Data/Delay) Flip-Flop:** $Q_{next} = D$ (রেজিস্টার বানাতে সবচেয়ে বেশি ব্যবহৃত)।\n- **T (Toggle) Flip-Flop:** $T=0$ হলে Hold, $T=1$ হলে Toggle (Counter বানাতে ব্যবহৃত)।",
          bullets: [
            "**Characteristic Equations (পরীক্ষায় সরাসরি আসে):** D: $Q(t+1)=D$ | T: $Q(t+1)=T \\oplus Q$ | JK: $Q(t+1)=JQ' + K'Q$।"
          ],
          code: "// Flip-Flop Quick Summary (Clock Edge Triggered):\n// SR: 00=Hold | 01=0(Reset) | 10=1(Set) | 11=INVALID!\n// JK: 00=Hold | 01=0(Reset) | 10=1(Set) | 11=TOGGLE (Q')\n// D : D=0 -> 0 | D=1 -> 1               (Register building block)\n// T : T=0 -> Q | T=1 -> Q'              (Counter building block)",
          lang: "text"
        }
      ],
      fullRecap: "ক্যান্টিনের এই তিন পর্বে আমরা দেখলাম: ঋণাত্মক সংখ্যা ও বিয়োগের জন্য **2's Complement** (বিট উল্টে `+1`, Overflow হয় শুধু $C_{in} \\neq C_{out}$ হলে), দশমিক সংখ্যার জন্য **IEEE-754** (`1 + 8 + 23`, Bias 127), এবং ১-বিট মেমোরি ধরে রাখার জন্য **Flip-Flop** যেখানে **JK (`1,1`) = Toggle**, **D = Register**, আর **T = Counter**।",
      atAGlance: {
        title: "একনজরে — Flip-Flops, 2's Complement & IEEE-754",
        points: [
          "**2's Complement শর্টকাট:** ডান থেকে প্রথম `1` রেখে বামের সব বিট উল্টাও।",
          "**Signed Overflow:** একই চিহ্নের দুই সংখ্যা যোগ করে বিপরীত চিহ্ন এলেই Overflow ($C_{in} \\oplus C_{out} = 1$)।",
          "**IEEE-754 Single (32-bit):** `1` Sign + `8` Exponent (Bias `127`) + `23` Mantissa।",
          "**IEEE-754 Double (64-bit):** `1` Sign + `11` Exponent (Bias `1023`) + `52` Mantissa।",
          "**Flip-Flop:** SR (`1,1`)=Invalid, JK (`1,1`)=Toggle, $Q_{next}(D)=D$, $Q_{next}(JK)=JQ'+K'Q$।"
        ]
      }
    },

    /* ==================== 10. cad_rtl_bus_alu (cad_35/36/41/42/30: RTL, Common Bus & ALU) ==================== */
    cad_rtl_bus_alu: {
      storyTitle: "এক বাসে ৮ রেজিস্টার: RTL, Common Bus (MUX/Tri-State) ও Shift-ALU",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "মরিস ম্যানোর Ch-4 খুলে প্রথম পাতাতেই `T1: R2 <- R1` লেখা দেখে রাশেদ থেমে গেল।" },
            { speaker: "Rashed", text: "হুসাইন, এই তীর চিহ্ন মানে কি `R1`-এর ডেটা মুছে গিয়ে `R2`-তে চলে যাবে? `R1` কি খালি হয়ে যাবে?" },
            { speaker: "Hussain", text: "না রে! RTL ট্রান্সফার মানে **Copy-Paste**, Cut-Paste নয় — `R1`-এর মান আগের মতোই থাকবে, শুধু কপি হয়ে `R2`-তে ঢুকবে।" },
            { speaker: "Abdullah", text: "আর সবচেয়ে মজার ব্যাপার কী জানিস? `T: R2 <- R1, R1 <- R2` লিখলে কোনো টেম্পোরারি ভ্যারিয়েবল ছাড়াই **এক ক্লকেই Swap** হয়ে যায়!" }
          ],
          topicTitle: "Register Transfer Language (RTL) এবং Conditional Transfer",
          explanation: "**RTL** হলো হার্ডওয়্যারের ভেতর রেজিস্টার থেকে রেজিস্টারে ডেটা যাওয়ার শর্টহ্যান্ড ভাষা। `P: R2 <- R1` মানে কন্ট্রোল সিগন্যাল `P = 1` হলে পরবর্তী ক্লক এজে `R1`-এর ডেটা `R2`-তে লোড হবে।\nএকই ক্লক পালসে একসাথে দুটি কাজ কমা (`,`) দিয়ে লেখা হয় — যেমন `T: R2 <- R1, R1 <- R2` (এক ক্লকেই দুই রেজিস্টারের মান Swap হয়ে যাবে, কারণ দুটোই ক্লক এজের আগের মান পড়ে!)।",
          bullets: [
            "**Memory Read:** `DR <- M[AR]` (AR-এর অ্যাড্রেস থেকে পড়ে DR-এ নাও)।",
            "**Memory Write:** `M[AR] <- R1` (R1-এর ডেটা AR-এর অ্যাড্রেসে লেখো)।"
          ],
          code: "// RTL Notation Examples:\nP: R2 <- R1               // P=1 হলে ক্লক এজে R1-এর কপি R2-তে যাবে (R1 অক্ষুণ্ণ)\nT: R2 <- R1, R1 <- R2     // একই ক্লকে Swap (Parallel Micro-operations)\nRead:  DR <- M[AR]        // Memory Read\nWrite: M[AR] <- DR        // Memory Write",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "পরের পাতায় Common Bus-এর অঙ্ক করতে গিয়ে শাহাদাত খুব কনফিডেন্টলি উত্তর লিখে সবাইকে দেখাল।" },
            { speaker: "Shahadat", text: "হয়ে গেছে! ৮টা ১৬-বিট রেজিস্টারের Common Bus বানাতে লাগবে ৮টা `16×1` MUX!" },
            { speaker: "Abdullah", text: "থাম! ঠিক উল্টো লিখেছিস — পরীক্ষার খাতায় এই ভুলটা ৯০% স্টুডেন্ট করে!" },
            { speaker: "Hussain", text: "প্রতিটা **বিটের** জন্য একটা MUX লাগে! তাই ১৬ বিটের জন্য লাগবে **১৬টা MUX**, আর প্রতিটা MUX বাছাই করবে ৮টা রেজিস্টারের যেকোনো ১টা — অর্থাৎ **`8×1` MUX** আর ৩টা সিলেক্ট লাইন!" }
          ],
          topicTitle: "Common Bus System (MUX Formula ও Tri-State Buffer)",
          explanation: "প্রতিটি রেজিস্টারের সাথে অন্য সব রেজিস্টারের সরাসরি তার জুড়লে তারের জঙ্গল হয়ে যাবে। তাই বানানো হয় **Common Bus** — যেখানে এক ক্লকে **শুধু ১টি সোর্স** বাসে ডেটা ছাড়তে পারে।\n**গোল্ডেন সূত্র ($k$টি রেজিস্টার, প্রতিটি $n$ বিট):**\n- **মোট MUX সংখ্যা** = বিট সংখ্যা ($n$)\n- **প্রতিটি MUX-এর সাইজ** = $k \\times 1$\n- **Select Line সংখ্যা** = $\\log_2 k$",
          bullets: [
            "**Tri-State Buffer Bus:** MUX-এর বদলে High-Impedance (`Z` / Disconnected) স্টেটওয়ালা Tri-State Buffer + একটি Decoder দিয়েও Common Bus বানানো যায়, যাতে একসময়ে মাত্র ১টি বাফার Enable থাকে।"
          ],
          code: "// Exam Math: k = 8 registers, each n = 16 bits\n// 1. Number of MUXes    = n       = 16 MUXes\n// 2. Size of each MUX   = k x 1   = 8 x 1 MUX\n// 3. Select Lines       = log2(8) = 3 lines (S2, S1, S0)\n//\n// S2 S1 S0 = 000 -> R0 on Bus | 001 -> R1 on Bus ... | 111 -> R7 on Bus",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "সবশেষে ALU-এর Shift অপারেশন প্র্যাকটিস করতে গিয়ে রাশেদ `1011` (-5)-এর ওপর `ashr` চালিয়ে খাতায় লিখল `0101`।" },
            { speaker: "Hussain", text: "রাশেদ, মাইনাস ৫-কে ২ দিয়ে ভাগ করে তুই প্লাস ৫ (`0101`) বানিয়ে দিলি কীভাবে?!" },
            { speaker: "Rashed", text: "কেন? ডানদিকে ১ ঘর সরালে তো বামে `0` ঢোকে!" },
            { speaker: "Hussain", text: "বামে `0` ঢোকে শুধু Logical Shift (`shr`)-এ! কিন্তু **Arithmetic Shift Right (`ashr`)** সাইনড নম্বরের জন্য — তাই ওটা বামের **Sign Bit (`1`) কপি করে** ধরে রাখে, উত্তর হবে **`1101`**!" }
          ],
          topicTitle: "Arithmetic, Logic, Shift Micro-Operations ও 4-bit Adder-Subtractor",
          explanation: "ALU-এর ভেতর **4-bit Binary Adder-Subtractor** একই Full Adder + XOR গেট দিয়ে যোগ ও বিয়োগ দুটোই করে: মোড `M = 0` হলে `A + B` (যোগ), আর `M = 1` হলে `A + B' + 1` (2's Complement বিয়োগ)।\nআর Shift-এ সবচেয়ে বড় পরীক্ষার ট্র্যাপ হলো **Logical Shift (`shr`) বনাম Arithmetic Shift (`ashr`)**: `shr` বামে `0` ঢোকায়, কিন্তু **`ashr` বামের Sign Bit (MSB) কপি করে ধরে রাখে** যাতে চিহ্ন ঠিক থাকে!",
          bullets: [
            "**Circular Shift (`cil`/`cir`):** এক প্রান্ত থেকে বের হওয়া বিট ঘুরে অন্য প্রান্তে ঢোকে — কোনো বিট হারায় না।",
            "**One-Stage ALU:** একটি Arithmetic Circuit + একটি Logic Circuit + একটি `4×1` MUX (Select lines $S_3 S_2$ দিয়ে Arithmetic/Logic/Shift বাছাই)।"
          ],
          code: "// Input: R = 1011 (4-bit signed = -5)\n// shr  (Logical Right)    -> 0101  (বামে 0 ঢোকে)\n// ashr (Arithmetic Right) -> 1101  (MSB '1' কপি হয়ে চিহ্ন অক্ষত থাকে!)\n// cir  (Circular Right)   -> 1101  (ডানের '1' ঘুরে বামে আসে)\n// shl  (Logical Left)     -> 0110  (ডানে 0 ঢোকে)\n//\n// Adder-Subtractor Mode: M=0 => A + B | M=1 => A + B' + 1 (A - B)",
          lang: "text"
        }
      ],
      fullRecap: "এক বাসে ৮ রেজিস্টারের গল্পে আমরা দেখলাম: RTL-এ `P: R2 <- R1` হলো ক্লক-ট্রিগারড কপি; $k$টি $n$-বিট রেজিস্টারের Common Bus-এ লাগে **$n$টি $k \\times 1$ MUX** ও $\\log_2 k$ সিলেক্ট লাইন (অথবা Decoder + Tri-State Buffer)। আর ALU-তে XOR দিয়ে `M=0/1` Adder-Subtractor কাজ করে, এবং **`ashr`** সবসময় MSB (Sign Bit) অক্ষত রাখে।",
      atAGlance: {
        title: "একনজরে — RTL, Common Bus & ALU",
        points: [
          "**Common Bus সূত্র:** $k$টি $n$-bit রেজিস্টার → **$n$টি ($k \\times 1$) MUX** + $\\log_2 k$ Select Lines।",
          "**Tri-State Buffer:** ৩টি স্টেট — `0`, `1`, এবং High-Impedance (`Z` = ওপেন সার্কিট)।",
          "**Adder-Subtractor:** `M = 0` → `A + B`; `M = 1` → `A + B' + 1` (XOR গেট ইনভার্টার হিসেবে কাজ করে)।",
          "**`ashr` ট্র্যাপ:** বামে `0` নয়, **MSB কপি** হবে (`1011` → `1101`); `shr` বামে `0` বসায় (`1011` → `0101`)।",
          "**RTL কমা (`,`):** `T: R1 <- R2, R2 <- R1` একই ক্লক পালসে প্যারালাল চলে।"
        ]
      }
    },

    /* ==================== 11. cad_basic_computer (cad_31/32/33: Mano Basic Computer & Instruction Cycle) ==================== */
    cad_basic_computer: {
      storyTitle: "T0 থেকে SC <- 0 পর্যন্ত: Mano Basic Computer ও Instruction Cycle",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "পরীক্ষার আগের রাতে মেসে গ্রুপ স্টাডি চলছে। মরিস ম্যানোর Ch-5 (Basic Computer) খুলে শাহাদাত রেজিস্টারের লিস্ট মুখস্থ শোনাতে শুরু করল।" },
            { speaker: "Shahadat", text: "`PC` রাখে বর্তমান ইনস্ট্রাকশন, আর `IR` রাখে পরের ইনস্ট্রাকশনের অ্যাড্রেস — ঠিক বলেছি না?" },
            { speaker: "Abdullah", text: "পুরোটাই উল্টো বলেছিস! **`PC` (Program Counter)** হলো ১২-বিট পয়েন্টার — ও রাখে পরের ইনস্ট্রাকশনের *ঠিকানা*, আর ১৬-বিট **`IR`** রাখে মেমোরি থেকে আনা বর্তমান ইনস্ট্রাকশন!" },
            { speaker: "Hussain", text: "বিট সাইজ মনে রাখার সহজ ট্রিক: মেমোরি `4096 = 2^12` ওয়ার্ড, তাই অ্যাড্রেসের রেজিস্টার (`PC`, `AR`) **12-bit**, আর ডেটা/ইনস্ট্রাকশন (`IR`, `DR`, `AC`, `TR`) **16-bit**!" }
          ],
          topicTitle: "Mano Basic Computer-এর রেজিস্টার ও 16-bit Instruction Format",
          explanation: "Mano Basic Computer-এর মেমোরি `4096 × 16` (অর্থাৎ $4096 = 2^{12}$ ওয়ার্ড, প্রতিটি ১৬ বিট)। তাই অ্যাড্রেস রাখার রেজিস্টারগুলো (**AR, PC**) **12-bit**, আর ডেটা/ইনস্ট্রাকশন রাখার রেজিস্টারগুলো (**IR, DR, AC, TR**) **16-bit**।\nপ্রতিটি ১৬-বিট ইনস্ট্রাকশন ৩ ভাগে বিভক্ত:\n- **Bit 15 (`I`):** Addressing Mode (`0` = Direct, `1` = Indirect)\n- **Bits 14–12 (`Opcode`):** ৩ বিট → ৩×৮ ডিকোডার দিয়ে $D_0$ থেকে $D_7$ তৈরি করে\n- **Bits 11–0 (`Address`):** ১২-বিট মেমোরি অ্যাড্রেস",
          bullets: [
            "**$D_0$ – $D_6$:** Memory-Reference Instructions (`AND, ADD, LDA, STA, BUN, BSA, ISZ`)।",
            "**$D_7 = 1, I = 0$:** Register-Reference Instructions (`CLA, CMA, INC, HLT` — মেমোরি লাগে না)।",
            "**$D_7 = 1, I = 1$:** Input-Output Instructions (`INP, OUT, SKI, SKO`)।"
          ],
          code: "// 16-bit Instruction Format:\n// [ Bit 15: I ] [ Bits 14..12: Opcode (3-bit) ] [ Bits 11..0: Address (12-bit) ]\n//\n// Register Sizes (Exam MCQ Favourite!):\n// 12-bit: PC (Program Counter), AR (Address Register)\n// 16-bit: IR (Instruction), DR (Data), AC (Accumulator), TR (Temporary)\n//  8-bit: INPR (Input), OUTR (Output)",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "রেজিস্টারের সাইজ ক্লিয়ার হওয়ার পর রাশেদ ইনস্ট্রাকশন সাইকেলের ফ্লোচার্ট দেখে ঘাবড়ে গেল।" },
            { speaker: "Rashed", text: "দোস্ত, এতগুলো ইনস্ট্রাকশন — `AND`, `ADD`, `LDA`, `STA`, `BUN` — সবগুলোর কি আলাদা আলাদা Fetch আর Decode সাইকেল মুখস্থ করতে হবে?" },
            { speaker: "Hussain", text: "একদম না! দুনিয়ার যেকোনো ইনস্ট্রাকশন হোক, **`T0`, `T1`, `T2`** — এই প্রথম ৩ ধাপ সবার জন্য ১০০% হুবহু এক!" },
            { speaker: "Shahadat", text: "আর `T3`-এ কী হয়? ওখানে তো দেখছি একটা শর্ত দেওয়া আছে!" },
            { speaker: "Hussain", text: "`T3`-এ চেক করে ইনস্ট্রাকশনটা Indirect (`I=1`) আর Memory-reference ($D_7'$) কি না! সত্য হলে আরেকবার মেমোরি পড়ে (`AR <- M[AR]`) আসল ঠিকানা নিয়ে আসে!" }
          ],
          topicTitle: "Fetch (`T0`, `T1`), Decode (`T2`) এবং Indirect Cycle (`T3`)",
          explanation: "Sequence Counter (`SC`) `T0` থেকে গোনা শুরু করে:\n1. **`T0` (Fetch 1):** `AR <- PC` (পরের ইনস্ট্রাকশনের ঠিকানা `AR`-এ পাঠাও)।\n2. **`T1` (Fetch 2):** `IR <- M[AR], PC <- PC + 1` (মেমোরি থেকে ইনস্ট্রাকশন `IR`-এ আনো এবং `PC` ১ বাড়াও)।\n3. **`T2` (Decode):** `D0..D7 <- Decode IR(12-14)`, `AR <- IR(0-11)`, `I <- IR(15)`।\n4. **`T3` (Indirect Check):** যদি **$D_7' I T_3$** সত্য হয় (Memory-reference + Indirect `I=1`), তবে `AR <- M[AR]` করে আসল Effective Address আনো!",
          bullets: [
            "**Direct (`I = 0`):** `IR(0–11)`-এ সরাসরি ডেটার ঠিকানা আছে, তাই `T3`-এ কিছু করতে হয় না।",
            "**Indirect (`I = 1`):** `IR(0–11)`-এ আছে পয়েন্টারের ঠিকানা — `T3`-এ আরেকবার মেমোরি পড়ে আসল ঠিকানা `AR`-এ আনতে হয়।"
          ],
          code: "// Common Fetch & Decode (সব ইনস্ট্রাকশনের শুরু একই!):\nT0: AR <- PC\nT1: IR <- M[AR],  PC <- PC + 1\nT2: D0..D7 <- Decode IR(12-14),  AR <- IR(0-11),  I <- IR(15)\n\n// Indirect Cycle (শুধু Memory-reference ও I=1 হলে):\nD7' I T3: AR <- M[AR]",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "পরদিন সকালে মডেল টেস্টের খাতায় `ADD` আর `LDA`-এর RTL লিখে রাশেদ খুব খুশি মনে স্যারকে দেখাল, কিন্তু বিপুল স্যার শেষ লাইনে লাল গোল দাগ দিয়ে দিলেন।" },
            { speaker: "Bipul Sir", text: "সব ঠিক লিখেছ রাশেদ, কিন্তু শেষ লাইনে **`SC <- 0`** কোথায়? ওটা না লিখলে Sequence Counter কখনো `T0`-তে ফিরবে না — CPU পরের ইনস্ট্রাকশন Fetch করতেই পারবে না!" },
            { speaker: "Rashed", text: "ইস! `SC <- 0` বাদ পড়লে কি পুরো ১ মার্ক কেটে যাবে?" },
            { speaker: "Abdullah", text: "নিশ্চয়ই! আর আরেকটা জিনিস খেয়াল রাখিস: `ADD`/`LDA`-তে আগে `DR <- M[AR]` লাগে বলে `T5`-এ শেষ হয়, কিন্তু `STA` আর `BUN` সরাসরি **`T4`-তেই `SC <- 0`** হয়ে যায়!" }
          ],
          topicTitle: "Memory-Reference Execute RTL (`AND`, `ADD`, `LDA`, `STA`, `BUN`, `BSA`, `ISZ`)",
          explanation: "`T4` থেকে শুরু হয় আসল Execute ধাপ! খেয়াল করো `AND`, `ADD`, `LDA`-তে আগে `T4`-এ মেমোরি থেকে অপারেন্ড `DR`-এ আনতে হয় (`DR <- M[AR]`), কারণ Mano-র ALU সরাসরি মেমোরির সাথে যুক্ত নয় — `AC` আর `DR`-এর সাথে যুক্ত!\nঅন্যদিকে `STA` ও `BUN`-এ `DR` লাগে না, তাই এগুলো **`T4`-তেই শেষ (`SC <- 0`)** হয়ে যায়।",
          bullets: [
            "**`BSA` (Branch and Save Return Address):** ফাংশন কলের মতো `PC`-কে `M[AR]`-এ সেভ করে `AR+1`-এ জাম্প করে।",
            "**`ISZ` (Increment and Skip if Zero):** লুপ কাউন্টার `M[AR]` ১ বাড়ায়; `0` হলে `PC <- PC + 1` করে পরের লাইন স্কিপ করে!"
          ],
          code: "// D0 (AND):  D0T4: DR <- M[AR]  |  D0T5: AC <- AC ^ DR, SC <- 0\n// D1 (ADD):  D1T4: DR <- M[AR]  |  D1T5: AC <- AC + DR, E <- Cout, SC <- 0\n// D2 (LDA):  D2T4: DR <- M[AR]  |  D2T5: AC <- DR, SC <- 0\n// D3 (STA):  D3T4: M[AR] <- AC, SC <- 0         (১ ধাপেই শেষ!)\n// D4 (BUN):  D4T4: PC <- AR, SC <- 0            (Unconditional Jump)\n// D5 (BSA):  D5T4: M[AR] <- PC, AR <- AR + 1  | D5T5: PC <- AR, SC <- 0\n// D6 (ISZ):  D6T4: DR <- M[AR] | D6T5: DR <- DR+1 | D6T6: M[AR]<-DR, if(DR==0) PC<-PC+1, SC<-0",
          lang: "text"
        }
      ],
      fullRecap: "Mano Basic Computer-এর গল্পে আমরা দেখলাম: 12-bit `PC`/`AR` ও 16-bit `IR`/`DR`/`AC` নিয়ে গঠিত কম্পিউটারে সব ইনস্ট্রাকশন **`T0` (`AR<-PC`) → `T1` (`IR<-M[AR], PC<-PC+1`) → `T2` (Decode)** দিয়ে শুরু হয়। এরপর $D_7' I T_3$ হলে Indirect Address (`AR<-M[AR]`), তারপর `T4`–`T6`-এ Execute হয়ে অবশ্যই **`SC <- 0`** দিয়ে চক্র শেষ হয়।",
      atAGlance: {
        title: "একনজরে — Mano Basic Computer & RTL",
        points: [
          "**Register Size:** `PC`, `AR` = **12-bit** | `IR`, `DR`, `AC`, `TR` = **16-bit** | `INPR`, `OUTR` = **8-bit**।",
          "**Fetch-Decode:** `T0: AR<-PC` → `T1: IR<-M[AR], PC<-PC+1` → `T2: Decode, AR<-IR(0-11), I<-IR(15)`।",
          "**Indirect Condition:** $D_7' I T_3: AR \\leftarrow M[AR]$।",
          "**$D_7$ ভাগ:** $D_7 I' T_3$ = Register-Reference (`CLA, CMA, HLT`), $D_7 I T_3$ = I/O (`INP, OUT`)।",
          "**সবচেয়ে কমন ভুল:** Execute-এর শেষ লাইনে **`SC <- 0`** দিতে ভুলে যাওয়া — প্রতিটি ইনস্ট্রাকশন শেষে `SC <- 0` বাধ্যতামূলক!"
        ]
      }
    }
  };
})();
