window.OOP_STUDIO_DATA = window.OOP_STUDIO_DATA || {};

Object.assign(window.OOP_STUDIO_DATA, {
  "l_1": {
    id: "l_1",
    code: "CSE-3111",
    phase: "Mid",
    title: "L-1 — JVM Architecture, Bytecode & Java Basics",
    animKey: "jvm_pipeline",
    slides: [
      {
        title: "Why Java? Write Once, Run Anywhere (WORA)",
        bullets: [
          "Platform Independence: এক পিসিতে কম্পাইল করা কোড Windows, Linux, macOS সব জায়গায় চলে।",
          "C/C++ সরাসরি OS-specific মেশিন কোড বানায়, কিন্তু Java আগে মধ্যবর্তী Bytecode (.class) বানায়।",
          "JVM (Java Virtual Machine) সেই Bytecode-কে লোকাল OS-এর মেশিন কোডে অনুবাদ করে।"
        ],
        code: "javac Main.java   // Produces Main.class (Bytecode)\njava Main         // JVM executes Main.class",
        narration: "Welcome to Lecture 1 on Java Virtual Machine Architecture and Java Basics. The biggest superpower of Java is Write Once, Run Anywhere. Unlike C or C plus plus, which compile directly into operating system specific machine code, the Java compiler converts your source file into platform-independent bytecode stored in a dot class file. Any computer with a JVM can execute that exact same bytecode without recompiling."
      },
      {
        title: "JDK vs JRE vs JVM — The Exact Hierarchy",
        bullets: [
          "JVM: বাইটকোড রান করার ভার্চুয়াল ইঞ্জিন (Platform-dependent)।",
          "JRE = JVM + Standard Class Libraries (শুধু Java অ্যাপ চালানোর জন্য)।",
          "JDK = JRE + Development Tools (javac, debugger, javadoc — ডেভেলপারদের জন্য)।"
        ],
        code: "// Hierarchy:\n// JDK  [ JRE [ JVM + Core Libraries ] + javac + Tools ]",
        narration: "Let us clarify the classic exam question: JDK versus JRE versus JVM. At the core sits the JVM, which executes bytecode. Wrap the JVM with Java standard libraries like java dot util and java dot lang, and you get the JRE, or Java Runtime Environment. Finally, wrap the JRE with developer tools like the javac compiler and debugger, and you have the full JDK, or Java Development Kit."
      },
      {
        title: "Inside the JVM: 3 Core Subsystems",
        bullets: [
          "1. ClassLoader Subsystem: Loading, Linking (Verify, Prepare, Resolve) ও Initialization করে।",
          "2. Runtime Data Areas: Method Area, Heap, Stack, PC Register, Native Method Stack।",
          "3. Execution Engine: Interpreter + JIT (Just-In-Time) Compiler + Garbage Collector।"
        ],
        code: "Source (.java) -> [javac] -> Bytecode (.class)\n  -> [ClassLoader] -> [Runtime Data Area]\n  -> [Interpreter + JIT Compiler] -> CPU Output",
        narration: "Inside the JVM, three subsystems work together like a factory. First, the ClassLoader loads dot class files, verifies bytecode safety, and initializes static variables. Second, the Runtime Data Area organizes memory into the Heap, Stack, and Method Area. Third, the Execution Engine runs instructions using both an Interpreter and a Just-In-Time compiler, which compiles frequently executed hot code directly into fast native machine code."
      },
      {
        title: "JIT Compiler & Bytecode Verifier",
        bullets: [
          "Interpreter প্রতি লাইন একবার করে পড়ে, তাই লুপে ধীর হতে পারে।",
          "JIT Compiler বারবার চলা (hot) মেথডগুলোকে নেটিভ মেশিন কোডে ক্যাশ করে স্পিড বাড়ায়।",
          "Bytecode Verifier চেক করে কোনো অবৈধ মেমোরি অ্যাক্সেস বা স্ট্যাক ওভারফ্লো আছে কিনা।"
        ],
        code: "// Hot loop gets optimized by JIT at runtime:\nfor (int i = 0; i < 1_000_000; i++) {\n    sum += i;\n}",
        narration: "Why is modern Java almost as fast as C plus plus? Because of the Just-In-Time compiler. While the interpreter starts executing immediately, the JIT compiler monitors hot loops and compiles them into native CPU instructions at runtime. Meanwhile, the Bytecode Verifier acts as a security guard, rejecting corrupted bytecode before it ever touches memory."
      },
      {
        title: "Anatomy of public static void main(String[] args)",
        bullets: [
          "public: JVM যেন ক্লাসের বাইরে থেকে মেথডটা কল করতে পারে।",
          "static: কোনো অবজেক্ট না বানিয়েই সরাসরি ক্লাস দিয়ে main() রান করার জন্য।",
          "void: main() JVM-কে কোনো ভ্যালু রিটার্ন করে না; String[] args কমান্ড-লাইন আর্গুমেন্ট নেয়।"
        ],
        code: "public class HelloLU {\n    public static void main(String[] args) {\n        System.out.println(\"Hello CSE-66\");\n    }\n}",
        narration: "Every standalone Java program begins at public static void main with a String array parameter. Public allows the JVM to access it from outside the class. Static lets the JVM invoke main without creating an object first. Void means nothing is returned, and args captures any command-line arguments passed when launching the program."
      },
      {
        title: "Primitive Data Types & Type Casting",
        bullets: [
          "8টি Primitive টাইপ: byte(1B), short(2B), int(4B), long(8B), float(4B), double(8B), char(2B Unicode), boolean।",
          "Widening (Implicit): ছোট টাইপ -> বড় টাইপ (int -> double) অটোমেটিক হয়।",
          "Narrowing (Explicit): বড় টাইপ -> ছোট টাইপ (double -> int) করতে (int) কাস্ট লিখতে হয়।"
        ],
        code: "int a = 10;\ndouble d = a;        // Widening: 10.0\nint b = (int) 9.87;  // Narrowing: 9 (truncates decimal)",
        narration: "Java has eight primitive types with fixed byte sizes across all platforms. Notice that char is two bytes because Java uses Unicode, not one-byte ASCII. Converting from a smaller type to a larger type is widening and happens automatically. Going the opposite direction is narrowing and requires an explicit cast, which truncates any fractional part."
      },
      {
        title: "Exam Worked Example: Tracing Type Promotion",
        bullets: [
          "byte + byte বা short + short যোগ করলে Java অটোমেটিক int-এ প্রোমোট করে!",
          "তাই byte c = a + b লিখলে Compile Error দেয় — সঠিক হলো byte c = (byte)(a + b)।",
          "স্ট্রিং-এর সাথে + অপারেটর বাম থেকে ডানে (left-to-right) কাজ করে।"
        ],
        code: "System.out.println(10 + 20 + \"LU\");   // Output: 30LU\nSystem.out.println(\"LU\" + 10 + 20);   // Output: LU1020",
        narration: "Here is a favorite exam tracing trap. Java evaluates the plus operator from left to right. Ten plus twenty plus the string L U first adds ten and twenty to get thirty, then concatenates L U, printing thirty L U. Reverse the order, and L U plus ten becomes the string L U ten, then concatenating twenty gives L U ten twenty. Always trace left to right."
      }
    ],
    flashcards: [
      { q: "Output কী হবে?\nSystem.out.println(5 + 3 + \"Java\" + 5 + 3);", a: "8Java53 — বাম থেকে ডানে 5+3=8, তারপর \"Java\" যুক্ত হয়ে স্ট্রিং হয়ে যায়, তাই পরের 5 ও 3 কনক্যাটিনেট হয়।" },
      { q: "Java কি Platform Independent? কিন্তু JVM কি Platform Independent?", a: "Java (Bytecode) Platform Independent, কিন্তু JVM নিজে Platform Dependent (Windows, Linux ও macOS-এর জন্য আলাদা JVM থাকে)।" },
      { q: "byte a = 10, b = 20; byte c = a + b; — এটা কি কম্পাইল হবে?", a: "না! Compile Error হবে। কারণ arithmetic অপারেশনে byte/short অটোমেটিক int-এ প্রোমোট হয়। সঠিক: byte c = (byte)(a + b);" },
      { q: "Java-তে char-এর সাইজ কত বাইট এবং কেন?", a: "2 bytes (16-bit), কারণ Java আন্তর্জাতিক ক্যারেক্টার সাপোর্ট করার জন্য Unicode ব্যবহার করে (C-এর মতো 1-byte ASCII নয়)।" },
      { q: "main() মেথড কেন static হতে হয়?", a: "যাতে JVM প্রোগ্রাম শুরু করার সময় ক্লাসের কোনো অবজেক্ট তৈরি না করেই সরাসরি ClassName.main() কল করতে পারে।" },
      { q: "JIT Compiler-এর কাজ কী?", a: "Just-In-Time Compiler রানটাইমে বারবার চলা (hot) বাইটকোডকে নেটিভ মেশিন কোডে কম্পাইল করে পারফরম্যান্স অনেক বাড়িয়ে দেয়।" }
    ],
    quiz: [
      { q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?", opts: ["Native .exe file", "Bytecode (.class file)", "Object (.obj file)", "Assembly file"], ans: 1, exp: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।" },
      { q: "নিচের কোন সমীকরণটি সঠিক?", opts: ["JVM = JDK + JRE", "JRE = JDK + javac", "JDK = JRE + Development Tools", "JVM = JRE + Libraries"], ans: 2, exp: "JDK-এর ভেতর JRE এবং javac/debugger-এর মতো ডেভেলপমেন্ট টুলস থাকে।" },
      { q: "System.out.println(\"CSE\" + 6 + 6); এর আউটপুট কী?", opts: ["CSE12", "CSE66", "12CSE", "Compile Error"], ans: 1, exp: "বাম পাশে স্ট্রিং থাকায় পরের দুটি সংখ্যাও স্ট্রিং হিসেবে যুক্ত হয়ে CSE66 প্রিন্ট করবে।" },
      { q: "Java-তে char ডেটা টাইপের সাইজ কত?", opts: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], ans: 1, exp: "Unicode সাপোর্টের জন্য Java-তে char 2 bytes (16-bit) জায়গা নেয়।" },
      { q: "double x = 9.99; int y = (int) x; — y এর মান কত হবে?", opts: ["10", "9", "9.99", "Compile Error"], ans: 1, exp: "Explicit narrowing cast দশমিক অংশ কেটে দেয় (truncate), রাউন্ড করে না।" },
      { q: "JVM-এর কোন অংশটি বারবার চলা কোডকে নেটিভ মেশিন কোডে রূপান্তর করে স্পিড বাড়ায়?", opts: ["ClassLoader", "Bytecode Verifier", "JIT Compiler", "Garbage Collector"], ans: 2, exp: "Just-In-Time (JIT) Compiler হট কোড নেটিভ মেশিন কোডে কম্পাইল করে।" },
      { q: "নিচের কোনটি Java-র Primitive ডেটা টাইপ নয়?", opts: ["boolean", "char", "String", "short"], ans: 2, exp: "String একটি Reference/Class টাইপ, Primitive নয়।" },
      { q: "JVM-এর Runtime Data Area-তে কোনটি থাকে না?", opts: ["Heap", "Stack", "Method Area", "Hard Disk Cache"], ans: 3, exp: "JVM Runtime Data Area-তে Method Area, Heap, Stack, PC Register ও Native Method Stack থাকে।" },
      { q: "int a = 5 / 2; হলে a-এর মান কত?", opts: ["2.5", "2", "3", "Compile Error"], ans: 1, exp: "দুটি int ভাগ করলে integer division হয়ে 2 পাওয়া যায়।" },
      { q: "Java-র স্লোগান 'WORA'-এর পূর্ণরূপ কী?", opts: ["Write Once, Run Anywhere", "Write Online, Run Always", "Work Once, Read Anywhere", "Write Object, Run App"], ans: 0, exp: "WORA = Write Once, Run Anywhere (Bytecode + JVM-এর কারণে)।" }
    ],
    shortQuestions: [
      { q: "JDK, JRE এবং JVM-এর মধ্যে সম্পর্ক ডায়াগ্রামসহ ব্যাখ্যা করো।", a: "JDK = JRE + Tools (javac, jdb); JRE = JVM + Core Class Libraries; JVM = বাইটকোড এক্সিকিউশন ইঞ্জিন।" },
      { q: "Java-কে কেন Platform Independent বলা হয়?", a: "কারণ javac প্ল্যাটফর্ম-নিরপেক্ষ .class বাইটকোড তৈরি করে যা যেকোনো OS-এর JVM-এ রান করা যায়।" },
      { q: "Widening এবং Narrowing Type Casting উদাহরণসহ লেখো।", a: "Widening (Implicit): int -> long -> float -> double। Narrowing (Explicit): double d = 7.8; int n = (int) d; // 7" }
    ],
    mindMap: {
      root: "L-1: JVM & Java Basics",
      branches: [
        { name: "Execution Pipeline", children: [".java Source", "javac Compiler", ".class Bytecode", "JVM -> CPU"] },
        { name: "JDK / JRE / JVM", children: ["JDK = JRE + Tools", "JRE = JVM + Libraries", "JVM = Platform Dependent"] },
        { name: "JVM Internals", children: ["ClassLoader", "Runtime Data Area", "Interpreter + JIT", "Garbage Collector"] },
        { name: "Data Types & Casting", children: ["8 Primitives (char=2B)", "Widening (Auto)", "Narrowing (Explicit Cast)"] }
      ]
    },
    faq: [
      { q: "Java কি Compiled নাকি Interpreted ল্যাঙ্গুয়েজ?", a: "দুটোই (Hybrid)। প্রথমে javac দিয়ে বাইটকোডে Compile হয়, তারপর JVM-এর Interpreter + JIT দিয়ে রান হয়।" },
      { q: "একটা .java ফাইলে কয়টা public class থাকতে পারে?", a: "সর্বোচ্চ ১টি public class থাকতে পারে এবং ফাইলের নাম সেই public class-এর নামের সাথে হুবহু মিলতে হবে।" },
      { q: "System.out.println()-এ System, out এবং println কী?", a: "System একটি final ক্লাস, out হলো PrintStream টাইপের static ফিল্ড, আর println() হলো PrintStream-এর মেথড।" },
      { q: "Garbage Collector-এর কাজ কী?", a: "Heap মেমোরিতে যেসব অবজেক্টের আর কোনো রেফারেন্স নেই, সেগুলো অটোমেটিক ডিলিট করে মেমোরি ফ্রি করা।" },
      { q: "float f = 3.14; লিখলে এরর দেয় কেন?", a: "Java-তে যেকোনো দশমিক সংখ্যা ডিফল্টভাবে double; তাই float লিখতে 3.14f দিতে হয়।" }
    ]
  },

  "l_2": {
    id: "l_2",
    code: "CSE-3111",
    phase: "Mid",
    title: "L-2 — Class, Object, Reference & Stack vs Heap Memory",
    animKey: "stack_heap",
    slides: [
      {
        title: "Class (Blueprint) vs Object (Real Instance)",
        bullets: [
          "Class হলো নকশা (Blueprint) — এটি নিজে Heap-এ কোনো অবজেক্ট মেমোরি নেয় না।",
          "Object হলো সেই নকশা থেকে new কিওয়ার্ড দিয়ে তৈরি বাস্তব ইনস্ট্যান্স।",
          "প্রতিটি অবজেক্টের নিজস্ব State (fields) ও Behavior (methods) থাকে।"
        ],
        code: "class Car {\n    String model;   // State\n    void drive() { System.out.println(model + \" running\"); }\n}",
        narration: "In Lecture 2, we explore Classes, Objects, and how Java manages memory between the Stack and the Heap. A Class is simply a blueprint that defines fields and methods. No object memory is allocated until you use the new keyword to create an actual instance, called an Object."
      },
      {
        title: "What Happens on: Student s1 = new Student();",
        bullets: [
          "Step 1: Stack ফ্রেমে s1 নামে একটি রেফারেন্স ভ্যারিয়েবল তৈরি হয়।",
          "Step 2: new Student() Heap মেমোরিতে নতুন অবজেক্ট বরাদ্দ করে ও ডিফল্ট ভ্যালু দেয় (int=0, String=null)।",
          "Step 3: = অপারেটর Heap অবজেক্টের মেমোরি অ্যাড্রেস s1-এর ভেতরে স্টোর করে।"
        ],
        code: "Student s1 = new Student();\ns1.name = \"Hussain\";\ns1.id = 66;",
        narration: "When Java executes Student s1 equals new Student, three exact steps occur. First, the reference variable s1 is created inside the current method's Stack frame. Second, the new keyword allocates space on the Heap and initializes fields to default values like zero or null. Third, the assignment stores the Heap memory address inside s1."
      },
      {
        title: "Reference Aliasing (Two References, One Object)",
        bullets: [
          "Student s2 = s1; লিখলে নতুন অবজেক্ট তৈরি হয় না — শুধু অ্যাড্রেস কপি হয়!",
          "s1 এবং s2 দুজনেই Heap-এর একই অবজেক্টের দিকে পয়েন্ট করে।",
          "তাই s2.id = 99; করলে s1.id-ও 99 হয়ে যাবে!"
        ],
        code: "Student s1 = new Student(); s1.id = 10;\nStudent s2 = s1;   // Aliasing!\ns2.id = 99;\nSystem.out.println(s1.id); // Output: 99",
        narration: "Reference aliasing is one of the most tested concepts in OOP midterms. When you write Student s2 equals s1, Java does not clone the object. It copies the memory address. Both s1 and s2 now point to the exact same object in the Heap, so modifying a field through s2 immediately changes what s1 sees."
      },
      {
        title: "Default Values: Instance vs Local Variables",
        bullets: [
          "Instance Variable (Heap-এ থাকে): অটোমেটিক ডিফল্ট পায় — int=0, double=0.0, boolean=false, Object=null।",
          "Local Variable (Stack-এ থাকে): কোনো ডিফল্ট ভ্যালু পায় না — ব্যবহার করার আগে initialize না করলে Compile Error!"
        ],
        code: "class Demo {\n    int x; // Default = 0 (Heap)\n    void test() {\n        int y; // Local (Stack) - no default!\n        // System.out.println(y); // Compile Error!\n    }\n}",
        narration: "Always distinguish between instance variables and local variables. Instance variables live inside Heap objects and receive automatic default values such as zero, false, or null. Local variables live on the Stack and receive no default value at all; reading an uninitialized local variable causes an immediate compile-time error."
      },
      {
        title: "NullPointerException & Garbage Collection",
        bullets: [
          "s1 = null; করলে s1 আর কোনো অবজেক্টে পয়েন্ট করে না।",
          "null রেফারেন্স দিয়ে মেথড কল করলে (s1.display()) NullPointerException ঘটে।",
          "যখন Heap-এর কোনো অবজেক্টে আর কোনো রেফারেন্স থাকে না, Garbage Collector সেটা ফ্রি করে দেয়।"
        ],
        code: "Student s1 = new Student();\ns1 = null; // Heap object is now eligible for GC\n// s1.id = 5; -> Throws NullPointerException!",
        narration: "If you assign null to a reference variable, the connection to the Heap object is cut. Calling any field or method on a null reference throws a NullPointerException at runtime. Once no live reference points to a Heap object, it becomes unreachable and eligible for automatic Garbage Collection."
      },
      {
        title: "Pass-by-Value in Java (Primitives vs References)",
        bullets: [
          "Java সবসময় Pass-by-Value! প্রিমিটিভ পাঠালে মানের কপি যায়, তাই মূল ভ্যারিয়েবল বদলায় না।",
          "অবজেক্ট রেফারেন্স পাঠালে অ্যাড্রেসের কপি যায় — তাই মেথডের ভেতর অবজেক্টের ফিল্ড বদলালে বাইরেও বদলে যায়, কিন্তু রেফারেন্স রি-অ্যাসাইন করলে বাইরে বদলায় না!"
        ],
        code: "void change(Student s) {\n    s.id = 50;          // Affects caller's object!\n    s = new Student();  // Only changes local copy\n}",
        narration: "Java is strictly pass-by-value for everything. For primitives, the number itself is copied. For objects, the reference address is copied. That means a method can mutate fields inside the caller's object using that copied address, but reassigning the parameter to a brand new object never affects the caller's original reference."
      }
    ],
    flashcards: [
      { q: "Output কী হবে?\nBox b1 = new Box(5); Box b2 = b1; b2.w = 20; System.out.println(b1.w);", a: "20 — কারণ b1 ও b2 দুজনেই Heap-এর একই অবজেক্টে পয়েন্ট করছে (Reference Aliasing)।" },
      { q: "Instance variable এবং Local variable কোথায় স্টোর হয়?", a: "Instance variable স্টোর হয় Heap-এ (ডিফল্ট ভ্যালু পায়), আর Local variable স্টোর হয় Stack-এ (ডিফল্ট ভ্যালু পায় না)।" },
      { q: "Java কি Pass-by-Reference সাপোর্ট করে?", a: "না! Java সবসময় Pass-by-Value। অবজেক্টের ক্ষেত্রে রেফারেন্স অ্যাড্রেসের ভ্যালু কপি হয়ে যায়।" },
      { q: "একটি অবজেক্ট কখন Garbage Collection-এর জন্য যোগ্য (eligible) হয়?", a: "যখন Heap-এর সেই অবজেক্টের দিকে কোনো লাইভ রেফারেন্স পয়েন্ট করা না থাকে (যেমন: ref = null বা রেফারেন্স আউট-অব-স্কোপ হলে)।" },
      { q: "boolean এবং String instance variable-এর ডিফল্ট ভ্যালু কী?", a: "boolean = false, String (বা যেকোনো Object reference) = null।" },
      { q: "Anonymous Object কী? উদাহরণ দাও।", a: "যেই অবজেক্টের কোনো রেফারেন্স ভ্যারিয়েবল নেই, যেমন: new Student().display(); — একবার ব্যবহারের জন্য কাজের।" }
    ],
    quiz: [
      { q: "new কিওয়ার্ড দিয়ে তৈরি অবজেক্ট কোথায় স্টোর হয়?", opts: ["Stack", "Heap", "PC Register", "CPU Cache"], ans: 1, exp: "সব Java অবজেক্ট রানটাইমে Heap মেমোরিতে তৈরি হয়।" },
      { q: "Local variable initialize না করে প্রিন্ট করলে কী হয়?", opts: ["0 প্রিন্ট হয়", "null প্রিন্ট হয়", "Compile-time Error", "Runtime Exception"], ans: 2, exp: "Local variable কোনো ডিফল্ট ভ্যালু পায় না, তাই কম্পাইল এরর দেয়।" },
      { q: "A x = new A(); A y = x; এখানে Heap-এ মোট কয়টি অবজেক্ট তৈরি হয়েছে?", opts: ["0টি", "1টি", "2টি", "3টি"], ans: 1, exp: "new একবারই কল হয়েছে, তাই Heap-এ অবজেক্ট মাত্র ১টি; x ও y দুটো রেফারেন্স।" },
      { q: "কোনো null রেফারেন্সে মেথড কল করলে কী ঘটে?", opts: ["Compile Error", "NullPointerException", "ClassCastException", "কিছুই হয় না"], ans: 1, exp: "null রেফারেন্স ডিরেফারেন্স করলে রানটাইমে NullPointerException থ্রো হয়।" },
      { q: "Java-তে মেথড আর্গুমেন্ট কীভাবে পাস হয়?", opts: ["Pass-by-Reference", "Always Pass-by-Value", "Primitives by value, Objects by ref", "Pointer passing"], ans: 1, exp: "Java সবসময় Pass-by-Value (অবজেক্টের ক্ষেত্রে রেফারেন্স ভ্যালু কপি হয়)।" },
      { q: "একটি ক্লাসের int instance variable-এর ডিফল্ট ভ্যালু কত?", opts: ["null", "1", "0", "Garbage value"], ans: 2, exp: "Heap অবজেক্টের int ফিল্ডের ডিফল্ট ভ্যালু 0।" },
      { q: "মেথড কল ফ্রেম ও লোকাল ভ্যারিয়েবল কোথায় থাকে?", opts: ["Heap", "Stack", "Method Area", "Disk"], ans: 1, exp: "প্রতিটি থ্রেডের Stack-এ মেথড কল ফ্রেম ও লোকাল ভ্যারিয়েবল স্টোর হয়।" },
      { q: "Student s1 = new Student(); Student s2 = new Student(); System.out.println(s1 == s2); আউটপুট কী?", opts: ["true", "false", "Compile Error", "null"], ans: 1, exp: "== রেফারেন্স অ্যাড্রেস তুলনা করে; দুটি আলাদা Heap অবজেক্টের অ্যাড্রেস ভিন্ন, তাই false।" },
      { q: "Garbage Collector মূলত কোন মেমোরি ক্লিন করে?", opts: ["Stack", "Heap", "Registers", "ROM"], ans: 1, exp: "Garbage Collector Heap-এর অব্যবহৃত অবজেক্ট ক্লিন করে।" },
      { q: "new Car().start(); — একে কী ধরনের অবজেক্ট বলে?", opts: ["Static Object", "Anonymous Object", "Final Object", "Abstract Object"], ans: 1, exp: "রেফারেন্স ভ্যারিয়েবল ছাড়া সরাসরি তৈরি অবজেক্টকে Anonymous Object বলে।" }
    ],
    shortQuestions: [
      { q: "Stack এবং Heap মেমোরির ৪টি পার্থক্য লেখো।", a: "Stack: মেথড ফ্রেম/লোকাল ভ্যারিয়েবল, LIFO, থ্রেড-স্পেসিফিক, দ্রুত। Heap: অবজেক্ট/instance variable, শেয়ার্ড, Garbage Collector দ্বারা পরিচালিত।" },
      { q: "Reference Aliasing কী? ছোট কোডসহ আউটপুট দেখাও।", a: "দুটি রেফারেন্স একই Heap অবজেক্টে পয়েন্ট করলে তাকে Aliasing বলে (যেমন s2 = s1; s2.x = 5 হলে s1.x-ও 5 হয়)।" },
      { q: "== এবং .equals()-এর পার্থক্য কী?", a: "== মেমোরি অ্যাড্রেস তুলনা করে; .equals() অবজেক্টের ভেতরের কনটেন্ট/ভ্যালু তুলনা করে (যদি ওভাররাইড করা থাকে)।" }
    ],
    mindMap: {
      root: "L-2: Class, Object & Memory",
      branches: [
        { name: "Class vs Object", children: ["Class = Blueprint", "Object = Heap Instance", "new allocates memory"] },
        { name: "Stack Memory", children: ["Method Frames", "Local Variables (No default)", "Object References"] },
        { name: "Heap Memory", children: ["Actual Objects", "Instance Vars (Auto default)", "Garbage Collector"] },
        { name: "Reference Traps", children: ["Aliasing (s2 = s1)", "NullPointerException", "Pass-by-Value"] }
      ]
    },
    faq: [
      { q: "s1 == s2 আর s1.equals(s2) কি একই?", a: "না। == অ্যাড্রেস চেক করে, আর String-এর মতো ক্লাসে .equals() ভেতরের টেক্সট চেক করে।" },
      { q: "System.gc() কল করলে কি সাথে সাথে মেমোরি ফ্রি হয়?", a: "না, এটি JVM-কে শুধু অনুরোধ (request) করে; গ্যারান্টি দেয় না।" },
      { q: "StackOverflowError কখন হয়?", a: "অসীম রিকার্সন (infinite recursion) চললে Stack মেমোরি পূর্ণ হয়ে StackOverflowError হয়।" },
      { q: "OutOfMemoryError কখন হয়?", a: "Heap মেমোরি পূর্ণ হয়ে নতুন অবজেক্ট তৈরির জায়গা না থাকলে OutOfMemoryError হয়।" },
      { q: "অবজেক্ট রেফারেন্সের সাইজ কী নির্দিষ্ট?", a: "এটা 32-bit বা 64-bit JVM-এর ওপর নির্ভর করে (সাধারণত 4 বা 8 bytes)।" }
    ]
  },

  "l_3": {
    id: "l_3",
    code: "CSE-3111",
    phase: "Mid",
    title: "L-3 — Encapsulation, Access Modifiers & Constructors",
    animKey: "encapsulation_shield",
    slides: [
      {
        title: "Encapsulation = Data Hiding + Controlled Access",
        bullets: [
          "ডাটা (fields) এবং মেথডকে একই ক্লাসে বেঁধে রাখা ও সরাসরি অ্যাক্সেস আটকানোই Encapsulation।",
          "নিয়ম: ফিল্ডগুলো রাখবে private, আর অ্যাক্সেস দেবে public Getter ও Setter মেথড দিয়ে।",
          "সুবিধা: Setter-এর ভেতরে Validation বসানো যায় (যেমন: নেগেটিভ ব্যালেন্স বা ভুল বয়স ঠেকানো)।"
        ],
        code: "class Account {\n    private double balance;\n    public void setBalance(double b) {\n        if (b >= 0) this.balance = b;\n    }\n    public double getBalance() { return balance; }\n}",
        narration: "Lecture 3 covers Encapsulation, Access Modifiers, and Constructors. Encapsulation bundles data and methods inside a class while hiding internal fields using the private keyword. Outside code interacts only through public getters and setters, letting you enforce validation rules like rejecting negative bank balances."
      },
      {
        title: "Java 4 Access Modifiers Table",
        bullets: [
          "private: শুধু নিজের ক্লাসের ভেতরেই অ্যাক্সেসযোগ্য।",
          "default (কোনো কিওয়ার্ড নেই): একই প্যাকেজের সব ক্লাস থেকে অ্যাক্সেসযোগ্য।",
          "protected: একই প্যাকেজ + ভিন্ন প্যাকেজের Subclass থেকে অ্যাক্সেসযোগ্য।",
          "public: প্রজেক্টের যেকোনো জায়গা থেকে অ্যাক্সেসযোগ্য।"
        ],
        code: "// Visibility order (strictest -> widest):\n// private < default < protected < public",
        narration: "Java provides four access levels ordered from strictest to widest: private, package-private default, protected, and public. Private restricts access strictly to the same class. Default opens access to the same package. Protected adds subclasses in other packages, and public allows access from everywhere."
      },
      {
        title: "Constructors & The Default Constructor Rule",
        bullets: [
          "Constructor-এর নাম ক্লাসের নামের সাথে হুবহু মিলতে হয় এবং এর কোনো Return Type (এমনকি void-ও) থাকে না।",
          "তুমি কোনো কনস্ট্রাক্টর না লিখলে কম্পাইলার অটোমেটিক একটা no-arg Default Constructor দেয়।",
          "সতর্কতা: তুমি যদি ১টা Parameterized Constructor লেখো, কম্পাইলার আর Default Constructor দেবে না!"
        ],
        code: "class Student {\n    String name;\n    Student(String name) { this.name = name; }\n}\n// Student s = new Student(); -> COMPILE ERROR!",
        narration: "A constructor initializes new objects. It must share the exact class name and have no return type, not even void. Here is a classic exam trap: Java generates a default no-argument constructor only if you write zero constructors yourself. The moment you define any parameterized constructor, the automatic default constructor disappears."
      },
      {
        title: "Constructor Overloading & this() Chaining",
        bullets: [
          "একই ক্লাসে ভিন্ন প্যারামিটার লিস্ট দিয়ে একাধিক Constructor বানানোকে Constructor Overloading বলে।",
          "this.x দিয়ে instance variable ও local parameter-এর কনফ্লিক্ট (shadowing) দূর হয়।",
          "this(...) দিয়ে একই ক্লাসের অন্য কনস্ট্রাক্টর কল করা যায় — অবশ্যই ১ম লাইনে লিখতে হবে!"
        ],
        code: "class Box {\n    int w, h;\n    Box() { this(1, 1); }           // Calls Box(int, int)\n    Box(int w, int h) { this.w = w; this.h = h; }\n}",
        narration: "Constructor overloading lets you create objects in multiple ways. To avoid duplicating initialization logic, use this with parentheses as the very first statement of one constructor to chain into another constructor in the same class. And use this dot field to distinguish instance variables from parameters with the same name."
      },
      {
        title: "Copy Constructor in Java",
        bullets: [
          "C++-এর মতো Java-তে অটোমেটিক Copy Constructor নেই — দরকার হলে নিজে লিখতে হয়।",
          "একই ক্লাসের অন্য অবজেক্ট প্যারামিটার হিসেবে নিয়ে ফিল্ডগুলো কপি করা হয় (Deep Copy করা সহজ)।"
        ],
        code: "class Point {\n    int x, y;\n    Point(int x, int y) { this.x = x; this.y = y; }\n    Point(Point other) { this.x = other.x; this.y = other.y; }\n}",
        narration: "Unlike C plus plus, Java does not generate a built-in copy constructor. When you want an independent clone of an object instead of reference aliasing, you write a constructor that accepts another object of the same class and copies its fields cleanly."
      }
    ],
    flashcards: [
      { q: "যদি ক্লাসে void Student() { ... } লিখি, এটা কি Constructor হবে?", a: "না! void থাকায় এটা একটা সাধারণ মেথড হয়ে যাবে, Constructor নয়।" },
      { q: "কোনো ক্লাসে শুধু Student(int id) কনস্ট্রাক্টর লিখলে new Student() কল করলে কী হবে?", a: "Compile Error! কারণ Parameterized Constructor লিখলে কম্পাইলার আর ডিফল্ট no-arg constructor তৈরি করে না।" },
      { q: "this() কনস্ট্রাক্টরের কোন লাইনে লিখতে হয়?", a: "অবশ্যই প্রথম (first) লাইনে! অন্যথায় Compile Error হবে।" },
      { q: "protected এবং default (package-private)-এর পার্থক্য কী?", a: "দুটোই একই প্যাকেজে অ্যাক্সেস দেয়, কিন্তু protected অতিরিক্তভাবে ভিন্ন প্যাকেজের subclass-কেও অ্যাক্সেস দেয়।" },
      { q: "Shadowing কী এবং this কীভাবে সমাধান করে?", a: "প্যারামিটার আর instance variable-এর নাম এক হলে লোকাল ভ্যারিয়েবল instance-কে ঢেকে দেয়। this.name = name; দিয়ে instance-কে আলাদা করা হয়।" },
      { q: "Encapsulation-এর ২টি প্রধান সুবিধা কী?", a: "1) Data Hiding ও Validation (ভুল ডেটা আটকানো), 2) Read-only (শুধু getter) বা Write-only (শুধু setter) ক্লাস বানানো যায়।" }
    ],
    quiz: [
      { q: "Constructor-এর রিটার্ন টাইপ কী?", opts: ["void", "int", "Class Type", "কোনো Return Type নেই"], ans: 3, exp: "Constructor-এর কোনো return type থাকে না (এমনকি void-ও নয়)।" },
      { q: "সবচেয়ে বেশি সীমাবদ্ধ (strictest) Access Modifier কোনটি?", opts: ["public", "protected", "default", "private"], ans: 3, exp: "private শুধু নিজের ক্লাসের ভেতরেই অ্যাক্সেসযোগ্য।" },
      { q: "ক্লাসে A(int x) কনস্ট্রাক্টর আছে কিন্তু A() নেই। new A() লিখলে কী হবে?", opts: ["x=0 হবে", "Compile Error", "Runtime Exception", "null রিটার্ন হবে"], ans: 1, exp: "যেকোনো কাস্টম কনস্ট্রাক্টর থাকলে কম্পাইলার ডিফল্ট no-arg কনস্ট্রাক্টর দেয় না।" },
      { q: "Constructor Chaining-এ this() কোথায় লিখতে হয়?", opts: ["যেকোনো লাইনে", "শেষ লাইনে", "প্রথম লাইনে", "মেথডের বাইরে"], ans: 2, exp: "this() অবশ্যই কনস্ট্রাক্টরের প্রথম স্টেটমেন্ট হতে হবে।" },
      { q: "ভিন্ন প্যাকেজের Subclass থেকে অ্যাক্সেস পেতে কোন Modifier দরকার?", opts: ["private", "default", "protected", "static"], ans: 2, exp: "protected একই প্যাকেজ ও ভিন্ন প্যাকেজের subclass-কে অ্যাক্সেস দেয়।" },
      { q: "Encapsulation বাস্তবায়ন করতে ফিল্ডগুলো সাধারণত কী করা হয়?", opts: ["public", "private", "static", "abstract"], ans: 1, exp: "ডাটা হাইডিং-এর জন্য ফিল্ড private এবং getter/setter public রাখা হয়।" },
      { q: "Read-only ক্লাস বানাতে কী করতে হবে?", opts: ["শুধু public setter", "শুধু public getter (no setter)", "সব public", "সব final"], ans: 1, exp: "শুধু getter রাখলে বাইরে থেকে ডেটা পড়া যাবে কিন্তু পরিবর্তন করা যাবে না।" },
      { q: "কনস্ট্রাক্টর কখন কল হয়?", opts: ["ক্লাস লোড হলে", "new দিয়ে অবজেক্ট তৈরি হলে", "মেথড কল হলে", "GC চললে"], ans: 1, exp: "নতুন অবজেক্ট ইনস্ট্যানশিয়েট করার সময় কনস্ট্রাক্টর অটোমেটিক কল হয়।" },
      { q: "একটি ক্লাসে কি একাধিক কনস্ট্রাক্টর থাকতে পারে?", opts: ["না", "হ্যাঁ, ভিন্ন প্যারামিটারসহ (Overloading)", "সর্বোচ্চ ২টি", "শুধু abstract ক্লাসে"], ans: 1, exp: "প্যারামিটার লিস্ট ভিন্ন হলে যত খুশি কনস্ট্রাক্টর ওভারলোড করা যায়।" },
      { q: "this কিওয়ার্ড কী নির্দেশ করে?", opts: ["Parent class", "Current object instance", "Static method", "Main class"], ans: 1, exp: "this বর্তমান অবজেক্ট ইনস্ট্যান্সকে রেফার করে।" }
    ],
    shortQuestions: [
      { q: "Java-র ৪টি Access Modifier-এর ভিজিবিলিটি টেবিল লেখো।", a: "private (Same class), default (Same package), protected (Same package + Subclass outside), public (Everywhere)।" },
      { q: "Constructor ও সাধারণ Method-এর ৪টি পার্থক্য লেখো।", a: "Constructor: নাম ক্লাসের সমান, রিটার্ন টাইপ নেই, অবজেক্ট তৈরিতে অটো কল হয়, ইনহেরিট হয় না।" },
      { q: "Encapsulation কেন OOP-র মূল স্তম্ভ?", a: "এটি অবজেক্টের অভ্যন্তরীণ স্টেট সুরক্ষিত রাখে, ভ্যালিডেশন নিশ্চিত করে এবং কোড মেইনটেইন করা সহজ করে।" }
    ],
    mindMap: {
      root: "L-3: Encapsulation & Constructors",
      branches: [
        { name: "Encapsulation", children: ["private Fields", "public Getters/Setters", "Validation Logic"] },
        { name: "Access Modifiers", children: ["private", "default (package)", "protected", "public"] },
        { name: "Constructors", children: ["No Return Type", "Default Rule Trap", "Overloading", "Copy Constructor"] },
        { name: "this Keyword", children: ["Resolve Shadowing", "this() Chaining (Line 1)"] }
      ]
    },
    faq: [
      { q: "Constructor কি private হতে পারে?", a: "হ্যাঁ! Singleton Design Pattern-এ বাইরে থেকে অবজেক্ট তৈরি আটকাতে private constructor ব্যবহার করা হয়।" },
      { q: "Constructor কি static হতে পারে?", a: "না! Constructor অবজেক্ট ইনিশিয়ালাইজ করে, আর static ক্লাস-লেভেল — তাই static constructor অবৈধ।" },
      { q: "কিভাবে একটি Immutable ক্লাস বানানো যায়?", a: "ক্লাস ও ফিল্ড final, ফিল্ড private, কোনো setter থাকবে না, শুধু getter থাকবে।" },
      { q: "this() আর super() কি একসাথে একই কনস্ট্রাক্টরে লেখা যায়?", a: "না, কারণ দুটোকেই প্রথম লাইনে থাকতে হয়!" },
      { q: "Getter/Setter না দিয়ে সরাসরি public ফিল্ড রাখলে সমস্যা কী?", a: "বাইরের কোড ইচ্ছামতো অবৈধ ডেটা (যেমন বয়স -50) বসিয়ে অবজেক্টের স্টেট নষ্ট করে ফেলতে পারে।" }
    ]
  },

  "l_4": {
    id: "l_4",
    code: "CSE-3111",
    phase: "Mid",
    title: "L-4 — static, final, Constants & Initialization Blocks",
    animKey: "static_memory",
    slides: [
      {
        title: "static Variable: Shared Class-Level Memory",
        bullets: [
          "Instance variable প্রতিটি অবজেক্টের জন্য Heap-এ আলাদা কপি তৈরি করে।",
          "static variable ক্লাসের জন্য Method Area-তে মাত্র একবার তৈরি হয় — সব অবজেক্ট এটি শেয়ার করে!",
          "ব্যবহার: মোট কয়টি অবজেক্ট তৈরি হয়েছে তা গোনা (counter) বা কমন ইউনিভার্সিটি নাম।"
        ],
        code: "class Student {\n    static String uni = \"Leading University\";\n    static int count = 0;\n    Student() { count++; }\n}\n// 3 objects -> Student.count == 3",
        narration: "Lecture 4 focuses on static and final, two modifiers that frequently appear in output-tracing exams. Unlike instance variables that exist separately inside every Heap object, a static variable lives once in the Method Area and is shared by every instance of the class, making it ideal for object counters and shared constants."
      },
      {
        title: "static Method Rules & Restrictions",
        bullets: [
          "static মেথড ক্লাসের নাম দিয়ে সরাসরি কল করা যায় (যেমন: Math.sqrt(16))।",
          "কঠোর নিয়ম: static মেথডের ভেতর থেকে non-static ফিল্ড বা মেথড সরাসরি কল করা যায় না!",
          "static মেথডে this বা super কিওয়ার্ড ব্যবহার করা যায় না।"
        ],
        code: "class Test {\n    int x = 10;\n    static void show() {\n        // System.out.println(x); // COMPILE ERROR!\n        System.out.println(new Test().x); // OK\n    }\n}",
        narration: "A static method belongs to the class itself rather than any object, so you call it using the class name. Because no object exists during a static call, a static method cannot directly access non-static fields, cannot call non-static methods without an object reference, and can never use this or super."
      },
      {
        title: "static Block vs Instance Initializer Block",
        bullets: [
          "static { ... } ব্লক ক্লাস লোড হওয়ার সময় মাত্র একবার চলে — এমনকি main()-এরও আগে!",
          "এক্সিকিউশন অর্ডার: 1) static block -> 2) main() -> 3) instance block -> 4) Constructor।"
        ],
        code: "class Order {\n    static { System.out.print(\"1-Static \"); }\n    { System.out.print(\"2-Init \"); }\n    Order() { System.out.print(\"3-Cons\"); }\n}\n// new Order() prints: 1-Static 2-Init 3-Cons",
        narration: "Watch the exact execution order carefully for tracing questions. A static initializer block runs once when the class is first loaded, even before main executes. Whenever you create an object, instance initializer blocks run first, immediately followed by the constructor body."
      },
      {
        title: "The 3 Uses of final Keyword",
        bullets: [
          "1. final variable: মান একবার সেট হলে আর বদলানো যায় না (Constant)।",
          "2. final method: সাবক্লাস এই মেথডকে Override করতে পারবে না।",
          "3. final class: এই ক্লাসকে কেউ extends (Inherit) করতে পারবে না (যেমন: String, Math)।"
        ],
        code: "final double PI = 3.14159; // Constant\n// PI = 3.14; -> COMPILE ERROR!\nfinal class Utility { }    // Cannot be extended",
        narration: "The final keyword has three distinct meanings depending on where you place it. A final variable becomes a constant whose value cannot be reassigned. A final method prevents subclasses from overriding it. And a final class, such as Java's String class, cannot be extended at all."
      },
      {
        title: "Blank final & final Reference Trap",
        bullets: [
          "Blank final variable (ডিক্লেয়ারের সময় মান না দেওয়া) অবশ্যই Constructor-এ ইনিশিয়ালাইজ করতে হবে।",
          "final অবজেক্ট রেফারেন্স (final List<String> a) নতুন অবজেক্টে পয়েন্ট করতে পারে না, কিন্তু ভেতরের কনটেন্ট বদলানো যায়!"
        ],
        code: "final int[] arr = {1, 2, 3};\narr[0] = 99;           // ALLOWED! Object mutated\n// arr = new int[5];   // COMPILE ERROR! Reference is final",
        narration: "Do not fall for the final reference trap. Declaring an array or object reference as final locks the reference pointer so it cannot point to a different object. However, the data inside that object or array can still be modified freely."
      }
    ],
    flashcards: [
      { q: "Output কী হবে?\nstatic { System.out.print(\"A\"); } public static void main(String[] a){ System.out.print(\"B\"); }", a: "AB — কারণ static block ক্লাস লোডের সময় main()-এর আগে এক্সিকিউট হয়।" },
      { q: "final variable, final method এবং final class-এর কাজ কী?", a: "final variable = মান বদলানো যাবে না; final method = override করা যাবে না; final class = inherit (extends) করা যাবে না।" },
      { q: "final int[] a = {1, 2}; a[0] = 9; — এটা কি বৈধ?", a: "হ্যাঁ! final শুধু রেফারেন্স a-কে লক করে; অ্যারের ভেতরের এলিমেন্ট বদলানো যায়।" },
      { q: "Blank final instance variable কোথায় ইনিশিয়ালাইজ করতে হয়?", a: "অবশ্যই প্রতিটি Constructor-এ (অথবা instance initializer block-এ)।" },
      { q: "static মেথডের ভেতরে this ব্যবহার করলে কী হয়?", a: "Compile-time Error! কারণ static মেথড কোনো অবজেক্টের সাথে যুক্ত নয়।" },
      { q: "Math ক্লাসের মেথডগুলো (Math.pow, Math.abs) কেন static?", a: "যাতে অবজেক্ট না বানিয়েই সরাসরি ক্লাস নাম দিয়ে দ্রুত ইউটিলিটি ফাংশন কল করা যায়।" }
    ],
    quiz: [
      { q: "static ভ্যারিয়েবল মেমোরির কোথায় স্টোর হয়?", opts: ["Stack", "Method Area (Metaspace)", "PC Register", "Local Frame"], ans: 1, exp: "static ভ্যারিয়েবল ক্লাস-লেভেল ডেটা হিসেবে Method Area-তে একবারই স্টোর হয়।" },
      { q: "নিচের কোন ক্লাসটি Java-তে final?", opts: ["Object", "String", "Exception", "ArrayList"], ans: 1, exp: "String একটি final ক্লাস, তাই এটিকে extends করা যায় না।" },
      { q: "static ব্লক কখন এক্সিকিউট হয়?", opts: ["অবজেক্ট তৈরির পর", "main() শেষ হলে", "ক্লাস লোডের সময় (main()-এর আগে)", "প্রতিবার মেথড কল হলে"], ans: 2, exp: "ক্লাস প্রথমবার লোড হলেই static block মাত্র একবার চলে।" },
      { q: "final method-কে সাবক্লাসে কী করা যায় না?", opts: ["Call", "Overload", "Override", "Inherit"], ans: 2, exp: "final মেথড ইনহেরিট ও ওভারলোড করা যায়, কিন্তু Override করা যায় না।" },
      { q: "static মেথড থেকে সরাসরি কোনটি অ্যাক্সেস করা যায়?", opts: ["Non-static field", "this keyword", "অন্য static field ও static method", "super keyword"], ans: 2, exp: "static কনটেক্সট থেকে সরাসরি শুধু static মেম্বারই অ্যাক্সেস করা যায়।" },
      { q: "final int x = 5; x = 10; — কী ঘটবে?", opts: ["x=10 হবে", "Compile Error", "Runtime Error", "x=5 থাকবে"], ans: 1, exp: "final ভ্যারিয়েবল রি-অ্যাসাইন করলে কম্পাইল এরর হয়।" },
      { q: "৩টি অবজেক্ট বানালে ক্লাসের static counter (Constructor-এ count++) এর মান কত হবে?", opts: ["1", "2", "3", "0"], ans: 2, exp: "সব অবজেক্ট একই static count শেয়ার করে, তাই প্রতি অবজেক্টে বেড়ে 3 হবে।" },
      { q: "static final কনস্ট্যান্ট লেখার স্ট্যান্ডার্ড কনভেনশন কোনটি?", opts: ["maxSpeed", "MaxSpeed", "MAX_SPEED", "max_speed"], ans: 2, exp: "Java-তে constant সবসময় UPPER_SNAKE_CASE-এ লেখা হয়।" },
      { q: "final class-কে extends করলে কী হয়?", opts: ["Warning দেয়", "Compile Error", "Runtime Exception", "কাজ করে"], ans: 1, exp: "final ক্লাস ইনহেরিট করা যায় না, সরাসরি Compile Error দেয়।" },
      { q: "অবজেক্ট তৈরির সময় কোনটি আগে চলে: Instance Block নাকি Constructor?", opts: ["Constructor আগে", "Instance Block আগে", "দুটো একই সাথে", "র‍্যান্ডম"], ans: 1, exp: "Instance Initializer Block সবসময় Constructor বডির আগে চলে।" }
    ],
    shortQuestions: [
      { q: "static ভ্যারিয়েবল ও instance ভ্যারিয়েবলের ৩টি পার্থক্য লেখো।", a: "static: ক্লাস-লেভেল, ১ বার মেমোরি নেয়, সব অবজেক্ট শেয়ার করে। Instance: অবজেক্ট-লেভেল, প্রতিটি অবজেক্টের জন্য Heap-এ আলাদা কপি।" },
      { q: "final কিওয়ার্ডের ৩টি ব্যবহার উদাহরণসহ লেখো।", a: "1) final variable (constant), 2) final method (no override), 3) final class (no inheritance)।" },
      { q: "static মেথডের সীমাবদ্ধতা কী কী?", a: "সরাসরি non-static ফিল্ড/মেথড কল করতে পারে না এবং this বা super ব্যবহার করতে পারে না।" }
    ],
    mindMap: {
      root: "L-4: static & final",
      branches: [
        { name: "static Keyword", children: ["Shared Class Variable", "Class-level Method", "static Block (Runs 1st)", "No this/super"] },
        { name: "final Keyword", children: ["Variable = Constant", "Method = No Override", "Class = No Inheritance"] },
        { name: "Execution Order", children: ["1. static block", "2. main()", "3. instance block", "4. Constructor"] }
      ]
    },
    faq: [
      { q: "static মেথড কি Override করা যায়?", a: "না! সাবক্লাসে একই static মেথড লিখলে সেটা Method Hiding হয়, Runtime Polymorphism (Overriding) নয়।" },
      { q: "কেন public static final একসাথে লেখা হয়?", a: "গ্লোবাল কনস্ট্যান্ট (যেমন Math.PI) বানাতে — সবাই পড়তে পারবে (public), ১টাই কপি থাকবে (static), কেউ বদলাতে পারবে না (final)।" },
      { q: "Blank static final ভ্যারিয়েবল কোথায় ইনিশিয়ালাইজ করতে হয়?", a: "অবশ্যই static { ... } ব্লকের ভেতরে।" },
      { q: "একটি ক্লাস কি static হতে পারে?", a: "টপ-লেভেল ক্লাস static হতে পারে না, তবে একটি Nested (inner) ক্লাস static হতে পারে।" },
      { q: "final মেথড কি Overload করা যায়?", a: "হ্যাঁ! final শুধু Override আটকায়, Overload নয়।" }
    ]
  },

  "l_5": {
    id: "l_5",
    code: "CSE-3111",
    phase: "Mid",
    title: "L-5 — Inheritance, super & Runtime Polymorphism",
    animKey: "polymorphism_dispatch",
    slides: [
      {
        title: "Inheritance (IS-A Relationship) & extends",
        bullets: [
          "সাবক্লাস (Child) extends কিওয়ার্ড দিয়ে প্যারেন্ট ক্লাসের (Superclass) ফিল্ড ও মেথড পায়।",
          "Java সাপোর্ট করে: Single, Multilevel এবং Hierarchical Inheritance।",
          "Java ক্লাস দিয়ে Multiple Inheritance সাপোর্ট করে না (Diamond Problem এড়াতে)।"
        ],
        code: "class Animal { void eat() { System.out.println(\"Eating\"); } }\nclass Dog extends Animal { void bark() { System.out.println(\"Barking\"); } }",
        narration: "Lecture 5 covers Inheritance and Polymorphism, the heart of object-oriented design. Using extends, a child class inherits fields and methods from a parent class, modeling an IS-A relationship. Java supports single, multilevel, and hierarchical inheritance for classes, but forbids multiple class inheritance to avoid the famous Diamond Problem."
      },
      {
        title: "Constructor Chaining with super()",
        bullets: [
          "সাবক্লাসের অবজেক্ট বানালে আগে Parent-এর কনস্ট্রাক্টর চলে, তারপর Child-এর কনস্ট্রাক্টর!",
          "তুমি super() না লিখলে কম্পাইলার অটোমেটিক ১ম লাইনে super() বসিয়ে দেয়।",
          "প্যারেন্টের শুধু parameterized constructor থাকলে চাইল্ডে অবশ্যই super(args) লিখতে হবে।"
        ],
        code: "class Parent { Parent(int x) { System.out.println(\"P:\" + x); } }\nclass Child extends Parent {\n    Child() { super(10); System.out.println(\"C\"); }\n}",
        narration: "Whenever you construct a child object, Java must initialize the parent portion first. That is why every child constructor invokes super on its very first line, either explicitly or automatically. If the parent class lacks a no-argument constructor, you must explicitly call super with matching arguments."
      },
      {
        title: "Method Overriding (@Override) Rules",
        bullets: [
          "মেথডের নাম ও প্যারামিটার লিস্ট হুবহু এক হতে হবে।",
          "Access Modifier ছোট করা যাবে না (যেমন: প্যারেন্টে protected হলে চাইল্ডে protected বা public হতে হবে, private নয়)।",
          "private, static এবং final মেথড Override করা যায় না।"
        ],
        code: "class Shape { double area() { return 0; } }\nclass Square extends Shape {\n    int s = 4;\n    @Override double area() { return s * s; }\n}",
        narration: "Method overriding allows a subclass to provide a specialized implementation of a parent method. The method name and parameter list must match identically, and the subclass cannot narrow the access modifier. Always add the at-Override annotation so the compiler catches typos immediately."
      },
      {
        title: "Upcasting & Dynamic Method Dispatch (Runtime Polymorphism)",
        bullets: [
          "Upcasting: Parent ref = new Child(); — এটা সবসময় নিরাপদ ও অটোমেটিক।",
          "Dynamic Method Dispatch: কোন ওভাররাইডেড মেথড চলবে তা কম্পাইল টাইমে নয়, রানটাইমে আসল Object টাইপ দেখে ঠিক হয়!",
          "সতর্কতা: ভ্যারিয়েবল (fields) ও static মেথডের ক্ষেত্রে Polymorphism হয় না — সেগুলো Reference টাইপ দেখে ঠিক হয়!"
        ],
        code: "class A { int x = 10; void show() { System.out.println(\"A\"); } }\nclass B extends A { int x = 20; void show() { System.out.println(\"B\"); } }\nA obj = new B();\nobj.show();              // B (Runtime Object!)\nSystem.out.println(obj.x); // 10 (Compile-time Ref!)",
        narration: "This slide holds the single most popular OOP exam trick. When a parent reference points to a child object, instance method calls use dynamic method dispatch and run the child's overridden version at runtime. However, field access is NOT polymorphic — obj dot x resolves using the reference type A and prints ten, not twenty."
      },
      {
        title: "Downcasting & instanceof Safety Check",
        bullets: [
          "Downcasting (Child c = (Child) parentRef;) এক্সপ্লিসিট কাস্ট লাগে।",
          "ভুল টাইপে কাস্ট করলে রানটাইমে ClassCastException হয় — তাই আগে instanceof দিয়ে চেক করা ভালো।"
        ],
        code: "Animal a = new Dog();\nif (a instanceof Dog) {\n    Dog d = (Dog) a; // Safe Downcasting\n    d.bark();\n}",
        narration: "Going from a parent reference back to a child reference is called downcasting and requires an explicit cast. If the actual object on the Heap is not really that child type, Java throws a ClassCastException. Always guard downcasts with the instanceof operator."
      }
    ],
    flashcards: [
      { q: "Output কী হবে?\nclass A { int x=5; } class B extends A { int x=9; }\nA a = new B(); System.out.println(a.x);", a: "5 — কারণ Fields (ভ্যারিয়েবল) কখনো Override হয় না; Reference টাইপ A অনুযায়ী 5 প্রিন্ট হয়!" },
      { q: "Output কী হবে?\nclass A { void f(){print(\"A\");} } class B extends A { void f(){print(\"B\");} }\nA a = new B(); a.f();", a: "B — Dynamic Method Dispatch-এর কারণে রানটাইমে আসল অবজেক্ট B-এর মেথড কল হয়।" },
      { q: "সাবক্লাস অবজেক্ট বানালে আগে কোন কনস্ট্রাক্টর চলে?", a: "সবসময় আগে Parent (Superclass)-এর কনস্ট্রাক্টর চলে, তারপর Child (Subclass)-এর।" },
      { q: "কেন Java ক্লাস দিয়ে Multiple Inheritance দেয় না?", a: "Diamond Problem (দুটো প্যারেন্টে একই নামের মেথড থাকলে কোনটা নেবে সেই অস্পষ্টতা) এড়াতে।" },
      { q: "কোন ৩ ধরনের মেথড Override করা যায় না?", a: "private, static এবং final মেথড Override করা যায় না।" },
      { q: "ভুল Downcasting করলে কোন Exception হয়?", a: "ClassCastException (তাই আগে instanceof দিয়ে চেক করতে হয়)।" }
    ],
    quiz: [
      { q: "Inheritance কোন সম্পর্ক নির্দেশ করে?", opts: ["HAS-A", "IS-A", "USES-A", "PART-OF"], ans: 1, exp: "Inheritance একটি IS-A সম্পর্ক (যেমন: Dog IS-A Animal)।" },
      { q: "Java ক্লাসের ক্ষেত্রে কোন Inheritance সাপোর্ট করে না?", opts: ["Single", "Multilevel", "Hierarchical", "Multiple (Class)"], ans: 3, exp: "Diamond Problem-এর কারণে Java ক্লাসে Multiple Inheritance দেয় না।" },
      { q: "Runtime Polymorphism কীভাবে অর্জিত হয়?", opts: ["Method Overloading", "Method Overriding + Upcasting", "Constructor Overloading", "Static Methods"], ans: 1, exp: "Upcasting ও Method Overriding-এর মাধ্যমে Dynamic Method Dispatch ঘটে।" },
      { q: "Parent p = new Child(); — একে কী বলে?", opts: ["Downcasting", "Upcasting", "Type Promotion", "Boxing"], ans: 1, exp: "Child অবজেক্টকে Parent রেফারেন্সে রাখাকে Upcasting বলে।" },
      { q: "প্যারেন্ট মেথড protected হলে চাইল্ডে Override করার সময় কোনটি বৈধ?", opts: ["private", "default", "public বা protected", "শুধু private"], ans: 2, exp: "Override করার সময় visibility কমানো যায় না, সমান বা বাড়ানো যায়।" },
      { q: "ভুল Downcasting করলে রানটাইমে কী হয়?", opts: ["NullPointerException", "ClassCastException", "Compile Error", "ArithmeticException"], ans: 1, exp: "ভুল টাইপে কাস্ট করলে ClassCastException থ্রো হয়।" },
      { q: "Java-র সব ক্লাসের রুট সুপারক্লাস কোনটি?", opts: ["System", "Main", "Object", "Class"], ans: 2, exp: "java.lang.Object হলো Java-র প্রতিটি ক্লাসের মূল প্যারেন্ট।" },
      { q: "super() কনস্ট্রাক্টরের কোন লাইনে থাকতে হবে?", opts: ["যেকোনো লাইনে", "প্রথম লাইনে", "শেষ লাইনে", "প্যারেন্ট ক্লাসে"], ans: 1, exp: "super() অবশ্যই কনস্ট্রাক্টরের প্রথম স্টেটমেন্ট হতে হবে।" },
      { q: "নিচের কোনটি Override করা যায় না?", opts: ["public method", "protected method", "final method", "default method"], ans: 2, exp: "final, static ও private মেথড Override করা যায় না।" },
      { q: "instanceof অপারেটর কী রিটার্ন করে?", opts: ["int", "String", "boolean", "Object"], ans: 2, exp: "instanceof true অথবা false রিটার্ন করে।" }
    ],
    shortQuestions: [
      { q: "Compile-time Polymorphism এবং Runtime Polymorphism-এর পার্থক্য লেখো।", a: "Compile-time = Method Overloading (একই ক্লাস, ভিন্ন প্যারামিটার)। Runtime = Method Overriding + Upcasting (Dynamic Method Dispatch)।" },
      { q: "Diamond Problem কী এবং Java কীভাবে এটি সমাধান করে?", a: "দুই প্যারেন্টে একই মেথড থাকলে সাবক্লাস কোনটি ইনহেরিট করবে তা নিয়ে কনফ্লিক্ট হয়। Java ক্লাসে Multiple Inheritance বাদ দিয়ে Interface ব্যবহার করে।" },
      { q: "super কিওয়ার্ডের ৩টি ব্যবহার লেখো।", a: "1) super.field (প্যারেন্ট ফিল্ড), 2) super.method() (প্যারেন্ট মেথড), 3) super() (প্যারেন্ট কনস্ট্রাক্টর কল)।" }
    ],
    mindMap: {
      root: "L-5: Inheritance & Polymorphism",
      branches: [
        { name: "Inheritance Types", children: ["Single", "Multilevel", "Hierarchical", "No Multiple Class (Diamond)"] },
        { name: "super Keyword", children: ["super() Line 1", "super.method()", "super.field"] },
        { name: "Polymorphism", children: ["Overloading (Compile)", "Overriding (Runtime)", "Dynamic Method Dispatch"] },
        { name: "Casting", children: ["Upcasting (Safe)", "Downcasting + instanceof"] }
      ]
    },
    faq: [
      { q: "ক্লাসের Constructor কি ইনহেরিট হয়?", a: "না, Constructor ইনহেরিট হয় না; তবে super() দিয়ে প্যারেন্ট কনস্ট্রাক্টর কল করা হয়।" },
      { q: "Field কি Override হয়?", a: "না! সাবক্লাসে একই নামের ফিল্ড রাখলে Field Hiding হয়, Polymorphism হয় না।" },
      { q: "Covariant Return Type কী?", a: "Override করার সময় সাবক্লাস মেথড প্যারেন্টের রিটার্ন টাইপের সাবটাইপ রিটার্ন করতে পারে।" },
      { q: "Object ক্লাসের ২টি কমন মেথড বলো যা আমরা প্রায়ই Override করি।", a: "toString() এবং equals() (সাথে hashCode())।" },
      { q: "Upcasting-এ কি চাইল্ডের নিজস্ব এক্সট্রা মেথড কল করা যায়?", a: "না, সরাসরি যায় না — আগে চাইল্ডে Downcast করতে হয়।" }
    ]
  },

  "l_6": {
    id: "l_6",
    code: "CSE-3111",
    phase: "Mid",
    title: "L-6 — Abstract Class, Interface & Multiple Inheritance",
    animKey: "abstract_interface",
    slides: [
      {
        title: "Abstraction: Hiding Implementation, Showing What Matters",
        bullets: [
          "Abstraction মানে হলো ভেতরের জটিল কোড লুকিয়ে শুধু প্রয়োজনীয় ইন্টারফেস দেখানো।",
          "Java-তে Abstraction অর্জনের ২টি উপায়: 1) Abstract Class (0–100%), 2) Interface (100% Contract)।"
        ],
        code: "abstract class Vehicle {\n    abstract void start(); // No body!\n    void fuel() { System.out.println(\"Refueling\"); }\n}",
        narration: "Lecture 6 covers Abstraction using Abstract Classes and Interfaces. Abstraction hides complex implementation details and exposes only essential capabilities. In Java, you achieve abstraction either through abstract classes for shared base behavior or through interfaces for pure behavioral contracts."
      },
      {
        title: "Abstract Class Rules",
        bullets: [
          "Abstract class-এর সরাসরি অবজেক্ট বানানো যায় না (new Vehicle() -> Compile Error)।",
          "এতে abstract (বডি ছাড়া) এবং concrete (বডিসহ) — দুধরনের মেথডই থাকতে পারে।",
          "এতে Constructor ও instance variable থাকতে পারে (সাবক্লাস super() দিয়ে কল করে)।",
          "যে সাবক্লাস abstract ক্লাসকে extends করবে, তাকে সব abstract মেথড ইমপ্লিমেন্ট করতে হবে (অথবা নিজেকেও abstract ঘোষণা করতে হবে)।"
        ],
        code: "class Bike extends Vehicle {\n    @Override void start() { System.out.println(\"Kick start\"); }\n}\nVehicle v = new Bike(); // Upcasting OK!",
        narration: "You can never instantiate an abstract class directly with new, though you can use it as a reference type for upcasting. An abstract class can contain both abstract methods without bodies and normal concrete methods, plus constructors and instance fields."
      },
      {
        title: "Interface Rules & Multiple Inheritance",
        bullets: [
          "Interface-এর সব ফিল্ড ডিফল্টভাবে public static final (Constant)।",
          "সাধারণ মেথডগুলো ডিফল্টভাবে public abstract (তাই ইমপ্লিমেন্ট করার সময় অবশ্যই public লিখতে হবে!)।",
          "একটি ক্লাস একাধিক Interface ইমপ্লিমেন্ট করতে পারে: class SmartPhone implements Camera, GPS।"
        ],
        code: "interface Flyable { void fly(); }\ninterface Swimmable { void swim(); }\nclass Duck implements Flyable, Swimmable {\n    public void fly() { System.out.println(\"Fly\"); }\n    public void swim() { System.out.println(\"Swim\"); }\n}",
        narration: "Interfaces define pure contracts. Every field inside an interface is automatically public static final, and regular methods are automatically public abstract. Because a class can implement multiple interfaces simultaneously, interfaces cleanly solve Java's multiple inheritance limitation."
      },
      {
        title: "Java 8+ Interface Upgrade: default, static & Functional Interface",
        bullets: [
          "Java 8 থেকে Interface-এ default এবং static মেথড (বডিসহ) রাখা যায়।",
          "Functional Interface: যেই Interface-এ ঠিক ১টি abstract মেথড থাকে (যেমন: Runnable, Comparator) — এতে Lambda Expression ব্যবহার করা যায়।"
        ],
        code: "@FunctionalInterface\ninterface MathOp { int apply(int a, int b); }\nMathOp add = (a, b) -> a + b; // Lambda!",
        narration: "Since Java 8, interfaces gained default and static methods with bodies so libraries can evolve without breaking existing implementations. An interface with exactly one abstract method is called a Functional Interface and unlocks concise Lambda expressions."
      },
      {
        title: "Exam Comparison: Abstract Class vs Interface",
        bullets: [
          "Keyword: extends (Abstract) বনাম implements (Interface)।",
          "Constructor & State: Abstract Class-এ আছে; Interface-এ Constructor নেই (শুধু constant ফিল্ড)।",
          "Multiple Inheritance: Abstract Class-এ ১টাই extends করা যায়; Interface যত খুশি implements করা যায়।"
        ],
        code: "// Combining both:\nclass ElectricCar extends Vehicle implements Chargeable, Autopilot { ... }",
        narration: "For your midterm comparison table, remember three sharp differences: Abstract classes use extends, hold constructors and instance fields, and allow single inheritance only. Interfaces use implements, hold only public static final constants, and allow multiple inheritance."
      }
    ],
    flashcards: [
      { q: "Interface-এর মেথড ইমপ্লিমেন্ট করার সময় public না লিখলে কী হয়?", a: "Compile Error! কারণ Interface মেথড ডিফল্ট public, আর ওভাররাইড করার সময় visibility কমানো যায় না।" },
      { q: "Abstract Class-এ কি Constructor থাকতে পারে? (যদি অবজেক্ট বানানো না যায়!)", a: "হ্যাঁ! সাবক্লাসের অবজেক্ট তৈরির সময় super() দিয়ে প্যারেন্টের ফিল্ড ইনিশিয়ালাইজ করতে Abstract Class-এর কনস্ট্রাক্টর চলে।" },
      { q: "Interface-এ int x = 10; লিখলে এর আসল মডিফায়ার কী হয়?", a: "public static final int x = 10;" },
      { q: "একটা Interface আরেকটা Interface-কে কীভাবে ইনহেরিট করে?", a: "extends কিওয়ার্ড দিয়ে (interface B extends A) — implements দিয়ে নয়!" },
      { q: "Functional Interface কী?", a: "যেই Interface-এ ঠিক ১টি abstract মেথড থাকে (যেমন Runnable) — Lambda Expression-এর ভিত্তি।" },
      { q: "Abstract Class-এ কি ০টি abstract মেথড থাকতে পারে?", a: "হ্যাঁ! শুধু সরাসরি অবজেক্ট তৈরি আটকাতে abstract class ঘোষণা করা যায়।" }
    ],
    quiz: [
      { q: "নিচের কোনটি Abstract Class সম্পর্কে সঠিক?", opts: ["সরাসরি অবজেক্ট বানানো যায়", "Constructor থাকতে পারে না", "Abstract ও Concrete দুধরনের মেথড থাকতে পারে", "implements দিয়ে ব্যবহার হয়"], ans: 2, exp: "Abstract Class-এ abstract ও normal দুধরনের মেথড এবং কনস্ট্রাক্টর থাকতে পারে।" },
      { q: "Interface-এর ভ্যারিয়েবল ডিফল্টভাবে কী হয়?", opts: ["private static", "public static final", "protected final", "default"], ans: 1, exp: "Interface-এর সব ফিল্ড অটোমেটিক public static final হয়।" },
      { q: "একটি Interface আরেকটি Interface-কে ইনহেরিট করতে কোন কিওয়ার্ড লাগে?", opts: ["implements", "extends", "inherits", "super"], ans: 1, exp: "Interface extends Interface, Class implements Interface।" },
      { q: "Functional Interface-এ কয়টি abstract মেথড থাকে?", opts: ["0টি", "ঠিক 1টি", "2টি", "যত খুশি"], ans: 1, exp: "Functional Interface-এ ঠিক একটি abstract মেথড থাকে।" },
      { q: "একটি ক্লাস কয়টি Interface ইমপ্লিমেন্ট করতে পারে?", opts: ["সর্বোচ্চ 1টি", "সর্বোচ্চ 2টি", "যত খুশি (Multiple)", "একটিও না"], ans: 2, exp: "Java-তে একটি ক্লাস একাধিক Interface ইমপ্লিমেন্ট করতে পারে।" },
      { q: "Interface-এ Constructor থাকতে পারে কি?", opts: ["হ্যাঁ", "না", "শুধু private", "শুধু static"], ans: 1, exp: "Interface-এর কোনো Constructor থাকে না।" },
      { q: "Java 8 থেকে Interface-এ কোন ধরনের বডিসহ মেথড যোগ করা যায়?", opts: ["default ও static", "abstract ও final", "protected", "constructor"], ans: 0, exp: "Java 8-এ default এবং static মেথড বডিসহ সাপোর্ট যুক্ত হয়েছে।" },
      { q: "class B extends A implements I1, I2 — এখানে অর্ডারটা কি সঠিক?", opts: ["সঠিক (extends আগে, implements পরে)", "ভুল (implements আগে হবে)", "একসাথে লেখা যায় না", "Compile Error"], ans: 0, exp: "সবসময় আগে extends তারপর implements লিখতে হয়।" },
      { q: "কোনো ক্লাস একটি abstract মেথড ধারণ করলে ক্লাসটিকে কী করতে হবে?", opts: ["final", "static", "abstract", "private"], ans: 2, exp: "একটিও abstract মেথড থাকলে পুরো ক্লাসটি abstract হতে হবে।" },
      { q: "Abstract মেথড কি final বা private হতে পারে?", opts: ["হ্যাঁ", "না (কারণ Override করতেই হবে)", "শুধু private", "শুধু final"], ans: 1, exp: "abstract মেথড সাবক্লাসে Override করা বাধ্যতামূলক, তাই final বা private হতে পারে না।" }
    ],
    shortQuestions: [
      { q: "Abstract Class এবং Interface-এর ৫টি পার্থক্য টেবিল আকারে লেখো।", a: "Keyword (extends vs implements), Constructor (আছে vs নেই), Fields (instance vs public static final), Multiple Inheritance (না vs হ্যাঁ), Methods (any vs abstract/default/static)।" },
      { q: "Interface দিয়ে কীভাবে Multiple Inheritance সম্ভব হয়?", a: "একটি ক্লাস implements I1, I2 লিখে একাধিক ইন্টারফেস ইমপ্লিমেন্ট করতে পারে এবং বডি নিজে দেওয়ায় Diamond অস্পষ্টতা থাকে না।" },
      { q: "কখন Abstract Class নেবে আর কখন Interface নেবে?", a: "সম্পর্কিত ক্লাসগুলোতে কমন স্টেট/কোড শেয়ার করতে Abstract Class; ভিন্ন ক্লাসে কমন ক্ষমতা (যেমন Comparable, Serializable) দিতে Interface।" }
    ],
    mindMap: {
      root: "L-6: Abstract & Interface",
      branches: [
        { name: "Abstract Class", children: ["No Direct Object", "Has Constructor", "Abstract + Concrete", "Single extends"] },
        { name: "Interface", children: ["public static final fields", "public abstract methods", "Multiple implements", "No Constructor"] },
        { name: "Java 8+ Features", children: ["default methods", "static methods", "Functional Interface + Lambda"] }
      ]
    },
    faq: [
      { q: "দুটি Interface-এ একই নামের default মেথড থাকলে কী হবে?", a: "ইমপ্লিমেন্টিং ক্লাসকে অবশ্যই সেই মেথডটি Override করে (অথবা InterfaceName.super.method() কল করে) কনফ্লিক্ট দূর করতে হবে।" },
      { q: "Marker Interface কী?", a: "যেই Interface-এ কোনো মেথড বা ফিল্ড নেই (যেমন Serializable, Cloneable) — JVM-কে মেটাডেটা সিগন্যাল দিতে ব্যবহৃত হয়।" },
      { q: "Interface রেফারেন্স দিয়ে কি অবজেক্ট ধরা যায়?", a: "হ্যাঁ! Flyable f = new Duck(); — এটা পলিমরফিজমের সেরা উদাহরণ।" },
      { q: "Abstract মেথডের কি বডি {} থাকে?", a: "না, শুধু সিগনেচার ও শেষে সেমিকোলন (;) থাকে।" },
      { q: "Abstract Class কি main() মেথড রাখতে পারে?", a: "হ্যাঁ, কারণ main() একটি static মেথড।" }
    ]
  }
});
