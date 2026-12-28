/* Chained Story-Concept Blog Chapters (v291)
   Super-easy everyday real-life examples + varied character names across all 18 Mid blogs
   Flow per blog:
   Story Part 1 (Separate-Paragraph Dialogue) -> Sub-Topic 1 + Commented Core Code
   -> Story Part 2 (same story continues) -> Sub-Topic 2 + Code
   -> Story Part 3 (same story continues) -> Sub-Topic 3 + Code
   -> পুরো Recap -> একনজরে (Exam-Night Sheet) */
(function(){
  window.BLOG_STORY_CHAPTERS = {
    /* ==================== 1. oop_jvm (oop_1: JVM & Basics) ==================== */
    oop_jvm: {
      storyTitle: "একই ভিডিও Android আর iPhone দুইটাতেই চলে কীভাবে? JVM ও Bytecode",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্যান্টিনে বসে নাবিল নিজের Android ফোন থেকে একটা `.apk` গেম তানভীরের iPhone-এ শেয়ার করেছে, কিন্তু সেটা কিছুতেই ইনস্টল হচ্ছে না।" },
            { speaker: "Nabil", text: "কী আজব! আমার ফোনে তো গেমটা দারুণ চলে, তোর iPhone-এ ঢুকছেই না কেন?" },
            { speaker: "Tanvir", text: "কারণ `.apk` বানানোই হয়েছে শুধু Android-এর জন্য — ঠিক যেমন C প্রোগ্রামের `.exe` চলে শুধু Windows-এ, Linux-এ চলে না!" },
            { speaker: "Hussain", text: "কিন্তু YouTube-এর একটা ভিডিও কি Android আর iPhone-এর জন্য আলাদা বানাতে হয়? না! ভিডিওটা একটাই, শুধু প্রতিটা ফোনের YouTube অ্যাপ সেটাকে চালিয়ে দেয়। জাভাতেও ওই একটাই কমন ফাইল হলো **Bytecode (`.class`)**, আর প্রতিটা OS-এর প্লেয়ার হলো **JVM**!" },
            { speaker: "Jalal Sir", text: "একদম সহজ উদাহরণ! এটাই জাভার **WORA — Write Once, Run Anywhere**।" }
          ],
          topicTitle: "JDK, JRE, JVM এবং Bytecode (WORA)",
          explanation: "C বা C++ কোড কম্পাইল করলে সরাসরি নির্দিষ্ট OS-এর মেশিন কোড (`.exe`) তৈরি হয়, তাই উইন্ডোজের `.exe` লিনাক্সে চলে না। কিন্তু জাভায় `javac` কম্পাইলার `.java` সোর্স কোডকে সরাসরি মেশিন কোডে না বানিয়ে **Bytecode (`.class`)** বানায়। পরে প্রতিটি OS-এর নিজস্ব **JVM** সেই Bytecode-কে চালিয়ে দেয়।",
          bullets: [
            "**JDK (Java Development Kit)**: ডেভেলপারের পুরো টুলবক্স (`javac` কম্পাইলার + JRE + ডিবাগার)।",
            "**JRE (Java Runtime Environment)**: প্রোগ্রাম চালানোর পরিবেশ (JVM + স্ট্যান্ডার্ড লাইব্রেরি)।",
            "**JVM (Java Virtual Machine)**: Bytecode চালায় — JVM নিজে প্ল্যাটফর্ম-নির্ভর, কিন্তু Bytecode প্ল্যাটফর্ম-স্বাধীন!"
          ],
          code: "// 1. সোর্স কোড লেখা: Hello.java\npublic class Hello {\n  // 2. javac Hello.java -> তৈরি হবে Hello.class (Bytecode)\n  // 3. java Hello       -> JVM Bytecode রান করবে\n  public static void main(String[] args) {\n    System.out.println(\"CSE-66 Ready!\");\n  }\n}",
          lang: "java",
          output: "CSE-66 Ready!"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "ল্যাবে গিয়ে নাবিল প্রথম জাভা কোডটা রান করল, কিন্তু প্রথম লাইনটা দেখে ভ্রু কুঁচকাল।" },
            { speaker: "Nabil", text: "হ্যালো ওয়ার্ল্ড প্রিন্ট করতেই `public static void main(String[] args)` এত বড় লাইন কেন? এখান থেকে `static` বাদ দিলে কী হবে?" },
            { speaker: "Tanvir", text: "ধর বাসার মেইন গেটের কলিং বেল! বাইরে থেকে যে কেউ এসে যেন দরজা না খুলেই বেল টিপতে পারে, তাই `public` আর `static` লাগে — যাতে JVM কোনো অবজেক্ট না বানিয়েই সরাসরি `main()` চালু করতে পারে!" },
            { speaker: "Hussain", text: "ঠিক! আর `System.out.println()`-এর `out` হলো কনসোলে প্রিন্ট করার পাইপ, আর `Scanner(System.in)`-এর `System.in` হলো কীবোর্ড থেকে ইনপুট নেওয়ার পাইপ।" }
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
            { speaker: "Narrator", text: "ল্যাব শেষে কুইজের খাতা হাতে নিয়ে নাবিল মন খারাপ করে বসে আছে।" },
            { speaker: "Nabil", text: "কুইজে `String` কি primitive data type এসেছে, আমি True দিয়েছিলাম — মার্ক কেটে দিল কেন?" },
            { speaker: "Tanvir", text: "সহজ চেনার উপায় দেখ: ছোট গ্লাস থেকে বড় গ্লাসে পানি ঢালা যায় সহজেই (`int → double`, Widening), কিন্তু বড় গ্লাস থেকে ছোট গ্লাসে ঢাললে পানি উপচে পড়ে (`(int) 9.8 → 9`, Narrowing)!" },
            { speaker: "Hussain", text: "আর ৮টা Primitive (`int, double, boolean...`) সব ছোট হাতের অক্ষরে শুরু হয়। **`String`**-এর `S` বড় হাতের — কারণ `String` কোনো Primitive নয়, এটি একটা **Class (Reference Type)**!" }
          ],
          topicTitle: "Primitive বনাম Reference Data Types ও Type Casting",
          explanation: "জাভায় **৮টি Primitive টাইপ** (`byte, short, int, long, float, double, char, boolean`) সরাসরি মান (value) ধরে রাখে এবং ছোট হাতের অক্ষরে শুরু হয়। অন্যদিকে **`String`, Array, Class, Interface** হলো **Reference Type** (বড় হাতের অক্ষরে শুরু হয়, Heap-এ অবজেক্ট হিসেবে থাকে)।",
          bullets: [
            "**Widening (Implicit Casting)**: ছোট থেকে বড় টাইপে অটোমেটিক হয় (`int → long → double`), ডেটা লস হয় না।",
            "**Narrowing (Explicit Casting)**: বড় থেকে ছোট টাইপে জোর করে করতে হয় (`(int) 9.8` → `9`), দশমিক অংশ বাদ পড়ে।"
          ],
          code: "int marks = 85;\ndouble d = marks;        // Widening: অটোমেটিক (85.0)\ndouble avg = 85.75;\nint rounded = (int) avg; // Narrowing: ম্যানুয়াল কাস্ট (85, .75 বাদ)\nString name = \"Nabil\";   // Reference type (Primitive নয়!)",
          lang: "java"
        }
      ],
      fullRecap: "YouTube ভিডিও আর গ্লাসের পানির উদাহরণে আমরা দেখলাম: জাভার `javac` কম্পাইলার প্ল্যাটফর্ম-স্বাধীন **Bytecode (`.class`)** বানায় যা প্রতিটি OS-এর নিজস্ব **JVM** চালায়। প্রোগ্রাম চালু হতে JVM সরাসরি `public static void main(String[] args)` খোঁজে, ইনপুট নেয় `System.in` দিয়ে ও প্রিন্ট করে `System.out.println()` দিয়ে। আর `String` কোনো Primitive নয় — এটি একটি Reference Type।",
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
      storyTitle: "মোবাইলের মডেল আর আসল ফোন: Class, Object, Heap ও `s1 = s2` রহস্য",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্লাসের বিরতিতে ফাহিম আর সামি নতুন একটা মোবাইল ফোনের স্পেসিফিকেশন শিট দেখছে।" },
            { speaker: "Sami", text: "ফাহিম, Class আর Object-এর পার্থক্যটা এত জটিল লাগে কেন? সহজ একটা উদাহরণ দে তো!" },
            { speaker: "Fahim", text: "তোর হাতের ফোনটাই দেখ! ফ্যাক্টরিতে Samsung S25-এর যে ডিজাইন/মডেল ঠিক করা আছে, ওটা হলো **Class** — ওটা দিয়ে কল করা যায় না। আর `new Phone()` দিয়ে ফ্যাক্টরি থেকে তোর হাতে যে আসল ফোনটা এসেছে (যার আলাদা রঙ, আলাদা ব্যাটারি চার্জ), সেটাই হলো **Object**!" },
            { speaker: "Mitu", text: "একদম পরিষ্কার! একটা মডেল (`Class`) থেকে লাখ লাখ আসল মোবাইল (`Object`) বানানো যায়, আর প্রতিটা আসল মোবাইল জমা থাকে **Heap Memory**-তে!" }
          ],
          topicTitle: "Class, Object এবং `new` কীওয়ার্ডের কাজ",
          explanation: "**Class** হলো মডেলের নকশা (Template), যা মেমোরিতে অবজেক্টের জায়গা নেয় না। যখন `new Phone()` বা `new Student()` লেখা হয়, তখন **Heap Memory**-তে আসল **Object** তৈরি হয় এবং তার ইনস্ট্যান্স ভ্যারিয়েবলগুলো ডিফল্ট মান (`int=0, String=null`) পায়।",
          bullets: [
            "**Reference Variable (`s1`)**: আসল ফোনটা নিজে ধরে রাখে না — শুধু Heap-এ থাকা অবজেক্টের **ঠিকানা (Address)** রাখে Stack মেমোরিতে।",
            "**Anonymous Object**: `new Car().drive();` — কোনো রেফারেন্স ভ্যারিয়েবল ছাড়াই একবার ব্যবহারের জন্য তৈরি অবজেক্ট।"
          ],
          code: "class Student {\n  String name; // Instance variable -> Heap-এ থাকবে\n  int id;\n}\n// main()-এর ভেতর:\nStudent s1 = new Student(); // s1 (Stack) -> নতুন Student অবজেক্ট (Heap)\ns1.name = \"Rafi\";",
          lang: "java"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার মিতু একটা Google Doc শেয়ার্ড লিংকের উদাহরণ দিয়ে Fall 2025 মিড-এর `s1 = s2` প্রশ্নটা বুঝাতে বসল।" },
            { speaker: "Mitu", text: "ধর তোর ফোনে একটা নোট (`s1`) আছে আর আমার ফোনে আরেকটা নোট (`s2`)। এবার তুই `s1 = s2;` করে আমার Google Doc লিংকটা তোর ব্রাউজারে ওপেন করলি। এখন আমি ডকে নাম বদলে `\"Sajid\"` লিখলে তোর স্ক্রিনে কী দেখাবে?" },
            { speaker: "Sami", text: "আরে! দুজনেই তো এখন **একই Google Doc** দেখছি — তাহলে তোরটা বদলালে আমার `s1`-এও সাথে সাথে `\"Sajid\"` দেখাবে!" },
            { speaker: "Abdullah", text: "ব্যাস, এটাই `s1 = s2;`! নতুন অবজেক্ট কপি হয় না — দুটো ভ্যারিয়েবল একই অবজেক্টের লিংক ধরে রাখে, আর পুরোনো `\"Rafi\"` অবজেক্টটাকে কেউ আর পয়েন্ট না করায় **Garbage Collector** মুছে দেয়!" }
          ],
          topicTitle: "Reference Copy (`s1 = s2`), Aliasing ও Garbage Collection",
          explanation: "`s1 = s2;` করলে কোনো নতুন অবজেক্ট কপি হয় না! বরং `s2`-এর ভেতরের **ঠিকানাটা (Reference)** কপি হয়ে `s1`-এ চলে আসে। ফলে `s1` এবং `s2` দুজনেই Heap-এ থাকা **একই অবজেক্ট** নির্দেশ করে। এখন `s2.name = \"Sajid\"` করলে সেই শেয়ার্ড অবজেক্টটাই বদলে যায়, তাই `s1.name`-ও `Sajid` দেখায়!",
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
            { speaker: "Narrator", text: "Google Doc-এর উদাহরণ শুনে সামি পরের টুইস্টটা জিজ্ঞেস করল।" },
            { speaker: "Sami", text: "তাহলে কোনো মেথডে লিংকটা (`c`) পাঠানোর পর মেথডের ভেতর যদি `c = new Student();` করে নতুন একটা ফাইল খোলে, তাহলে কি আমার ফোনের মূল `s1`-ও নতুন ফাইলে চলে যাবে?" },
            { speaker: "Fahim", text: "একদম না! মেথডের লোকাল `c` শুধু নিজের ব্রাউজারে নতুন লিংক খুলেছে — তোর ফোনের আসল `s1` আগের ফাইলেই থাকবে! কিন্তু `c.name` বদলালে আসল ফাইলটা বদলাবে। এটাই **Pass-by-Value of Reference**!" }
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
      fullRecap: "মোবাইলের মডেল আর শেয়ার্ড Google Doc-এর গল্পে আমরা দেখলাম: Class হলো মোবাইলের মডেল আর `new` দিয়ে Heap-এ তৈরি হয় আসল Object। `s1 = s2` লিখলে নতুন অবজেক্ট তৈরি হয় না — দুটোই একই অবজেক্ট শেয়ার করে আর পুরোনোটা Garbage Collector মুছে দেয়। মেথডে অবজেক্ট পাস করলে ফিল্ড বদলানো যায়, কিন্তু `c = new ...` করলে বাইরের মূল রেফারেন্স বদলায় না।",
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
      storyTitle: "মোবাইলের bKash PIN লক: Encapsulation, Getter/Setter ও Constructor",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্লাসে মেহেদী তার `BkashAccount` ক্লাসে `public double balance;` রেখেছিল। পাশে বসে তারেক মজা করে `acc.balance = -50000;` লিখে দিল!" },
            { speaker: "Mehedi", text: "আরে! যে কেউ ঢুকে আমার ব্যালেন্স মাইনাস ৫০ হাজার করে দিলে তো অ্যাকাউন্টই শেষ!" },
            { speaker: "Nafis", text: "তুই কি নিজের ফোনের bKash অ্যাপ PIN লক ছাড়া খোলা রাখিস? `balance`-কে **`private`** করে লক করে দে, আর টাকা ঢোকানো-দেখার জন্য **`public` Setter/Getter** দে যাতে নেগেটিভ টাকা ঢুকতেই না পারে — এটাই **Encapsulation**!" },
            { speaker: "Tarek", text: "ওহ! তার মানে Setter-এর ভেতর `if (amount > 0)` চেক বসালেই ভুল টাকা আর ঢুকতে পারবে না!" }
          ],
          topicTitle: "Encapsulation: `private` ফিল্ড + `public` Getter/Setter",
          explanation: "**Encapsulation** হলো ডেটা (`private` fields) এবং সেই ডেটা নিয়ন্ত্রণকারী কোড (`public` methods) একসাথে ক্লাসের ভেতর বেঁধে রাখা। ফিল্ড `public` রাখলে যে কেউ অবৈধ মান বসাতে পারে; কিন্তু `private` করে **Setter**-এ শর্ত (`if`) বসালে ভুল ডেটা ঢুকতেই পারবে না।",
          bullets: [
            "**Data Hiding**: বাইরের ক্লাস থেকে সরাসরি `acc.balance` অ্যাক্সেস করলে Compile-time Error আসবে।",
            "**Validation**: Setter-এ `if (amount > 0)` বা পাসওয়ার্ড ম্যাচ (`password.equals(pass)`) চেক করা যায়।",
            "**Read-only / Write-only**: শুধু Getter দিলে Read-only, শুধু Setter দিলে Write-only করা সম্ভব।"
          ],
          code: "class BankAccount {\n  private double balance; // লক করা (বাইরে থেকে সরাসরি অ্যাক্সেস বন্ধ)\n\n  public void setBalance(double b) {\n    if (b >= 0) this.balance = b; // ভ্যালিডেশন: নেগেটিভ মান আটকাবে\n  }\n  public double getBalance() { return this.balance; }\n}",
          lang: "java"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "লক লাগানোর পর মেহেদী নতুন ইউজার বানাতে গিয়ে প্রতিবার আলাদা করে `setAddress()`, `setPassword()` লিখতে গিয়ে বিরক্ত হয়ে গেল।" },
            { speaker: "Mehedi", text: "নতুন মোবাইল কিনলে যেমন প্রথমবার অন করার সাথে সাথেই নাম আর লক সেট করে নেয়, `new User()` করার মুহূর্তেই কি ডেটা সেট করা যায় না?" },
            { speaker: "Nafis", text: "একদম যায়! ওই ফার্স্ট-টাইম সেটআপ স্ক্রিনটাই হলো জাভার **Constructor**! ক্লাসের নামেই হয়, কোনো return type নেই, আর `new` লিখলেই অটোমেটিক চলে!" },
            { speaker: "Jalal Sir", text: "শুধু মনে রেখো — Parameterized Constructor লিখলে জাভা আর ফ্রি Default Constructor দেয় না, আর নাম এক হলে `this.address = address;` লিখতে হয়।" }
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
            { speaker: "Narrator", text: "এবার তারেক একটা রেস্টুরেন্টে কফি অর্ডার করার উদাহরণ দিয়ে Constructor Overloading বুঝল।" },
            { speaker: "Tarek", text: "কফি শপে কেউ শুধু বলে 'কফি দাও' (ডিফল্ট), কেউ বলে 'সুগার ছাড়া কফি' (১টা অপশন), কেউ বলে 'ঠাণ্ডা কফি, কম চিনি' (২টা অপশন) — `Rectangle` ক্লাসেও কি ৩ ভাবে অবজেক্ট বানানো যায়?" },
            { speaker: "Nafis", text: "একদম! `new Rectangle()`, `new Rectangle(5)`, আর `new Rectangle(4, 6)` — এটাই **Constructor Overloading**! আর কোড রিপিট না করে ১ম লাইনে `this(...)` দিয়ে বড় কনস্ট্রাক্টরটা কল করে দিলেই কাজ শেষ!" }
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
      fullRecap: "bKash PIN লক আর নতুন মোবাইল সেটআপের গল্পে আমরা দেখলাম: ডেটা সুরক্ষিত রাখতে ফিল্ড `private` করে `public` Getter/Setter দিতে হয় (Encapsulation)। অবজেক্ট তৈরির মুহূর্তেই সেটআপ করতে লাগে Constructor (কোনো return type নেই), আর একাধিক উপায়ে অবজেক্ট বানাতে Constructor Overloading ও `this(...)` chaining ব্যবহার করা হয়।",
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
      storyTitle: "বাসের কমন রুট বোর্ড আর NID নম্বর: `static`, `final` ও Execution Order",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্যাম্পাস বাসে উঠে রফিক আর আরিফ সিটে বসে আছে। সবার হাতে আলাদা সিট টিকিট, কিন্তু বাসের সামনে ঝুলছে একটাই রুট বোর্ড: 'Leading University'।" },
            { speaker: "Arif", text: "দোস্ত, বাসে ৪০ জন স্টুডেন্ট — সবার নাম-রোল আলাদা, কিন্তু সবার জন্য আলাদা করে ৪০টা 'Leading University' বোর্ড ঝুলানো কি দরকার?" },
            { speaker: "Rafiq", text: "পাগল নাকি! একটাই বোর্ড সবার জন্য শেয়ার্ড থাকলেই তো জায়গা বাঁচে!" },
            { speaker: "Sadia", text: "জাভায় ওই একটাই কমন বোর্ড হলো **`static`**! `name` প্রতিটা স্টুডেন্ট অবজেক্টের আলাদা, কিন্তু `static String uni = \"LU\"` মেমোরিতে মাত্র একবার তৈরি হয় আর সবাই সেটাই শেয়ার করে!" }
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
            { speaker: "Narrator", text: "বাস থেকে নেমে ক্লাসে ঢুকেই রফিক Fall 2024 মিড-এর আউটপুট ট্রেসিং প্রশ্নটা দেখাল।" },
            { speaker: "Rafiq", text: "আচ্ছা, দোকানের শাটার খোলার আগেই যেমন ভেতরের লাইট-ফ্যান অন করা হয়, প্রোগ্রামে কি `main()` শুরুর আগেই `static {}` ব্লক চলে?" },
            { speaker: "Hussain", text: "একদম ধরে ফেলছিস! ক্লাস মেমোরিতে লোড হওয়ার সাথে সাথেই **`main()`-এর আগে** সব `static` ব্লক আর `static` ভ্যারিয়েবল ওপর থেকে নিচে মাত্র **একবার** চলে! এরপর `main()`, আর যতবার `new Test()` লিখবি ততবার কনস্ট্রাক্টর!" }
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
            { speaker: "Narrator", text: "সবশেষে সাদিয়া Summer 2025 মিড Q4c-এর `final` ট্র্যাপটা NID কার্ড দিয়ে বুঝাল।" },
            { speaker: "Sadia", text: "ধর প্রতিটা মানুষের **NID নম্বর (`final int id;`)** — জন্মের পর (Constructor-এ) একবারই দেওয়া হয়, তারপর আর বদলানো যায় না। এটা একদম বৈধ!" },
            { speaker: "Arif", text: "তাহলে `static final String COUNTRY;` কনস্ট্রাক্টরে দিলে এরর দেয় কেন?" },
            { speaker: "Sadia", text: "কারণ দেশের নাম (`COUNTRY`) সবার জন্য একটাই ধ্রুবক! প্রতিবার নতুন মানুষ জন্ম নিলে (প্রতি `new Person()`-এ) দেশের নাম নতুন করে সেট করা যায় না — ওটা শুধু ডিক্লেয়ারেশন বা **`static {}` ব্লকেই** দিতে হয়!" }
          ],
          topicTitle: "`final` (Variable, Method, Class) ও Blank Final Trap",
          explanation: "`final` মানে 'চূড়ান্ত — আর বদলানো যাবে না'। এটি তিন জায়গায় বসে: **variable** (মান বদলানো যাবে না = constant), **method** (সাবক্লাস override করতে পারবে না), এবং **class** (কেউ `extends` করতে পারবে না, যেমন `String`)।",
          bullets: [
            "**Blank `final` instance variable (`final int id;`)**: কনস্ট্রাক্টরের ভেতরে একবার মান দেওয়া **বৈধ**।",
            "**Blank `static final` (`static final String COUNTRY;`)**: কনস্ট্রাক্টরে মান দেওয়া **অবৈধ (Compile Error)**! এটি ডিক্লেয়ারেশনের সময় অথবা `static { ... }` ব্লকে দিতে হবে।"
          ],
          code: "class Person {\n  final int id;                 // Blank final -> Constructor-এ সেট করা VALID\n  static final String COUNTRY;  // Static final -> শুধু static block-এ VALID\n  static { COUNTRY = \"BD\"; }\n  Person(int id) {\n    this.id = id;               // OK!\n    // COUNTRY = \"UK\";          // Compile Error!\n  }\n}",
          lang: "java"
        }
      ],
      fullRecap: "বাসের কমন রুট বোর্ড আর NID নম্বরের গল্পে আমরা দেখলাম: `static` মেম্বার পুরো ক্লাসের সবার একটাই কপি রাখে, `static` ব্লক `main()`-এর আগেই মাত্র একবার চলে, এবং `static` মেথড থেকে সরাসরি non-static মেম্বার অ্যাক্সেস করা যায় না। আর `final` দিয়ে অপরিবর্তনীয় মান বানানো হয় — যেখানে `final` ইনস্ট্যান্স ফিল্ড কনস্ট্রাক্টরে দেওয়া গেলেও `static final` শুধু `static {}` ব্লক বা ডিক্লেয়ারেশনে দিতে হয়।",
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
      storyTitle: "বাটন ফোন থেকে স্মার্টফোন আর ইউনিভার্সাল রিমোট: Inheritance ও Polymorphism",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "প্রজেক্টে `Phone` ক্লাসের পর `IPhone` বানাতে গিয়ে শাকিব কল করা আর SMS করার পুরো কোড আবার নতুন করে টাইপ করছে।" },
            { speaker: "Zahin", text: "শাকিব, পুরোনো Nokia বাটন ফোনেও কল আর SMS ছিল, নতুন iPhone-এও আছে! আবার নতুন করে সব কোড লিখছিস কেন?" },
            { speaker: "Shakib", text: "আরে, iPhone-এর ডিসপ্লে আর ক্যামেরা তো আপগ্রেডেড!" },
            { speaker: "Abdullah", text: "`class IPhone extends Phone` লিখে দে! কমন ফিচার অটোমেটিক পেয়ে যাবি, আর শুধু ডিসপ্লেটা `@Override` করে আপগ্রেড করবি — আর `super()` দিয়ে আগে প্যারেন্ট ফোনের বেসিক সেটআপটা হয়ে যাবে!" }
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
            { speaker: "Narrator", text: "এবার জাহিন রুমের ইউনিভার্সাল রিমোট হাতে নিয়ে `Phone p = new IPhone();` (Upcasting)-এর ম্যাজিকটা বুঝাল।" },
            { speaker: "Zahin", text: "ধর তোর হাতে একটা সাধারণ ফোনের কভার (`Phone p`), কিন্তু ভেতরে ঢুকিয়েছিস আসল `IPhone`! এখন পাওয়ার বাটন (`p.display()`) চাপলে কার ডিসপ্লে জ্বলবে?" },
            { speaker: "Rifat", text: "ভেতরে যেহেতু আসল `IPhone`, তাই `IPhone`-এর ডিসপ্লে জ্বলবে!" },
            { speaker: "Abdullah", text: "একদম! এটাই **Runtime Polymorphism (Dynamic Method Dispatch)**। কিন্তু সাধারণ ফোনের কভারে যেহেতু `dualVideo()` বাটনটাই নেই, তাই `p.dualVideo()` চাপলে **Compile Error** আসবে!" }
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
            { speaker: "Narrator", text: "সবচেয়ে বড় ট্র্যাপটা ধরতে রিফাত Summer 2025 মিড-এর `p.price` লাইনটা দেখাল।" },
            { speaker: "Rifat", text: "কভারের গায়ে দাম লেখা `15000`, আর ভেতরের `IPhone`-এর দাম `160000`! এখন `p.price` প্রিন্ট করলে কোনটা দেখাবে?" },
            { speaker: "Shakib", text: "ভেতরের `IPhone`-এর দাম `160000` না?" },
            { speaker: "Zahin", text: "এখানেই সবাই ধরা খায়! **ভ্যারিয়েবল/ফিল্ডে Polymorphism হয় না** — `p.price` সবসময় বাইরের কভার/রেফারেন্স (`Phone`) দেখে, তাই প্রিন্ট করবে **`15000`**! আর `dualVideo()` চালাতে হলে আগে `instanceof` চেক করে কভার খুলে (Downcast) নিতে হবে!" }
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
      fullRecap: "বাটন ফোন থেকে স্মার্টফোন আর কভারের গল্পে আমরা দেখলাম: `extends` দিয়ে কোড পুনর্ব্যবহার হয় এবং `super()` দিয়ে আগে প্যারেন্ট কনস্ট্রাক্টর চলে। `Phone p = new IPhone()`-এ ওভাররাইড করা মেথড রানটাইমে চাইল্ডেরটা চলে (Dynamic Method Dispatch), কিন্তু চাইল্ডের নিজস্ব মেথড কল করলে Compile Error আসে আর ফিল্ড (`p.price`) সবসময় প্যারেন্ট রেফারেন্সের মান দেয়।",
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
      storyTitle: "গাড়ির ব্রেক আর USB-C চার্জার পোর্ট: Abstract Class বনাম Interface",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্যাম্পাসের পার্কিংয়ে গাড়ির পাশে দাঁড়িয়ে সাজিদ আর মাহিন Abstract Class নিয়ে গল্প করছে।" },
            { speaker: "Sajid", text: "মাহিন, Abstract Class জিনিসটা আসলে বাস্তব জীবনে কেমন?" },
            { speaker: "Mahin", text: "গাড়ির ব্রেক আর স্টিয়ারিং ভাব! সব গাড়িরই `brake()` থাকবে এটা ফিক্সড, কিন্তু Toyota-তে একরকম ব্রেক সিস্টেম আর Tesla-তে আরেক রকম! তাই `abstract class Car`-এ শুধু নিয়ম (`abstract void brake();`) লেখা থাকে — ভেতরের আসল কাজটা প্রতিটা কোম্পানি নিজের মতো লেখে!" },
            { speaker: "Tanvir", text: "আর যেহেতু `Car` শুধু একটা অসম্পূর্ণ কনসেপ্ট (ব্রেকের কোড নেই), তাই সরাসরি `new Car()` করে রাস্তায় নামানো যায় না — তবে কমন চাকা বা স্পিড (`field` + `constructor`) রাখা যায়!" }
          ],
          topicTitle: "Abstract Class ও Partial Abstraction",
          explanation: "**Abstract Class** হলো অসম্পূর্ণ নকশা — এতে বডিহীন `abstract` মেথডের পাশাপাশি সাধারণ (concrete) মেথড, কনস্ট্রাক্টর ও ইনস্ট্যান্স ফিল্ড সবই থাকতে পারে। যেহেতু এটি অসম্পূর্ণ, তাই সরাসরি `new Payment()` বা `new Car()` করা যায় না।",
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
            { speaker: "Narrator", text: "এরপর তানভীর নিজের ফোনের USB-C চার্জার পোর্টটা দেখিয়ে Interface-এর সহজ উদাহরণ দিল।" },
            { speaker: "Tanvir", text: "তোর ফোনে যেমন **USB-C পোর্ট**, **Bluetooth**, আর **GPS** — তিনটা আলাদা স্ট্যান্ডার্ড একসাথে সাপোর্ট করে! Samsung, Xiaomi, Apple যে-ই বানাক, USB-C চুক্তি (Contract) মানলেই চার্জ হবে। এটাই **Interface**!" },
            { speaker: "Sajid", text: "ওহ! মানে একটা ক্লাস একটার বেশি `extends` করতে না পারলেও, একটা `SmartPhone` একই সাথে `implements Camera, GPS, USB_C` সব চুক্তিই মানতে পারে!" }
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
            { speaker: "Narrator", text: "এবার সাজিদ Summer 2025 মিড Q3-এর `default` conflict প্রশ্নটা বের করে জালাল স্যারকে দেখাল।" },
            { speaker: "Sajid", text: "স্যার, দুইটা ইন্টারফেস `A` আর `B` দুটোতেই যদি `default void greet()` থাকে, তাহলে `MyClass implements A, B` কোনটা নেবে?" },
            { speaker: "Jalal Sir", text: "দুজন বন্ধু একসাথে একই নামে ডাকলে যেমন তোমাকে স্পষ্ট করে বলতে হয় কার কথা শুনবে, ঠিক তেমনি `MyClass`-এ `greet()` ওভাররাইড করে **`A.super.greet();`** লিখে দিতে হয়!" },
            { speaker: "Tanvir", text: "আর `default`-এর বদলে `static` হলে ওটা ইনহেরিটই হয় না — তখন সরাসরি ইন্টারফেসের নাম ধরে `A.greet();` কল করতে হয়!" }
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
      fullRecap: "গাড়ির ব্রেক আর USB-C চার্জার পোর্টের গল্পে আমরা দেখলাম: কমন ফিল্ড, কনস্ট্রাক্টর ও আংশিক অ্যাবস্ট্রাকশনের জন্য **Abstract Class** (`extends`), আর একাধিক চুক্তি (Multiple Inheritance) ও স্ট্যান্ডার্ডের জন্য **Interface** (`implements`)। দুটি ইন্টারফেসের `default` মেথড ক্ল্যাশ করলে `A.super.greet()` দিয়ে সমাধান করতে হয়, আর `static` মেথড কল করতে হয় `A.greet()` দিয়ে।",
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
      storyTitle: "ক্যান্টিনের ১টা কাউন্টার বনাম ২টা কাউন্টার: Von Neumann, Harvard ও Flynn",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "টিফিন ব্রেকে ক্যান্টিনে লম্বা লাইন। একটা মাত্র কাউন্টারেই টাকা নেওয়া হচ্ছে, আবার ওখান থেকেই খাবার দেওয়া হচ্ছে!" },
            { speaker: "Nabil", text: "ভেতরে রান্নার লোক তো সুপার ফাস্ট! তবু এত জ্যাম লাগছে কেন?" },
            { speaker: "Fahim", text: "কারণ কাউন্টার একটাই! যখন অর্ডার (Instruction) নিচ্ছে তখন খাবার (Data) দিতে পারছে না। কম্পিউটারে CPU ফাস্ট হওয়া সত্ত্বেও একটা Shared Bus-এ এই জ্যাম লাগাকেই **Von Neumann Bottleneck** বলে!" },
            { speaker: "Bipul Sir", text: "দারুণ বাস্তব উদাহরণ! Von Neumann-এ Instruction আর Data একই মেমোরি ও একটিমাত্র বাস শেয়ার করে।" }
          ],
          topicTitle: "Stored-Program Concept এবং Von Neumann Bottleneck",
          explanation: "**Von Neumann Architecture**-এর মূল ভিত্তি হলো **Stored-Program Concept** — অর্থাৎ প্রোগ্রামের Instruction এবং Data দুটোই বাইনারি আকারে **একই Main Memory**-তে থাকে এবং CPU-এর সাথে মাত্র **একটি Shared System Bus** দিয়ে যুক্ত থাকে।\nফলে CPU অত্যন্ত দ্রুত হলেও এক ক্লক সাইকেলে একসাথে *Instruction Fetch* আর *Data Read/Write* করতে পারে না। এটাই **Von Neumann Bottleneck**।",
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
            { speaker: "Narrator", text: "জ্যাম দেখে নাবিল সাথে সাথে দারুণ আইডিয়া দিল।" },
            { speaker: "Nabil", text: "একটা কাউন্টারে শুধু অর্ডার নেবে, আর পাশের আলাদা কাউন্টারে খাবার ডেলিভারি দেবে — তাহলে তো দুই কাজ একসাথেই চলবে!" },
            { speaker: "Hussain", text: "একদম! ওই ২টা আলাদা কাউন্টারই হলো **Harvard Architecture** — Instruction-এর জন্য আলাদা মেমোরি ও বাস, আর Data-র জন্য আলাদা মেমোরি ও বাস!" },
            { speaker: "Fahim", text: "আর আমাদের ল্যাপটপে পুরো RAM দুই ভাগ করা দামি বলে শুধু ভেতরের **L1 Cache** দুই ভাগ করা থাকে (`L1i` আর `L1d`) — একে **Modified Harvard** বলে!" }
          ],
          topicTitle: "Harvard Architecture ও আধুনিক Modified Harvard",
          explanation: "**Harvard Architecture**-এ Instruction Memory এবং Data Memory সম্পূর্ণ আলাদা, এবং তাদের জন্য **আলাদা বাস** থাকে। ফলে CPU একই ক্লক সাইকেলে বর্তমান ইনস্ট্রাকশনের ডেটা প্রসেস করতে করতেই পরের ইনস্ট্রাকশন Fetch করে আনতে পারে!\nআধুনিক Intel/AMD/ARM প্রসেসরে ব্যবহার হয় **Modified Harvard** — মেইন RAM একটাই, কিন্তু CPU-এর ভেতরের **L1 Cache** দুই ভাগ: `L1i` (Instruction) ও `L1d` (Data)।",
          bullets: [
            "**Von Neumann ব্যবহার:** সাধারণ Desktop, Laptop, Server (সাশ্রয়ী ও নমনীয়)।",
            "**Pure Harvard ব্যবহার:** Microcontroller (Arduino/AVR), DSP — যেখানে রিয়েল-টাইম স্পিড দরকার।"
          ],
          code: "// Harvard Architecture (Separate I-Bus & D-Bus):\n// Cycle 1: [I-Bus] Fetch Next Instruction  ||  [D-Bus] Read Data [200]\n// => একই সাইকেলে Parallel কাজ হয় — কোনো Bus Bottleneck নেই!\n//\n// আধুনিক CPU (Modified Harvard):\n// Main RAM (Shared) -> L2/L3 Cache -> Split L1i (Instruction) + L1d (Data)",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "খাবার খেতে খেতে ফাহিম এবার রান্নাঘরের শেফদের দিয়ে **Flynn's Taxonomy** সহজ করে বুঝাল।" },
            { speaker: "Fahim", text: "১জন শেফ ১টা রান্না করলে **SISD** (সিঙ্গেল-কোর CPU)। ১জন ক্যাপ্টেন মাইকে 'সবাই আলু কাটো!' বললে ১০ জন একসাথে একই কাজ করলে **SIMD** (GPU)!" },
            { speaker: "Nabil", text: "আর ৮ জন শেফ ৮টা আলাদা অর্ডার (বিরিয়ানি, বার্গার, পাস্তা) একসাথে রান্না করলে?" },
            { speaker: "Hussain", text: "ওটাই **MIMD** — আমাদের আজকের Multi-core ল্যাপটপ আর মোবাইল প্রসেসর!" }
          ],
          topicTitle: "Flynn's Taxonomy (SISD, SIMD, MISD, MIMD) ও Instruction Format",
          explanation: "মাইকেল ফ্লিন কম্পিউটারকে Instruction Stream (I) ও Data Stream (D)-এর সংখ্যা অনুযায়ী ৪ ভাগে ভাগ করেছেন। পাশাপাশি CPU-তে এক্সপ্রেশন চালাতে **3-Address, 2-Address, 1-Address (Accumulator) ও 0-Address (Stack)** ইনস্ট্রাকশন ফরম্যাট ব্যবহার হয়।",
          bullets: [
            "**SISD:** ১টি ইনস্ট্রাকশন, ১টি ডেটা (পুরোনো সিঙ্গেল-কোর CPU)।",
            "**SIMD:** ১টি ইনস্ট্রাকশন একসাথে অনেক ডেটায় চলে (GPU, Vector Processor)।",
            "**MISD:** অনেক ইনস্ট্রাকশন একই ডেটায় (বাস্তবে বিরল; Fault-tolerant সিস্টেম)।",
            "**MIMD:** অনেক ইনস্ট্রাকশন, অনেক ডেটা (আধুনিক Multi-core CPU)।"
          ],
          code: "// Expression: X = (A + B) * (C + D)\n// [3-Address] ADD R1, A, B  ; ADD R2, C, D  ; MUL X, R1, R2\n// [0-Address / Stack]:\nPUSH A\nPUSH B\nADD       // Stack top = A+B\nPUSH C\nPUSH D\nADD       // Stack top = C+D\nMUL       // Stack top = (A+B)*(C+D)\nPOP X",
          lang: "text"
        }
      ],
      fullRecap: "ক্যান্টিনের কাউন্টার আর শেফের গল্পে আমরা দেখলাম: **Von Neumann**-এ একটাই মেমোরি ও বাস হওয়ায় Bottleneck হয়; **Harvard**-এ আলাদা বাস থাকায় একসাথে Fetch ও Data সম্ভব; আধুনিক PC-তে **Modified Harvard** (Split L1i/L1d Cache) ব্যবহৃত হয়। আর **Flynn's Taxonomy** (SISD/SIMD/MISD/MIMD) দিয়ে সিঙ্গেল-কোর থেকে GPU ও Multi-core CPU আলাদা করা হয়।",
      atAGlance: {
        title: "একনজরে — Von Neumann, Harvard & Flynn",
        points: [
          "**Von Neumann:** Shared Memory + Single Bus → Bottleneck হয় (PC/Laptop)।",
          "**Harvard:** Separate Instruction & Data Memory + Separate Bus → Parallel Access (Microcontroller/DSP)।",
          "**Bottleneck কমানোর ৩ উপায়:** Split L1 Cache (`L1i`/`L1d`), Pipelining, এবং Wide Memory Bus।",
          "**Flynn's Taxonomy:** `SISD` (Single-core), `SIMD` (GPU/Vector), `MISD` (Fault-tolerant/Rare), `MIMD` (Multi-core)।",
          "**Instruction Format:** 3-Address (সবচেয়ে কম লাইন) বনাম 0-Address Stack (PUSH/POP/ADD)।"
        ]
      }
    },

    /* ==================== 8. cad_kmap (cad_37: Boolean Algebra & K-Map) ==================== */
    cad_kmap: {
      storyTitle: "১০টা সুইচ কমিয়ে ২টা সুইচ: Boolean, Gray Code ও K-Map মাস্টারি",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "হোস্টেল রুমে তারেক ৪-ভেরিয়েবল K-Map সলভ করতে গিয়ে কলামের ওপরে `00, 01, 10, 11` লিখেছে, কিন্তু উত্তর মিলছে না।" },
            { speaker: "Tarek", text: "সত্যি বল তো মিতু, এত বড় সার্কিট ছোট করার K-Map-এ `10`-এর আগে `11` লিখতে হয় কেন?" },
            { speaker: "Mitu", text: "ধর বাসার সুইচবোর্ডে ১০টা সুইচ কমিয়ে ২টায় আনবি! এর জন্য পাশাপাশি দুই ঘরের মধ্যে **ঠিক ১টা সুইচ (১ বিট)** বদলাতে হবে। কিন্তু `01` থেকে `10`-এ গেলে ২টা বিট একসাথে বদলে যায় — তাই সবসময় **Gray Code (`00, 01, 11, 10`)** লিখতে হয়!" },
            { speaker: "Sami", text: "ওহ! সিঁড়ি ভাঙার মতো প্রতি ধাপে ঠিক ১টাই বিট বদলাবে!" }
          ],
          topicTitle: "Boolean Algebra, De Morgan's Law ও Gray Code (`00, 01, 11, 10`)",
          explanation: "বড় লজিক সার্কিটে গেট ও খরচ কমাতে **Boolean Algebra**, **De Morgan's Law** ($(A+B)' = A'B'$ এবং $(AB)' = A'+B'$) এবং **Karnaugh Map (K-Map)** ব্যবহার করা হয়।\nK-Map-এ পাশাপাশি দুই ঘরের মধ্যে **ঠিক ১টি বিট** বদলাতে হয়, যাতে একটি ভেরিয়েবল ($X + X' = 1$) বাদ পড়ে। এজন্যই কলাম ও রো-তে সবসময় **Gray Code (`00, 01, 11, 10`)** লেখা বাধ্যতামূলক!",
          bullets: [
            "**কেন `00, 01, 10, 11` ভুল?** `01` থেকে `10`-এ দুটি বিটই বদলে যায়, ফলে পাশাপাশি ঘর লজিক্যালি সংলগ্ন থাকে না।",
            "**Universal Gates:** `NAND` এবং `NOR` — শুধু এই দুটি দিয়েই যেকোনো লজিক গেট বানানো যায়।"
          ],
          code: "// De Morgan's Laws (Break the line, change the sign):\n// (A + B)' = A' . B'\n// (A . B)' = A' + B'\n\n// 4-Variable K-Map Gray Code Order (অবশ্যই মুখস্থ!):\n//       CD=00  CD=01  CD=11  CD=10\n// AB=00 | m0  |  m1  |  m3  |  m2\n// AB=01 | m4  |  m5  |  m7  |  m6\n// AB=11 | m12 | m13 | m15 | m14\n// AB=10 | m8  |  m9  | m11 | m10",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার সামি ৩টা `1` পাশাপাশি দেখে ৩-ঘরের একটা গ্রুপ আর কোনাকুনি ২টা `1` নিয়ে ডায়াগোনাল গ্রুপ এঁকে ফেলল।" },
            { speaker: "Sami", text: "দেখ, তিনটা `1` একসাথে নিয়ে বড় গ্রুপ করেছি — দারুণ না?" },
            { speaker: "Mitu", text: "একদম ভুল! K-Map-এ শুধু **$2^n$ (`1, 2, 4, 8, 16`)** ঘরের আয়তাকার গ্রুপ হয় — `3`, `6` বা কোনাকুনি গ্রুপ নিষিদ্ধ! তবে পৃথিবীর ম্যাপের মতো বাম আর ডান প্রান্ত গোল হয়ে জোড়া লাগে (**Wrap-Around**), এমনকি চার কোণার চারটা `1` মিলে একটা Quad হয়!" }
          ],
          topicTitle: "$2^n$ গ্রুপিং রুল, Wrap-Around এবং চার কোণার ম্যাজিক",
          explanation: "K-Map-এ প্রতিটি গ্রুপের সাইজ অবশ্যই **$2^n$ (`1, 2, 4, 8, 16`)** হতে হবে। গ্রুপ যত বড় হবে, তত বেশি ভেরিয়েবল কাটাকাটি যাবে:\n- **Pair (2 ঘর):** ১টি ভেরিয়েবল বাদ | **Quad (4 ঘর):** ২টি বাদ | **Octet (8 ঘর):** ৩টি বাদ।\nবাম প্রান্ত ডান প্রান্তের সাথে, ওপরের প্রান্ত নিচের প্রান্তের সাথে এবং **চার কোণা (`m0, m2, m8, m10`)** মিলে একটি বৈধ Quad বানায়!",
          bullets: [
            "**Overlapping বৈধ:** একটা `1` একাধিক বড় গ্রুপের অংশ হতে পারে যদি তা নতুন কোনো `1` কভার করে।",
            "**Redundant Group নিষিদ্ধ:** কোনো গ্রুপের সব `1` আগেই কভার হয়ে থাকলে ওই গ্রুপ নেবে না।"
          ],
          code: "// Example: F(A,B,C,D) = Sum m(0, 2, 8, 10)  [চার কোণার Quad!]\n// m0 = 0000, m2 = 0010, m8 = 1000, m10 = 1010\n// A বদলায় (0->1), C বদলায় (0->1); স্থির শুধু B = 0 (B') ও D = 0 (D')\n// চূড়ান্ত উত্তর: F(A,B,C,D) = B'D'",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "পরের অঙ্কে `d(6)` বা `X` (Don't Care) দেখে তারেক বিপুল স্যারকে জিজ্ঞেস করল।" },
            { speaker: "Tarek", text: "স্যার, এই `X` গুলো কি সবসময় `1` ধরে আলাদা গ্রুপ বানাতে হবে?" },
            { speaker: "Bipul Sir", text: "না! লুডো বা তাসের **জোকার কার্ডের** মতো ভাবো — `X` যদি তোমার `1`-এর গ্রুপটাকে বড় করতে সাহায্য করে তবেই `1` ধরবে, নাহলে `0` ধরে বাদ দেবে! একা `X` নিয়ে কখনো গ্রুপ করবে না।" }
          ],
          topicTitle: "Don't Care (`X`), Prime Implicant (PI) ও Essential PI (EPI)",
          explanation: "কিছু ইনপুট কম্বিনেশন বাস্তবে কখনোই আসে না — ওগুলোই **Don't Care (`X`)**। `X`-কে প্রয়োজনমতো `1` ধরলে গ্রুপ বড় হয় এবং গেট কমে, কিন্তু **একা `X` নিয়ে কখনো গ্রুপ বানানো যাবে না**। আগে সব **Essential Prime Implicant (EPI)** খুঁজে নাও, তারপর বাকি `1` কভার করো।",
          bullets: [
            "**SOP (Sum of Products):** `1` গুলো গ্রুপ করো (`A'B + CD`)।",
            "**POS (Product of Sums):** `0` গুলো গ্রুপ করো (`(A + B')(C' + D)`)।"
          ],
          code: "// F(A,B,C) = Sum m(0, 2, 4) + d(6)\n// X (m6)-কে 1 ধরলে {m0, m2, m4, m6} মিলে Wrap-Around Quad হয়!\n// Quad থেকে A ও B বাদ পড়ে, শুধু C = 0 থাকে -> F = C'",
          lang: "text"
        }
      ],
      fullRecap: "সুইচবোর্ড আর তাসের জোকার কার্ডের গল্পে আমরা শিখলাম: K-Map-এ সবসময় **Gray Code (`00, 01, 11, 10`)** লিখতে হয়, গ্রুপ সাইজ শুধু **$2^n$ (`1, 2, 4, 8, 16`)** হয়, চার কোণা ও প্রান্ত Wrap-Around করে জোড়া লাগানো যায়, আর Don't Care (`X`) শুধু `1`-এর গ্রুপ বড় করতে সাহায্য করলেই নিতে হয়।",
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
      storyTitle: "মোবাইল ধারের ব্যালেন্স আর পুশ-বাটন সুইচ: 2's Complement, IEEE-754 ও Flip-Flop",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্লাসের আগে আরিফ খাতায় `-5` টাকা ধারকে ৪-বিট 2's Complement-এ `1101` লিখে বসে আছে।" },
            { speaker: "Mehedi", text: "আরে, `0101`-এর সামনে শুধু `1` বসিয়ে দিলে ওটা Sign-Magnitude হয়, 2's Complement না!" },
            { speaker: "Arif", text: "কম্পিউটার তো বিয়োগ বোঝে না — তাহলে `-5` বানানোর সহজ কোনো শর্টকাট নেই?" },
            { speaker: "Nafis", text: "২-সেকেন্ড শর্টকাট: `0101`-এর ডান দিক থেকে প্রথম `1` পর্যন্ত যা আছে তাই রাখ, তার বামের সব বিট উল্টে দে → **`1011`**! আর দুটো পজিটিভ যোগ করে উত্তর নেগেটিভ এলেই বুঝবি **Signed Overflow** হয়ে গেছে!" }
          ],
          topicTitle: "1's ও 2's Complement এবং Signed Overflow ট্র্যাপ",
          explanation: "কম্পিউটারে আলাদা বিয়োগ সার্কিট থাকে না — **2's Complement** ব্যবহার করে বিয়োগকে যোগ (`A - B = A + (-B)`) বানিয়ে ফেলা হয়! ডান দিক থেকে প্রথম `1` পাওয়া পর্যন্ত যা আছে তাই রেখে, বামের সব বিট উল্টে দিলেই 2's Complement পাওয়া যায়।",
          bullets: [
            "**Signed Overflow রুল:** দুটো পজিটিভ যোগ করে নেগেটিভ এলে, বা দুটো নেগেটিভ যোগ করে পজিটিভ এলেই Overflow হয় ($C_{in} \\oplus C_{out} = 1$)।",
            "**সাবধান:** Unsigned Carry-out `1` হলেই Signed Overflow হয় না!"
          ],
          code: "// 4-bit Signed 2's Complement Range: -8 (1000) থেকে +7 (0111)\n// উদাহরণ ১ (No Overflow): +6 - 5 = 0110 + 1011 = (1) 0001 (+1)\n// উদাহরণ ২ (OVERFLOW!): +6 + (+5) = 0110 + 0101 = 1011 (-5!!) => OVERFLOW!",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার আরিফ দশমিক সংখ্যা (`-6.5`) ৩২-বিটে কীভাবে থাকে তা দেখে ভয় পাচ্ছে।" },
            { speaker: "Arif", text: "IEEE-754 শুনলেই তো কেমন কঠিন লাগে!" },
            { speaker: "Nafis", text: "তুই তো YouTube-এ `1500` ভিউকে শর্টকাটে `1.5K` (`1.5 × 10^3`) দেখে অভ্যস্ত! কম্পিউটারও বাইনারিতে ঠিক ওভাবেই `1.101 × 2^2` লিখে রাখে — আর ৩২ বিটের ৩টা পকেট হলো **`1 (Sign) + 8 (Exponent + 127) + 23 (Mantissa)`**!" }
          ],
          topicTitle: "IEEE-754 Floating-Point (32-bit Single ও 64-bit Double)",
          explanation: "বৈজ্ঞানিক নোটেশনের মতো বাইনারি দশমিক সংখ্যাকে `±1.M × 2^E` আকারে সাজানো হয় (দশমিকের আগের `1` লুকানো থাকে)।\n- **Single Precision (32-bit):** 1-bit Sign (`0`=+, `1`=-) + **8-bit Biased Exponent (`E + 127`)** + 23-bit Mantissa।\n- **Double Precision (64-bit):** 1-bit Sign + **11-bit Biased Exponent (`E + 1023`)** + 52-bit Mantissa।",
          bullets: [
            "**ভগ্নাংশ বাইনারি শর্টকাট:** `0.5 = .1`, `0.25 = .01`, `0.75 = .11`, `0.125 = .001`।"
          ],
          code: "// Convert -6.5 to IEEE-754 Single Precision (32-bit):\n// 1. Sign (S)   : ঋণাত্মক, তাই S = 1\n// 2. Binary     : 6.5 = 110.1 -> Normalize: 1.101 x 2^2 (E = 2)\n// 3. Biased Exp : 2 + 127 = 129 -> 10000001 (8 bits)\n// 4. Mantissa   : 10100000000000000000000 (23 bits)\n// Final 32-bit  : 1 | 10000001 | 10100000000000000000000",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "ল্যাবের লাইটের সুইচ অন-অফ করতে করতে মেহেদী এবার Flip-Flop-এর পার্থক্যটা পরিষ্কার করে দিল।" },
            { speaker: "Mehedi", text: "বাসার বলপেন বা ফোনের পাওয়ার বাটন দেখ: একবার চাপলে ON, আবার চাপলে OFF — আগের অবস্থা উল্টে যায়! এটাই JK Flip-Flop-এর **`J=1, K=1` (Toggle)**!" },
            { speaker: "Bipul Sir", text: "ঠিক! SR Flip-Flop-এ `S=1, R=1` দিলে যেমন একসাথে ফ্যান ON আর OFF করতে বলার মতো কনফিউশন (**Invalid**) হয়, JK-তে সেটাই ঠিক করে **Toggle** বানানো হয়েছে!" }
          ],
          topicTitle: "Sequential Circuits: SR, D, JK ও T Flip-Flop",
          explanation: "**Flip-Flop** ক্লক পালসে ১ বিট মেমোরি ধরে রাখতে পারে:\n- **SR:** `00`=Hold, `01`=Reset, `10`=Set, **`11`=Invalid**।\n- **JK:** `11`-এ **Toggle** ($Q_{next} = \\overline{Q}$)।\n- **D Flip-Flop:** $Q_{next} = D$ (রেজিস্টার বানাতে ব্যবহৃত)।\n- **T Flip-Flop:** $T=1$ হলে Toggle (কাউন্টার বানাতে ব্যবহৃত)।",
          bullets: [
            "**Characteristic Equations:** D: $Q(t+1)=D$ | T: $Q(t+1)=T \\oplus Q$ | JK: $Q(t+1)=JQ' + K'Q$।"
          ],
          code: "// Flip-Flop Quick Summary:\n// SR: 00=Hold | 01=0(Reset) | 10=1(Set) | 11=INVALID!\n// JK: 00=Hold | 01=0(Reset) | 10=1(Set) | 11=TOGGLE (Q')\n// D : Q(next) = D   (Register)  |  T : T=1 -> Q' (Counter)",
          lang: "text"
        }
      ],
      fullRecap: "ধারের ব্যালেন্স, `1.5K` শর্টকাট আর পাওয়ার বাটনের গল্পে আমরা দেখলাম: ঋণাত্মক সংখ্যা ও বিয়োগে **2's Complement**, দশমিক সংখ্যায় **IEEE-754 (`1 + 8 + 23`, Bias 127)**, আর ১-বিট মেমোরিতে **Flip-Flop** — যেখানে JK(`1,1`)=Toggle, D=Register, T=Counter।",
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
      storyTitle: "WhatsApp ফরোয়ার্ড আর মেইন রোডের ট্রাফিক পুলিশ: RTL, Common Bus ও ALU",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "মরিস ম্যানোর Ch-4 খুলে শাকিব `T1: R2 <- R1` দেখে ভাবছে `R1`-এর ডেটা বোধহয় মুছে যাবে।" },
            { speaker: "Shakib", text: "রফিক, `R2 <- R1` করলে কি `R1` খালি হয়ে যাবে?" },
            { speaker: "Rafiq", text: "তুই যখন WhatsApp-এ আমার মেসেজ আরেকজনকে ফরোয়ার্ড করিস, তোর ফোন থেকে কি মেসেজটা মুছে যায়? না! RTL-ও ঠিক তেমনই — কপি হয়ে `R2`-তে যায়, `R1` অক্ষুণ্ণ থাকে!" },
            { speaker: "Sadia", text: "আর কমা দিয়ে `T: R2 <- R1, R1 <- R2` লিখলে দুজন বন্ধু একই সেকেন্ডে হাতের কলম অদলবদল করার মতো **এক ক্লকেই Swap** হয়ে যায়!" }
          ],
          topicTitle: "Register Transfer Language (RTL) এবং Conditional Transfer",
          explanation: "**RTL** হলো হার্ডওয়্যারের ভেতর রেজিস্টার থেকে রেজিস্টারে ডেটা যাওয়ার শর্টহ্যান্ড ভাষা। `P: R2 <- R1` মানে কন্ট্রোল সিগন্যাল `P = 1` হলে পরবর্তী ক্লক এজে `R1`-এর ডেটা `R2`-তে কপি হবে। একই ক্লক পালসে একসাথে দুটি কাজ কমা (`,`) দিয়ে লেখা হয়।",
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
            { speaker: "Narrator", text: "এবার Common Bus-এর MUX সূত্রটা সাদিয়া শহরের মেইন রোডের ট্রাফিক পুলিশ দিয়ে বুঝাল।" },
            { speaker: "Sadia", text: "ধর ৮টা গলি (৮টা রেজিস্টার) থেকে শহরে ঢোকার একটাই ১৬-লেনের মেইন রোড (১৬-বিট বাস)! প্রতি লেনে একটা করে **১৬টা ট্রাফিক পুলিশ (MUX)** দাঁড়িয়ে থাকবে, আর প্রতিজন ৮টা গলির মধ্যে থেকে ঠিক ১টাকে (`8×1 MUX`) ছাড়বে!" },
            { speaker: "Shakib", text: "আরে বাহ! এখন আর উল্টো হবে না! ৩২টা ১৬-বিট রেজিস্টার হলে (Summer 2025 Q1c) **১৬টা `32×1` MUX** আর $\\log_2(32) = 5$টা সিলেক্ট লাইন!" }
          ],
          topicTitle: "Common Bus System (MUX Formula ও Tri-State Buffer)",
          explanation: "প্রতিটি রেজিস্টারের সাথে অন্য সব রেজিস্টারের সরাসরি তার না জুড়ে বানানো হয় **Common Bus**।\n**গোল্ডেন সূত্র ($k$টি রেজিস্টার, প্রতিটি $n$ বিট):**\n- **মোট MUX সংখ্যা** = বিট সংখ্যা ($n$)\n- **প্রতিটি MUX-এর সাইজ** = $k \\times 1$\n- **Select Line সংখ্যা** = $\\log_2 k$",
          bullets: [
            "**Tri-State Buffer Bus (Summer 2025 Q2b):** MUX-এর বদলে High-Impedance (`Z` / Disconnected) স্টেটওয়ালা Tri-State Buffer + একটি Decoder দিয়েও Common Bus বানানো যায়।"
          ],
          code: "// Exam Math (Summer 2025 Q1c & Spring 2025 Q2c): k = 32 registers, n = 16 bits\n// 1. Total MUXes       = n        = 16 MUXes\n// 2. Size of each MUX  = k x 1    = 32 x 1 MUX\n// 3. Select Lines      = log2(32) = 5 lines (S4..S0)",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "সবশেষে ALU-এর Shift অপারেশনে শাকিব `1011` (-5)-এ `ashr` চালিয়ে `0101` (+5) লিখে ফেলল।" },
            { speaker: "Abdullah", text: "শাকিব, মাইনাস ৫ টাকা ধারকে ২ ভাগ করে তুই প্লাস ৫ টাকা লাভ বানিয়ে দিলি কীভাবে?!" },
            { speaker: "Shakib", text: "ডানে সরালে বামে `0` ঢোকে না?" },
            { speaker: "Abdullah", text: "বামে `0` ঢোকে শুধু Logical Shift (`shr`)-এ! **Arithmetic Shift Right (`ashr`)** সাইনড নম্বরের চিহ্ন রক্ষা করে — তাই বামের Sign Bit (`1`) কপি হয়ে উত্তর হবে **`1101`**!" }
          ],
          topicTitle: "Arithmetic, Logic, Shift Micro-Operations ও 4-bit Adder-Subtractor",
          explanation: "ALU-এর ভেতর **Adder-Subtractor** একই Full Adder + XOR গেট দিয়ে যোগ (`M=0`: `A+B`) ও বিয়োগ (`M=1`: `A+B'+1`) দুটোই করে।\nআর Shift-এ **`shr`** বামে `0` ঢোকায়, কিন্তু **`ashr` বামের Sign Bit (MSB) কপি করে ধরে রাখে** যাতে চিহ্ন ঠিক থাকে!",
          bullets: [
            "**Circular Shift (`cil`/`cir`):** এক প্রান্তের বিট ঘুরে অন্য প্রান্তে ঢোকে — কোনো বিট হারায় না।",
            "**Insert Operation (Fall 2024 Q3c):** প্রথমে `AND` (Mask) দিয়ে জায়গা ফাঁকা করে তারপর `OR` দিয়ে নতুন বিট বসানো হয়।"
          ],
          code: "// Input: R = 1011 (4-bit signed = -5)\n// shr  (Logical Right)    -> 0101  (বামে 0 ঢোকে)\n// ashr (Arithmetic Right) -> 1101  (MSB '1' কপি হয়ে চিহ্ন অক্ষত থাকে!)\n// cir  (Circular Right)   -> 1101  (ডানের '1' ঘুরে বামে আসে)\n// Adder-Subtractor Mode: M=0 => A + B | M=1 => A + B' + 1 (A - B)",
          lang: "text"
        }
      ],
      fullRecap: "WhatsApp ফরোয়ার্ড আর মেইন রোডের ট্রাফিক পুলিশের গল্পে আমরা দেখলাম: RTL কপি করে (মুছে না); $k$টি $n$-বিট রেজিস্টারের Common Bus-এ লাগে **$n$টি $k \\times 1$ MUX** ও $\\log_2 k$ সিলেক্ট লাইন; আর ALU-তে `M=0/1` Adder-Subtractor ও `ashr` (MSB কপি) কাজ করে।",
      atAGlance: {
        title: "একনজরে — RTL, Common Bus & ALU",
        points: [
          "**Common Bus সূত্র:** $k$টি $n$-bit রেজিস্টার → **$n$টি ($k \\times 1$) MUX** + $\\log_2 k$ Select Lines।",
          "**Tri-State Buffer:** ৩টি স্টেট — `0`, `1`, এবং High-Impedance (`Z` = ওপেন সার্কিট)।",
          "**Adder-Subtractor:** `M = 0` → `A + B`; `M = 1` → `A + B' + 1`।",
          "**`ashr` ট্র্যাপ:** বামে `0` নয়, **MSB কপি** হবে (`1011` → `1101`); `shr` বামে `0` বসায় (`1011` → `0101`)।",
          "**RTL কমা (`,`):** `T: R1 <- R2, R2 <- R1` একই ক্লক পালসে প্যারালাল চলে।"
        ]
      }
    },

    /* ==================== 11. cad_basic_computer (cad_31/32/33: Mano Basic Computer & Instruction Cycle) ==================== */
    cad_basic_computer: {
      storyTitle: "রান্নার রেসিপি বই আর বুকমার্ক: Mano Basic Computer ও Instruction Cycle",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "পরীক্ষার আগে মেসে বসে রিফাত `PC` আর `IR` রেজিস্টারের কাজ বারবার গুলিয়ে ফেলছে।" },
            { speaker: "Rifat", text: "`PC` আর `IR`-এর মধ্যে কোনটা ইনস্ট্রাকশন রাখে আর কোনটা অ্যাড্রেস রাখে, বারবার ভুলে যাই!" },
            { speaker: "Zahin", text: "রান্নার রেসিপি বই ভাব! তুই বইয়ের কোন লাইনটা পরেরবার পড়বি সেটা মনে রাখতে যে **বুকমার্ক** বসাস, ওটাই **`PC` (Program Counter — 12-bit)**। আর এখন যে লাইনটা পড়ে রান্না করছিস ('২ চামচ লবণ দাও'), ওটাই **`IR` (Instruction Register — 16-bit)**!" },
            { speaker: "Hussain", text: "আর বিট সাইজও পানির মতো সোজা: মেমোরি `4096 = 2^12` ওয়ার্ড, তাই ঠিকানার রেজিস্টার (`PC`, `AR`) **12-bit**, আর ডেটা/ইনস্ট্রাকশন (`IR`, `DR`, `AC`, `TR`) **16-bit**!" }
          ],
          topicTitle: "Mano Basic Computer-এর রেজিস্টার ও 16-bit Instruction Format",
          explanation: "Mano Basic Computer-এর মেমোরি `4096 × 16` ($4096 = 2^{12}$ ওয়ার্ড, প্রতিটি ১৬ বিট)। তাই অ্যাড্রেস রাখার রেজিস্টারগুলো (**AR, PC**) **12-bit**, আর ডেটা/ইনস্ট্রাকশন রাখার রেজিস্টারগুলো (**IR, DR, AC, TR**) **16-bit**।\n১৬-বিট ইনস্ট্রাকশন: Bit 15 (`I`: `0`=Direct, `1`=Indirect), Bits 14–12 (`Opcode`: $D_0..D_7$), Bits 11–0 (`Address`)।",
          bullets: [
            "**$D_0$ – $D_6$:** Memory-Reference (`AND, ADD, LDA, STA, BUN, BSA, ISZ`)।",
            "**$D_7 = 1, I = 0$:** Register-Reference (`CLA, CMA, INC, HLT`)।",
            "**$D_7 = 1, I = 1$:** Input-Output (`INP, OUT, SKI, SKO`)।"
          ],
          code: "// 16-bit Instruction Format:\n// [ Bit 15: I ] [ Bits 14..12: Opcode (3-bit) ] [ Bits 11..0: Address (12-bit) ]\n// 12-bit: PC, AR | 16-bit: IR, DR, AC, TR | 8-bit: INPR, OUTR",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "রেসিপি বইয়ের উদাহরণটা জমে যাওয়ায় রিফাত এবার Fetch-Decode-Indirect সাইকেলটাও একইভাবে বুঝে নিল।" },
            { speaker: "Rifat", text: "তাহলে প্রতিটা রান্নার ধাপের শুরুটা কি একই?" },
            { speaker: "Hussain", text: "একদম! **`T0`**-এ বুকমার্ক (`PC`) দেখে পেজে যাওয়া (`AR <- PC`), **`T1`**-এ লাইনটা পড়া ও বুকমার্ক পরের লাইনে সরানো (`IR <- M[AR], PC <- PC+1`), আর **`T2`**-এ লাইনটা বুঝে নেওয়া (Decode)! আর লাইনে যদি লেখা থাকে 'মসলার ঠিকানা ৩০০ নম্বর বক্সে লেখা আছে' (`I=1` Indirect), তবে **`T3`**-এ আরেকবার খুলে আসল ঠিকানা আনতে হয়!" }
          ],
          topicTitle: "Fetch (`T0`, `T1`), Decode (`T2`) এবং Indirect Cycle (`T3`)",
          explanation: "Sequence Counter (`SC`) `T0` থেকে গোনা শুরু করে:\n1. **`T0`:** `AR <- PC`\n2. **`T1`:** `IR <- M[AR], PC <- PC + 1`\n3. **`T2`:** `D0..D7 <- Decode IR(12-14)`, `AR <- IR(0-11)`, `I <- IR(15)`\n4. **`T3` (Indirect):** যদি **$D_7' I T_3$** সত্য হয়, তবে `AR <- M[AR]` করে আসল Effective Address আনো!",
          bullets: [
            "**Direct (`I = 0`) vs Indirect (`I = 1`):** `ADD 300`-এ Direct মানে `300`-এ আসল সংখ্যা; Indirect মানে `300`-এ আরেকটি ঠিকানা আছে, সেই ঠিকানায় আসল সংখ্যা!"
          ],
          code: "// Common Fetch & Decode (সব ইনস্ট্রাকশনের শুরু একই!):\nT0: AR <- PC\nT1: IR <- M[AR],  PC <- PC + 1\nT2: D0..D7 <- Decode IR(12-14),  AR <- IR(0-11),  I <- IR(15)\n// Indirect Cycle:\nD7' I T3: AR <- M[AR]",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "সবশেষে মডেল টেস্টে রিফাত `ADD` ও `LDA`-এর RTL লিখে `SC <- 0` দিতে ভুলে গেল।" },
            { speaker: "Bipul Sir", text: "একটা ধাপ রান্না শেষ করে কাউন্টার রিসেট (`SC <- 0`) না করলে CPU কখনো আবার `T0`-তে ফিরে পরের ইনস্ট্রাকশন পড়তে পারবে না!" },
            { speaker: "Zahin", text: "আর `STA` ও `BUN`-এ `DR` লাগে না বলে এগুলো **`T4`-তেই `SC <- 0`** দিয়ে শেষ হয়ে যায়!" }
          ],
          topicTitle: "Memory-Reference Execute RTL (`AND`, `ADD`, `LDA`, `STA`, `BUN`, `BSA`, `ISZ`)",
          explanation: "`T4` থেকে Execute শুরু হয়। `AND`, `ADD`, `LDA`-তে আগে `T4`-এ মেমোরি থেকে ডেটা `DR`-এ আনতে হয় (`DR <- M[AR]`), কারণ ALU সরাসরি মেমোরির সাথে যুক্ত নয়। অন্যদিকে `STA` ও `BUN` সরাসরি **`T4`-তেই শেষ (`SC <- 0`)** হয়ে যায়।",
          bullets: [
            "**`BSA`:** ফাংশন কলের মতো রিটার্ন অ্যাড্রেস `PC`-কে `M[AR]`-এ সেভ করে `AR+1`-এ জাম্প করে।",
            "**`ISZ`:** লুপ কাউন্টার `M[AR]` ১ বাড়ায়; `0` হলে পরের লাইন স্কিপ করে!"
          ],
          code: "// D0 (AND):  D0T4: DR <- M[AR]  |  D0T5: AC <- AC ^ DR, SC <- 0\n// D1 (ADD):  D1T4: DR <- M[AR]  |  D1T5: AC <- AC + DR, E <- Cout, SC <- 0\n// D2 (LDA):  D2T4: DR <- M[AR]  |  D2T5: AC <- DR, SC <- 0\n// D3 (STA):  D3T4: M[AR] <- AC, SC <- 0\n// D4 (BUN):  D4T4: PC <- AR, SC <- 0\n// D5 (BSA):  D5T4: M[AR] <- PC, AR <- AR + 1  | D5T5: PC <- AR, SC <- 0\n// D6 (ISZ):  D6T4: DR <- M[AR] | D6T5: DR <- DR+1 | D6T6: M[AR]<-DR, if(DR==0) PC<-PC+1, SC<-0",
          lang: "text"
        }
      ],
      fullRecap: "রান্নার রেসিপি বইয়ের গল্পে আমরা দেখলাম: `PC` হলো বুকমার্ক (12-bit), `IR` হলো বর্তমান লাইন (16-bit)। সব ইনস্ট্রাকশন `T0 → T1 → T2` দিয়ে শুরু হয়, Indirect হলে `T3`-এ `AR <- M[AR]`, এবং শেষে Execute করে অবশ্যই **`SC <- 0`** দিয়ে চক্র শেষ হয়।",
      atAGlance: {
        title: "একনজরে — Mano Basic Computer & RTL",
        points: [
          "**Register Size:** `PC`, `AR` = **12-bit** | `IR`, `DR`, `AC`, `TR` = **16-bit** | `INPR`, `OUTR` = **8-bit**।",
          "**Fetch-Decode:** `T0: AR<-PC` → `T1: IR<-M[AR], PC<-PC+1` → `T2: Decode, AR<-IR(0-11), I<-IR(15)`।",
          "**Indirect Condition:** $D_7' I T_3: AR \\leftarrow M[AR]$।",
          "**$D_7$ ভাগ:** $D_7 I' T_3$ = Register-Reference (`CLA, CMA, HLT`), $D_7 I T_3$ = I/O (`INP, OUT`)।",
          "**সবচেয়ে কমন ভুল:** Execute-এর শেষ লাইনে **`SC <- 0`** দিতে ভুলে যাওয়া!"
        ]
      }
    },

    /* ==================== 12. eee_diode (eee_57/65/66/67/68: Semiconductors, P-N Junction & Diode Models) ==================== */
    eee_diode: {
      storyTitle: "মেট্রোরেলের একমুখী গেট: Semiconductor, P-N Junction ও Diode Models",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "EEE ল্যাবে ব্রেডবোর্ডে সিলিকন ডায়োড আর একটা LED লাগিয়ে সাজিদ ০.৪ ভোল্ট দিচ্ছে, কিন্তু LED জ্বলছে না।" },
            { speaker: "Sajid", text: "নাবিল, আমি তো সোজা দিকেই ডায়োড লাগিয়েছি, ০.৪ ভোল্ট দিচ্ছি তবু কারেন্ট যাচ্ছে না কেন?" },
            { speaker: "Nabil", text: "মেট্রোরেলের একমুখী গেট দেখছিস? সোজা দিক দিয়ে ঢুকতে চাইলেও মিনিমাম টিকিট ভাড়া না দিলে গেট খোলে না! সিলিকন ডায়োডের ওই মিনিমাম ভাড়াই হলো **0.7 V (Knee Voltage)**!" },
            { speaker: "Rafa Ma'am", text: "দারুণ বলেছ! জার্মেনিয়ামের জন্য এই ভাড়া `0.3 V`। আর মনে রেখো — তাপমাত্রা বাড়লে সেমিকন্ডাক্টরের বন্ড ভেঙে বেশি ইলেকট্রন-হোল তৈরি হয়, তাই এর রেজিস্ট্যান্স **কমে যায়**।" }
          ],
          topicTitle: "Intrinsic/Extrinsic Semiconductor, Doping ও Potential Barrier ($0.7\\text{ V}$)",
          explanation: "বিশুদ্ধ Si/Ge হলো **Intrinsic Semiconductor**। পেন্টাভ্যালেন্ট ডোপিংয়ে **N-type** (Majority: Electrons) এবং ট্রাইভ্যালেন্ট ডোপিংয়ে **P-type** (Majority: Holes) হয়। P-N জুড়ে দিলে মাঝখানে চার্জহীন **Depletion Layer** ও **Barrier Potential ($V_K$)** তৈরি হয়: Silicon = **$0.7\\text{ V}$**, Germanium = **$0.3\\text{ V}$**।",
          bullets: [
            "**Negative Temperature Coefficient:** তাপমাত্রা বাড়লে সেমিকন্ডাক্টরের রেজিস্ট্যান্স কমে (Spring 2025 Mid Q1d — ৪ মার্ক!)।",
            "**Operating Limitations:** $I_{F(\\max)}$, PIV ও $P_{\\max}$ ছাড়ালে ডায়োড পুড়ে যায়।"
          ],
          code: "// Semiconductor Quick Facts:\n// Intrinsic  = Pure Si / Ge (n = p)\n// N-Type     = Pentavalent doping -> Majority: Electrons\n// P-Type     = Trivalent doping   -> Majority: Holes\n// Barrier Vk = 0.7 V (Silicon) | 0.3 V (Germanium)",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার সাজিদ ডায়োডটা উল্টো ঘুরিয়ে বসিয়ে দিল।" },
            { speaker: "Sajid", text: "উল্টো লাগালে (Reverse Bias) তো গেটটা খোলা থাকার কথা না?" },
            { speaker: "Mitu", text: "একদম না! মেট্রোরেলের একমুখী গেটে উল্টো দিক থেকে ধাক্কা দিলে গেট আরও শক্ত হয়ে আটকে যায় — ডায়োডেও Reverse Bias দিলে Depletion Layer আরও **চওড়া** হয়ে কারেন্ট বন্ধ করে দেয়!" },
            { speaker: "Nabil", text: "তবে অতিরিক্ত জোরে ধাক্কা দিলে (**Breakdown Voltage / PIV** পার করলে) গেটটাই ভেঙে যাবে — সাধারণ ডায়োড পুড়ে যাবে!" }
          ],
          topicTitle: "Forward/Reverse Bias ও V-I Characteristics Curve",
          explanation: "**Forward Bias (1st Quadrant):** $V \\ge 0.7\\text{ V}$ হলে কারেন্ট দ্রুত বাড়ে।\n**Reverse Bias (3rd Quadrant):** Depletion Layer চওড়া হয়ে কারেন্ট আটকে দেয় (শুধু নগণ্য লিকেজ কারেন্ট বয়), যতক্ষণ না **Breakdown Voltage ($V_{BR}$)** অতিক্রম করে।",
          bullets: [
            "**Mid Exam Favourite:** Fall 2023, Spring 2024, Fall 2024, Summer 2025 — প্রায় প্রতিবার P-N junction-এর V-I characteristics ও Knee Voltage এসেছে!"
          ],
          code: "// Forward Bias: P -> (+), N -> (-) => Depletion NARROW => ON after 0.7V (Si)\n// Reverse Bias: P -> (-), N -> (+) => Depletion WIDE   => OFF (Open Switch)",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "এবার Summer 2025 মিড-এর সার্কিট অঙ্কে `10V` সাপ্লাই, একটা Si ডায়োড আর `1 kΩ` রেজিস্টর দেখে সাজিদ হিসাব করল।" },
            { speaker: "Sajid", text: "পকেটে ১০ টাকা নিয়ে ০.৭ টাকা গেট ভাড়া দিলে হাতে থাকল `9.3 V` — তাহলে `1 kΩ` রেজিস্টর দিয়ে কারেন্ট হবে `9.3 mA`! এটাই কি Approximate Model?" },
            { speaker: "Rafa Ma'am", text: "একদম! Ideal Model-এ `0 V` ভাড়া, Simplified/Approximate Model-এ ফিক্সড `0.7 V` (Si) / `0.3 V` (Ge), আর Piecewise-Linear-এ `0.7 V` + $r_f$ ধরতে হয়!" }
          ],
          topicTitle: "Diode Equivalent Models ও DC Circuit KVL Analysis",
          explanation: "1. **Ideal Model:** ON = Short ($0\\text{ V}$), OFF = Open।\n2. **Approximate / Simplified Model:** ON = $0.7\\text{ V}$ (Si) বা $0.3\\text{ V}$ (Ge) ব্যাটারি, OFF = Open।\n3. **Piecewise-Linear Model:** ON = $V_K$ + ফরওয়ার্ড রেজিস্ট্যান্স $r_f$।",
          bullets: [
            "**প্যারালাল ডায়োড ট্র্যাপ:** Si (`0.7V`) ও Ge (`0.3V`) প্যারালালে ফরওয়ার্ড থাকলে আগে **Ge (`0.3V`) ON হয়ে** ভোল্টেজ লক করে, তাই Si OFF থাকে!"
          ],
          code: "// Series Circuit: Vi = 10V, Si Diode (Vk = 0.7V), R = 1 kOhm\n// Vo = Vi - Vk = 10 - 0.7 = 9.3 V\n// ID = Vo / R  = 9.3 V / 1000 Ohm = 9.3 mA",
          lang: "text"
        }
      ],
      fullRecap: "মেট্রোরেলের একমুখী গেটের গল্পে আমরা দেখলাম: সিলিকন ডায়োড `0.7 V` (Ge `0.3 V`) টোল পার হলেই Forward Bias-এ ON হয়, আর Reverse Bias-এ দেয়াল চওড়া হয়ে OFF থাকে। সার্কিট অঙ্কে Approximate Model-এ $V_K$ বাদ দিয়ে KVL বসালেই $V_O$ ও $I_D$ বের হয়ে যায়।",
      atAGlance: {
        title: "একনজরে — Semiconductors & Diode Models",
        points: [
          "**Knee Voltage ($V_K$):** Silicon = **`0.7 V`**, Germanium = **`0.3 V`**।",
          "**Temperature Effect:** তাপমাত্রা বাড়লে সেমিকন্ডাক্টরের রেজিস্ট্যান্স **কমে** (Negative Temp. Coefficient)।",
          "**Forward vs Reverse:** Forward-এ Depletion **সরু** (Closed Switch); Reverse-এ Depletion **চওড়া** (Open Switch)।",
          "**Approximate Model:** ON = $V_K$ ব্যাটারি, OFF = Open Switch।",
          "**Parallel Si + Ge Trap:** Ge (`0.3V`) আগে ON হয়ে ভোল্টেজ লক করে, তাই Si (`0.7V`) OFF থাকে!"
        ]
      }
    },

    /* ==================== 13. eee_rectifier_filter (eee_63/69/70: Rectifiers, Efficiency, PIV & Filters) ==================== */
    eee_rectifier_filter: {
      storyTitle: "এক পায়ে সাইকেল চালানো বনাম দুই পায়ে: Rectifier, Efficiency ও Filter",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "AC থেকে মোবাইল চার্জারের DC বানাতে গিয়ে ফাহিম একটা মাত্র ডায়োড দিয়ে Half-Wave Rectifier বানিয়েছে।" },
            { speaker: "Fahim", text: "তারেক, একটা ডায়োডেই তো নেগেটিভ ঢেউ বাদ দিয়ে DC বানিয়ে ফেললাম!" },
            { speaker: "Tarek", text: "একটা ডায়োড দিয়ে চালানো মানে শুধু **এক পায়ে সাইকেল চালানো**! অর্ধেক সময় প্যাডেল মারছিস আর বাকি অর্ধেক সময় বসে আছিস — তাই Half-Wave-এর সর্বোচ্চ দক্ষতা মাত্র **`40.6%`**!" },
            { speaker: "Nafis", text: "এই `40.6%` প্রমাণটাই Fall 2023, Spring 2024 আর Summer 2025 তিনবার মিডে এসেছে!" }
          ],
          topicTitle: "Half-Wave Rectifier (HWR) ও $40.6\\%$ Efficiency Derivation",
          explanation: "**Half-Wave Rectifier** শুধু পজিটিভ হাফ-সাইকেলে কারেন্ট পাস করে। মূল সূত্র: $I_{dc} = \\frac{I_m}{\\pi}$, $I_{rms} = \\frac{I_m}{2}$, $V_{dc} = \\frac{V_m}{\\pi}$, $\\text{PIV} = V_m$, $f_{out} = f_{in}$।",
          bullets: [
            "**Efficiency সূত্র:** $\\eta = \\frac{P_{dc}}{P_{ac}} = \\frac{0.406}{1 + r_f/R_L}$। যখন $r_f \\ll R_L$, তখন $\\eta_{\\max} = \\mathbf{40.6\\%}$!"
          ],
          code: "// Summer 2025 Mid Q3(b) Worked Math:\n// Given: v = 50 sin(wt) => Vm = 50 V, rf = 20 Ohm, RL = 800 Ohm\n// 1. Im   = 50 / 820 = 60.98 mA | Idc = Im / pi = 19.41 mA => Vdc = 15.53 V\n// 2. Irms = Im / 2   = 30.49 mA | Pac = 0.762 W | Pdc = 0.301 W\n// 3. Efficiency = (0.301 / 0.762) * 100% = 39.5%",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার ফাহিম দুই পায়ে (Full-Wave) সাইকেল চালানোর জন্য Center-Tap আর Bridge-এর তুলনা করছে।" },
            { speaker: "Fahim", text: "Center-Tap-এ মাত্র ২টা ডায়োড, Bridge-এ ৪টা — তাহলে Center-Tap ভালো না?" },
            { speaker: "Rafa Ma'am", text: "না! Center-Tap-এ দামি ট্রান্সফরমার লাগে আর প্রতিটা ডায়োডের ওপর উল্টো চাপ (**PIV = $2V_m$**) ডাবল! কিন্তু **Bridge Rectifier**-এ সাধারণ ট্রান্সফরমার চলে আর **PIV মাত্র $V_m$**!" },
            { speaker: "Nafis", text: "আর দুটোরই দক্ষতা ডাবল হয়ে **`81.2%`**, আউটপুট ফ্রিকোয়েন্সি ডাবল (**`2f`**), আর রিপল কমে **`0.482`**!" }
          ],
          topicTitle: "Full-Wave Center-Tap বনাম Bridge Rectifier ($81.2\\%$ Efficiency ও PIV)",
          explanation: "**Full-Wave Rectifier** দুই হাফ-সাইকেলেই একই দিকে কারেন্ট পাঠায়: $I_{dc} = \\frac{2I_m}{\\pi}$, $I_{rms} = \\frac{I_m}{\\sqrt{2}}$, এবং $\\eta_{\\max} = \\frac{8}{\\pi^2} = \\mathbf{81.2\\%}$।",
          bullets: [
            "**PIV:** HWR = $V_m$, Center-Tap = **$2V_m$**, Bridge = **$V_m$**।",
            "**RMS → Peak ট্র্যাপ:** অঙ্কে `230 V` দিলে ওটা RMS — আগে `Turns Ratio` দিয়ে ভাগ করে তারপর $\\sqrt{2}$ গুণ করে $V_m$ বের করবে!"
          ],
          code: "// Fall 2024 Q2(b) & Summer 2025 Q2(b) Bridge Rectifier Math:\n// Primary = 230 V (RMS), 50 Hz, Turns Ratio = 4:1\n// 1. Vs(rms) = 230 / 4 = 57.5 V => Vm = 57.5 * sqrt(2) = 81.32 V\n// 2. Vdc = 2Vm / pi = 51.77 V | PIV = 81.32 V | fout = 100 Hz",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "Bridge Rectifier-এর ঢেউখেলানো আউটপুট দেখে ফাহিম জানতে চাইল এটা সোজা লাইন হবে কীভাবে।" },
            { speaker: "Tarek", text: "বাসার ছাদের **পানির ট্যাংকি** ভাব! মোটর থেমে থেমে পানি তুললেও (Pulsating DC), ট্যাংকিতে জমানো পানির কারণে কল খুললে পানি একটানা সোজা ধারায় পড়ে! ইলেকট্রনিক্সে ওই ট্যাংকিটাই হলো **Capacitor Filter**!" },
            { speaker: "Rafa Ma'am", text: "দারুণ বলেছ! লোডের সাথে প্যারালালে Capacitor বসালে ওয়েভের পিকে চার্জ জমে আর ঢেউ নামার সময় সেই চার্জ ছেড়ে দিয়ে Ripple কমিয়ে স্মুথ DC বানায়।" }
          ],
          topicTitle: "Capacitor Filter, Ripple Factor ও Voltage Regulation",
          explanation: "রেক্টিফায়ারের আউটপুটে DC-এর সাথে মিশে থাকা অবাঞ্ছিত AC ঢেউকে **Ripple** বলে। লোডের সাথে প্যারালালে **Capacitor Filter** বসালে সেটি চার্জ ধরে রেখে ঢেউগুলো ভরাট করে স্মুথ DC বানায়।",
          bullets: [
            "**Ripple Factor ($\\gamma$):** HWR = `1.21`, FWR = `0.482` (যত কম, তত স্মুথ DC)।"
          ],
          code: "// Comparison Summary (Spring 2025 Mid Q2a):\n// Metric     | Half-Wave | Center-Tap | Bridge\n// Diodes     |     1     |     2      |   4\n// Max Eff.   |   40.6%   |   81.2%    |  81.2%\n// Ripple     |   1.21    |   0.482    |  0.482\n// PIV        |    Vm     |    2Vm     |   Vm\n// Out Freq   |    fin    |   2*fin    |  2*fin",
          lang: "text"
        }
      ],
      fullRecap: "এক পায়ে সাইকেল আর পানির ট্যাংকির গল্পে আমরা দেখলাম: Half-Wave-এর দক্ষতা `40.6%` ও রিপল `1.21`; Full-Wave (Center-Tap ও Bridge)-এর দক্ষতা `81.2%`, রিপল `0.482`, ফ্রিকোয়েন্সি `2f` — যেখানে Bridge-এর PIV মাত্র `Vm`। আর পানির ট্যাংকির মতো Capacitor Filter ঢেউ কমিয়ে স্মুথ DC বানায়।",
      atAGlance: {
        title: "একনজরে — Rectifiers, PIV & Filters",
        points: [
          "**HWR:** 1 Diode, $V_{dc}=V_m/\\pi$, $\\eta_{\\max}=\\mathbf{40.6\\%}$, $\\gamma=1.21$, $\\text{PIV}=V_m$, $f_{out}=f$।",
          "**Center-Tap FWR:** 2 Diodes, $V_{dc}=2V_m/\\pi$, $\\eta_{\\max}=\\mathbf{81.2\\%}$, $\\gamma=0.482$, $\\text{PIV}=\\mathbf{2V_m}$, $f_{out}=2f$।",
          "**Bridge FWR:** 4 Diodes, $V_{dc}=2V_m/\\pi$, $\\eta_{\\max}=\\mathbf{81.2\\%}$, $\\gamma=0.482$, $\\text{PIV}=\\mathbf{V_m}$, $f_{out}=2f$।",
          "**RMS → Peak ট্র্যাপ:** `230 V` RMS → আগে `Turns Ratio` দিয়ে ভাগ, তারপর $\\sqrt{2}$ গুণ!",
          "**Filter:** Capacitor প্যারালালে বসিয়ে AC Ripple কমিয়ে স্মুথ DC বানানো হয়।"
        ]
      }
    },

    /* ==================== 14. eee_clipper_clamper (eee_58/59: Clippers & Clampers) ==================== */
    eee_clipper_clamper: {
      storyTitle: "ছবি ক্রপ করা বনাম ছবি উপরে সরানো: Clipper ও Clamper",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ফোনে গ্যালারির ছবি এডিট করতে করতে মেহেদী আর সামি Clipper-Clamper নিয়ে পড়ছে।" },
            { speaker: "Sami", text: "Clipper আর Clamper দুটো নাম তো শুনতে প্রায় এক! পরীক্ষার হলে কীভাবে মনে রাখব কোনটা কী করে?" },
            { speaker: "Mehedi", text: "তোর ফোনের ফটো এডিটর দেখ! **Crop** করলে ছবির ওপরের বাড়তি অংশ কাটা পড়ে — ওটাই **Clipper** (ক্যাপাসিটর নেই, শুধু ডায়োড + রেজিস্টর)! আর ছবিটা না কেটে পুরোটাই স্ক্রিনের উপরে বা নিচে টেনে সরালে ওটাই **Clamper** (অবশ্যই একটা **Capacitor** থাকবে)!" }
          ],
          topicTitle: "Series & Shunt Clipper (Unbiased ও Biased) সলভ করার ৩ ধাপ",
          explanation: "**Clipper** ইনপুট ওয়েভের নির্দিষ্ট অংশ কেটে বাদ দেয়।\n**Biased Shunt Clipper সলভ করার ৩ ধাপ:** (১) ডায়োড ON হওয়ার ভোল্টেজ $V_{ref}$ বের করো; (২) ডায়োড ON থাকলে $V_o = V_{ref}$ (কাটা ফ্ল্যাট অংশ); (৩) ডায়োড OFF থাকলে $V_o = V_i$ (হুবহু পাস করে)।",
          bullets: [
            "**Positive Shunt Clipper ($V_B = +10\\text{ V}$):** ইনপুট $+10\\text{ V}$-এর ওপরে উঠলেই ডায়োড ON হয়ে আউটপুট $+10\\text{ V}$-এ কেটে দেয়; নিচে সব হুবহু পাস করে!"
          ],
          code: "// Biased Positive Shunt Clipper (Fall 2024 Q3b / Spring 2025 Q4b):\n// Input: +30V to -30V | Ideal Diode pointing DOWN + Battery +10V\n// 1. Vi > +10V  : Diode ON  => Vo = +10V (Top clipped flat!)\n// 2. Vi <= +10V : Diode OFF => Vo = Vi   (Passes down to -30V unchanged!)",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার সাদিয়া Clamper-এর `C*RL >> T` শর্তটা ফোনের পাওয়ার ব্যাংকের উদাহরণ দিয়ে বুঝাল।" },
            { speaker: "Sadia", text: "Clamper-এ ক্যাপাসিটরটা একটা মিনি ব্যাটারির মতো কাজ করে! যদি চার্জ খুব দ্রুত শেষ হয়ে যেত, তাহলে ওয়েভটা উপরে ধরে রাখতে পারত না — তাই `C*RL >> T` রাখা হয় যাতে চার্জ লিক না হয়!" },
            { speaker: "Rafa Ma'am", text: "আর ডায়োডের তীর **উপরে** থাকলে **Positive Clamper** (ওয়েভ উপরে তোলে), তীর **নিচে** থাকলে **Negative Clamper** (ওয়েভ নিচে নামায়)।" }
          ],
          topicTitle: "Positive ও Negative Clamper (DC Restorer) এবং $C R_L \\gg T$ শর্ত",
          explanation: "**Clamper** ইনপুটের Peak-to-Peak মান ($V_{p-p}$) না বদলে পুরো ওয়েভকে DC লেভেলে শিফট করে।\n**২ ধাপ:** (১) যে হাফে ডায়োড ON হয়, সেখান থেকে শুরু করে ক্যাপাসিটরের চার্জ $V_C$ বের করো ($V_o = 0\\text{ V}$); (২) বিপরীত হাফে ডায়োড OFF → $V_o = V_i \\pm V_C$!",
          bullets: [
            "**ভুল ধরার চেক:** আউটপুটের মোট $V_{p-p}$ সবসময় ইনপুটের $V_{p-p}$-এর **হুবহু সমান** হতে হবে!"
          ],
          code: "// Positive Clamper (Diode UP, Input: +10V to -10V, Ideal):\n// Step 1 (Vi = -10V): Diode ON  => Vo = 0V, Vc = 10V\n// Step 2 (Vi = +10V): Diode OFF => Vo = +10 + 10 = +20V\n// Check: Input Vp-p = 20V | Output 0V to +20V (Vp-p = 20V) -> OK!",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "সবশেষে সামি ব্যাটারিসহ Biased Clamper দেখে জিজ্ঞেস করল।" },
            { speaker: "Sami", text: "ডায়োডের নিচে একটা `5V` ব্যাটারি থাকলে কি নিয়ম বদলে যাবে?" },
            { speaker: "Sadia", text: "না! ধাপ ১-এ ডায়োড ON হলে আউটপুট `0V`-এর বদলে `5V` হবে, আর সেই অনুযায়ী $V_C$ বের করে ধাপ ২-এ বসালেই উত্তর মিলে যাবে — আর এখানেও $V_{p-p}$ একদম সমান থাকবে!" }
          ],
          topicTitle: "Biased Clamper ও পরীক্ষার হলে ভুল এড়ানোর চেকলিস্ট",
          explanation: "ডায়োডের সাথে সিরিজে ব্যাটারি $V_B$ থাকলে ডায়োড ON অবস্থায় $V_o = V_B$ হয় এবং KVL দিয়ে $V_C$ বের করে বিপরীত হাফের পিক পাওয়া যায়।",
          bullets: [
            "**Clipper vs Clamper:** Clipper-এ $V_{p-p}$ কমে যায়; Clamper-এ $V_{p-p}$ অপরিবর্তিত থাকে।"
          ],
          code: "// Quick Identification:\n// No Capacitor in series -> CLIPPER (Cuts / Crops waveform)\n// Capacitor in series    -> CLAMPER (Shifts waveform Up/Down)",
          lang: "text"
        }
      ],
      fullRecap: "ছবি ক্রপ করা আর সরানোর গল্পে আমরা শিখলাম: **Clipper** (ক্যাপাসিটরহীন) ওয়েভ কেটে ফ্ল্যাট করে, আর **Clamper** (সিরিজ ক্যাপাসিটরসহ, $C R_L \\gg T$) $V_{p-p}$ না বদলে পুরো ওয়েভকে উপরে বা নিচে শিফট করে।",
      atAGlance: {
        title: "একনজরে — Clippers & Clampers",
        points: [
          "**চেনার উপায়:** সিরিজ ক্যাপাসিটর নেই = **Clipper**; সিরিজ ক্যাপাসিটর আছে = **Clamper**।",
          "**Clamper শর্ত:** $\\tau = C R_L \\gg T$ যাতে ক্যাপাসিটর ডিসচার্জ না হয়।",
          "**ডায়োডের দিক (Clamper):** তীর উপরে = **Positive**; তীর নিচে = **Negative**।",
          "**Clamper-এর গোল্ডেন চেক:** $\\text{Output } V_{p-p} = \\text{Input } V_{p-p}$ হতেই হবে!",
          "**Biased Shunt Clipper:** Diode ON $\\Rightarrow V_o = V_{ref}$; Diode OFF $\\Rightarrow V_o = V_i$।"
        ]
      }
    },

    /* ==================== 15. eee_zener (eee_64/60: Zener Diode & Voltage Regulator) ==================== */
    eee_zener: {
      storyTitle: "পানির ট্যাংকির ওভারফ্লো পাইপ: Zener Diode ও Voltage Regulator",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ল্যাবে ইনপুট ভোল্টেজ ওঠানামা করায় আরিফের সার্কিটে আউটপুট স্থির থাকছে না।" },
            { speaker: "Arif", text: "ইনপুট ৩৩ থেকে ৩৮ ভোল্টে ওঠানামা করলেও লোডে ঠিক ৩০ ভোল্ট ফিক্সড রাখব কীভাবে?" },
            { speaker: "Hussain", text: "ছাদের পানির ট্যাংকির **ওভারফ্লো পাইপ** ভাব! ট্যাংকি ভরে গেলেই বাড়তি পানি ওভারফ্লো পাইপ দিয়ে পড়ে যায়, তাই পানির উচ্চতা কখনো বাড়ে না! **Zener Diode** ঠিক ওটাই করে — Reverse Bias-এ $V_Z$-এ ব্রেকডাউন হয়ে বাড়তি কারেন্ট নিজে টেনে নেয়, ফলে লোডের ভোল্টেজ সবসময় $V_Z$-এ ফিক্সড থাকে!" },
            { speaker: "Rafa Ma'am", text: "একদম! আর সামনে একটা সিরিজ রেজিস্টর $R$ দিতেই হবে, নাহলে অতিরিক্ত কারেন্টে Zener পুড়ে যাবে।" }
          ],
          topicTitle: "Zener Diode, Reverse Breakdown ও Voltage Stabilizer-এর মূলনীতি",
          explanation: "**Zener Diode** ইচ্ছাকৃতভাবে **Reverse Bias**-এর Breakdown অঞ্চলে চালানো হয় যাতে লোডের ভোল্টেজ স্থির $V_Z$ থাকে। ইনপুট $V_i$ বাড়লে Zener কারেন্ট $I_Z$ বেড়ে সিরিজ রেজিস্টর $R$-এর ওপর বাড়তি ভোল্টেজ ড্রপ ঘটায়।",
          bullets: [
            "**Equivalent Circuit (Spring 2025 Q3b):** ON অবস্থায় (Reverse, $V \\ge V_Z$) Zener হলো একটি ফিক্সড $V_Z$ ব্যাটারি।"
          ],
          code: "// Zener Regulator Core Equations:\n// VL = VZ | VR = Vi - VZ | Is = VR / R | IL = VZ / RL | IZ = Is - IL",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার শাকিব `Vi = 120V`, `R = 5 kΩ`, `VZ = 50V`, `RL = 10 kΩ` সার্কিটটা সলভ করতে বসল।" },
            { speaker: "Shakib", text: "চোখ বন্ধ করেই কি $V_L = 50\\text{ V}$ ধরে নেব?" },
            { speaker: "Hussain", text: "না! ট্যাংকিতে পানি যদি ওভারফ্লো পাইপের নিচে থাকে, তাহলে কি পানি পড়বে? না! তাই আগে Zener খুলে Voltage Divider দিয়ে $V_{th} = V_i \\frac{R_L}{R+R_L}$ চেক কর — $V_{th} \\ge V_Z$ হলেই কেবল Zener **ON**!" }
          ],
          topicTitle: "Fixed $V_i$ ও Fixed $R_L$ Zener Circuit Analysis (ON/OFF Check)",
          explanation: "প্রথমে Zener খুলে $V_{th} = V_i \\frac{R_L}{R + R_L}$ বের করো:\n- **$V_{th} \\ge V_Z$**: Zener **ON** → $V_L = V_Z$, $I_Z = I_s - I_L$।\n- **$V_{th} < V_Z$**: Zener **OFF (Open)** → $V_L = V_{th}$, $I_Z = 0$।",
          bullets: [
            "**Power Dissipation:** $P_Z = V_Z \\times I_Z \\le P_{Z(\\max)}$।"
          ],
          code: "// Fixed Vi = 120V, R = 5 kOhm, VZ = 50V, RL = 10 kOhm:\n// Check: Vth = 120 * (10 / 15) = 80 V >= 50 V => Zener ON!\n// VL = 50V | VR = 70V | Is = 14 mA | IL = 5 mA => IZ = 9 mA",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "সবশেষে আরিফ Spring 2024 Q4-এর $V_i$ রেঞ্জ অঙ্কটা বের করল।" },
            { speaker: "Arif", text: "`VZ = 30V`, `RL = 2000 Ω`, `R = 200 Ω`, `IZ(max) = 25 mA` — ইনপুটের সর্বনিম্ন আর সর্বোচ্চ সীমা কত?" },
            { speaker: "Hussain", text: "ওভারফ্লো পাইপ দিয়ে পানি ঠিক শুরু হওয়ার মুহূর্ত ($I_Z = 0$) হলো $V_{i(\\min)} = 33\\text{ V}$, আর পাইপ ফুল স্পিডে ($I_Z = 25\\text{ mA}$) চলার মুহূর্ত হলো $V_{i(\\max)} = 38\\text{ V}$! তাই নিরাপদ রেঞ্জ **$33\\text{ V}$ – $38\\text{ V}$**!" }
          ],
          topicTitle: "Variable Input Voltage ($V_{i(\\min)}$ থেকে $V_{i(\\max)}$) রেঞ্জ নির্ণয়",
          explanation: "- **Minimum $V_i$ ($I_Z = 0$):** $V_{i(\\min)} = V_Z + I_L R$\n- **Maximum $V_i$ ($I_Z = I_{Z(\\max)}$):** $V_{i(\\max)} = V_Z + (I_L + I_{Z(\\max)}) R$",
          bullets: [
            "**Spring 2024 Q4 উত্তর:** $I_L = 15\\text{ mA} \\Rightarrow V_{i(\\min)} = 33\\text{ V}$, $V_{i(\\max)} = 38\\text{ V}$।"
          ],
          code: "// Spring 2024 Mid Q4 Exact Solution:\n// IL = 30 / 2000 = 15 mA\n// Vi(min) = 30 + (0.015 * 200) = 33 V\n// Vi(max) = 30 + ((0.015 + 0.025) * 200) = 38 V  => Range: 33 V to 38 V",
          lang: "text"
        }
      ],
      fullRecap: "পানির ট্যাংকির ওভারফ্লো পাইপের গল্পে আমরা দেখলাম: Zener Reverse Bias-এ ভোল্টেজ $V_Z$-এ লক করে রাখে। ফিক্সড অঙ্কে আগে $V_{th} \\ge V_Z$ চেক করতে হয়, আর রেঞ্জ অঙ্কে $I_Z = 0$ ও $I_Z = I_{Z(\\max)}$ বসিয়ে $V_{i(\\min)}$ ও $V_{i(\\max)}$ পাওয়া যায়।",
      atAGlance: {
        title: "একনজরে — Zener Voltage Regulator",
        points: [
          "**Operating Region:** সবসময় **Reverse Bias** Breakdown অঞ্চলে (সিরিজ রেজিস্টর $R$ বাধ্যতামূলক)।",
          "**ON/OFF Check:** $V_{th} = V_i \\frac{R_L}{R+R_L} \\ge V_Z$ হলে Zener ON; নাহলে OFF ($I_Z = 0$)।",
          "**Core KVL/KCL:** $V_L = V_Z$, $V_R = V_i - V_Z$, $I_s = V_R / R$, $I_L = V_Z / R_L$, $I_Z = I_s - I_L$।",
          "**Input Range:** $V_{i(\\min)} = V_Z + I_L R$ | $V_{i(\\max)} = V_Z + (I_L + I_{Z(\\max)}) R$।",
          "**Power:** $P_Z = V_Z I_Z \\le P_{Z(\\max)}$।"
        ]
      }
    },

    /* ==================== 16. stat_central (stat_85/92/93/94/95: Data, Frequency Table & Central Tendency) ==================== */
    stat_central: {
      storyTitle: "মেসের খাবার বিল আর বাসের গড় স্পিড: Frequency Table ও Central Tendency",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্লাসে ৩০টা ব্যাটারির ডেটা দেখে রফিক ভাবছে কয়টা গ্রুপ (Class) বানাবে।" },
            { speaker: "Rafiq", text: "ম্যাম, ৩০টা ডেটাকে কি নিজের ইচ্ছামতো ৩টা না ১০টা গ্রুপে ভাগ করব?" },
            { speaker: "Shammi Ma'am", text: "ইচ্ছামতো নয় — **Sturges' Rule** বসাও: $k = 1 + 3.322\\log_{10}(N)$! এখানে $N=30$ হলে $k \\approx 6$টি ক্লাস, আর Class Width $h = \\text{Range}/k$।" },
            { speaker: "Zahin", text: "আর ডেটা চেনার সহজ ট্রিক: ক্লাসে ছাত্রসংখ্যা গুনে বের করা যায় তাই **Discrete**, আর তোমার উচ্চতা বা ফোনের স্ক্রিন সাইজ মেপে বের করতে হয় (ভগ্নাংশ হয়) তাই **Continuous**!" }
          ],
          topicTitle: "Population vs Sample, Data Types ও Sturges' Rule Frequency Table",
          explanation: "**Population ($N$)** = সম্পূর্ণ দল (মাপ = Parameter); **Sample ($n$)** = অংশ (মাপ = Statistic)। গোনা যায় = **Discrete**, মাপা যায় = **Continuous**। ফ্রিকোয়েন্সি টেবিলে ক্লাস সংখ্যা $k = 1 + 3.322\\log_{10}(N)$।",
          bullets: [
            "**Primary vs Secondary:** নিজে মাঠ থেকে সংগ্রহ = Primary; BBS/রিপোর্ট থেকে নেওয়া = Secondary।",
            "**Pie Chart কোণ:** $\\theta = \\frac{f_i}{N} \\times 360^\\circ$।"
          ],
          code: "// Sturges' Rule (Summer 2025 Q2c): N = 30, Min = 363, Max = 431\n// k = 1 + 3.322 * log10(30) = 5.91 ~ 6 classes\n// Width h = (431 - 363) / 6 = 11.33 (সুবিধাজনক h = 10 বা 12)",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "মেসে ৫ জন বন্ধু দুপুরে খেতে বসেছে — ৪ জনের বিল ১০০ টাকা করে, আর হঠাৎ জাহিন একা ১০০০ টাকার বিরিয়ানি খেল!" },
            { speaker: "Rafiq", text: "দেখ, সবার গড় (Mean) বিল হয়ে গেল ২৮০ টাকা! অথচ আমরা ৪ জন তো মাত্র ১০০ টাকার খেয়েছি!" },
            { speaker: "Mitu", text: "এই কারণেই একটা বড় **Outlier** (১০০০ টাকার বিরিয়ানি) ঢুকলে Mean পুরো নষ্ট হয়ে যায় — তখন মাঝখানের মান **Median (১০০ টাকা)**-ই আসল ছবি দেখায়!" },
            { speaker: "Zahin", text: "আর ক্যাম্পাসে ৪০ কিমি/ঘণ্টায় গিয়ে ৬০ কিমি/ঘণ্টায় ফিরলে গড় গতি ৫০ নয় — **Harmonic Mean** $\\frac{2\\times 40\\times 60}{40+60} = \\mathbf{48}$ কিমি/ঘণ্টা! আর সবসময় **$AM \\ge GM \\ge HM$**!" }
          ],
          topicTitle: "Arithmetic Mean, Combined Mean, GM, HM ও $AM \\ge GM \\ge HM$",
          explanation: "- **Outlier থাকলে:** Median সেরা।\n- **সমান দূরত্বের গতি/রেট:** Harmonic Mean (HM)।\n- **% গ্রোথ রেট:** Geometric Mean (GM)।\n- **Combined Mean:** $\\bar{x}_c = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2 + \\dots}{n_1 + n_2 + \\dots}$।",
          bullets: [
            "**$AM, GM, HM$ সম্পর্ক (Summer 2025 Q3b):** **$AM \\ge GM \\ge HM$**, এবং ২টি সংখ্যার জন্য **$GM^2 = AM \\times HM$**।"
          ],
          code: "// Fall 2024 Mid Q4(c) — Combined Mean:\n// (50*1413 + 60*1420 + 90*1415) / (50+60+90) = 283200 / 200 = 1416 Taka",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "এবার রফিক Fall 2024 Q3(c)-এর ১৫০ জন কর্মীর বয়সের গ্রুপড অঙ্কটা করতে গিয়ে Inclusive ক্লাস দেখে থমকে গেল।" },
            { speaker: "Rafiq", text: "`31-35, 36-40` এরকম গ্যাপ থাকলে কি `L = 46` নেব নাকি `45.5`?" },
            { speaker: "Shammi Ma'am", text: "গ্যাপ থাকলেই (Inclusive ক্লাস) দুপাশে `0.5` কমিয়ে-বাড়িয়ে **True Class Boundary (`45.5–50.5`)** বানিয়ে `L = 45.5` নিতে হবে — তবেই Grouped Median ও Mode একদম সঠিক হবে!" }
          ],
          topicTitle: "Grouped Median, Mode এবং Inclusive Class Boundary ট্র্যাপ",
          explanation: "- **Grouped Median:** $L + \\frac{N/2 - F_c}{f_m} \\times h$\n- **Grouped Mode:** $L + \\frac{\\Delta_1}{\\Delta_1 + \\Delta_2} \\times h$ ($\\Delta_1 = f_1 - f_0$, $\\Delta_2 = f_1 - f_2$)",
          bullets: [
            "**Empirical Relation:** $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$।"
          ],
          code: "// Fall 2024 Q3(c) & Summer 2025 Q4(b) — 150 Workers:\n// Mean   = 4232 / 150 = 28.21 yrs\n// Median = 26 + ((75 - 55) / 45) * 4 = 27.78 yrs\n// Mode   = 26 + (8 / (8 + 18)) * 4   = 27.23 yrs",
          lang: "text"
        }
      ],
      fullRecap: "মেসের বিরিয়ানি বিল আর বাসের গড় স্পিডের গল্পে আমরা শিখলাম: Outlier থাকলে Median, গতিতে HM, গ্রোথে GM, আর চিরন্তন রুল $AM \\ge GM \\ge HM$। গ্রুপড অঙ্কে Inclusive ক্লাস দেখলে `0.5` অ্যাডজাস্ট করে True Class Boundary নিয়ে তবেই Median/Mode বসাতে হয়।",
      atAGlance: {
        title: "একনজরে — Data, Frequency & Central Tendency",
        points: [
          "**Sturges' Rule:** $k = 1 + 3.322\\log_{10}(N)$; **Pie Angle:** $\\theta = \\frac{f_i}{N}\\times 360^\\circ$।",
          "**কখন কোন গড়:** Outlier → **Median** | Speed/Rate → **HM** | Growth % → **GM** | **$AM \\ge GM \\ge HM$**।",
          "**Combined Mean:** $\\bar{x}_c = \\frac{\\sum n_i \\bar{x}_i}{\\sum n_i}$।",
          "**Grouped Median & Mode:** $L + \\frac{N/2 - F_c}{f_m}h$ এবং $L + \\frac{\\Delta_1}{\\Delta_1+\\Delta_2}h$ (Inclusive হলে `0.5` অ্যাডজাস্ট!)।",
          "**Empirical Relation:** $\\text{Mode} \\approx 3\\,\\text{Median} - 2\\,\\text{Mean}$।"
        ]
      }
    },

    /* ==================== 17. stat_dispersion (stat_91/96/97/98: Measures of Dispersion, SD & CV) ==================== */
    stat_dispersion: {
      storyTitle: "কোন Wi-Fi বেশি ভরসাযোগ্য? Variance, Standard Deviation ও CV",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "মেসে নতুন Wi-Fi নেওয়ার জন্য রিফাত আর সাজিদ দুটো ISP-র ৫ দিনের স্পিড টেস্ট দেখছে।" },
            { speaker: "Rifat", text: "ISP-A দেয় `48, 50, 52, 49, 51` Mbps (গড় ৫০), আর ISP-B দেয় `2, 100, 5, 93, 50` Mbps (এরও গড় ৫০)! দুটোর গড় যেহেতু সমান, তাহলে যেকোনো একটা নিলেই তো হলো!" },
            { speaker: "Tanvir", text: "পাগল নাকি! ISP-B নিলে গেম খেলার সময় হঠাৎ ২ Mbps হয়ে পিং ৯৯৯ হয়ে যাবে! শুধু গড় (Mean) দেখলে হবে না — স্পিড কতটা ওঠানামা করছে (**Dispersion / SD**) সেটা দেখতে হবে! ISP-A-এর ওঠানামা কম, তাই ওটাই বেশি **Consistent**!" }
          ],
          topicTitle: "Dispersion-এর প্রয়োজনীয়তা: Range, Quartile Deviation (QD) ও Mean Deviation (MD)",
          explanation: "দুটি ডেটার গড় সমান হলেও তাদের মানগুলোর বিস্তৃতি ভিন্ন হতে পারে:\n- **Range:** $\\text{Max} - \\text{Min}$\n- **Quartile Deviation (QD):** $\\frac{Q_3 - Q_1}{2}$ (Outlier থাকলে সেরা)\n- **Mean Deviation (MD):** $\\frac{\\sum |x_i - \\bar{x}|}{N}$",
          bullets: [
            "**Absolute vs Relative:** Range, QD, MD, SD-এর একক আছে; ভিন্ন এককের তুলনায় লাগে এককহীন **CV**!"
          ],
          code: "// ISP-A: 48, 50, 52, 49, 51 Mbps => Mean = 50, Range = 4  (খুবই স্থিতিশীল!)\n// ISP-B:  2, 100, 5, 93, 50 Mbps  => Mean = 50, Range = 98 (চরম অস্থির!)",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "অঙ্ক করতে বসে সাজিদ $(x_i - \\bar{x})$ যোগ করে দেখে উত্তর `0` চলে এসেছে।" },
            { speaker: "Sajid", text: "আরে! প্লাস আর মাইনাস কাটাকাটি হয়ে তো সবসময় `0` হয়ে যাচ্ছে!" },
            { speaker: "Shammi Ma'am", text: "ওই প্লাস-মাইনাস কাটাকাটি বন্ধ করতেই আমরা পার্থক্যগুলোকে **বর্গ (Square)** করে **Variance ($\\sigma^2$)** বানাই, আর আসল এককে ফিরতে বর্গমূল করে পাই **Standard Deviation ($\\sigma$)**!" },
            { speaker: "Tanvir", text: "আর ট্র্যাপ মনে রাখিস: সবার স্পিড +10 বাড়ালে (**Origin**) SD বদলায় না, কিন্তু সবাইকে ২ গুণ করলে (**Scale**) SD-ও ২ গুণ হয়!" }
          ],
          topicTitle: "Variance, Standard Deviation ও Origin-Scale প্রপার্টি",
          explanation: "**Population Variance:** $\\sigma^2 = \\frac{\\sum (x_i - \\mu)^2}{N}$; **Sample Variance:** $s^2 = \\frac{\\sum (x_i - \\bar{x})^2}{n - 1}$।\n**Shortcut SD:** $\\sigma = \\sqrt{\\frac{\\sum f x^2}{N} - \\bar{x}^2}$।",
          bullets: [
            "**Origin & Scale Rule:** $y = ax + b \\Rightarrow \\text{SD}(y) = |a|\\cdot\\text{SD}(x)$ (যোগ/বিয়োগে SD বদলায় না)।"
          ],
          code: "// Shortcut Formula: sigma = sqrt( (Sum(f * x^2) / N) - (Mean)^2 )\n// If y = 3x + 10 and SD(x) = 4 => SD(y) = |3| * 4 = 12",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "এবার রিফাত দুটো আলাদা দামের প্রোডাক্টের দামের ওঠানামা (Mean=200, SD=10 বনাম Mean=50, SD=5) তুলনা করতে গেল।" },
            { speaker: "Rifat", text: "দ্বিতীয়টার SD মাত্র ৫ — তার মানে দ্বিতীয়টার দাম বেশি স্থির!" },
            { speaker: "Tanvir", text: "দুটোর গড় দাম তো আলাদা! গড় আলাদা হলে **CV ($\\frac{\\sigma}{\\bar{x}}\\times 100\\%$)** দিয়ে মাপবি — প্রথমটার $CV = 5\\%$, দ্বিতীয়টার $CV = 10\\%$! তাই আসলে **প্রথমটাই বেশি স্থির**!" }
          ],
          topicTitle: "Coefficient of Variation (CV) দিয়ে Consistency তুলনা",
          explanation: "$\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$। **CV যত কম**, ডেটা তত বেশি **Consistent / Stable**।",
          bullets: [
            "**Chebyshev's Inequality:** গড় থেকে $k$ SD-র মধ্যে অন্তত $(1 - 1/k^2)$ অংশ ডেটা থাকে।"
          ],
          code: "// Product X: Mean = 200, SD = 10 => CV = 5%  (More Consistent!)\n// Product Y: Mean =  50, SD =  5 => CV = 10% (More Variable!)",
          lang: "text"
        }
      ],
      fullRecap: "দুই Wi-Fi ISP-র গল্পে আমরা দেখলাম: গড় সমান হলেও স্থিতিশীলতা বুঝতে **SD** লাগে, যা যোগ-বিয়োগে বদলায় না কিন্তু গুণে বদলায়। আর ভিন্ন গড় বা এককের দুটি জিনিসের মধ্যে কে বেশি ভরসাযোগ্য তা মাপার চূড়ান্ত অস্ত্র হলো **CV** — যার CV কম, সেই বেশি Consistent।",
      atAGlance: {
        title: "একনজরে — Dispersion, SD & CV",
        points: [
          "**Sample Variance:** হরে $(n-1)$ বসে; **Population Variance:** হরে $N$ বসে।",
          "**Shortcut SD:** $\\sigma = \\sqrt{\\frac{\\sum f x^2}{N} - \\bar{x}^2}$।",
          "**Origin/Scale Trap:** $y = ax + b \\Rightarrow \\text{SD}(y) = |a|\\cdot\\text{SD}(x)$।",
          "**CV সূত্র:** $\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$ — **কম CV = বেশি Consistent**।",
          "**QD:** $\\frac{Q_3 - Q_1}{2}$ (Outlier/Open-ended ক্লাসে সেরা)।"
        ]
      }
    },

    /* ==================== 18. stat_moments_skew (stat_86/87/88/89: Moments, Skewness, Kurtosis & Index Numbers) ==================== */
    stat_moments_skew: {
      storyTitle: "ক্লাস টেস্টের রেজাল্ট কার্ভ আর বাজারদরের হিসাব: Skewness, Kurtosis ও Index",
      chapters: [
        {
          part: "পর্ব ১",
          dialogue: [
            { speaker: "Narrator", text: "ক্লাস টেস্টের রেজাল্ট বোর্ডে ঝোলানোর পর মাহিন আর নাবিল দেখছে বেশিরভাগ স্টুডেন্ট ৫০-এর নিচে পেয়েছে, শুধু ৩–৪ জন ৯৫+ পেয়েছে।" },
            { speaker: "Mahin", text: "গ্রাফটা মাঝখানে না থেকে ডানদিকে লম্বা লেজ হয়ে ঝুলে আছে কেন?" },
            { speaker: "Sadia", text: "ওই ৩–৪ জন ৯৫+ পাওয়ার কারণে গড় (Mean) ডানদিকে টেনে নিয়েছে! গ্রাফের এই হেলে থাকাকেই বলে **Skewness** — ডানে লেজ মানে **Positively Skewed (`Mean > Median > Mode`)**, আর বামে লেজ মানে **Negatively Skewed (`Mean < Median < Mode`)**!" }
          ],
          topicTitle: "Skewness (Karl Pearson ও Bowley's Coefficient)",
          explanation: "- **Symmetric:** $\\text{Mean} = \\text{Median} = \\text{Mode}$ ($Sk = 0$)\n- **Positively Skewed:** $\\text{Mean} > \\text{Median} > \\text{Mode}$ ($Sk > 0$)\n- **Negatively Skewed:** $\\text{Mean} < \\text{Median} < \\text{Mode}$ ($Sk < 0$)",
          bullets: [
            "**Karl Pearson:** $Sk_p = \\frac{\\text{Mean} - \\text{Mode}}{\\sigma}$ বা $\\frac{3(\\text{Mean} - \\text{Median})}{\\sigma}$।",
            "**Bowley:** $Sk_B = \\frac{Q_3 + Q_1 - 2Q_2}{Q_3 - Q_1}$।"
          ],
          code: "// Skewness Quick Check:\n// Positively Skewed : Mean > Median > Mode (Right tail longer)\n// Negatively Skewed : Mean < Median < Mode (Left tail longer)",
          lang: "text"
        },
        {
          part: "পর্ব ২",
          dialogue: [
            { speaker: "Narrator", text: "এবার নাবিল পাহাড়ের চূড়ার ছবি এঁকে Kurtosis-এর তিনটা নাম মনে রাখার সহজ ট্রিক বের করল।" },
            { speaker: "Nabil", text: "সবাই যদি প্রায় একই নম্বর (যেমন ৭০–৭২) পায়, তবে গ্রাফটা একদম সুচালো পাহাড় (**Leptokurtic**, $\\beta_2 > 3$) হয়ে যাবে! আর নম্বর খুব ছড়ানো হলে চ্যাপ্টা প্লেটের মতো (**Platykurtic**, $\\beta_2 < 3$, 'Plate') হবে!" },
            { speaker: "Shammi Ma'am", text: "একদম! আর মাঝামাঝি নরমাল বেল কার্ভ হলে **Mesokurtic ($\\beta_2 = 3$)**। আর Central Moments-এ $\\mu_1 = 0$, $\\mu_2 = \\sigma^2$, $\\mu_3$ দিয়ে Skewness ও $\\mu_4$ দিয়ে Kurtosis মাপা হয়।" }
          ],
          topicTitle: "Central Moments ($\\mu_1.. \\mu_4$) ও Kurtosis ($\\beta_2$)",
          explanation: "$\\mu_r = \\frac{\\sum f_i(x_i - \\bar{x})^r}{N}$।\n**Kurtosis ($\\beta_2 = \\frac{\\mu_4}{\\mu_2^2}$):** $\\beta_2 = 3$ → **Mesokurtic** | $\\beta_2 > 3$ → **Leptokurtic** | $\\beta_2 < 3$ → **Platykurtic**।",
          bullets: [
            "**Sheppard's Correction:** $\\mu_2(\\text{corr}) = \\mu_2 - \\frac{h^2}{12}$।"
          ],
          code: "// Central Moments Cheat Map:\n// u1 = 0 | u2 = sigma^2 | beta1 = u3^2 / u2^3 | beta2 = u4 / u2^2\n// beta2 = 3 -> Mesokurtic | > 3 -> Leptokurtic | < 3 -> Platykurtic",
          lang: "text"
        },
        {
          part: "পর্ব ৩",
          dialogue: [
            { speaker: "Narrator", text: "সবশেষে বাজার থেকে চাল-ডাল-তেল কিনে ফিরে মাহিন Index Numbers-এর অঙ্কটা মিলিয়ে নিল।" },
            { speaker: "Mahin", text: "গত বছরের তুলনায় এ বছর বাজারদর কত % বাড়ল সেটা মাপতে Laspeyres, Paasche আর Fisher তিনটা ফর্মুলা কেন?" },
            { speaker: "Sadia", text: "Laspeyres গত বছরের বাজারের পরিমাণ ($q_0$) ধরে হিসাব করে, Paasche এ বছরের পরিমাণ ($q_1$) ধরে — আর **Fisher's Ideal Index** দুটোর Geometric Mean ($\\sqrt{L \\times P}$) নেয় বলেই ওটা সব টেস্টে (Time & Factor Reversal) পাস করে!" }
          ],
          topicTitle: "Laspeyres, Paasche ও Fisher's Ideal Index Number",
          explanation: "- **Laspeyres ($L$):** $\\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100$ (Base year $q_0$)\n- **Paasche ($P$):** $\\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100$ (Current year $q_1$)\n- **Fisher's Ideal ($F$):** $\\sqrt{L \\times P}$ (Time Reversal ও Factor Reversal টেস্ট পাস করে)।",
          bullets: [
            "**মনে রাখার শর্টকাট:** Laspeyres = `0` ($q_0$), Paasche = `1` ($q_1$), Fisher = $\\sqrt{L \\times P}$!"
          ],
          code: "// Laspeyres (L) = [ Sum(p1*q0) / Sum(p0*q0) ] * 100\n// Paasche   (P) = [ Sum(p1*q1) / Sum(p0*q1) ] * 100\n// Fisher    (F) = sqrt( L * P )  (Ideal Index!)",
          lang: "text"
        }
      ],
      fullRecap: "ক্লাস টেস্টের রেজাল্ট আর বাজারদরের গল্পে আমরা শিখলাম: **Skewness** কার্ভের হেলে থাকা মাপে (`Mean > Median > Mode` হলে Positive), **Kurtosis ($\\beta_2$)** দিয়ে চূড়া Mesokurtic (`3`), Leptokurtic (`>3`) না Platykurtic (`<3`) তা বোঝা যায়, আর **Fisher's Ideal Index ($\\sqrt{L \\times P}$)** সব টেস্টে পাস করে।",
      atAGlance: {
        title: "একনজরে — Moments, Skewness, Kurtosis & Index",
        points: [
          "**Skewness:** Positive → `Mean > Median > Mode`; Negative → `Mean < Median < Mode`।",
          "**Pearson:** $\\frac{\\text{Mean}-\\text{Mode}}{\\sigma}$; **Bowley:** $\\frac{Q_3+Q_1-2Q_2}{Q_3-Q_1}$।",
          "**Moments:** $\\mu_1 = 0$, $\\mu_2 = \\sigma^2$, $\\beta_1 = \\mu_3^2/\\mu_2^3$, $\\beta_2 = \\mu_4/\\mu_2^2$।",
          "**Kurtosis:** $\\beta_2 = 3$ (Mesokurtic), $>3$ (Leptokurtic), $<3$ (Platykurtic)।",
          "**Index Numbers:** $L$ uses $q_0$, $P$ uses $q_1$, **Fisher Ideal** = $\\sqrt{L \\times P}$।"
        ]
      }
    }
  };
})();
