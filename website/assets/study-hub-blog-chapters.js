/* Chained Story-Concept Blog Chapters (v287)
   Flow per blog:
   Story Part 1 -> Clear Sub-Topic 1 + Commented Core Code
   -> Story Part 2 (same story continues) -> Sub-Topic 2 + Code
   -> ... -> পুরো Recap -> একনজরে (Exam-Night Sheet) */
(function(){
  window.BLOG_STORY_CHAPTERS = {
    /* ==================== 1. oop_jvm (oop_1: JVM & Basics) ==================== */
    oop_jvm: {
      storyTitle: "ল্যাবের ১ম দিন: এক কোড কীভাবে উইন্ডোজ আর লিনাক্স দুই জায়গাতেই চলে?",
      chapters: [
        {
          part: "পর্ব ১",
          storyLead: "ল্যাবের কম্পিউটারে বসে রাশেদ পেনড্রাইভ থেকে নিজের C প্রোগ্রামের `.exe` ফাইলটা লিনাক্স পিসিতে চালাতে গিয়ে আটকে গেল। পাশে বসে হুসাইন হাসতে হাসতে বলল— 'এই জন্যই তো স্যার জাভা পড়াচ্ছেন! চল দেখি জাভা কীভাবে এক কোড সব OS-এ চালায়।'",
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
          storyLead: "রাশেদ কোড রান করে খুশি হলো, কিন্তু হঠাৎ থেমে গিয়ে বলল— 'হুসাইন, প্রথম লাইনে এতগুলো শব্দ কেন? `public static void main(String[] args)` — এর যেকোনো একটা বাদ দিলে কি কাজ করবে না?' আব্দুল্লাহ পেছন থেকে উঁকি দিয়ে বলল— 'মিডে এটা থেকে সরাসরি প্রশ্ন আসে!'",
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
          storyLead: "এবার শাহাদাত যোগ দিল গল্পে— 'সব বুঝলাম, কিন্তু পরীক্ষায় ট্রু/ফলস-এ এসেছিল `String` কি primitive data type? আমি তো `int`, `double`-এর পাশে দেখে হ্যাঁ দিয়ে এসেছিলাম!' হুসাইন মাথায় হাত দিয়ে বলল— 'ওইখানেই তো মার্ক কাটা গেছে!'",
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
          storyLead: "ক্যান্টিনে চা খেতে খেতে আব্দুল্লাহ কাগজে একটা বাড়ির নকশা আঁকল। রাশেদকে বলল— 'ধর এটা একটা বাড়ির ব্লুপ্রিন্ট। এই কাগজে কি তুই থাকতে পারবি?' রাশেদ বলল— 'না, এটা দেখে আসল বাড়ি বানাতে হবে!' আব্দুল্লাহ হাসল— 'বাস, এটাই Class আর Object!'",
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
          storyLead: "হুসাইন এবার পরীক্ষার পেপার বের করে রাশেদের সামনে রাখল— 'আচ্ছা বল তো, `s1.name = \"Rafi\"`, `s2.name = \"Mitu\"` করার পর যদি `s1 = s2;` লিখি আর `s2.name = \"Sajid\"` করি, তাহলে `s1.name` কী প্রিন্ট করবে?' রাশেদ বলল— 'Rafi না?' হুসাইন বলল— 'ভুল! এখানেই Fall 2025 মিডে সবাই ধরা খেয়েছে!'",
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
          storyLead: "রাশেদ চোখ বড় করে বলল— 'ওহ! তার মানে কোনো মেথডে অবজেক্ট পাস করলে কি মেথডের ভেতর `c = new Student()` করলে বাইরের `s1`-ও বদলে যাবে?' হুসাইন বলল— 'একদম না! এটাই জাভার সবচেয়ে বড় টুইস্ট — Pass-by-Value of Reference!'",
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
          storyLead: "রাশেদ একটা `BankAccount` ক্লাস বানিয়েছে যেখানে `public double balance;` রাখা। শাহাদাত মজা করে মেইন মেথডে লিখল `acc.balance = -99999;` — অ্যাকাউন্ট ব্যালেন্স মাইনাস হয়ে গেল! হুসাইন বলল— 'ব্যাংকের ভল্ট কি কেউ খোলা রাখে? তালা দাও — `private` করো!'",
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
          storyLead: "তালা লাগানোর পর রাশেদ বলল— 'কিন্তু প্রতিবার নতুন অ্যাকাউন্ট বানিয়ে আলাদা করে `setName`, `setBalance` কল করতে বিরক্ত লাগছে! অবজেক্ট বানানোর মুহূর্তেই কি ডেটা সেট করা যায় না?' আব্দুল্লাহ বলল— 'এই জন্যই তো **Constructor** আছে!'",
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
          storyLead: "এবার স্যার ক্লাসে নতুন টাস্ক দিলেন— 'একটা `Rectangle` ক্লাস বানাও, যা দিয়ে খালি `new Rectangle()`, বর্গক্ষেত্র `new Rectangle(5)`, আর আয়তক্ষেত্র `new Rectangle(4, 6)` — তিনভাবেই অবজেক্ট বানানো যাবে!' রাশেদ হাসল— 'এটা তো আমি জানি, **Constructor Overloading**!'",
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
          storyLead: "ক্লাসরুমে ঢুকে শাহাদাত বলল— 'আমাদের সবার আলাদা আলাদা আইডি কার্ড আছে, কিন্তু বিশ্ববিদ্যালয়ের নাম `Leading University` কি সবার জন্য আলাদা মেমোরিতে রাখা দরকার?' হুসাইন বলল— 'একদম না! ওটা সবার শেয়ার্ড — জাভায় এটাই **`static`**!'",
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
          storyLead: "রাশেদ Fall 2024-এর প্রশ্নটা খুলে দেখাল— 'দোস্ত, এই কোডে `static {}` ব্লক, `static int x = init()`, `main()`, আর কনস্ট্রাক্টর সব একসাথে আছে! কোনটা আগে প্রিন্ট হবে?' আব্দুল্লাহ বলল— 'ক্রমানুসারটা একবার মাথায় গেঁথে নাও, কখনো ভুল হবে না!'",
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
          storyLead: "সবশেষে হুসাইন `final` কীওয়ার্ডের একটা দারুণ ফাঁদ দেখাল (Summer 2025 Mid Q4c)— 'দেখ তো, `final int age;` কনস্ট্রাক্টরে সেট করলে চলে, কিন্তু `static final int age;` কনস্ট্রাক্টরে সেট করলে কেন লাল দাগ আসে?'",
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
          storyLead: "রাশেদ একটা `Phone` ক্লাস বানিয়েছে, এরপর `IPhone` আর `GalaxyS25` বানাতে গিয়ে পুরো কোড কপি-পেস্ট করতে লাগল। হুসাইন তাকে থামিয়ে বলল— 'কপি-পেস্ট কেন করছিস? `IPhone` তো আসলে এক ধরনের `Phone` (**IS-A**)! `extends` ব্যবহার কর!'",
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
          storyLead: "এবার আব্দুল্লাহ একটা ট্রিকি লাইন লিখল: `Phone p = new IPhone();` আর রাশেদকে জিজ্ঞেস করল— '`p.display()` কী প্রিন্ট করবে? আর `p.dualVideo()` কল করলে কি চলবে?' রাশেদ দ্বিধায় পড়ে গেল।",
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
          storyLead: "সবচেয়ে বড় শকটা দিল হুসাইন (Summer 2025 Mid Q2 ট্র্যাপ!): 'ঠিক আছে, `p.display()` তো `IPhone`-এরটা প্রিন্ট করল। তাহলে `System.out.println(p.price);` কী প্রিন্ট করবে — `160000` নাকি `15000`?' রাশেদ কনফিডেন্টলি বলল— '`160000`!' হুসাইন হাসল— 'ধরা খাইছিস!'",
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
          storyLead: "রাশেদ পেমেন্ট সিস্টেম বানাচ্ছে — bKash, Nagad, Card। সে একটা `Payment` ক্লাস লিখল, কিন্তু ভাবছে `Payment` ক্লাসের ভেতর `pay()`-এর কোড কী লিখবে? একেকটার নিয়ম তো একেক রকম! হুসাইন বলল— 'তাহলে `Payment`-কে **`abstract`** বানিয়ে দে — শুধু নিয়ম বলে দিবি, বডি লিখবে চাইল্ড ক্লাস!'",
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
          storyLead: "এবার শাহাদাত বলল— 'কিন্তু আমার `SmartPhone` ক্লাসটা একই সাথে `Camera` আর `GPS` দুইটারই ফিচার নিতে চায়! ক্লাস তো একটার বেশি `extends` করতে পারে না!' আব্দুল্লাহ বলল— 'এখানেই **Interface**-এর ম্যাজিক — এক ক্লাস যত খুশি Interface `implements` করতে পারে!'",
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
          storyLead: "রাশেদ Summer 2025 Mid-এর Q3 প্রশ্নটা বের করল— 'দোস্ত, এখানে `interface A` আর `interface B` দুইটাতেই `default void greet()` আছে, আর `MyClass implements A, B` করছে! এটা তো Diamond Conflict হয়ে গেল — সলভ করব কীভাবে? আর `default`-এর বদলে `static` হলে কী হবে?'",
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
    }
  };
})();
