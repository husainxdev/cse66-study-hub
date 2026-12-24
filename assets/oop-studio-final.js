window.OOP_STUDIO_DATA = window.OOP_STUDIO_DATA || {};

Object.assign(window.OOP_STUDIO_DATA, {
  "l_7": {
    id: "l_7",
    code: "CSE-3111",
    phase: "Final",
    title: "L-7 — Exception Handling, Hierarchy & Custom Exceptions",
    animKey: "exception_stack",
    slides: [
      {
        title: "Throwable Hierarchy: Error vs Exception",
        bullets: [
          "সবকিছুর রুট হলো java.lang.Throwable।",
          "Error (OutOfMemoryError, StackOverflowError): গুরুতর সিস্টেম সমস্যা, প্রোগ্রাম দিয়ে রিকভার করা যায় না।",
          "Exception: ২ প্রকার — Checked (Compile-time: IOException, SQLException) এবং Unchecked/Runtime (NullPointerException, ArithmeticException)।"
        ],
        code: "Throwable\n ├── Error (JVM fatal - do not catch)\n └── Exception\n      ├── Checked (IOException, SQLException)\n      └── RuntimeException (Unchecked: NPE, Arithmetic)",
        narration: "Welcome to Lecture 7 on Java Exception Handling. Everything starts at Throwable, which splits into Errors and Exceptions. Errors like OutOfMemoryError are severe JVM failures. Exceptions divide into Checked Exceptions, which the compiler forces you to handle, and Unchecked RuntimeExceptions, such as NullPointerException or division by zero."
      },
      {
        title: "try-catch-finally Flow & Multi-Catch Order",
        bullets: [
          "try-তে ঝুঁকিপূর্ণ কোড থাকে; এরর হলে ম্যাচিং catch ব্লকে জাম্প করে।",
          "গুরুত্বপূর্ণ নিয়ম: একাধিক catch থাকলে সবসময় Child Exception আগে, আর Parent (Exception) সবার শেষে লিখতে হবে — নাহলে Compile Error!",
          "finally ব্লক Exception হোক বা না হোক প্রায় সবসময় চলে (রিসোর্স ক্লোজ করতে)।"
        ],
        code: "try {\n    int x = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println(\"Divide by zero!\");\n} catch (Exception e) {\n    System.out.println(\"General error\");\n} finally {\n    System.out.println(\"Always runs\");\n}",
        narration: "When ordering multiple catch blocks, always place the most specific child exception first and the general Exception class last. Putting Exception first makes later catch blocks unreachable and triggers a compile error. Finally runs whether an exception occurred or not, making it ideal for closing files and connections."
      },
      {
        title: "throw vs throws — Classic Exam Distinction",
        bullets: [
          "throw: মেথডের ভেতরে বাস্তবে ১টি Exception অবজেক্ট ছুড়ে মারতে ব্যবহৃত হয় (throw new IOException())।",
          "throws: মেথডের সিগনেচারে কমা দিয়ে একাধিক Checked Exception ডিক্লেয়ার করে কলারকে সতর্ক করতে ব্যবহৃত হয়।"
        ],
        code: "void checkAge(int age) throws Exception {\n    if (age < 18) throw new Exception(\"Underage!\");\n}",
        narration: "Never confuse throw and throws. Throw is used inside a method body followed by a single exception instance to trigger an error right now. Throws is placed in the method signature followed by one or more exception class names to delegate handling responsibility to the caller."
      },
      {
        title: "Creating Custom User-Defined Exceptions",
        bullets: [
          "Checked Custom Exception বানাতে extends Exception; Unchecked বানাতে extends RuntimeException।",
          "super(message) কল করে এরর মেসেজ প্যারেন্টে পাস করতে হয়।"
        ],
        code: "class LowBalanceException extends Exception {\n    LowBalanceException(String msg) { super(msg); }\n}",
        narration: "To create your own domain-specific exception, extend Exception for a checked exception or RuntimeException for an unchecked one, and pass the error message up through super."
      },
      {
        title: "try-with-resources (AutoCloseable)",
        bullets: [
          "Java 7+ এর try (Scanner sc = new Scanner(System.in)) ব্লক শেষ হলেই অটোমেটিক sc.close() করে দেয়!",
          "এতে ম্যানুয়াল finally ব্লক ছাড়াই মেমোরি/রিসোর্স লিক রোধ হয়।"
        ],
        code: "try (Scanner sc = new Scanner(System.in)) {\n    System.out.println(sc.nextLine());\n} // sc.close() called automatically!",
        narration: "Modern Java simplifies cleanup with try-with-resources. Any resource implementing AutoCloseable, such as Scanner or BufferedReader, declared inside the try parentheses is closed automatically when the block exits."
      }
    ],
    flashcards: [
      { q: "Checked বনাম Unchecked Exception-এর ২টি উদাহরণ দাও।", a: "Checked: IOException, SQLException (কম্পাইলার বাধ্য করে)। Unchecked: NullPointerException, ArithmeticException, ArrayIndexOutOfBoundsException।" },
      { q: "catch (Exception e) আগে আর catch (ArithmeticException e) পরে লিখলে কী হবে?", a: "Compile-time Error (Unreachable catch block)! সবসময় Child আগে, Parent পরে।" },
      { q: "throw এবং throws-এর মূল পার্থক্য কী?", a: "throw মেথডের ভেতরে অবজেক্ট থ্রো করে; throws মেথড হেডারে এক্সেপশন ক্লাস ডিক্লেয়ার করে।" },
      { q: "একমাত্র কোন পরিস্থিতিতে finally ব্লক চলে না?", a: "যদি try বা catch-এর ভেতরে System.exit(0) কল করা হয় অথবা JVM ক্র্যাশ করে।" },
      { q: "try-এর ভেতরে return থাকলে কি finally চলবে?", a: "হ্যাঁ! return ভ্যালু ফেরত পাঠানোর ঠিক আগেই finally ব্লক এক্সিকিউট হয়।" },
      { q: "Checked Custom Exception বানাতে কোন ক্লাস extends করতে হয়?", a: "extends Exception (আর Unchecked বানাতে extends RuntimeException)।" }
    ],
    quiz: [
      { q: "Java Exception hierarchy-র রুট ক্লাস কোনটি?", opts: ["Exception", "Error", "Throwable", "RuntimeException"], ans: 2, exp: "Error এবং Exception উভয়েরই প্যারেন্ট হলো java.lang.Throwable।" },
      { q: "নিচের কোনটি Checked Exception?", opts: ["NullPointerException", "ArithmeticException", "IOException", "ArrayIndexOutOfBoundsException"], ans: 2, exp: "IOException কম্পাইল টাইমে চেক হয়।" },
      { q: "একাধিক catch ব্লকে সঠিক অর্ডার কোনটি?", opts: ["Parent আগে, Child পরে", "Child আগে, Parent পরে", "যেকোনো অর্ডার", "Alphabetical অর্ডার"], ans: 1, exp: "সবসময় নির্দিষ্ট Child Exception আগে ও সাধারণ Parent Exception শেষে রাখতে হয়।" },
      { q: "মেথডের ভেতরে এক্সেপশন অবজেক্ট থ্রো করতে কোন কিওয়ার্ড লাগে?", opts: ["throws", "throw", "catch", "try"], ans: 1, exp: "throw new SomeException() মেথড বডিতে ব্যবহৃত হয়।" },
      { q: "কোন ক্ষেত্রে finally ব্লক এক্সিকিউট হয় না?", opts: ["Exception হলে", "Exception না হলে", "return থাকলে", "System.exit(0) কল হলে"], ans: 3, exp: "System.exit(0) সাথে সাথে JVM বন্ধ করে দেয়।" },
      { q: "try-with-resources কোন ইন্টারফেস ইমপ্লিমেন্ট করা অবজেক্ট অটো-ক্লোজ করে?", opts: ["Serializable", "AutoCloseable", "Runnable", "Comparable"], ans: 1, exp: "AutoCloseable ইমপ্লিমেন্ট করা রিসোর্স স্বয়ংক্রিয়ভাবে ক্লোজ হয়।" },
      { q: "10 / 0 (integer division) কোন এক্সেপশন থ্রো করে?", opts: ["NumberFormatException", "ArithmeticException", "IOException", "NullPointerException"], ans: 1, exp: "ইন্টিজার শূন্য দিয়ে ভাগ করলে ArithmeticException হয় (তবে 10.0 / 0.0 দেয় Infinity)।" },
      { q: "throws কিওয়ার্ড কোথায় লেখা হয়?", opts: ["try ব্লকে", "Method signature-এ", "finally ব্লকে", "ক্লাস ডিক্লারেশনে"], ans: 1, exp: "throws মেথড সিগনেচারে সম্ভাব্য Checked Exception ঘোষণা করে।" },
      { q: "শুধু try আর finally (কোনো catch ছাড়া) কি বৈধ?", opts: ["হ্যাঁ, বৈধ", "না, Compile Error", "শুধু Java 21-এ", "Runtime Error"], ans: 0, exp: "try-এর সাথে কমপক্ষে একটি catch অথবা একটি finally থাকলেই বৈধ।" },
      { q: "OutOfMemoryError কোন শ্রেণির অন্তর্ভুক্ত?", opts: ["Checked Exception", "Unchecked Exception", "Error", "Custom Exception"], ans: 2, exp: "এটি Throwable -> Error-এর সাবক্লাস।" }
    ],
    shortQuestions: [
      { q: "throw এবং throws-এর ৪টি পার্থক্য লেখো।", a: "throw: মেথড বডি, ১টি অবজেক্ট, instance ফলো করে। throws: মেথড সিগনেচার, একাধিক ক্লাস, কলারকে ডেলিগেট করে।" },
      { q: "Checked বনাম Unchecked Exception উদাহরণসহ ব্যাখ্যা করো।", a: "Checked কম্পাইল-টাইমে চেক হয় (IOException, SQLException); Unchecked রানটাইমে ঘটে (NPE, ArithmeticException)।" },
      { q: "একটি Custom Exception ক্লাস লিখে ব্যবহার দেখাও।", a: "class InvalidAgeException extends Exception { InvalidAgeException(String m){ super(m); } } + throw new InvalidAgeException(\"...\");" }
    ],
    mindMap: {
      root: "L-7: Exception Handling",
      branches: [
        { name: "Hierarchy", children: ["Throwable", "Error (Fatal)", "Checked Exception", "Unchecked (Runtime)"] },
        { name: "Keywords", children: ["try / catch", "finally (Cleanup)", "throw (Instance)", "throws (Signature)"] },
        { name: "Best Practices", children: ["Child catch first", "Custom Exceptions", "try-with-resources"] }
      ]
    },
    faq: [
      { q: "10.0 / 0.0 করলে কি ArithmeticException হয়?", a: "না! Floating-point শূন্য দিয়ে ভাগ করলে IEEE-754 অনুযায়ী Infinity রিটার্ন করে।" },
      { q: "একটি catch ব্লকে কি একাধিক Exception ধরা যায়?", a: "হ্যাঁ (Java 7+): catch (IOException | SQLException e)।" },
      { q: "Error আর Exception-এর মূল পার্থক্য কী?", a: "Error হলো JVM/হার্ডওয়্যার লেভেল সমস্যা যা ক্যাচ করা উচিত নয়; Exception অ্যাপ্লিকেশন লেভেল সমস্যা যা হ্যান্ডল করা যায়।" },
      { q: "finally-তে return লিখলে কী হয়?", a: "এটি try বা catch-এর আগের return ভ্যালুকে ওভাররাইট করে দেয় (তাই এটা bad practice)।" },
      { q: "Exception Propagation কী?", a: "এক মেথডে Exception হ্যান্ডল না হলে তা কল স্ট্যাক বেয়ে কলার মেথডে যেতে থাকা।" }
    ]
  },

  "l_8": {
    id: "l_8",
    code: "CSE-3111",
    phase: "Final",
    title: "L-8 — Generics, Collections Framework & JDBC 5 Steps",
    animKey: "jdbc_pipeline",
    slides: [
      {
        title: "Generics (<T>): Compile-Time Type Safety",
        bullets: [
          "Generics দিয়ে একই ক্লাস/মেথড যেকোনো রেফারেন্স টাইপের (Integer, String, Student) জন্য ব্যবহার করা যায়।",
          "সুবিধা: 1) Compile-time Type Safety, 2) ম্যানুয়াল Type Casting লাগে না।",
          "সীমাবদ্ধতা: Primitive টাইপ সরাসরি দেওয়া যায় না — Wrapper Class (Integer, Double) দিতে হয়।"
        ],
        code: "class Box<T> {\n    private T val;\n    void set(T v) { val = v; }\n    T get() { return val; }\n}\nBox<Integer> b = new Box<>(); b.set(42);",
        narration: "Lecture 8 combines three major final-exam topics: Generics, the Collections Framework, and JDBC database connectivity. Generics let you parameterize classes and methods with types like T, giving compile-time type safety without manual casting. Remember that generics only work with reference wrapper types like Integer, never raw primitives like int."
      },
      {
        title: "Collections Framework: List, Set & Map",
        bullets: [
          "List (ArrayList, LinkedList): অর্ডার বজায় রাখে, ডুপ্লিকেট অ্যালাউ করে, ইনডেক্স দিয়ে অ্যাক্সেস।",
          "Set (HashSet, TreeSet): ডুপ্লিকেট অ্যালাউ করে না! TreeSet অটো-সর্টেড থাকে।",
          "Map (HashMap, TreeMap): Key-Value পেয়ার; Key ইউনিক হতে হবে (Map সরাসরি Collection ইন্টারফেস extends করে না)।"
        ],
        code: "ArrayList<String> list = new ArrayList<>();\nHashSet<Integer> set = new HashSet<>(); // Unique only\nHashMap<String, Double> cgpa = new HashMap<>();\ncgpa.put(\"OOP\", 4.00);",
        narration: "Choose your collection by its guarantees. Use List when order and duplicates matter: ArrayList gives fast random index lookup, while LinkedList excels at frequent insertions and deletions. Use Set to eliminate duplicates automatically. Use Map for key-value lookups like course codes mapped to grades."
      },
      {
        title: "ArrayList vs LinkedList Performance",
        bullets: [
          "ArrayList (Dynamic Array): get(i) হলো O(1) — খুব দ্রুত; মাঝখানে insert/delete O(n)।",
          "LinkedList (Doubly Linked List): শুরু/শেষে add/remove O(1); ইনডেক্স দিয়ে get(i) O(n)।"
        ],
        code: "// Fast random read -> ArrayList\n// Frequent head/tail queue ops -> LinkedList",
        narration: "In exams, compare ArrayList and LinkedList by Big-O time complexity. ArrayList backs data with a resizable array, giving constant time O of 1 random access by index. LinkedList links nodes with pointers, making random access linear O of n, but insertions at ends constant O of 1."
      },
      {
        title: "JDBC: The 5 Essential Steps (Guaranteed Final Question)",
        bullets: [
          "Step 1: Load/Register Driver (MySQL Connector JAR)",
          "Step 2: Establish Connection — DriverManager.getConnection(url, user, pass)",
          "Step 3: Create Statement / PreparedStatement (SQL Injection রোধে PreparedStatement সেরা)",
          "Step 4: Execute Query — executeQuery() (SELECT -> ResultSet) বা executeUpdate() (INSERT/UPDATE/DELETE -> int)",
          "Step 5: Close ResultSet, Statement ও Connection"
        ],
        code: "Connection con = DriverManager.getConnection(url, user, pass);\nPreparedStatement ps = con.prepareStatement(\"SELECT * FROM students WHERE id=?\");\nps.setInt(1, 66);\nResultSet rs = ps.executeQuery();\nwhile (rs.next()) System.out.println(rs.getString(\"name\"));\ncon.close();",
        narration: "JDBC's five-step workflow is a guaranteed final exam question. Step one, load the database driver. Step two, open a Connection via DriverManager. Step three, create a PreparedStatement, which prevents SQL injection. Step four, run executeQuery for SELECT statements returning a ResultSet, or executeUpdate for INSERT, UPDATE, and DELETE. Step five, close all database resources."
      },
      {
        title: "Lambda Expressions & Inner Classes",
        bullets: [
          "Lambda: Functional Interface ইমপ্লিমেন্ট করার শর্টকাট সিনট্যাক্স: (params) -> expression।",
          "Anonymous Inner Class-এর চেয়ে কোড অনেক ছোট ও রিডেবল হয়।"
        ],
        code: "list.forEach(item -> System.out.println(item));",
        narration: "Finally, Lambda expressions let you pass behavior concisely wherever a Functional Interface is expected, such as sorting lists or iterating with forEach."
      }
    ],
    flashcards: [
      { q: "ArrayList<int> list = new ArrayList<>(); — এটা কি কম্পাইল হবে?", a: "না! Generics-এ primitive দেওয়া যায় না; Wrapper Class ArrayList<Integer> দিতে হবে।" },
      { q: "JDBC-তে executeQuery() বনাম executeUpdate() কখন ব্যবহার হয়?", a: "SELECT-এর জন্য executeQuery() (ResultSet রিটার্ন করে); INSERT/UPDATE/DELETE-এর জন্য executeUpdate() (affected row count int রিটার্ন করে)।" },
      { q: "Statement-এর চেয়ে PreparedStatement কেন নিরাপদ ও দ্রুত?", a: "এটি প্যারামিটার বাইন্ডিং (?) ব্যবহার করে SQL Injection রোধ করে এবং প্রি-কম্পাইল্ড হওয়ায় দ্রুত কাজ করে।" },
      { q: "HashSet-এ একই ভ্যালু ২ বার add করলে কী হয়?", a: "ডুপ্লিকেট অ্যালাউ করে না; দ্বিতীয়বার add() false রিটার্ন করে এবং সাইজ বাড়ে না।" },
      { q: "ArrayList.get(i) এবং LinkedList.get(i)-এর Time Complexity কত?", a: "ArrayList.get(i) = O(1), LinkedList.get(i) = O(n)।" },
      { q: "Map কি Collection ইন্টারফেসকে extends করে?", a: "না! Map আলাদা রুট ইন্টারফেস (তবে Collections Framework-এর অংশ)।" }
    ],
    quiz: [
      { q: "Generics-এ কোনটি বৈধ?", opts: ["List<int>", "List<double>", "List<Integer>", "List<char>"], ans: 2, exp: "Generics শুধু Reference/Wrapper টাইপ (Integer) সাপোর্ট করে।" },
      { q: "ডুপ্লিকেট এলিমেন্ট বাদ দিতে কোনটি ব্যবহার করবে?", opts: ["ArrayList", "LinkedList", "HashSet", "Vector"], ans: 2, exp: "Set (HashSet/TreeSet) কখনো ডুপ্লিকেট রাখে না।" },
      { q: "JDBC-তে SELECT কুয়েরি চালাতে কোন মেথড ব্যবহৃত হয়?", opts: ["executeUpdate()", "executeQuery()", "runQuery()", "fetch()"], ans: 1, exp: "SELECT-এর জন্য executeQuery() কল হয় যা ResultSet রিটার্ন করে।" },
      { q: "SQL Injection প্রতিরোধে JDBC-র কোনটি সেরা?", opts: ["Statement", "PreparedStatement", "ResultSet", "DriverManager"], ans: 1, exp: "PreparedStatement প্যারামিটারাইজড কুয়েরি (?) ব্যবহার করে SQL Injection আটকায়।" },
      { q: "ArrayList-এ ইনডেক্স দিয়ে get(i)-এর কমপ্লেক্সিটি কত?", opts: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], ans: 0, exp: "ArrayList ইন্টার্নালি ডায়নামিক অ্যারে ব্যবহার করে, তাই get(i) হলো O(1)।" },
      { q: "Key-Value পেয়ার স্টোর করতে কোনটি ব্যবহৃত হয়?", opts: ["ArrayList", "HashSet", "HashMap", "Stack"], ans: 2, exp: "HashMap ইউনিক Key-র বিপরীতে Value স্টোর করে।" },
      { q: "অটোমেটিক সর্টেড (Sorted) ইউনিক এলিমেন্ট রাখতে কোনটি নেবে?", opts: ["HashSet", "TreeSet", "ArrayList", "LinkedList"], ans: 1, exp: "TreeSet রেড-ব্ল্যাক ট্রি ব্যবহার করে এলিমেন্ট সর্টেড রাখে।" },
      { q: "JDBC-তে INSERT/UPDATE/DELETE কোন মেথড দিয়ে চালাতে হয়?", opts: ["executeQuery()", "executeUpdate()", "executeSelect()", "commit()"], ans: 1, exp: "DML (INSERT/UPDATE/DELETE) এর জন্য executeUpdate() ব্যবহৃত হয়।" },
      { q: "ResultSet-এ পরবর্তী রো-তে যাওয়ার মেথড কোনটি?", opts: ["rs.move()", "rs.next()", "rs.forward()", "rs.read()"], ans: 1, exp: "while (rs.next()) দিয়ে প্রতিটি রো পড়া হয়।" },
      { q: "Autoboxing বলতে কী বোঝায়?", opts: ["int থেকে Integer-এ অটো রূপান্তর", "String থেকে int", "Object থেকে Array", "Class থেকে Interface"], ans: 0, exp: "Primitive থেকে Wrapper Class-এ অটোমেটিক কনভার্সনকে Autoboxing বলে।" }
    ],
    shortQuestions: [
      { q: "JDBC-র ৫টি ধাপ কোড স্কেলেটনসহ লেখো।", a: "1) Load Driver, 2) DriverManager.getConnection(), 3) PreparedStatement, 4) executeQuery()/executeUpdate(), 5) close()।" },
      { q: "ArrayList, HashSet এবং HashMap-এর তুলনা করো।", a: "ArrayList: Ordered + Duplicates OK; HashSet: Unordered + Unique; HashMap: Unique Key -> Value pairs।" },
      { q: "Generics ব্যবহারের ৩টি সুবিধা লেখো।", a: "Compile-time type safety, ম্যানুয়াল কাস্টিং লাগে না, এবং টাইপ-ইন্ডিপেন্ডেন্ট রিইউজেবল কোড।" }
    ],
    mindMap: {
      root: "L-8: Generics, Collections & JDBC",
      branches: [
        { name: "Generics", children: ["<T> Type Safety", "Wrapper Classes Only", "No Manual Cast"] },
        { name: "Collections", children: ["List (ArrayList, LinkedList)", "Set (HashSet, TreeSet)", "Map (HashMap, TreeMap)"] },
        { name: "JDBC 5 Steps", children: ["1. Driver", "2. Connection", "3. PreparedStatement", "4. Execute -> ResultSet", "5. Close"] }
      ]
    },
    faq: [
      { q: "HashMap-এ কি null key রাখা যায়?", a: "হ্যাঁ, সর্বোচ্চ ১টি null key এবং একাধিক null value রাখা যায় (কিন্তু TreeMap-এ null key যায় না)।" },
      { q: "JDBC-এর পূর্ণরূপ কী?", a: "Java Database Connectivity।" },
      { q: "ResultSet-এর কলাম ইনডেক্স কত থেকে শুরু হয়?", a: "1 থেকে শুরু হয় (0 থেকে নয় — যেমন rs.getString(1))!" },
      { q: "Generics-এ Type Erasure কী?", a: "কম্পাইলার রানটাইমের আগে <T> মুছে Object (বা bound type)-এ রূপান্তর করে দেয়।" },
      { q: "Comparable বনাম Comparator পার্থক্য কী?", a: "Comparable (compareTo) ক্লাসের ভেতরে ন্যাচারাল সর্টিং দেয়; Comparator (compare) বাইরে থেকে একাধিক কাস্টম সর্টিং অর্ডার দেয়।" }
    ]
  },

  "l_9": {
    id: "l_9",
    code: "CSE-3111",
    phase: "Final",
    title: "L-9 — Multithreading, Lifecycle & Synchronization",
    animKey: "thread_lifecycle",
    slides: [
      {
        title: "Process vs Thread & Multithreading Benefits",
        bullets: [
          "Process: আলাদা মেমোরি স্পেসসহ একটি সম্পূর্ণ প্রোগ্রাম (Heavyweight)।",
          "Thread: একটি প্রসেসের ভেতরের সবচেয়ে ছোট এক্সিকিউশন ইউনিট (Lightweight) — Heap শেয়ার করে কিন্তু Stack আলাদা!",
          "ব্যবহার: UI ফ্রি না রেখে ব্যাকগ্রাউন্ড ডাউনলোড, সার্ভার রিকোয়েস্ট হ্যান্ডলিং।"
        ],
        code: "// Single Process -> Shared Heap\n// Thread 1 (Own Stack) | Thread 2 (Own Stack)",
        narration: "Lecture 9 covers Multithreading, one of the most important concepts for modern software engineering and your final exam. A process is heavyweight with its own isolated memory, whereas threads are lightweight units inside a process that share the same Heap while maintaining separate Stacks."
      },
      {
        title: "2 Ways to Create a Thread (and Why Runnable Wins)",
        bullets: [
          "Way 1: class MyThread extends Thread { public void run() { ... } }",
          "Way 2 (সেরা): class MyTask implements Runnable { public void run() { ... } }",
          "কেন Runnable ভালো? কারণ Java-তে Multiple Inheritance নেই — Runnable ইমপ্লিমেন্ট করলে অন্য ক্লাস extends করা যায়।"
        ],
        code: "Runnable task = () -> System.out.println(\"Running in thread\");\nThread t = new Thread(task);\nt.start(); // Creates new call stack!",
        narration: "You can create a thread either by extending Thread or by implementing Runnable. Implementing Runnable is preferred because Java does not allow multiple class inheritance, so your class remains free to extend another parent class."
      },
      {
        title: "start() vs run() — The Classic Exam Trap",
        bullets: [
          "t.start(): JVM নতুন একটি থ্রেড ও নতুন Call Stack তৈরি করে, তারপর অটোমেটিক run() কল করে।",
          "t.run(): কোনো নতুন থ্রেড তৈরি করে না — সাধারণ মেথডের মতোই বর্তমান main থ্রেডে চলে!"
        ],
        code: "t.start(); // TRUE multithreading (new thread)\nt.run();   // NO new thread (runs on main thread!)",
        narration: "Watch out for the start versus run trap. Calling t dot start asks the JVM to spawn a brand new thread with its own call stack and then invoke run. Calling t dot run directly does not start a new thread at all — it simply executes like an ordinary method on the main thread."
      },
      {
        title: "Thread Lifecycle (6 States)",
        bullets: [
          "1. NEW: new Thread() তৈরি হয়েছে, কিন্তু start() কল হয়নি।",
          "2. RUNNABLE: start() কল হওয়ার পর CPU পাওয়ার জন্য রেডি বা রানিং।",
          "3. BLOCKED / 4. WAITING / 5. TIMED_WAITING: লক, join(), wait() বা sleep(ms)-এর জন্য অপেক্ষা।",
          "6. TERMINATED: run() শেষ হলে থ্রেড মৃত (একই থ্রেডে ২য় বার start() করলে IllegalThreadStateException)।"
        ],
        code: "NEW -> start() -> RUNNABLE <-> BLOCKED / WAITING / TIMED_WAITING -> TERMINATED",
        narration: "A Java thread moves through six official states: New before start is called, Runnable once started, Blocked when waiting for a monitor lock, Waiting or Timed Waiting during sleep or join, and finally Terminated when run finishes. Starting a thread twice throws IllegalThreadStateException."
      },
      {
        title: "Race Condition, synchronized & Deadlock",
        bullets: [
          "Race Condition: দুটি থ্রেড একসাথে শেয়ার্ড ভ্যারিয়েবল (count++) বদলালে ভুল রেজাল্ট আসা।",
          "synchronized: একবারে মাত্র ১টি থ্রেডকে ক্রিটিক্যাল সেকশনে ঢুকতে দেয় (Intrinsic Lock/Monitor)।",
          "Deadlock: Thread-1 Lock-A ধরে Lock-B চায়, আর Thread-2 Lock-B ধরে Lock-A চায় — দুজনেই চিরকাল আটকে থাকে!"
        ],
        code: "class Counter {\n    int count = 0;\n    synchronized void increment() { count++; }\n}",
        narration: "When two threads update shared state simultaneously without coordination, a race condition corrupts the data. Marking a method or block as synchronized acquires an object monitor lock so only one thread enters at a time. Be careful with nested locks, however, as opposite locking orders cause Deadlock."
      }
    ],
    flashcards: [
      { q: "t.start() এবং t.run() কল করার মধ্যে পার্থক্য কী?", a: "t.start() নতুন থ্রেড ও নতুন স্ট্যাক তৈরি করে; t.run() কোনো নতুন থ্রেড না বানিয়ে সাধারণ মেথডের মতো main থ্রেডে চলে।" },
      { q: "একই Thread অবজেক্টে ২ বার t.start() কল করলে কী হয়?", a: "রানটাইমে IllegalThreadStateException থ্রো করে!" },
      { q: "sleep() এবং wait()-এর মূল পার্থক্য কী?", a: "Thread.sleep() লক (monitor) ছাড়ে না; Object.wait() লক ছেড়ে দেয় যাতে অন্য থ্রেড ঢুকে notify() করতে পারে।" },
      { q: "t.join()-এর কাজ কী?", a: "বর্তমান থ্রেডকে অপেক্ষা করায় যতক্ষণ না t থ্রেডের কাজ সম্পূর্ণ শেষ হয়।" },
      { q: "Java-তে Thread Priority-র রেঞ্জ কত?", a: "1 (MIN_PRIORITY) থেকে 10 (MAX_PRIORITY); ডিফল্ট 5 (NORM_PRIORITY)।" },
      { q: "Race Condition কীভাবে রোধ করা হয়?", a: "synchronized মেথড/ব্লক অথবা AtomicInteger / Lock ব্যবহার করে।" }
    ],
    quiz: [
      { q: "নতুন থ্রেড শুরু করার সঠিক মেথড কোনটি?", opts: ["t.run()", "t.start()", "t.init()", "t.execute()"], ans: 1, exp: "t.start() নতুন থ্রেড তৈরি করে এবং তারপর JVM run() কল করে।" },
      { q: "একই থ্রেডে দুবার start() কল করলে কোন Exception হয়?", opts: ["NullPointerException", "IllegalThreadStateException", "InterruptedException", "IOException"], ans: 1, exp: "একটি থ্রেড একবারই স্টার্ট করা যায়; দ্বিতীয়বার IllegalThreadStateException দেয়।" },
      { q: "একই প্রসেসের থ্রেডগুলো কোন মেমোরি শেয়ার করে?", opts: ["Stack", "Heap", "PC Register", "কোনোটাই নয়"], ans: 1, exp: "থ্রেডগুলো Heap শেয়ার করে কিন্তু প্রতিটি থ্রেডের নিজস্ব Stack থাকে।" },
      { q: "ডিফল্ট Thread Priority কত?", opts: ["1", "5", "10", "0"], ans: 1, exp: "NORM_PRIORITY = 5 (রেঞ্জ 1 থেকে 10)।" },
      { q: "কোন মেথডটি অবজেক্টের Lock (monitor) ছেড়ে দেয়?", opts: ["Thread.sleep()", "Object.wait()", "Thread.yield()", "t.join()"], ans: 1, exp: "wait() লক রিলিজ করে, কিন্তু sleep() লক ধরে রাখে।" },
      { q: "Race Condition রোধ করতে কোন কিওয়ার্ড ব্যবহৃত হয়?", opts: ["static", "final", "synchronized", "abstract"], ans: 2, exp: "synchronized একবারে একটি থ্রেডকে ক্রিটিক্যাল সেকশনে ঢুকতে দেয়।" },
      { q: "Runnable ইন্টারফেসে কয়টি মেথড আছে?", opts: ["0টি", "1টি (run)", "2টি (start, run)", "3টি"], ans: 1, exp: "Runnable একটি Functional Interface যাতে শুধু public void run() আছে।" },
      { q: "new Thread() তৈরির পর start() কল করার আগে থ্রেড কোন স্টেটে থাকে?", opts: ["RUNNABLE", "NEW", "WAITING", "TERMINATED"], ans: 1, exp: "start()-এর আগে থ্রেড NEW স্টেটে থাকে।" },
      { q: "Thread.sleep(1000) থ্রেডকে কোন স্টেটে পাঠায়?", opts: ["NEW", "TIMED_WAITING", "TERMINATED", "BLOCKED"], ans: 1, exp: "নির্দিষ্ট সময়ের জন্য ঘুমন্ত অবস্থাকে TIMED_WAITING বলে।" },
      { q: "দুটি থ্রেড একে অপরের লকের জন্য চিরকাল অপেক্ষা করলে তাকে কী বলে?", opts: ["Starvation", "Deadlock", "Overloading", "Aliasing"], ans: 1, exp: "Circular lock waiting পরিস্থিতিকে Deadlock বলে।" }
    ],
    shortQuestions: [
      { q: "Thread Lifecycle-এর ৬টি স্টেট ডায়াগ্রামসহ বর্ণনা করো।", a: "NEW -> RUNNABLE <-> (BLOCKED / WAITING / TIMED_WAITING) -> TERMINATED।" },
      { q: "extends Thread বনাম implements Runnable — কোনটি ভালো এবং কেন?", a: "implements Runnable ভালো কারণ Java-তে Multiple Inheritance নেই, তাই ক্লাস অন্য প্যারেন্ট extends করতে পারে।" },
      { q: "Race Condition ও Deadlock সংক্ষেপে উদাহরণসহ ব্যাখ্যা করো।", a: "Race Condition = আনসিঙ্ক শেয়ার্ড ডেটা আপডেট; Deadlock = ২ থ্রেড পরস্পরের লক ধরে অপেক্ষা করে আটকে থাকা।" }
    ],
    mindMap: {
      root: "L-9: Multithreading",
      branches: [
        { name: "Creation", children: ["extends Thread", "implements Runnable (Best)", "start() vs run()"] },
        { name: "6 Lifecycle States", children: ["NEW", "RUNNABLE", "BLOCKED", "WAITING / TIMED_WAITING", "TERMINATED"] },
        { name: "Concurrency Safety", children: ["Race Condition", "synchronized Lock", "Deadlock", "sleep() vs wait()"] }
      ]
    },
    faq: [
      { q: "Daemon Thread কী?", a: "ব্যাকগ্রাউন্ড সার্ভিস থ্রেড (যেমন Garbage Collector); সব ইউজার থ্রেড শেষ হলে JVM নিজেই Daemon থ্রেড বন্ধ করে দেয়।" },
      { q: "wait() এবং notify() কেন Object ক্লাসে আছে, Thread ক্লাসে নয়?", a: "কারণ লক (monitor) প্রতিটি Object-এর সাথে যুক্ত, থ্রেডের সাথে নয়।" },
      { q: "volatile কিওয়ার্ডের কাজ কী?", a: "ভ্যারিয়েবলের মান CPU ক্যাশে না রেখে সরাসরি মেইন মেমোরি থেকে রিড/রাইট নিশ্চিত করে (Visibility)।" },
      { q: "Deadlock এড়ানোর সবচেয়ে সহজ উপায় কী?", a: "সব থ্রেড যেন সবসময় একই ক্রমে (same lock ordering) লক নেয়।" },
      { q: "Priority 10 দিলেই কি থ্রেড সবার আগে শেষ হবে?", a: "না, এটি শুধু OS Thread Scheduler-কে একটি হিন্ট দেয় — গ্যারান্টি দেয় না।" }
    ]
  }
});
