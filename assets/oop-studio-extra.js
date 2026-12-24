window.OOP_STUDIO_DATA = window.OOP_STUDIO_DATA || {};

Object.assign(window.OOP_STUDIO_DATA, {
  "l_10": {
    id: "l_10",
    code: "CSE-3111",
    phase: "Final",
    title: "L-10 — Strings, String Pool & StringBuilder",
    animKey: "string_pool",
    slides: [
      {
        title: "Why is Java String Immutable?",
        bullets: [
          "Java-তে String অবজেক্ট একবার তৈরি হলে তার ভেতরের ক্যারেক্টার আর বদলানো যায় না (Immutable)।",
          "String Constant Pool (SCP)-এ একই লিটারাল শেয়ার করে মেমোরি বাঁচানো যায়।",
          "Immutability-র কারণে String থ্রেড-সেইফ এবং HashMap Key ও Security (DB URL, Password) হিসেবে নিরাপদ।"
        ],
        code: "String s = \"LU\";\ns.concat(\" CSE\");      // Creates new object, s unchanged!\nSystem.out.println(s); // Output: LU",
        narration: "Welcome to Lecture 10 on Java Strings, the String Constant Pool, and StringBuilder. In Java, String objects are immutable, meaning their contents cannot be changed after creation. Calling concat on a String creates a brand new object and leaves the original reference untouched unless reassigned."
      },
      {
        title: "String Constant Pool vs new String()",
        bullets: [
          "String s1 = \"Java\" এবং String s2 = \"Java\" দুটোই Heap-এর ভেতরে String Pool-এর একই অবজেক্ট পয়েন্ট করে।",
          "String s3 = new String(\"Java\") সবসময় Heap-এ নতুন আলাদা অবজেক্ট তৈরি করে।",
          "তাই s1 == s2 হয় true, কিন্তু s1 == s3 হয় false!"
        ],
        code: "String s1 = \"Java\";\nString s2 = \"Java\";\nString s3 = new String(\"Java\");\nSystem.out.println(s1 == s2);      // true\nSystem.out.println(s1 == s3);      // false\nSystem.out.println(s1.equals(s3)); // true",
        narration: "Always distinguish double equals from dot equals. Double equals compares memory addresses, whereas dot equals compares the actual text characters. String literals share one object in the String Constant Pool, while new String forces a separate Heap allocation."
      },
      {
        title: "String vs StringBuilder vs StringBuffer",
        bullets: [
          "String: Immutable — লুপের ভেতরে বারবার + করলে অসংখ্য অবজেক্ট তৈরি হয়ে স্লো হয়।",
          "StringBuilder: Mutable, Non-Synchronized (সবচেয়ে ফাস্ট, সিঙ্গেল থ্রেডে সেরা)।",
          "StringBuffer: Mutable, Synchronized (থ্রেড-সেইফ, মাল্টিথ্রেডে নিরাপদ কিন্তু সামান্য ধীর)।"
        ],
        code: "StringBuilder sb = new StringBuilder(\"CSE\");\nsb.append(\"-66\").reverse();\nSystem.out.println(sb); // Output: 66-ESC",
        narration: "When building strings inside a loop, never concatenate immutable Strings repeatedly. Use StringBuilder for maximum single-threaded speed because it mutates an internal character buffer in place. Choose StringBuffer only when multiple threads share and modify the same buffer."
      },
      {
        title: "Essential Exam String Methods",
        bullets: [
          "length(), charAt(i), substring(start, end) — end ইনডেক্স বাদ যায় (exclusive)।",
          "trim(), toLowerCase(), split(\",\"), indexOf(), replace(), equalsIgnoreCase()।",
          "intern() মেথড Heap-এর স্ট্রিং-কে String Pool-এর রেফারেন্সে ম্যাপ করে।"
        ],
        code: "String t = \"Leading\";\nSystem.out.println(t.substring(0, 4)); // Lead\nSystem.out.println(t.charAt(2));       // a",
        narration: "Remember for exams that substring takes an inclusive start index and an exclusive end index. So substring zero comma four on the word Leading returns L e a d, which is four characters long."
      },
      {
        title: "Wrapper Classes & Autoboxing",
        bullets: [
          "Primitive টাইপকে অবজেক্ট হিসেবে ব্যবহার করতে Wrapper Class (Integer, Double, Boolean) লাগে।",
          "Autoboxing: int -> Integer অটোমেটিক কনভার্সন; Unboxing: Integer -> int।",
          "Integer Cache (-128 থেকে 127): এই রেঞ্জে == true হয়, বাইরে false!"
        ],
        code: "Integer a = 100, b = 100;\nInteger x = 200, y = 200;\nSystem.out.println(a == b); // true (cached)\nSystem.out.println(x == y); // false (new objects)",
        narration: "Java caches Integer wrapper objects between negative 128 and positive 127. That is why comparing two Integer values of 100 with double equals yields true, while 200 yields false. Always use dot equals for wrapper objects."
      }
    ],
    flashcards: [
      { q: "Output কী হবে?\nString a = \"LU\"; String b = new String(\"LU\");\nSystem.out.println((a == b) + \" \" + a.equals(b));", a: "false true — == রেফারেন্স তুলনা করে (Pool বনাম Heap), আর equals() কনটেন্ট তুলনা করে।" },
      { q: "StringBuilder এবং StringBuffer-এর মূল পার্থক্য কী?", a: "StringBuilder non-synchronized (ফাস্ট, thread-safe নয়), আর StringBuffer synchronized (thread-safe, তুলনামূলক ধীর)।" },
      { q: "String s = \"Hello\"; s.concat(\" World\"); System.out.println(s); — আউটপুট কী?", a: "Hello — কারণ String immutable; নতুন স্ট্রিং s-এ অ্যাসাইন করা হয়নি।" },
      { q: "\"Java\".substring(1, 3) এর ফলাফল কী?", a: "\"av\" — ইনডেক্স 1 থেকে শুরু হয়ে 3-এর আগ পর্যন্ত (1 ও 2) নেয়।" },
      { q: "Integer a = 127, b = 127; (a == b) কেন true কিন্তু 128-এ কেন false?", a: "Java Integer Cache শুধু -128 থেকে 127 পর্যন্ত অবজেক্ট ক্যাশ করে।" },
      { q: "intern() মেথডের কাজ কী?", a: "Heap-এর নতুন String অবজেক্টের সমতুল্য রেফারেন্স String Constant Pool থেকে রিটার্ন করে।" }
    ],
    quiz: [
      { q: "নিচের কোন ক্লাসটি Immutable?", opts: ["StringBuilder", "StringBuffer", "String", "ArrayList"], ans: 2, exp: "Java-তে String ক্লাসটি Immutable।" },
      { q: "String s1 = \"OOP\"; String s2 = \"OOP\"; হলে s1 == s2 এর মান কী?", opts: ["true", "false", "Compile Error", "NullPointerException"], ans: 0, exp: "দুটি লিটারাল String Pool-এর একই অবজেক্ট শেয়ার করে।" },
      { q: "নিচের কোনটি Thread-Safe এবং Mutable?", opts: ["String", "StringBuilder", "StringBuffer", "char[]"], ans: 2, exp: "StringBuffer-এর মেথডগুলো synchronized তাই এটি thread-safe ও mutable।" },
      { q: "\"Sylhet\".substring(2, 5) এর আউটপুট কী?", opts: ["lhe", "lhet", "ylh", "het"], ans: 0, exp: "ইনডেক্স 2='l', 3='h', 4='e' (5 বাদ যায়) => \"lhe\"।" },
      { q: "সিঙ্গেল-থ্রেড প্রোগ্রামে লুপে স্ট্রিং জোড়া লাগাতে কোনটি সবচেয়ে ফাস্ট?", opts: ["String +", "String.concat()", "StringBuilder", "StringBuffer"], ans: 2, exp: "StringBuilder synchronized না হওয়ায় সবচেয়ে দ্রুত কাজ করে।" },
      { q: "String s = new String(\"Hi\"); এখানে কয়টি অবজেক্ট তৈরি হতে পারে (যদি \"Hi\" আগে পুলে না থাকে)?", opts: ["0", "1", "2", "3"], ans: 2, exp: "একটি String Constant Pool-এ এবং আরেকটি সাধারণ Heap মেমোরিতে (মোট ২টি)।" },
      { q: "Primitive int থেকে Integer অবজেক্টে অটোমেটিক কনভার্সনকে কী বলে?", opts: ["Casting", "Autoboxing", "Unboxing", "Upcasting"], ans: 1, exp: "Primitive -> Wrapper অটোমেটিক কনভার্সন হলো Autoboxing।" },
      { q: "Integer x = 200, y = 200; System.out.println(x == y); আউটপুট কী?", opts: ["true", "false", "200", "Compile Error"], ans: 1, exp: "200 হলো Integer Cache (-128..127)-এর বাইরে, তাই দুটি আলাদা অবজেক্ট তৈরি হয়।" },
      { q: "String-এর দৈর্ঘ্য বের করার সঠিক সিনট্যাক্স কোনটি?", opts: ["s.length", "s.length()", "s.size()", "s.count()"], ans: 1, exp: "অ্যারেতে .length ফিল্ড, কিন্তু String-এ .length() মেথড।" },
      { q: "String Constant Pool মেমোরির কোথায় থাকে (Java 8+)?", opts: ["Stack", "Heap", "PC Register", "Native Stack"], ans: 1, exp: "Java 7+ থেকে String Constant Pool Heap মেমোরির ভেতরেই থাকে।" }
    ],
    shortQuestions: [
      { q: "String, StringBuilder এবং StringBuffer-এর তুলনা টেবিল আকারে লেখো।", a: "String: Immutable, slow in loops. StringBuilder: Mutable, non-synchronized, fastest. StringBuffer: Mutable, synchronized, thread-safe." },
      { q: "Java-তে String কেন Immutable করা হয়েছে? ৩টি কারণ লেখো।", a: "১) String Pool মেমোরি সেভিং, ২) সিকিউরিটি (DB/Network URL নিরাপদ রাখা), ৩) Thread-safety এবং HashCode ক্যাশিং।" },
      { q: "== এবং equals() মেথডের মধ্যে পার্থক্য উদাহরণসহ লেখো।", a: "== মেমোরি অ্যাড্রেস চেক করে, আর equals() দুটি স্ট্রিং-এর ক্যারেক্টার কনটেন্ট চেক করে।" }
    ],
    mindMap: {
      root: "L-10: Strings & Wrappers",
      branches: [
        { name: "String Pool (SCP)", children: ["Inside Heap", "Literals Shared", "new String() = Separate Heap"] },
        { name: "Mutable Builders", children: ["StringBuilder (Fast)", "StringBuffer (Thread-Safe)", "append(), reverse()"] },
        { name: "Comparison", children: ["== (Reference)", "equals() (Content)", "equalsIgnoreCase()"] },
        { name: "Wrappers", children: ["Autoboxing / Unboxing", "Integer Cache (-128..127)", "parseInt()"] }
      ]
    },
    faq: [
      { q: "StringBuilder-এ কি equals() ওভাররাইড করা থাকে?", a: "না! StringBuilder Object-এর equals() ব্যবহার করে (রেফারেন্স চেক করে), তাই তুলনা করতে .toString().equals() ব্যবহার করতে হয়।" },
      { q: "পাসওয়ার্ড স্টোর করতে String-এর বদলে char[] কেন ভালো?", a: "String পুলে অনেকক্ষণ থেকে যায় (GC না হওয়া পর্যন্ত), কিন্তু char[] ব্যবহারের পর সাথে সাথে শূন্য দিয়ে মুছে ফেলা যায়।" }
    ]
  },

  "l_11": {
    id: "l_11",
    code: "CSE-3111",
    phase: "Final",
    title: "L-11 — File I/O Streams & Object Serialization",
    animKey: "file_io_stream",
    slides: [
      {
        title: "Java I/O Streams: Byte vs Character Streams",
        bullets: [
          "Stream হলো ডেটার প্রবাহ (Source থেকে প্রোগ্রামে Input, প্রোগ্রাম থেকে Destination-এ Output)।",
          "Byte Streams (InputStream / OutputStream): 8-bit বাইনারি ডেটা (Image, Audio, PDF) পড়তে ও লিখতে।",
          "Character Streams (Reader / Writer): 16-bit Unicode টেক্সট ফাইল (.txt, .csv) হ্যান্ডেল করতে।"
        ],
        code: "// Byte Stream: FileInputStream / FileOutputStream\n// Char Stream: FileReader / FileWriter / BufferedReader",
        narration: "Welcome to Lecture 11 on Java File I O and Serialization. Java divides I O into Byte Streams for raw binary data like images or PDFs, and Character Streams for 16-bit Unicode text files."
      },
      {
        title: "Fast Text Reading & Writing with Buffering",
        bullets: [
          "BufferedReader ও BufferedWriter মেমোরি বাফার ব্যবহার করে ডিস্ক অ্যাক্সেস কমিয়ে স্পিড বাড়ায়।",
          "BufferedReader.readLine() এক লাইন করে পড়ে এবং ফাইল শেষে null রিটার্ন করে।",
          "try-with-resources ব্যবহার করলে ফাইল অটোমেটিক ক্লোজ হয়।"
        ],
        code: "try (BufferedReader br = new BufferedReader(new FileReader(\"notes.txt\"))) {\n    String line;\n    while ((line = br.readLine()) != null) {\n        System.out.println(line);\n    }\n}",
        narration: "Wrapping a FileReader inside a BufferedReader dramatically improves performance and unlocks the convenient readLine method, which returns null when the end of the file is reached."
      },
      {
        title: "Writing & Appending Files with FileWriter",
        bullets: [
          "new FileWriter(\"a.txt\") দিলে আগের ফাইল মুছে নতুন করে লেখে (Overwrite)।",
          "new FileWriter(\"a.txt\", true) দিলে আগের কনটেন্টের শেষে নতুন ডেটা যোগ হয় (Append mode)।",
          "flush() বাফারে জমে থাকা ডেটা সাথে সাথে ডিস্কে লিখে দেয়।"
        ],
        code: "try (FileWriter fw = new FileWriter(\"log.txt\", true)) {\n    fw.write(\"CSE-66 Exam Ready\\n\");\n}",
        narration: "Be careful with FileWriter constructors. Passing only the filename overwrites existing content, while passing true as the second argument opens the file in append mode."
      },
      {
        title: "Serialization & Deserialization",
        bullets: [
          "Serialization: Java অবজেক্টকে Byte Stream-এ রূপান্তর করে ফাইল বা নেটওয়ার্কে সেভ করা (ObjectOutputStream)।",
          "Deserialization: Byte Stream থেকে আবার মূল Java অবজেক্ট ফিরিয়ে আনা (ObjectInputStream)।",
          "ক্লাসটিকে অবশ্যই java.io.Serializable (Marker Interface — কোনো মেথড নেই) ইমপ্লিমেন্ট করতে হবে।"
        ],
        code: "class Student implements Serializable {\n    String name;\n    transient String password; // Not serialized!\n}",
        narration: "Serialization converts an in-memory object into a byte stream for storage or network transfer. A class must implement the marker interface Serializable, which has zero methods. Mark sensitive fields like passwords as transient so they are skipped during serialization."
      },
      {
        title: "transient, static & serialVersionUID",
        bullets: [
          "transient ফিল্ড Serialize হয় না — Deserialize করলে ডিফল্ট ভ্যালু (null বা 0) পায়।",
          "static ফিল্ড ক্লাসের অংশ (অবজেক্টের নয়), তাই static ফিল্ডও Serialize হয় না।",
          "serialVersionUID ক্লাসের ভার্সন ম্যাচ করে InvalidClassException আটকায়।"
        ],
        code: "private static final long serialVersionUID = 1L;",
        narration: "Remember two exam favorites: neither transient nor static fields are serialized. When deserialized, transient fields reset to their default values like zero or null."
      }
    ],
    flashcards: [
      { q: "Byte Stream বনাম Character Stream — কখন কোনটি ব্যবহার করবে?", a: "Image/Audio/PDF-এর মতো বাইনারি ফাইলে Byte Stream (InputStream/OutputStream); আর Unicode টেক্সট ফাইলে Character Stream (Reader/Writer)।" },
      { q: "Marker Interface কী? একটি উদাহরণ দাও।", a: "যে ইন্টারফেসে কোনো মেথড থাকে না, শুধু JVM-কে বিশেষ তথ্য দেয় — যেমন Serializable বা Cloneable।" },
      { q: "Serialization-এ transient কীওয়ার্ডের কাজ কী?", a: "কোনো ফিল্ডকে transient মার্ক করলে সেটি ফাইল/বাইট স্ট্রিমে সেভ হয় না; ডিসিরিয়ালাইজ করলে ডিফল্ট ভ্যালু (0/null) আসে।" },
      { q: "FileWriter-এ Append Mode চালু করতে কী করতে হয়?", a: "দ্বিতীয় প্যারামিটারে true পাস করতে হয়: new FileWriter(\"data.txt\", true);" },
      { q: "BufferedReader.readLine() ফাইলের শেষে কী রিটার্ন করে?", a: "null রিটার্ন করে (কিন্তু FileInputStream.read() রিটার্ন করে -1)।" },
      { q: "static ফিল্ড কি Serialize হয়?", a: "না, কারণ static ফিল্ড অবজেক্টের স্টেট নয় বরং ক্লাসের অংশ।" }
    ],
    quiz: [
      { q: "টেক্সট ফাইল দ্রুত লাইন-বাই-লাইন পড়ার জন্য সেরা ক্লাস কোনটি?", opts: ["FileInputStream", "BufferedReader", "ObjectOutputStream", "DataInputStream"], ans: 1, exp: "BufferedReader বাফারিং করে এবং readLine() মেথড দেয়।" },
      { q: "Serializable ইন্টারফেসে কয়টি মেথড আছে?", opts: ["0টি (Marker Interface)", "1টি", "2টি", "3টি"], ans: 0, exp: "Serializable একটি Marker Interface, এতে কোনো মেথড নেই।" },
      { q: "নিচের কোন ফিল্ডটি Serialization-এর সময় বাদ পড়ে?", opts: ["private int x", "final int y", "transient String pass", "public double z"], ans: 2, exp: "transient ফিল্ড Serialize হয় না।" },
      { q: "অবজেক্টকে ফাইলে বাইট স্ট্রিম হিসেবে লিখতে কোন ক্লাস লাগে?", opts: ["FileWriter", "ObjectOutputStream", "ObjectInputStream", "PrintWriter"], ans: 1, exp: "ObjectOutputStream.writeObject() অবজেক্ট Serialize করে।" },
      { q: "BufferedReader.readLine() ফাইলের শেষে কী রিটার্ন করে?", opts: ["-1", "0", "\"\"", "null"], ans: 3, exp: "readLine() ফাইলের শেষে null রিটার্ন করে।" },
      { q: "ইমেজ বা PDF ফাইল কপি করতে কোন স্ট্রিম ব্যবহার করা উচিত?", opts: ["FileReader/FileWriter", "FileInputStream/FileOutputStream", "StringReader", "Scanner"], ans: 1, exp: "বাইনারি ডেটার জন্য Byte Streams (FileInputStream/FileOutputStream) লাগে।" },
      { q: "new FileWriter(\"a.txt\", true) কী করে?", opts: ["ফাইল ডিলিট করে", "ফাইল ওভাররাইট করে", "ফাইলের শেষে Append করে", "রিড-অনলি ওপেন করে"], ans: 2, exp: "দ্বিতীয় আর্গুমেন্ট true মানে Append mode।" },
      { q: "Serializable ইমপ্লিমেন্ট না করে writeObject() কল করলে কোন Exception হয়?", opts: ["IOException", "NotSerializableException", "NullPointerException", "ClassNotFoundException"], ans: 1, exp: "NotSerializableException থ্রো হয়।" },
      { q: "static ভ্যারিয়েবল Serialize হয় না কেন?", opts: ["JVM এরর দেয়", "এটি ক্লাস-লেভেল ডেটা, অবজেক্টের নয়", "এটি private", "এটি final"], ans: 1, exp: "Serialization শুধু অবজেক্টের instance state সেভ করে।" },
      { q: "FileInputStream.read() ফাইলের শেষে পৌঁছালে কী রিটার্ন করে?", opts: ["null", "0", "-1", "false"], ans: 2, exp: "read() মেথড EOF-এ -1 রিটার্ন করে।" }
    ],
    shortQuestions: [
      { q: "Byte Stream এবং Character Stream-এর মধ্যে পার্থক্য লেখো।", a: "Byte Stream 8-bit বাইট প্রসেস করে (Image/Video); Character Stream 16-bit Unicode ক্যারেক্টার প্রসেস করে (Text)।" },
      { q: "Serialization কী এবং transient কীওয়ার্ড কেন ব্যবহার করা হয়?", a: "অবজেক্টকে বাইট স্ট্রিমে রূপান্তর করে স্টোর করাই Serialization। পাসওয়ার্ড বা সেন্সিটিভ ফিল্ড বাদ দিতে transient ব্যবহার হয়।" },
      { q: "BufferedReader দিয়ে টেক্সট ফাইল পড়ার কোড লেখো।", a: "try(BufferedReader br = new BufferedReader(new FileReader(\"a.txt\"))) { String s; while((s=br.readLine())!=null) System.out.println(s); }" }
    ],
    mindMap: {
      root: "L-11: File I/O & Serialization",
      branches: [
        { name: "Byte Streams", children: ["InputStream / OutputStream", "FileInputStream", "Binary (PDF/IMG)"] },
        { name: "Char Streams", children: ["Reader / Writer", "BufferedReader.readLine()", "FileWriter(f, true)"] },
        { name: "Serialization", children: ["Serializable (Marker)", "ObjectOutputStream", "ObjectInputStream"] },
        { name: "Modifiers", children: ["transient (Skipped)", "static (Skipped)", "serialVersionUID"] }
      ]
    },
    faq: [
      { q: "Scanner আর BufferedReader-এর মধ্যে কোনটি দ্রুত?", a: "BufferedReader অনেক দ্রুত কারণ এর বাফার সাইজ বড় (8KB) এবং এটি ইনপুট পার্স করে না।" },
      { q: "File অবজেক্ট তৈরি করলেই কি হার্ডডিস্কে ফাইল তৈরি হয়ে যায়?", a: "না! new File(\"a.txt\") শুধু পাথ রিপ্রেজেন্ট করে; ফাইল বানাতে createNewFile() বা FileWriter কল করতে হয়।" }
    ]
  },

  "l_12": {
    id: "l_12",
    code: "CSE-3111",
    phase: "Final",
    title: "L-12 — Java Collections Framework Deep Dive",
    animKey: "collections_map",
    slides: [
      {
        title: "Collections Hierarchy: List, Set, Queue, Map",
        bullets: [
          "List (ArrayList, LinkedList): অর্ডার বজায় রাখে, ডুপ্লিকেট অ্যালাউ করে, ইনডেক্স দিয়ে অ্যাক্সেস করা যায়।",
          "Set (HashSet, LinkedHashSet, TreeSet): কোনো ডুপ্লিকেট রাখে না!",
          "Map (HashMap, TreeMap): Key-Value পেয়ার স্টোর করে (Collection ইন্টারফেস extend করে না, আলাদা হায়ারার্কি)।"
        ],
        code: "List<String> list = new ArrayList<>();\nSet<Integer> set = new HashSet<>();\nMap<String, Integer> map = new HashMap<>();",
        narration: "Welcome to Lecture 12 on the Java Collections Framework. Remember the three core families: Lists keep insertion order and allow duplicates, Sets reject duplicates, and Maps store unique key-value pairs in a separate hierarchy from Collection."
      },
      {
        title: "ArrayList vs LinkedList — Time Complexity",
        bullets: [
          "ArrayList: ব্যাকগ্রাউন্ডে Dynamic Array ব্যবহার করে — get(i) হলো O(1), কিন্তু মাঝে insert/delete হলো O(n)।",
          "LinkedList: Doubly Linked List — শুরু/শেষে addFirst/removeFirst হলো O(1), কিন্তু get(i) হলো O(n)।",
          "রিড বেশি হলে ArrayList, শুরু-শেষে ঘন ঘন ইনসার্ট/ডিলিট হলে LinkedList।"
        ],
        code: "ArrayList<Integer> a = new ArrayList<>();\na.add(10); a.get(0); // O(1) random access",
        narration: "In exams and interviews, compare ArrayList and LinkedList by Big O complexity. ArrayList gives constant time random access by index, while LinkedList excels at constant time insertions and removals at the ends."
      },
      {
        title: "HashSet vs LinkedHashSet vs TreeSet",
        bullets: [
          "HashSet: O(1) গড় স্পিড, কোনো অর্ডার গ্যারান্টি নেই।",
          "LinkedHashSet: O(1) স্পিড + ইনসার্শন অর্ডার বজায় রাখে।",
          "TreeSet: Red-Black Tree — ডেটা অটোমেটিক Sorted থাকে, O(log n) সময় নেয়, null অ্যালাউ করে না।"
        ],
        code: "Set<Integer> ts = new TreeSet<>();\nts.add(30); ts.add(10); ts.add(20);\n// Prints sorted: [10, 20, 30]",
        narration: "HashSet is the fastest unordered set. LinkedHashSet preserves insertion order, and TreeSet keeps elements automatically sorted using a Red-Black tree in O of log n time."
      },
      {
        title: "How HashMap Works Internally",
        bullets: [
          "key.hashCode() দিয়ে বাকেট ইনডেক্স বের করে; দুটি ভিন্ন Key-র একই বাকেট হলে তাকে Hash Collision বলে।",
          "Collision হলে একই বাকেটে LinkedList (Java 8-এ ৮টির বেশি হলে Balanced Red-Black Tree) তৈরি হয়।",
          "গুরুত্বপূর্ণ নিয়ম: equals() ওভাররাইড করলে অবশ্যই hashCode() ওভাররাইড করতে হবে!"
        ],
        code: "Map<String, Double> cgpa = new HashMap<>();\ncgpa.put(\"Rahim\", 3.85);\ncgpa.getOrDefault(\"Karim\", 0.0);",
        narration: "Internally, HashMap hashes the key to find a bucket index. When two keys collide in the same bucket, Java stores them in a linked list and automatically upgrades that bucket to a balanced tree if it grows past eight entries."
      },
      {
        title: "Comparable vs Comparator for Custom Sorting",
        bullets: [
          "Comparable<T> (java.lang): ক্লাসের ভেতরেই compareTo(T o) লিখে ১টি ন্যাচারাল সর্টিং দেয়।",
          "Comparator<T> (java.util): ক্লাসের বাইরে compare(T a, T b) লিখে একাধিক কাস্টম সর্টিং (নাম বা CGPA অনুযায়ী) দেওয়া যায়।",
          "Collections.sort(list, (a, b) -> Double.compare(b.cgpa, a.cgpa));"
        ],
        code: "list.sort((s1, s2) -> s1.name.compareTo(s2.name));",
        narration: "Use Comparable when a class has one natural ordering via compareTo. Use Comparator when you need multiple sorting strategies, such as sorting students by name or by CGPA, without modifying the original class."
      }
    ],
    flashcards: [
      { q: "ArrayList.get(i) বনাম LinkedList.get(i)-এর Time Complexity কত?", a: "ArrayList: O(1), LinkedList: O(n)।" },
      { q: "Map কি Collection ইন্টারফেস extend করে?", a: "না! Map আলাদা ইন্টারফেস হায়ারার্কি (কারণ এটি single element নয়, Key-Value পেয়ার রাখে)।" },
      { q: "HashSet, LinkedHashSet ও TreeSet-এর অর্ডার কেমন?", a: "HashSet: Unordered, LinkedHashSet: Insertion Order, TreeSet: Sorted Order (O(log n))।" },
      { q: "Comparable এবং Comparator-এর মেথড দুটির নাম কী?", a: "Comparable -> compareTo(o), Comparator -> compare(o1, o2)।" },
      { q: "HashMap-এ কয়টি null key রাখা যায়?", a: "সর্বোচ্চ ১টি null key রাখা যায় (কিন্তু একাধিক null value রাখা যায়)। TreeMap-এ null key দিলে NullPointerException হয়।" },
      { q: "Java 8 HashMap-এ একই বাকেটে অনেক Collision হলে কী হয়?", a: "বাকেটে ৮টির বেশি নোড হলে LinkedList থেকে Red-Black Tree-তে কনভার্ট হয়ে O(log n) পারফরম্যান্স দেয়।" }
    ],
    quiz: [
      { q: "নিচের কোনটিতে ডুপ্লিকেট এলিমেন্ট রাখা যায় না এবং ডেটা অটোমেটিক Sorted থাকে?", opts: ["ArrayList", "HashSet", "TreeSet", "LinkedList"], ans: 2, exp: "TreeSet ইউনিক এলিমেন্ট সর্টেড অর্ডারে রাখে।" },
      { q: "ArrayList-এ ইনডেক্স দিয়ে ডেটা পড়ার (get) টাইম কমপ্লেক্সিটি কত?", opts: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], ans: 0, exp: "Array-backed হওয়ায় get(i) সরাসরি O(1)-এ কাজ করে।" },
      { q: "নিচের কোনটি Collection ইন্টারফেসের সাব-ইন্টারফেস নয়?", opts: ["List", "Set", "Queue", "Map"], ans: 3, exp: "Map আলাদা হায়ারার্কি, Collection extend করে না।" },
      { q: "HashMap-এ সর্বোচ্চ কয়টি null key রাখা যায়?", opts: ["0টি", "1টি", "অসংখ্য", "2টি"], ans: 1, exp: "Key ইউনিক হতে হয়, তাই সর্বোচ্চ ১টি null key রাখা যায়।" },
      { q: "Comparable ইন্টারফেসে কোন মেথডটি থাকে?", opts: ["compare(a, b)", "compareTo(o)", "equals(o)", "sort()"], ans: 1, exp: "Comparable-এ compareTo(T o) মেথড থাকে।" },
      { q: "Insertion Order বজায় রেখে ইউনিক ডেটা রাখতে কোনটি ব্যবহার করবে?", opts: ["HashSet", "LinkedHashSet", "TreeSet", "ArrayList"], ans: 1, exp: "LinkedHashSet ইনসার্শন অর্ডার ধরে রাখে ও ডুপ্লিকেট বাদ দেয়।" },
      { q: "TreeSet-এ null ইনসার্ট করলে কী হয়?", opts: ["প্রথমে বসে", "শেষে বসে", "NullPointerException", "ইগনোর করে"], ans: 2, exp: "সর্টিং-এর সময় তুলনা করতে গিয়ে NullPointerException দেয়।" },
      { q: "HashMap-এ দুটি ভিন্ন Key-র hashCode সমান হলে তাকে কী বলে?", opts: ["Deadlock", "Hash Collision", "Overloading", "Boxing"], ans: 1, exp: "একই বাকেটে দুটি ভিন্ন Key পড়লে তাকে Hash Collision বলে।" },
      { q: "একাধিক কাস্টম ফিল্ড দিয়ে সর্ট করার জন্য কোনটি সেরা?", opts: ["Comparable", "Comparator", "Iterable", "Cloneable"], ans: 1, exp: "Comparator দিয়ে ক্লাস না বদলেই একাধিক সর্টিং লজিক লেখা যায়।" },
      { q: "ArrayList<int> লিখলে কী হবে?", opts: ["কাজ করবে", "Compile Error (Primitive নয়, Integer লাগবে)", "Runtime Error", "অটো কনভার্ট হবে"], ans: 1, exp: "Generics-এ শুধু Reference/Wrapper টাইপ (Integer) দেওয়া যায়।" }
    ],
    shortQuestions: [
      { q: "ArrayList এবং LinkedList-এর ৩টি পার্থক্য লেখো।", a: "১) ডেটা স্ট্রাকচার: Dynamic Array বনাম Doubly Linked List; ২) get(i): O(1) বনাম O(n); ৩) মাঝখানে ইনসার্ট/ডিলিট: ArrayList-এ শিফটিং লাগে O(n), LinkedList-এ পয়েন্টার বদলালেই হয়।" },
      { q: "Comparable এবং Comparator-এর মধ্যে পার্থক্য কী?", a: "Comparable ক্লাসের ভেতরে compareTo() দিয়ে ১টি ন্যাচারাল অর্ডার দেয়; Comparator বাইরে compare() দিয়ে বহু সর্টিং অর্ডার দেয়।" },
      { q: "HashMap-এ hashCode() ও equals() কন্ট্রাক্ট ব্যাখ্যা করো।", a: "দুটি অবজেক্ট equals() হলে তাদের hashCode() অবশ্যই সমান হতে হবে; নাহলে HashMap-এ সেভ করা ডেটা খুঁজে পাওয়া যাবে না।" }
    ],
    mindMap: {
      root: "L-12: Java Collections",
      branches: [
        { name: "List (Ordered + Dup)", children: ["ArrayList O(1) get", "LinkedList O(1) ends"] },
        { name: "Set (Unique)", children: ["HashSet O(1)", "LinkedHashSet (Order)", "TreeSet (Sorted)"] },
        { name: "Map (Key -> Value)", children: ["HashMap (1 null key)", "TreeMap (Sorted keys)", "Hash Collision -> Tree"] },
        { name: "Sorting", children: ["Comparable.compareTo()", "Comparator.compare()", "Lambda Sort"] }
      ]
    },
    faq: [
      { q: "HashMap আর Hashtable-এর পার্থক্য কী?", a: "HashMap non-synchronized (ফাস্ট, ১টি null key নেয়); Hashtable synchronized (পুরনো/legacy, কোনো null key/value নেয় না)।" },
      { q: "ArrayList-এর ডিফল্ট ক্যাপাসিটি কত?", a: "ডিফল্ট ক্যাপাসিটি 10, এবং ফুল হলে প্রায় 1.5x (50%) বেড়ে যায়।" }
    ]
  },

  "l_13": {
    id: "l_13",
    code: "CSE-3111",
    phase: "Final",
    title: "L-13 — Java Swing GUI & Event Handling",
    animKey: "swing_event_loop",
    slides: [
      {
        title: "AWT vs Swing — Lightweight Architecture",
        bullets: [
          "AWT (java.awt): Heavyweight — OS-এর নেটিভ কম্পোনেন্টের ওপর নির্ভর করে, তাই একেক OS-এ একেক রকম দেখায়।",
          "Swing (javax.swing): Lightweight — ১০০% Java-তে লেখা, প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট, প্লাগেবল Look-and-Feel।",
          "Swing কম্পোনেন্টের নামের শুরুতে 'J' থাকে: JFrame, JPanel, JButton, JLabel, JTextField।"
        ],
        code: "JFrame f = new JFrame(\"LU CSE-66 App\");\nf.setSize(400, 250);\nf.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);\nf.setVisible(true);",
        narration: "Welcome to Lecture 13 on Java Swing GUI and Event Handling. Unlike AWT, which relies on heavyweight operating system widgets, Swing components are lightweight and written completely in Java, giving identical look and feel across platforms."
      },
      {
        title: "Core Layout Managers",
        bullets: [
          "BorderLayout (JFrame-এর ডিফল্ট): ৫টি অঞ্চল — NORTH, SOUTH, EAST, WEST, CENTER।",
          "FlowLayout (JPanel-এর ডিফল্ট): বাম থেকে ডানে পাশাপাশি বসায়, জায়গা শেষ হলে পরের লাইনে।",
          "GridLayout(rows, cols): সমান সাইজের গ্রিড সেলে কম্পোনেন্ট সাজায় (ক্যালকুলেটর অ্যাপের জন্য সেরা)।"
        ],
        code: "f.setLayout(new GridLayout(2, 2, 10, 10));\nf.add(new JButton(\"1\"));\nf.add(new JButton(\"2\"));",
        narration: "Layout Managers automatically arrange widgets when windows resize. Remember the two defaults for exams: JFrame defaults to BorderLayout, while JPanel defaults to FlowLayout."
      },
      {
        title: "Event Delegation Model (Source -> Event -> Listener)",
        bullets: [
          "Event Source: যে কম্পোনেন্ট ইভেন্ট তৈরি করে (যেমন JButton)।",
          "Event Object: ইভেন্টের তথ্য বহন করে (যেমন ActionEvent, MouseEvent, KeyEvent)।",
          "Event Listener: যে ইন্টারফেস ইভেন্ট হ্যান্ডেল করে (ActionListener -> actionPerformed())।"
        ],
        code: "JButton btn = new JButton(\"Click\");\nbtn.addActionListener(e -> System.out.println(\"Clicked!\"));",
        narration: "Java uses the Event Delegation Model. An Event Source like a JButton fires an ActionEvent object, which is delivered directly to every registered ActionListener via its actionPerformed method."
      },
      {
        title: "Event Dispatch Thread (EDT) & Adapter Classes",
        bullets: [
          "সব Swing UI আপডেট SwingUtilities.invokeLater() দিয়ে Event Dispatch Thread (EDT)-এ চালানো নিরাপদ।",
          "Adapter Class (যেমন MouseAdapter, KeyAdapter): ৫টি মেথডের সবগুলো না লিখে শুধু দরকারি ১টি মেথড ওভাররাইড করার সুবিধা দেয়।"
        ],
        code: "SwingUtilities.invokeLater(() -> new MyApp().setVisible(true));",
        narration: "Because Swing is not thread-safe, always create and update GUI components on the Event Dispatch Thread using SwingUtilities dot invokeLater. Use Adapter classes like MouseAdapter when you only want to override a single listener method."
      }
    ],
    flashcards: [
      { q: "JFrame এবং JPanel-এর ডিফল্ট Layout Manager কোনটি?", a: "JFrame -> BorderLayout, JPanel -> FlowLayout।" },
      { q: "AWT এবং Swing-এর মূল পার্থক্য কী?", a: "AWT হলো Heavyweight (OS-dependent), আর Swing হলো Lightweight (100% Java, Platform-independent)।" },
      { q: "JButton ক্লিক হ্যান্ডেল করতে কোন Listener ইন্টারফেস ও কোন মেথড লাগে?", a: "ActionListener ইন্টারফেস এবং actionPerformed(ActionEvent e) মেথড।" },
      { q: "Adapter Class (যেমন MouseAdapter) কেন ব্যবহার করা হয়?", a: "Listener ইন্টারফেসে অনেক মেথড থাকলেও Adapter Class এক্সটেন্ড করে শুধু প্রয়োজনীয় ১টি মেথড ওভাররাইড করা যায়।" },
      { q: "setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE) না দিলে কী হয়?", a: "উইন্ডো ক্লোজ করলেও ব্যাকগ্রাউন্ডে JVM প্রসেস চলতেই থাকে (শুধু hide হয়)।" },
      { q: "EDT-এর পূর্ণরূপ কী?", a: "Event Dispatch Thread — Swing-এর সব UI রেন্ডারিং ও ইভেন্ট হ্যান্ডেল করার সিঙ্গেল থ্রেড।" }
    ],
    quiz: [
      { q: "Swing কম্পোনেন্ট কোন প্যাকেজে থাকে?", opts: ["java.awt", "javax.swing", "java.gui", "java.util.ui"], ans: 1, exp: "সব Swing ক্লাস javax.swing প্যাকেজে থাকে।" },
      { q: "JFrame-এর ডিফল্ট Layout Manager কোনটি?", opts: ["FlowLayout", "GridLayout", "BorderLayout", "BoxLayout"], ans: 2, exp: "JFrame-এর ডিফল্ট হলো BorderLayout।" },
      { q: "JPanel-এর ডিফল্ট Layout Manager কোনটি?", opts: ["FlowLayout", "BorderLayout", "GridLayout", "CardLayout"], ans: 0, exp: "JPanel-এর ডিফল্ট হলো FlowLayout।" },
      { q: "JButton ক্লিক করলে কোন Event অবজেক্ট তৈরি হয়?", opts: ["MouseEvent", "KeyEvent", "ActionEvent", "WindowEvent"], ans: 2, exp: "বাটন ক্লিক ActionEvent জেনারেট করে।" },
      { q: "Swing কম্পোনেন্টকে কেন Lightweight বলা হয়?", opts: ["ফাইল সাইজ ছোট", "OS নেটিভ পিয়ার ছাড়াই সম্পূর্ণ Java-তে আঁকা হয়", "RAM নেয় না", "মেথড কম"], ans: 1, exp: "Swing OS-এর নেটিভ উইজেটের ওপর নির্ভর করে না।" },
      { q: "BorderLayout-এ মোট কয়টি রিজিয়ন থাকে?", opts: ["3টি", "4টি", "5টি", "6টি"], ans: 2, exp: "NORTH, SOUTH, EAST, WEST ও CENTER — মোট ৫টি।" },
      { q: "MouseListener-এর ৫টি মেথডের মধ্যে শুধু mouseClicked() লিখতে কোনটি এক্সটেন্ড করবে?", opts: ["MouseInterface", "MouseAdapter", "ActionAdapter", "MouseBase"], ans: 1, exp: "MouseAdapter সব মেথডের খালি ইমপ্লিমেন্টেশন দেয়।" },
      { q: "Swing কি Thread-Safe?", opts: ["হ্যাঁ", "না — তাই EDT ব্যবহার করতে হয়", "শুধু JButton সেফ", "শুধু Linux-এ সেফ"], ans: 1, exp: "Swing single-threaded (EDT) মডেল অনুসরণ করে।" },
      { q: "ক্যালকুলেটরের বাটন সাজাতে সবচেয়ে উপযুক্ত Layout কোনটি?", opts: ["FlowLayout", "GridLayout", "BorderLayout", "CardLayout"], ans: 1, exp: "GridLayout সমান সারি-কলামের গ্রিড তৈরি করে।" },
      { q: "JTextField থেকে ইউজারের লেখা টেক্সট নিতে কোন মেথড ব্যবহার হয়?", opts: ["getValue()", "readText()", "getText()", "input()"], ans: 2, exp: "tf.getText() স্ট্রিং হিসেবে ইনপুট রিটার্ন করে।" }
    ],
    shortQuestions: [
      { q: "AWT এবং Swing-এর ৪টি পার্থক্য লেখো।", a: "AWT Heavyweight, OS-dependent, java.awt, MVC নয়। Swing Lightweight, Platform-independent, javax.swing, MVC আর্কিটেকচার।" },
      { q: "Event Delegation Model ডায়াগ্রামসহ ব্যাখ্যা করো।", a: "Event Source (JButton) -> Event Object (ActionEvent) তৈরি করে -> রেজিস্টার্ড Event Listener (ActionListener)-এর actionPerformed() কল করে।" },
      { q: "একটি JButton ক্লিক করলে JLabel-এ 'Hello LU' দেখানোর Swing কোড লেখো।", a: "btn.addActionListener(e -> label.setText(\"Hello LU\"));" }
    ],
    mindMap: {
      root: "L-13: Swing & Events",
      branches: [
        { name: "Components", children: ["JFrame, JPanel", "JButton, JLabel", "JTextField (Lightweight)"] },
        { name: "Layouts", children: ["BorderLayout (JFrame)", "FlowLayout (JPanel)", "GridLayout (Calculator)"] },
        { name: "Event Delegation", children: ["Source (Button)", "Event (ActionEvent)", "Listener (actionPerformed)"] },
        { name: "Best Practices", children: ["EDT invokeLater()", "Adapter Classes", "EXIT_ON_CLOSE"] }
      ]
    },
    faq: [
      { q: "Swing-এ MVC কীভাবে কাজ করে?", a: "Model ডেটা রাখে, View স্ক্রিনে দেখায়, আর Controller ইউজারের ইভেন্ট হ্যান্ডেল করে।" }
    ]
  },

  "l_14": {
    id: "l_14",
    code: "CSE-3111",
    phase: "Final",
    title: "L-14 — Design Patterns, Lambda & Final Exam Mastery",
    animKey: "design_patterns",
    slides: [
      {
        title: "Singleton Design Pattern (Only One Instance)",
        bullets: [
          "পুরো অ্যাপ্লিকেশনে একটি ক্লাসের মাত্র ১টি অবজেক্ট নিশ্চিত করতে Singleton ব্যবহার হয় (যেমন DB Connection, Logger)।",
          "৩টি নিয়ম: ১) private Constructor, ২) private static instance, ৩) public static getInstance()।"
        ],
        code: "class DB {\n    private static DB inst;\n    private DB() {}\n    public static synchronized DB getInstance() {\n        if (inst == null) inst = new DB();\n        return inst;\n    }\n}",
        narration: "Welcome to Lecture 14, our final OOP mastery session covering Design Patterns, Lambdas, and Final Exam Strategy. The Singleton pattern guarantees a class has only one instance by making its constructor private and exposing a static getInstance method."
      },
      {
        title: "Factory Design Pattern (Decoupled Creation)",
        bullets: [
          "ক্লায়েন্ট কোড সরাসরি new Circle() না লিখে ShapeFactory.create(\"CIRCLE\") কল করে।",
          "এতে অবজেক্ট তৈরির লজিক আলাদা থাকে (Loose Coupling) এবং নতুন ক্লাস যোগ করা সহজ হয়।"
        ],
        code: "Shape s = ShapeFactory.getShape(\"CIRCLE\");\ns.draw(); // Loose coupling via interface",
        narration: "The Factory pattern delegates object creation to a dedicated factory method, decoupling your main code from concrete classes and relying on interfaces instead."
      },
      {
        title: "Functional Interface & Lambda Expressions (Java 8+)",
        bullets: [
          "Functional Interface: যে ইন্টারফেসে ঠিক ১টি abstract মেথড থাকে (@FunctionalInterface, যেমন Runnable, Comparator)।",
          "Lambda সিনট্যাক্স: (params) -> { body } — Anonymous Inner Class-এর বিশাল কোড ১ লাইনে নিয়ে আসে!"
        ],
        code: "Runnable r = () -> System.out.println(\"Running via Lambda!\");\nnew Thread(r).start();",
        narration: "A Functional Interface defines exactly one abstract method. Lambda expressions let you implement functional interfaces in a single clean line instead of verbose anonymous inner classes."
      },
      {
        title: "Java Stream API (filter, map, collect)",
        bullets: [
          "Stream কালেকশন ডেটাকে ডিক্লেয়ারেটিভ পাইপলাইনে প্রসেস করে (মূল লিস্ট পরিবর্তন করে না)।",
          "filter() কন্ডিশন চেক করে, map() ডেটা ট্রান্সফর্ম করে, collect()/forEach() ফাইনাল রেজাল্ট দেয়।"
        ],
        code: "list.stream()\n    .filter(x -> x >= 80)\n    .map(x -> \"A+: \" + x)\n    .forEach(System.out::println);",
        narration: "Java Streams let you chain filter, map, and terminal operations like forEach into readable pipelines without mutating the underlying collection."
      },
      {
        title: "LU CSE-3111 Final Exam 40/40 Strategy",
        bullets: [
          "অবশ্যই অনুশীলন করবে: Exception Output Tracing, Custom Exception, JDBC 5 Steps, Thread Lifecycle + synchronized, Polymorphism vs Abstract/Interface।",
          "প্রতিটি থিওরি উত্তরের সাথে ৩–৫ লাইনের ছোট Java কোড ও মেমোরি ডায়াগ্রাম আঁকলে ফুল মার্কস নিশ্চিত!"
        ],
        code: "// Golden Exam Formula:\n// Definition (2 lines) + Diagram + Working Java Snippet = Full Marks",
        narration: "To score full marks on the Leading University OOP Final Exam, pair every theory explanation with a clean diagram and a short working Java code snippet. Master Exception tracing, JDBC five steps, Thread lifecycle, and dynamic dispatch."
      }
    ],
    flashcards: [
      { q: "Singleton Pattern-এর ৩টি বাধ্যতামূলক উপাদান কী?", a: "১) private constructor, ২) private static instance ভ্যারিয়েবল, ৩) public static getInstance() মেথড।" },
      { q: "Functional Interface কাকে বলে?", a: "যে ইন্টারফেসে ঠিক ১টি মাত্র abstract মেথড থাকে (যেমন Runnable, ActionListener, Comparator)।" },
      { q: "Lambda Expression কোন ধরনের ইন্টারফেসে ব্যবহার করা যায়?", a: "শুধুমাত্র Functional Interface-এ।" },
      { q: "Factory Pattern ব্যবহারের প্রধান সুবিধা কী?", a: "Loose Coupling — অবজেক্ট তৈরির লজিক ক্লায়েন্ট কোড থেকে আলাদা থাকে।" },
      { q: "Stream API-তে filter() ও map()-এর পার্থক্য কী?", a: "filter() শর্ত অনুযায়ী এলিমেন্ট বাছাই করে; map() প্রতিটি এলিমেন্টকে নতুন রূপে ট্রান্সফর্ম করে।" },
      { q: "Runnable-কে Lambda দিয়ে ১ লাইনে কীভাবে লিখবে?", a: "Runnable r = () -> System.out.println(\"Hello\");" }
    ],
    quiz: [
      { q: "Singleton ক্লাসের Constructor-এর Access Modifier কী হতে হবে?", opts: ["public", "protected", "private", "default"], ans: 2, exp: "বাইরে থেকে new দিয়ে অবজেক্ট তৈরি আটকাতে constructor অবশ্যই private হবে।" },
      { q: "Functional Interface-এ কয়টি abstract মেথড থাকে?", opts: ["0টি", "ঠিক 1টি", "2টি", "অসংখ্য"], ans: 1, exp: "Functional Interface-এ ঠিক ১টি abstract মেথড থাকে।" },
      { q: "নিচের কোনটি Java-র বিল্ট-ইন Functional Interface?", opts: ["Serializable", "Runnable", "List", "Map"], ans: 1, exp: "Runnable-এ শুধু run() নামে ১টি abstract মেথড আছে।" },
      { q: "Lambda Expression Java-র কোন ভার্সনে যুক্ত হয়?", opts: ["Java 5", "Java 7", "Java 8", "Java 11"], ans: 2, exp: "Java 8-এ Lambda ও Stream API যুক্ত হয়।" },
      { q: "অবজেক্ট তৈরির লজিক আলাদা ক্লাসে সরিয়ে Loose Coupling করতে কোন প্যাটার্ন লাগে?", opts: ["Singleton", "Factory", "Adapter", "Iterator"], ans: 1, exp: "Factory Pattern অবজেক্ট তৈরি এনক্যাপসুলেট করে।" },
      { q: "Stream API কি মূল ArrayList পরিবর্তন (mutate) করে?", opts: ["হ্যাঁ", "না", "শুধু filter করলে", "শুধু sort করলে"], ans: 1, exp: "Stream মূল সোর্স কালেকশন বদলায় না।" },
      { q: "সঠিক Lambda সিনট্যাক্স কোনটি?", opts: ["(a, b) => a + b", "(a, b) -> a + b", "(a, b) :: a + b", "func(a, b) -> a + b"], ans: 1, exp: "Java Lambda-তে -> অ্যারো অপারেটর ব্যবহৃত হয়।" },
      { q: "System.out::println এটি কীসের উদাহরণ?", opts: ["Method Reference", "Constructor", "Annotation", "Generics"], ans: 0, exp: ":: অপারেটরটি Java 8 Method Reference।" },
      { q: "Stream-এ কোনটি Terminal Operation?", opts: ["filter()", "map()", "sorted()", "forEach()"], ans: 3, exp: "forEach() এবং collect() হলো Terminal Operation; filter/map হলো Intermediate।" },
      { q: "মাল্টিথ্রেড এনভায়রনমেন্টে Singleton সেফ করতে getInstance()-এ কী যুক্ত করা হয়?", opts: ["transient", "synchronized", "abstract", "volatile only"], ans: 1, exp: "synchronized (বা Double-Checked Locking) রেস কন্ডিশন আটকায়।" }
    ],
    shortQuestions: [
      { q: "Thread-Safe Singleton ক্লাসের সম্পূর্ণ Java কোড লেখো।", a: "private static DB inst; private DB(){} public static synchronized DB getInstance(){ if(inst==null) inst=new DB(); return inst; }" },
      { q: "Functional Interface ও Lambda Expression উদাহরণসহ ব্যাখ্যা করো।", a: "১টি abstract মেথডযুক্ত ইন্টারফেস হলো Functional Interface; Lambda যেমন (a,b)->a+b দিয়ে কম কোডে এটি ইমপ্লিমেন্ট করা যায়।" },
      { q: "Factory Design Pattern কেন ব্যবহার করা হয়?", a: "ক্লায়েন্ট কোডকে কনক্রিট ক্লাসের new কীওয়ার্ড থেকে মুক্ত রেখে Loose Coupling ও সহজ মেইনটেন্যান্স নিশ্চিত করতে।" }
    ],
    mindMap: {
      root: "L-14: Patterns, Lambda & Exam",
      branches: [
        { name: "Design Patterns", children: ["Singleton (1 Instance)", "Factory (Loose Coupling)", "Observer (Event/Swing)"] },
        { name: "Java 8+ Functional", children: ["@FunctionalInterface", "Lambda (x) -> x*2", "Method Ref (::)"] },
        { name: "Stream Pipeline", children: ["filter()", "map()", "collect() / forEach()"] },
        { name: "LU Final Mastery", children: ["Trace Code First", "Draw Memory Diagrams", "Short Working Snippets"] }
      ]
    },
    faq: [
      { q: "Functional Interface-এ কি default বা static মেথড থাকতে পারে?", a: "হ্যাঁ! যত ইচ্ছা default ও static মেথড থাকতে পারে, কিন্তু abstract মেথড অবশ্যই ঠিক ১টি হতে হবে।" }
    ]
  }
});
