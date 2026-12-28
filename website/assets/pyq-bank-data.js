/* Strictly Verified Exam PYQ Bank — Single Source of Truth
   Every question, mark, and semester tag below is verified directly from
   Leading University CSE-3111 Mid-Term PYQ PDFs in the 5th Semester folder.
   ZERO fabricated questions or guessed semesters. */
(function(){
  window.PYQ_SUBJECT_META = {
    oop:    { code: "CSE-3111", name: "Object Oriented Programming", status: "verified", pdfs: ["OOP - Fall 2024 to Summer 2025 Mid Questions.pdf", "OOP - Fall 2025 Mid Question.pdf"] },
    cad:    { code: "CSE-3121", name: "Computer Architecture & Design", status: "pending", note: "PYQ PDF ফোল্ডারে আছে (Fall 2024–Summer 2025 Mid & Final) — পরবর্তী ব্যাচে ভেরিফাই করে যোগ করা হবে।" },
    eee:    { code: "EEE-2121", name: "Electronics & Electrical Circuits", status: "pending", note: "PYQ PDF ফোল্ডারে আছে (Fall 2023–Summer 2025 Mid & Final) — পরবর্তী ব্যাচে ভেরিফাই করে যোগ করা হবে।" },
    stat:   { code: "GED-2192", name: "Probability & Statistics", status: "pending", note: "PYQ PDF ফোল্ডারে আছে (Fall 2023–Summer 2025 Mid & Final) — পরবর্তী ব্যাচে ভেরিফাই করে যোগ করা হবে।" },
    sd:     { code: "GED-1261", name: "Sustainable Development", status: "pending", note: "PYQ PDF ফোল্ডারে আছে (Fall 2024–Spring 2026 Mid & Final) — পরবর্তী ব্যাচে ভেরিফাই করে যোগ করা হবে।" },
    dbms:   { code: "CSE-3113", name: "Database Management Systems", status: "no_file", note: "5th Semester ফোল্ডারে এই সাবজেক্টের কোনো verified PYQ ফাইল নেই — তাই কোনো বানানো প্রশ্ন যোগ করা হয়নি।" },
    eeeLab: { code: "EEE-2122", name: "EEE Sessional (Lab)", status: "no_file", note: "5th Semester ফোল্ডারে এই ল্যাবের কোনো verified PYQ ফাইল নেই।" },
    oopLab: { code: "CSE-3112", name: "OOP Sessional (Lab)", status: "no_file", note: "5th Semester ফোল্ডারে এই ল্যাবের কোনো verified PYQ ফাইল নেই।" }
  };

  window.PYQ_BANK_DATA = [
    /* ==================== oop_1: JVM & Basics ==================== */
    {
      id: "oop_f24_q4aii",
      course: "oop",
      topicId: "oop_1",
      examType: "Mid",
      semester: "Fall 2024",
      qNo: "Q4(a-ii)",
      marks: "2.5",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Explain each part of the Java main method: `public static void main(String[] args)`.",
      a: "**public**: Access modifier — JVM ক্লাসের বাইরে থেকেও `main()` কল করতে পারে।\n**static**: ক্লাসের কোনো অবজেক্ট তৈরি না করেই JVM সরাসরি `ClassName.main()` চালাতে পারে।\n**void**: `main()` মেথড JVM-এ কোনো ভ্যালু রিটার্ন করে না।\n**main**: JVM-এর নির্ধারিত entry point মেথডের নাম।\n**String[] args**: কমান্ড-লাইন থেকে পাঠানো আর্গুমেন্টগুলো `String` অ্যারে হিসেবে গ্রহণ করে।"
    },
    {
      id: "oop_sp25_q2d",
      course: "oop",
      topicId: "oop_1",
      examType: "Mid",
      semester: "Spring 2025",
      qNo: "Q2(d)",
      marks: "2",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Explain the 3 parts of `System.out.println()`.",
      a: "**System**: `java.lang` প্যাকেজের একটি `final` ক্লাস।\n**out**: `System` ক্লাসের একটি `public static final` ফিল্ড, যার টাইপ `PrintStream` (স্ট্যান্ডার্ড আউটপুট কনসোল নির্দেশ করে)।\n**println()**: `PrintStream` ক্লাসের একটি ওভারলোডেড মেথড, যা কনসোলে ডেটা প্রিন্ট করে এবং শেষে একটি নতুন লাইন (`\\n`) যোগ করে।"
    },
    {
      id: "oop_su25_q4b",
      course: "oop",
      topicId: "oop_1",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q4(b)",
      marks: "2",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "`Scanner sc = new Scanner(System.in);` — Explain why we use `System.in` here.",
      a: "`System.in` হলো `System` ক্লাসের একটি `public static final InputStream` অবজেক্ট, যা স্ট্যান্ডার্ড ইনপুট স্ট্রিম (সাধারণত **কীবোর্ড**) নির্দেশ করে। `Scanner`-কে `System.in` পাস করলে সেটি কীবোর্ড থেকে ইউজারের টাইপ করা ডেটা (যেমন `nextInt()`, `nextLine()`) পড়তে পারে।"
    },
    {
      id: "oop_f24_q1a",
      course: "oop",
      topicId: "oop_1",
      examType: "Mid",
      semester: "Fall 2024",
      qNo: "Q1(a)",
      marks: "1",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "True or False (if false, correct it): It is acceptable to use underscores in Java variable names, but should be avoided in class names.",
      a: "**True** — জাভায় ভ্যারিয়েবল নামে underscore (`_`) অনুমোদিত (বিশেষ করে `MAX_VALUE`-এর মতো constant-এ), তবে ক্লাসের নামে সাধারণত PascalCase (যেমন `StudentInfo`) ব্যবহার করা হয় এবং underscore এড়িয়ে চলা হয়।"
    },

    /* ==================== oop_7: Class, Object & Heap ==================== */
    {
      id: "oop_f25_q2a",
      course: "oop",
      topicId: "oop_7",
      examType: "Mid",
      semester: "Fall 2025",
      qNo: "Q2(a)",
      marks: "5",
      sourcePdf: "OOP - Fall 2025 Mid Question.pdf",
      q: "Predict the output, explain Class & Object with a real-life example, and explain what happens in memory when `s1 = s2;` is executed:\n```java\nStudent s1 = new Student();\nStudent s2 = new Student();\ns1.name = \"Rafi\";\ns2.name = \"Mitu\";\ns1 = s2;\ns2.name = \"Sajid\";\nSystem.out.println(s1.name);\n```",
      a: "**(i) Output:** `Sajid`\n**(ii) Class & Object:** Class হলো নকশা/ব্লুপ্রিন্ট (যেমন বাড়ির নকশা বা `Student` ফর্ম), আর Object হলো সেই নকশা থেকে তৈরি বাস্তব সত্তা (যেমন নির্দিষ্ট একজন ছাত্র `s1`)।\n**(iii) Memory effect of `s1 = s2;`:** `s1` ও `s2` দুটি রেফারেন্স ভ্যারিয়েবল Stack মেমোরিতে থাকে। `s1 = s2;` চালালে `s1` আর `\"Rafi\"` অবজেক্টের দিকে নির্দেশ করে না; বরং `s1` ও `s2` দুজনেই Heap-এ থাকা একই অবজেক্ট (`\"Mitu\"`) নির্দেশ করে। এরপর `s2.name = \"Sajid\"` করলে সেই শেয়ার্ড অবজেক্টের মান বদলে `\"Sajid\"` হয়, তাই `s1.name`-ও `\"Sajid\"` প্রিন্ট করে। আগের `\"Rafi\"` অবজেক্টটির কোনো রেফারেন্স না থাকায় সেটি Garbage Collection-এর যোগ্য হয়ে যায়।"
    },
    {
      id: "oop_f25_q4a",
      course: "oop",
      topicId: "oop_7",
      examType: "Mid",
      semester: "Fall 2025",
      qNo: "Q4(a)",
      marks: "5",
      sourcePdf: "OOP - Fall 2025 Mid Question.pdf",
      q: "Find the output of the `Citizen` / `NationBuilder` reference-passing code where `serve(Citizen c)` does `c.action += \" -> Educate\"; c = new Citizen(\"Skills\"); c.action += \" -> Work Hard\";` and `contribute(Citizen c)` does `c.action += \" -> Volunteer\"; c = new Citizen(\"Others\"); c.action += \" -> Lead\";`.",
      a: "**Output:**\n```text\nWake Up -> Volunteer\nWake Up -> Educate\nWake Up -> Volunteer\nLearn & Act -> Educate\nBuild Nation -> Volunteer\n```\n**ব্যাখ্যা:** জাভায় সবকিছু **Pass-by-Value** (অবজেক্টের ক্ষেত্রে রেফারেন্সের কপি পাস হয়)। তাই `c.action += ...` মূল অবজেক্টকে বদলে দেয়, কিন্তু মেথডের ভেতর `c = new Citizen(...)` করলে শুধু লোকাল প্যারামিটার `c` নতুন অবজেক্টে পয়েন্ট করে — কলারের (`c1`, `c2`, `c3`, `c4`, `c5`) মূল রেফারেন্স বদলায় না। এছাড়া `c3 = c1` হওয়ায় `c1` ও `c3` একই অবজেক্ট শেয়ার করে।"
    },
    {
      id: "oop_su25_q1h",
      course: "oop",
      topicId: "oop_7",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q1(h)",
      marks: "1",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "What is the difference between stack memory and heap memory in Java, especially with respect to objects and references?",
      a: "**Stack Memory:** মেথড কল ফ্রেম, লোকাল প্রিমিটিভ ভ্যারিয়েবল এবং অবজেক্টের **রেফারেন্স ভ্যারিয়েবল** (ঠিকানা) রাখে। মেথড শেষ হলেই অটোমেটিক মুছে যায়।\n**Heap Memory:** `new` দিয়ে তৈরি সব **আসল অবজেক্ট** এবং তাদের ইনস্ট্যান্স ভ্যারিয়েবল রাখে। রেফারেন্স না থাকলে Garbage Collector পরিষ্কার করে।"
    },
    {
      id: "oop_sp25_q1ad",
      course: "oop",
      topicId: "oop_7",
      examType: "Mid",
      semester: "Spring 2025",
      qNo: "Q1(a, d) & Q3(a)",
      marks: "4",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "(a) What is an anonymous object in Java? (d) In which memory do reference variables take place? (Q3a) What happens in `Car obj = new Car();`?",
      a: "**Anonymous Object:** যে অবজেক্টের কোনো রেফারেন্স ভ্যারিয়েবল নেই (যেমন `new Car().drive();`), একবার ব্যবহারের জন্য তৈরি হয়।\n**Reference Variable Memory:** **Stack Memory**-তে থাকে (লোকাল হলে; আর ইনস্ট্যান্স ফিল্ড হলে অবজেক্টের সাথে Heap-এ)।\n**`Car obj = new Car();`:** `new Car()` Heap-এ নতুন অবজেক্ট বানিয়ে কনস্ট্রাক্টর চালায়, আর তার রেফারেন্স (ঠিকানা) Stack-এ থাকা `obj` ভ্যারিয়েবলে জমা হয়।"
    },
    {
      id: "oop_f24_q2a",
      course: "oop",
      topicId: "oop_7",
      examType: "Mid",
      semester: "Fall 2024",
      qNo: "Q2(a)",
      marks: "5",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Write a class `Wallet` with `addMoney(int)`, `spendMoney(int)` (returns `true` if `amount <= balance`, else `false`), and `viewBalance()`. Then write a `Transaction` class to test it.",
      code: "class Wallet {\n  private int balance = 0;\n  public void addMoney(int amount) {\n    if (amount > 0) balance += amount;\n  }\n  public boolean spendMoney(int amount) {\n    if (amount > 0 && amount <= balance) {\n      balance -= amount;\n      return true;\n    }\n    return false;\n  }\n  public int viewBalance() { return balance; }\n}\npublic class Transaction {\n  public static void main(String[] args) {\n    Wallet w = new Wallet();\n    w.addMoney(1000);\n    w.spendMoney(350);\n    System.out.println(\"Balance: \" + w.viewBalance()); // 650\n  }\n}",
      a: "উপরের `Wallet` ক্লাসে `balance`-কে `private` রেখে `addMoney`, `spendMoney` (ব্যালেন্স চেকসহ `boolean` রিটার্ন), ও `viewBalance` মেথড দেওয়া হয়েছে এবং `Transaction` ক্লাসের `main()` থেকে অবজেক্ট বানিয়ে কল করা হয়েছে।"
    },

    /* ==================== oop_8: Encapsulation & Constructors ==================== */
    {
      id: "oop_f25_q1a",
      course: "oop",
      topicId: "oop_8",
      examType: "Mid",
      semester: "Fall 2025",
      qNo: "Q1(a)",
      marks: "5",
      sourcePdf: "OOP - Fall 2025 Mid Question.pdf",
      q: "Explain with a proper example code why using setters and getters is preferred over making fields public.",
      code: "class BankAccount {\n  private double balance;\n  public void setBalance(double b) {\n    if (b >= 0) this.balance = b; // ভ্যালিডেশন সম্ভব\n  }\n  public double getBalance() { return balance; }\n}",
      a: "ফিল্ড `public` রাখলে বাইরে থেকে যে কেউ অবৈধ মান (যেমন `balance = -500`) বসাতে পারে। কিন্তু ফিল্ড `private` রেখে **Getter ও Setter** দিলে: (১) **Validation** করা যায়, (২) **Read-only বা Write-only** নিয়ন্ত্রণ রাখা যায়, এবং (৩) ভেতরের কোড বদলালেও বাইরের কোড ভাঙে না (Data Hiding & Maintainability)। *(অনুরূপ প্রশ্ন Fall 2024 Q4(a-i)-তেও এসেছিল।)*"
    },
    {
      id: "oop_f25_q3b",
      course: "oop",
      topicId: "oop_8",
      examType: "Mid",
      semester: "Fall 2025",
      qNo: "Q3(b)",
      marks: "5",
      sourcePdf: "OOP - Fall 2025 Mid Question.pdf",
      q: "Design a `Rectangle` class with 3 overloaded constructors (no-arg, width & height, single side for square), an `area()` method, and demonstrate all three in `main()`.",
      code: "class Rectangle {\n  double width, height;\n  Rectangle() { this.width = 1; this.height = 1; }\n  Rectangle(double side) { this.width = side; this.height = side; }\n  Rectangle(double w, double h) { this.width = w; this.height = h; }\n  double area() { return width * height; }\n}\npublic class TestRect {\n  public static void main(String[] args) {\n    Rectangle r1 = new Rectangle();\n    Rectangle r2 = new Rectangle(5);\n    Rectangle r3 = new Rectangle(4, 6);\n    System.out.println(r1.area() + \", \" + r2.area() + \", \" + r3.area());\n  }\n}",
      a: "এখানে **Constructor Overloading** ব্যবহার করে একই ক্লাসে ৩টি ভিন্ন প্যারামিটারের কনস্ট্রাক্টর রাখা হয়েছে। আউটপুট: `1.0, 25.0, 24.0`।"
    },
    {
      id: "oop_su25_q3c",
      course: "oop",
      topicId: "oop_8",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q3(c)",
      marks: "4",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Implement `getAddress(String pass)` and `setPassword(String oldPass, String newPass)` in `User` class so address is returned only when password matches (without altering `main`).",
      code: "public String getAddress(String pass) {\n  if (this.password.equals(pass)) {\n    return this.address;\n  }\n  return \"Access Denied: Wrong Password!\";\n}\npublic void setPassword(String oldPass, String newPass) {\n  if (this.password.equals(oldPass)) {\n    this.password = newPass;\n  }\n}",
      a: "`String` তুলনার জন্য `==` নয়, অবশ্যই `.equals()` ব্যবহার করতে হবে। পাসওয়ার্ড মিললে তবেই `address` রিটার্ন করবে বা নতুন পাসওয়ার্ড সেট হবে।"
    },
    {
      id: "oop_f24_q1bdi",
      course: "oop",
      topicId: "oop_8",
      examType: "Mid",
      semester: "Fall 2024",
      qNo: "Q1(b, d, i) & Q4(b)",
      marks: "8",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "True/False + Correction: (b) Constructors can be overloaded in Java. (d) If a class has all public fields, it still follows encapsulation. (i) Encapsulation violates OOP principles by reducing flexibility. (Q4b) What happens if `person.name` is accessed directly when `name` is `private`?",
      a: "**(b) True** — ভিন্ন প্যারামিটার লিস্ট দিয়ে কনস্ট্রাক্টর ওভারলোড করা যায়।\n**(d) False** — Encapsulation-এর জন্য ফিল্ড `private` হতে হবে এবং `public` getter/setter দিয়ে অ্যাক্সেস দিতে হবে।\n**(i) False** — Encapsulation বরং security, validation ও flexibility বাড়ায়।\n**(Q4b):** `name` যেহেতু `private`, তাই অন্য ক্লাস (`Test`) থেকে `person.name` সরাসরি অ্যাক্সেস করলে **Compile-time Error** (`name has private access in Person`) আসবে; `person.getName()` ব্যবহার করতে হবে।"
    },
    {
      id: "oop_sp25_q1c",
      course: "oop",
      topicId: "oop_8",
      examType: "Mid",
      semester: "Spring 2025",
      qNo: "Q1(c)",
      marks: "1",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "How can we access a `private` member of a class from outside the class?",
      a: "ক্লাসের ভেতরে থাকা `public` (অথবা `protected`/default) **Getter ও Setter মেথড** ব্যবহার করে বাইরের ক্লাস থেকে `private` মেম্বার অ্যাক্সেস করা যায়।"
    },

    /* ==================== oop_9: Static & Final ==================== */
    {
      id: "oop_f24_q2b",
      course: "oop",
      topicId: "oop_9",
      examType: "Mid",
      semester: "Fall 2024",
      qNo: "Q2(b)",
      marks: "5",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Find the output and explain the execution order of `static { ... }`, `static int x = initialize();`, `main()`, and `new Test()` called twice (`obj1`, `obj2`).",
      a: "**Execution Order (Output):**\n1. `Static block executed`\n2. `Static variable initialized`\n3. `Main method starts`\n4. `Constructor executed` (for `obj1`)\n5. `Constructor executed` (for `obj2`)\n**ব্যাখ্যা:** ক্লাস লোড হওয়ার সময় `static` ব্লক ও `static` ভ্যারিয়েবল ইনিশিয়ালাইজার **উপর থেকে নিচে** মাত্র **একবার** চলে (`main()` শুরুর আগেই)। এরপর প্রতিবার `new Test()` কল হলে কনস্ট্রাক্টর চলে।"
    },
    {
      id: "oop_su25_q4c",
      course: "oop",
      topicId: "oop_9",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q4(c)",
      marks: "2",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Fix the errors (if any):\n(i) `class Person { final int age; Person(int a){ age = a; } }`\n(ii) `class Person { static final int age; Person(int a){ age = a; } }`",
      a: "**(i) কোনো এরর নেই (Valid):** `final int age` হলো blank final instance variable — এটি কনস্ট্রাক্টরের ভেতরে একবার ইনিশিয়ালাইজ করা বৈধ।\n**(ii) Compile-time Error:** `static final int age` ক্লাস-লেভেল কনস্ট্যান্ট; এটি কনস্ট্রাক্টরে ইনিশিয়ালাইজ করা যায় না। **Fix:** ডিক্লেয়ারেশনের সময় (`static final int age = 20;`) অথবা `static { age = 20; }` ব্লকের ভেতরে ইনিশিয়ালাইজ করতে হবে।"
    },
    {
      id: "oop_su25_q1degi",
      course: "oop",
      topicId: "oop_9",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q1(d, e, g, i)",
      marks: "4",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "(d) How to declare a constant in Java? (e) Give an example of class variable. (g) Can a static method access non-static members directly? Why or why not? (i) True/False: We use static elements for memory efficiency.",
      a: "**(d) Constant:** `public static final double PI = 3.1416;`\n**(e) Class Variable:** `static int count = 0;` (সব অবজেক্টের জন্য একটাই শেয়ার্ড কপি)।\n**(g) No:** `static` মেথড ক্লাস-লেভেলের, এটি কোনো অবজেক্ট ছাড়াই কল হতে পারে; কিন্তু non-static মেম্বার অবজেক্ট ছাড়া অস্তিত্ব রাখে না — তাই সরাসরি অ্যাক্সেস করা যায় না।\n**(i) True** — `static` ফিল্ড মেমোরিতে মাত্র একবার (Method Area/Class level) জায়গা নেয়, প্রতি অবজেক্টে কপি হয় না।"
    },
    {
      id: "oop_sp25_q1bef_q3bd",
      course: "oop",
      topicId: "oop_9",
      examType: "Mid",
      semester: "Spring 2025",
      qNo: "Q1(b, e, f) & Q3(b, d)",
      marks: "8",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "(1b) Can a constructor be static? (1e) Can a static method be overridden? (1f) `final` can be used with variables, methods, classes — True/False? (3b) Errors in reassigning `final String name` and printing non-static `a` from `main`. (3d) Local vs Instance vs Static variables (declaration, scope, memory).",
      a: "**(1b) No:** কনস্ট্রাক্টর নির্দিষ্ট অবজেক্ট ইনিশিয়ালাইজ করে, তাই `static` হতে পারে না।\n**(1e) No:** `static` মেথড compile-time-এ ক্লাসের সাথে bind হয়; সাবক্লাসে একই নামে লিখলে সেটা **Method Hiding** হয়, Overriding নয়।\n**(1f) True** (`final` variable = constant, `final` method = no override, `final` class = no inheritance)।\n**(3b) দুটি Error:** (১) `obj.name = \"Vipher\"` অবৈধ কারণ `name` হলো `final`; (২) `main` (`static`) থেকে অবজেক্ট ছাড়া সরাসরি non-static `a` প্রিন্ট করা যায় না (`obj.a` লিখতে হবে)।\n**(3d) Memory:** Local → Stack (মেথড চলাকালীন), Instance → Heap (অবজেক্টের সাথে), Static → Method Area / Metaspace (ক্লাস লোড থেকে প্রোগ্রাম শেষ পর্যন্ত)।"
    },

    /* ==================== oop_10: Inheritance & Polymorphism ==================== */
    {
      id: "oop_f25_q3a",
      course: "oop",
      topicId: "oop_10",
      examType: "Mid",
      semester: "Fall 2025",
      qNo: "Q3(a)",
      marks: "5",
      sourcePdf: "OOP - Fall 2025 Mid Question.pdf",
      q: "Given `Animal a = new Dog(); a.sound(); // a.fetch();` — (i) What is the output? (ii) What happens if `a.fetch();` is uncommented and why? (iii) Which OOP concept does this demonstrate?",
      a: "**(i) Output:** `Dog barks` (কারণ রানটাইমে আসল অবজেক্ট `Dog`, তাই `Dog`-এর ওভাররাইড করা `sound()` চলবে)।\n**(ii) `a.fetch();` uncomment করলে:** **Compile-time Error** আসবে। কারণ রেফারেন্স `a`-এর টাইপ `Animal`, আর `Animal` ক্লাসে `fetch()` মেথড নেই — কম্পাইলার রেফারেন্স টাইপ দেখে মেথড চেক করে।\n**(iii) OOP Concept:** **Runtime Polymorphism (Dynamic Method Dispatch)** এবং **Upcasting**।"
    },
    {
      id: "oop_su25_q2abc",
      course: "oop",
      topicId: "oop_10",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q2(a, b, c)",
      marks: "10",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "In `Phone` / `IPhone` / `GalaxyS25` hierarchy with `Phone phone = new IPhone();`: (a) Find errors & output (`phone.Display()`, `phone.price`, `phone.dualVideoRecording()`, `cameraAccess(...)`). (b) Assign `160000` to `IPhone.price` without changing `main`. (c) Can `Phone phone = new Phone();` be downcast to `IPhone`?",
      a: "**(a) Errors & Fixes:** (১) `This.price = a;` → `this.price = a;` (ছোট হাতের `t`)। (২) `phone.dualVideoRecording()` Compile Error — `Phone` রেফারেন্স দিয়ে চাইল্ডের নিজস্ব মেথড কল করা যায় না (ডাউনকাস্ট `((IPhone)phone).dualVideoRecording()` লাগবে)। (৩) `cameraAccess(...)` কল করা হয়েছে কিন্তু মেথডের নাম `displayAccess(Phone p)` (এবং `main` থেকে সরাসরি কল করতে হলে `static` হতে হবে)।\n**Output (ফিক্স করার পর):** `phone.Display()` → `IPhone` ডিসপ্লে; `phone.price` → **`15000`** (কারণ ফিল্ড পলি-মরফিক নয়, রেফারেন্স টাইপ `Phone`-এর `price` প্রিন্ট হয়!)।\n**(b) `price = 160000` without altering `main`:** `IPhone()` নো-আর্গ কনস্ট্রাক্টরে `this(160000);` অথবা `this.price = 160000;` বসাতে হবে।\n**(c) Downcasting `new Phone()` to `IPhone`:** **সম্ভব নয়!** জোর করে `(IPhone) phone` করলে রানটাইমে **`ClassCastException`** আসবে। নিরাপদ নিয়ম: `if (phone instanceof IPhone) { IPhone ip = (IPhone) phone; }`।"
    },
    {
      id: "oop_su25_q4a",
      course: "oop",
      topicId: "oop_10",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q4(a)",
      marks: "6",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Print the output of `Alpha obj = new Beta(); obj.show();` where both `Alpha` and `Beta` have `private int x = initX();`, `protected int y`, `private int initX()`, constructors, and `Beta.show()` calls `super.show()`.",
      a: "**Output:**\n```text\nAlpha: initX()\nAlpha()\nBeta: initX()\nBeta()\nAlpha.show()\nBeta.show()\n```\n**ব্যাখ্যা:** (১) `new Beta()` প্রথমে প্যারেন্ট `Alpha`-র ফিল্ড ইনিশিয়ালাইজ (`Alpha.initX()` — কারণ `private` মেথড ওভাররাইড হয় না!) ও `Alpha()` কনস্ট্রাক্টর চালায়। (২) এরপর `Beta`-র ফিল্ড ইনিশিয়ালাইজ (`Beta.initX()`) ও `Beta()` কনস্ট্রাক্টর চলে। (৩) `obj.show()` ডায়নামিক ডিসপ্যাচে `Beta.show()` কল করে, যা প্রথমে `super.show()` (`Alpha.show()`) ও পরে `Beta.show()` প্রিন্ট করে।"
    },
    {
      id: "oop_su25_q1afj",
      course: "oop",
      topicId: "oop_10",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q1(a, f, j)",
      marks: "3",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "(a) What is runtime polymorphism? (f) What is Dynamic Method Dispatch? (j) In overridden method return type must be same — True/False?",
      a: "**(a) Runtime Polymorphism:** প্যারেন্ট রেফারেন্স দিয়ে চাইল্ড অবজেক্টের ওভাররাইড করা মেথড কল করা, যেখানে কোন মেথড চলবে তা রানটাইমে ঠিক হয়।\n**(f) Dynamic Method Dispatch:** JVM যে মেকানিজমে রানটাইমে অবজেক্টের আসল টাইপ দেখে ওভাররাইড করা মেথড নির্ধারণ করে।\n**(j) False:** সমান অথবা **Covariant return type** (প্যারেন্ট রিটার্ন টাইপের সাবক্লাস) হতে পারে।"
    },
    {
      id: "oop_sp25_q2abc",
      course: "oop",
      topicId: "oop_10",
      examType: "Mid",
      semester: "Spring 2025",
      qNo: "Q2(a, b, c)",
      marks: "8",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "In `Student extends Person`: (a) Alter `Student()` constructor to assign `name` and `height` via parent constructor. (b) Which OOP concepts are used? (c) What happens if `get_info()` in `Person` is made `static`?",
      a: "**(a) Constructor fix:** `Student() { super(\"Name\", 5.5f); }` — `super(...)` অবশ্যই কনস্ট্রাক্টরের প্রথম লাইন হতে হবে।\n**(b) OOP Concepts:** **Inheritance** (`extends`), **Constructor Chaining** (`super`), এবং **Method Overriding**।\n**(c) Making `get_info()` static:** সাবক্লাস `Student`-এ যদি `get_info()` non-static থাকে, তাহলে **Compile-time Error** আসবে (static মেথডকে non-static মেথড দিয়ে ওভাররাইড করা যায় না)।"
    },
    {
      id: "oop_f25_q1b",
      course: "oop",
      topicId: "oop_10",
      examType: "Mid",
      semester: "Fall 2025",
      qNo: "Q1(b)",
      marks: "5",
      sourcePdf: "OOP - Fall 2025 Mid Question.pdf",
      q: "Why does Java not allow multiple inheritance using classes? Explain with a proper example code. *(Also asked in Fall 2024 Q3a)*",
      code: "class A { void show() { System.out.println(\"A\"); } }\nclass B { void show() { System.out.println(\"B\"); } }\n// class C extends A, B {} // Compile Error: Diamond Problem!",
      a: "**Diamond Problem (Ambiguity):** যদি ক্লাস `C` একই সাথে `A` এবং `B` উভয় ক্লাসকে `extends` করতে পারত এবং উভয়েরই `show()` মেথড থাকত, তাহলে `c.show()` কল করলে কোন ক্লাসের `show()` চলবে তা নিয়ে দ্বিধা তৈরি হতো। এই জটিলতা এড়াতেই জাভা ক্লাসে Multiple Inheritance দেয় না; এর বদলে **Interface** ব্যবহার করে।"
    },
    {
      id: "oop_f25_q4b",
      course: "oop",
      topicId: "oop_10",
      examType: "Mid",
      semester: "Fall 2025",
      qNo: "Q4(b)",
      marks: "5",
      sourcePdf: "OOP - Fall 2025 Mid Question.pdf",
      q: "Design `BankAccount` base class + `SavingsAccount` and `CurrentAccount` (tracks loan separately, loan added to balance without interest) with proper encapsulation and `main()` demo.",
      code: "class BankAccount {\n  private String accNo, holder;\n  protected double balance;\n  BankAccount(String a, String h, double b) { accNo = a; holder = h; balance = b; }\n  void deposit(double amt) { if (amt > 0) balance += amt; }\n  void withdraw(double amt) { if (amt > 0 && amt <= balance) balance -= amt; }\n  void display() { System.out.println(holder + \" (\" + accNo + \"): \" + balance); }\n}\nclass SavingsAccount extends BankAccount {\n  SavingsAccount(String a, String h, double b) { super(a, h, b); }\n}\nclass CurrentAccount extends BankAccount {\n  private double loan = 0;\n  CurrentAccount(String a, String h, double b) { super(a, h, b); }\n  void takeLoan(double amt) { loan += amt; balance += amt; }\n  void display() { super.display(); System.out.println(\"Loan: \" + loan); }\n}",
      a: "`main()`-এ: `SavingsAccount` (5000 − 1000) → ফাইনাল ব্যালেন্স **`4000.0`**; `CurrentAccount` (2000 + 5000 loan − 1000 withdraw) → ফাইনাল ব্যালেন্স **`6000.0`** এবং Loan **`5000.0`**।"
    },

    /* ==================== oop_11: Abstract & Interface ==================== */
    {
      id: "oop_su25_q3ab",
      course: "oop",
      topicId: "oop_11",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q3(a, b)",
      marks: "6",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Given `interface A { default void greet()... }` and `interface B { default void greet()... }` implemented by `class MyClass implements A, B`: (a) How do you resolve the conflict and what is the output? (b) What happens if both methods are changed from `default` to `static`?",
      code: "class MyClass implements A, B {\n  @Override\n  public void greet() {\n    A.super.greet(); // অথবা B.super.greet(); বা নিজস্ব কোড\n  }\n}",
      a: "**(a) Conflict Resolution:** `MyClass`-কে অবশ্যই `greet()` ওভাররাইড করতে হবে এবং `A.super.greet()` বা `B.super.greet()` (বা উভয়ই) কল করে স্পষ্ট করে দিতে হবে। `A.super.greet()` কল করলে আউটপুট হবে `Hello from A`।\n**(b) If changed to `static`:** ইন্টারফেসের `static` মেথড কখনো ইনহেরিট বা ওভাররাইড হয় না! তাই `MyClass`-এ `@Override` দিলে **Compile-time Error** আসবে এবং `obj.greet()`-ও কাজ করবে না — ইন্টারফেসের নাম দিয়ে `A.greet();` বা `B.greet();` কল করতে হবে।"
    },
    {
      id: "oop_su25_q1c",
      course: "oop",
      topicId: "oop_11",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q1(c)",
      marks: "1",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "Why would you prefer an abstract class over an interface in Java?",
      a: "যখন সম্পর্কিত ক্লাসগুলোর মধ্যে **কমন স্টেট (non-final instance fields)**, **কনস্ট্রাক্টর**, বা **protected/shared concrete মেথড** শেয়ার করার দরকার হয়, তখন Interface-এর চেয়ে Abstract Class বেশি উপযোগী।"
    },
    {
      id: "oop_sp25_q1gj_q4b",
      course: "oop",
      topicId: "oop_11",
      examType: "Mid",
      semester: "Spring 2025",
      qNo: "Q1(g, j) & Q4(b)",
      marks: "5",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "(1g) In Java, an interface can have implemented methods using `default` methods — True/False? (1j) What happens if a class does not override all abstract methods of its parent abstract class? (4b) Why do we use Interface in Java?",
      a: "**(1g) True** (Java 8 থেকে `default` ও `static` মেথডের বডি থাকতে পারে)।\n**(1j):** সাবক্লাসটি নিজেও **`abstract`** হিসেবে ডিক্লেয়ার না করলে **Compile-time Error** আসবে।\n**(4b) Why Interface:** (১) **Multiple Inheritance** সাপোর্ট করার জন্য, (২) **100% Abstraction / Contract** নিশ্চিত করার জন্য, এবং (৩) **Loose Coupling** তৈরি করার জন্য।"
    },

    /* ==================== oop_12: Wrapper Classes & Type Casting ==================== */
    {
      id: "oop_sp25_q1h",
      course: "oop",
      topicId: "oop_12",
      examType: "Mid",
      semester: "Spring 2025",
      qNo: "Q1(h)",
      marks: "1",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "What is the difference between `int` and `Integer`?",
      a: "`int` হলো **primitive data type** (সরাসরি মান রাখে, `null` হতে পারে না, দ্রুততর)। `Integer` হলো এর **Wrapper Class** (অবজেক্ট হিসেবে Heap-এ থাকে, `null` হতে পারে, এবং `ArrayList<Integer>`-এর মতো Collections/Generics-এ ব্যবহার করা যায়)।"
    },

    /* ==================== oop_14: Strings & StringBuilder ==================== */
    {
      id: "oop_su25_q1b",
      course: "oop",
      topicId: "oop_14",
      examType: "Mid",
      semester: "Summer 2025",
      qNo: "Q1(b)",
      marks: "1",
      sourcePdf: "OOP - Fall 2024 to Summer 2025 Mid Questions.pdf",
      q: "`String` is a primitive data type in Java. True/False?",
      a: "**False** — `String` কোনো primitive data type নয়; এটি `java.lang` প্যাকেজের একটি **Reference Type (immutable Class)**।"
    }
  ];

  window.getTopicPyqs = function(topicId){
    return (window.PYQ_BANK_DATA || []).filter(function(q){ return q.topicId === topicId; });
  };
})();
