/* CSE-3112 Java OOP Lab — Verified Tracing Studio & Broken Code Doctor 2.0 Data
   All runnable Java programs, inputs, outputs, and execution traces are precomputed
   and verified against OpenJDK 17.0.x (not a fake browser JVM). */
(function () {
  "use strict";

  const TOPICS = [
    { id: "basics", label: "Variables, Operators & Loops" },
    { id: "arrays_strings", label: "Arrays, Scanner & String Pool" },
    { id: "classes_constructors", label: "Classes, Objects & this" },
    { id: "static_instance", label: "Static vs Instance" },
    { id: "encapsulation", label: "Encapsulation & Access" },
    { id: "inheritance_super", label: "Inheritance, super & Chaining" },
    { id: "overload_override", label: "Overloading vs Overriding" },
    { id: "polymorphism_abstract", label: "Polymorphism, Abstract & Interface" },
    { id: "exceptions", label: "Exception Handling" }
  ];

  // =========================================================================
  // 1. JAVA CODE TRACING STUDIO PROGRAMS (Precomputed · Verified on OpenJDK 17)
  // =========================================================================
  const TRACING_PROGRAMS = [
    // --- 1. Basics (Easy · LU PYQ) ---
    {
      id: "tr_basics_concat",
      topic: "basics",
      topicLabel: "Variables, Operators & Loops",
      level: "Easy",
      source: "LU PYQ",
      title: "Operator Precedence, Pre/Post Increment & Loop Trace",
      summary: "LU Mid PYQ-এর String concatenation ফাঁদ (5 + 3 + \"Java\" + 5 + 3) এবং continue-সহ লুপ ট্রেস।",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "public class BasicsTrace {",
        "    public static void main(String[] args) {",
        "        System.out.println(5 + 3 + \"Java\" + 5 + 3);",
        "        int sum = 0;",
        "        for (int i = 1; i <= 4; i++) {",
        "            if (i == 3) continue;",
        "            sum += i * 2;",
        "        }",
        "        int x = 5;",
        "        int y = x++ + ++x;",
        "        System.out.println(\"sum=\" + sum + \", x=\" + x + \", y=\" + y);",
        "    }",
        "}"
      ],
      expectedOutput: "8Java53\nsum=14, x=7, y=12",
      englishExplanation: "Java evaluates '+' left-to-right: 5 + 3 evaluates numerically to 8, then 8 + \"Java\" becomes \"8Java\", so the remaining +5 and +3 perform string concatenation yielding \"8Java53\". In the loop, i=3 is skipped by continue, so sum = 2 + 4 + 8 = 14. Finally, x++ yields 5 (x becomes 6), then ++x increments x to 7 and yields 7, so y = 5 + 7 = 12.",
      bengaliExplanation: "'+' বাম থেকে ডানে চলে—আগে 5+3=8 যোগ হয়, তারপর \"Java\" পেলে পুরোটা String হয়ে যায়, তাই পরের 5 আর 3 পাশে বসে 8Java53 হয়। লুপে i==3 স্কিপ হওয়ায় sum=2+4+8=14। আর x++ আগে 5 দিয়ে x=6 করে, তারপর ++x করে 7 বানায়, ফলে y=5+7=12।",
      uml: [
        { name: "BasicsTrace", relation: "", parent: "", fields: [], methods: ["+ main(args: String[]): void {static}"] }
      ],
      steps: [
        { line: 2, why: "JVM প্রোগ্রামের এন্ট্রি পয়েন্ট main() মেথড শুরু করছে।", before: "—", after: "Frame: main()", call: "BasicsTrace.main(args)", frames: ["main()"], vars: [], heap: [], out: "", next: "Line 3 চলবে।" },
        { line: 3, why: "বাম থেকে ডানে 5+3=8, তারপর \"Java\" যোগ হয়ে String \"8Java\", এরপর \"5\" ও \"3\" কনক্যাটিনেট হয়ে প্রিন্ট হবে।", before: "out = \"\"", after: "out = \"8Java53\"", call: "PrintStream.println()", frames: ["main()"], vars: [], heap: ["[Pool] \"Java\""], out: "8Java53", next: "Line 4-এ sum ইনিশিয়ালাইজ হবে।" },
        { line: 4, why: "লোকাল ভ্যারিয়েবল sum = 0 তৈরি হলো main() স্ট্যাক ফ্রেমে।", before: "sum: (uninitialized)", after: "sum = 0", call: "—", frames: ["main()"], vars: ["sum = 0"], heap: [], out: "8Java53", next: "Line 5-এ for লুপ শুরু হবে।" },
        { line: 5, why: "লুপের ১ম ইটারেশন: i = 1, শর্ত 1 <= 4 সত্য (true)।", before: "i: —", after: "i = 1", call: "—", frames: ["main()"], vars: ["sum = 0", "i = 1"], heap: [], out: "8Java53", next: "Line 6-এ if চেক হবে।" },
        { line: 6, why: "i == 3 (1 == 3) মিথ্যা (false), তাই continue স্কিপ হবে।", before: "i = 1", after: "Branch skipped", call: "—", frames: ["main()"], vars: ["sum = 0", "i = 1"], heap: [], out: "8Java53", next: "Line 7 চলবে।" },
        { line: 7, why: "sum += 1 * 2 → sum = 0 + 2 = 2।", before: "sum = 0", after: "sum = 2", call: "—", frames: ["main()"], vars: ["sum = 2", "i = 1"], heap: [], out: "8Java53", next: "Line 5-এ i++ হয়ে i = 2 হবে।" },
        { line: 5, why: "২য় ইটারেশন: i = 2, শর্ত 2 <= 4 সত্য।", before: "i = 1", after: "i = 2", call: "—", frames: ["main()"], vars: ["sum = 2", "i = 2"], heap: [], out: "8Java53", next: "Line 6 চেক করে false হলে Line 7 চলবে।" },
        { line: 7, why: "i == 3 মিথ্যা হওয়ায় sum += 2 * 2 → sum = 2 + 4 = 6।", before: "sum = 2", after: "sum = 6", call: "—", frames: ["main()"], vars: ["sum = 6", "i = 2"], heap: [], out: "8Java53", next: "Line 5-এ i++ হয়ে i = 3 হবে।" },
        { line: 6, why: "৩য় ইটারেশন (i = 3): i == 3 সত্য (true)! continue সরাসরি Line 7 স্কিপ করে লুপের পরের ধাপে পাঠাবে।", before: "sum = 6, i = 3", after: "Line 7 skipped!", call: "—", frames: ["main()"], vars: ["sum = 6", "i = 3"], heap: [], out: "8Java53", next: "Line 5-এ i++ হয়ে i = 4 হবে।" },
        { line: 7, why: "৪র্থ ইটারেশন (i = 4): i == 3 মিথ্যা, তাই sum += 4 * 2 → sum = 6 + 8 = 14। এরপর i=5 হয়ে লুপ শেষ।", before: "sum = 6, i = 4", after: "sum = 14 (loop ends)", call: "—", frames: ["main()"], vars: ["sum = 14"], heap: [], out: "8Java53", next: "Line 9 চলবে।" },
        { line: 9, why: "লোকাল ভ্যারিয়েবল x = 5 তৈরি হলো।", before: "x: —", after: "x = 5", call: "—", frames: ["main()"], vars: ["sum = 14", "x = 5"], heap: [], out: "8Java53", next: "Line 10-এ x++ + ++x হিসাব হবে।" },
        { line: 10, why: "বাম অংশ x++ আগে 5 রিটার্ন করে x-কে 6 বানায়; ডান অংশ ++x আগে x-কে 7 বানিয়ে 7 রিটার্ন করে। তাই y = 5 + 7 = 12।", before: "x = 5, y = —", after: "x = 7, y = 12", call: "—", frames: ["main()"], vars: ["sum = 14", "x = 7", "y = 12"], heap: [], out: "8Java53", next: "Line 11-এ ফাইনাল আউটপুট প্রিন্ট হবে।" },
        { line: 11, why: "sum=14, x=7, y=12 কনসোলে প্রিন্ট হলো।", before: "out = \"8Java53\"", after: "out += \"sum=14, x=7, y=12\"", call: "PrintStream.println()", frames: ["main()"], vars: ["sum = 14", "x = 7", "y = 12"], heap: [], out: "8Java53\nsum=14, x=7, y=12", next: "main() শেষ।" }
      ]
    },

    // --- 2. Arrays, Scanner & String Pool (Exam · LU PYQ) ---
    {
      id: "tr_string_pool_array",
      topic: "arrays_strings",
      topicLabel: "Arrays, Scanner & String Pool",
      level: "Exam",
      source: "LU PYQ",
      title: "String Pool, Immutability, Scanner Buffer & Array Mutation",
      summary: "String Pool বনাম Heap (== vs .equals()), String immutability, Scanner nextLine() বাফার ক্লিয়ার এবং মেথডে Array রেফারেন্স পরিবর্তন।",
      input: "66\nHussain",
      javaVersion: "OpenJDK 17",
      code: [
        "import java.util.Scanner;",
        "",
        "public class StringAndArrayTrace {",
        "    static void boost(int[] marks) {",
        "        marks[0] += 5;",
        "    }",
        "    public static void main(String[] args) {",
        "        Scanner sc = new Scanner(\"66\\nHussain\\n\");",
        "        int batch = sc.nextInt();",
        "        sc.nextLine();",
        "        String student = sc.nextLine();",
        "        String a = \"LU\";",
        "        String b = \"LU\";",
        "        String c = new String(\"LU\");",
        "        a.concat(\" CSE\");",
        "        int[] scores = {80, 85};",
        "        boost(scores);",
        "        System.out.println(batch + \"-\" + student);",
        "        System.out.println((a == b) + \" \" + (a == c) + \" \" + a.equals(c));",
        "        System.out.println(a + \" | score0=\" + scores[0]);",
        "    }",
        "}"
      ],
      expectedOutput: "66-Hussain\ntrue false true\nLU | score0=85",
      englishExplanation: "After sc.nextInt() reads 66, the leftover newline is consumed by sc.nextLine(), allowing student to read \"Hussain\". String literals a and b share the same interned object in the String Pool (a == b is true), while c creates a separate Heap object (a == c is false, a.equals(c) is true). Calling a.concat(\" CSE\") without reassigning leaves a unchanged (\"LU\") because Strings are immutable. Passing scores to boost() copies the array reference, so marks[0] += 5 mutates the original array to 85.",
      bengaliExplanation: "nextInt()-এর পর বাড়তি sc.nextLine() বাফারের '\\n' মুছে দেওয়ায় student সঠিকভাবে \"Hussain\" পড়েছে। \"LU\" লিটারাল হওয়ায় a ও b String Pool-এর একই অবজেক্ট শেয়ার করে, কিন্তু new String(\"LU\") Heap-এ আলাদা অবজেক্ট বানায়। a.concat(\" CSE\") রি-অ্যাসাইন না করায় a \"LU\"-ই থাকে। আর Array রেফারেন্স পাস হওয়ায় boost() মূল scores[0]-কে 85 করে দিয়েছে।",
      uml: [
        { name: "StringAndArrayTrace", relation: "", parent: "", fields: [], methods: ["+ boost(marks: int[]): void {static}", "+ main(args: String[]): void {static}"] }
      ],
      steps: [
        { line: 8, why: "ইনপুট স্ট্রিম \"66\\nHussain\\n\" দিয়ে Scanner অবজেক্ট তৈরি হলো।", before: "—", after: "sc ──▶ #S1", call: "new Scanner(...)", frames: ["main()"], vars: ["sc ──▶ #S1"], heap: ["#S1 Scanner { buf: \"66\\nHussain\\n\" }"], out: "", next: "Line 9-এ nextInt() চলবে।" },
        { line: 9, why: "sc.nextInt() শুধু 66 পড়ে, কিন্তু '\\n' বাফারেই রেখে দেয়।", before: "buf=\"66\\nHussain\\n\"", after: "batch = 66, buf=\"\\nHussain\\n\"", call: "sc.nextInt()", frames: ["main()"], vars: ["batch = 66"], heap: ["#S1 Scanner { buf: \"\\nHussain\\n\" }"], out: "", next: "Line 10-এ বাফার ক্লিয়ার হবে।" },
        { line: 10, why: "বাড়তি sc.nextLine() বাফারের অবশিষ্ট '\\n' খেয়ে ফেলে; এটা না দিলে পরের লাইনে student খালি (\"\") হতো!", before: "buf=\"\\nHussain\\n\"", after: "buf=\"Hussain\\n\"", call: "sc.nextLine()", frames: ["main()"], vars: ["batch = 66"], heap: ["#S1 Scanner { buf: \"Hussain\\n\" }"], out: "", next: "Line 11-এ student পড়া হবে।" },
        { line: 11, why: "sc.nextLine() পুরো \"Hussain\" স্ট্রিং পড়ে Heap-এ রাখে।", before: "student: —", after: "student ──▶ #H1(\"Hussain\")", call: "sc.nextLine()", frames: ["main()"], vars: ["batch = 66", "student ──▶ #H1"], heap: ["#H1 String \"Hussain\""], out: "", next: "Line 12-এ String literal a তৈরি হবে।" },
        { line: 12, why: "লিটারাল \"LU\" String Constant Pool-এ (Pool#1) স্টোর হলো।", before: "a: —", after: "a ──▶ Pool#1", call: "—", frames: ["main()"], vars: ["batch = 66", "student ──▶ #H1", "a ──▶ Pool#1"], heap: ["[Pool] Pool#1: \"LU\""], out: "", next: "Line 13 চলবে।" },
        { line: 13, why: "Pool-এ \"LU\" আগেই আছে! তাই b নতুন অবজেক্ট না বানিয়ে Pool#1-ই শেয়ার করল।", before: "b: —", after: "b ──▶ Pool#1 (shared!)", call: "—", frames: ["main()"], vars: ["a ──▶ Pool#1", "b ──▶ Pool#1"], heap: ["[Pool] Pool#1: \"LU\""], out: "", next: "Line 14-এ new String() চলবে।" },
        { line: 14, why: "new String(\"LU\") জোর করে Heap-এ সম্পূর্ণ আলাদা অবজেক্ট #H2 তৈরি করল।", before: "c: —", after: "c ──▶ #H2 (Heap)", call: "new String(\"LU\")", frames: ["main()"], vars: ["a ──▶ Pool#1", "b ──▶ Pool#1", "c ──▶ #H2"], heap: ["[Pool] Pool#1: \"LU\"", "[Heap] #H2: \"LU\""], out: "", next: "Line 15-এ immutability টেস্ট।" },
        { line: 15, why: "a.concat(\" CSE\") নতুন \"LU CSE\" বানাল কিন্তু কোনো ভ্যারিয়েবলে সেভ না করায় সেটি হারিয়ে গেল; a অপরিবর্তিত (\"LU\")!", before: "a = \"LU\"", after: "a = \"LU\" (unchanged!)", call: "String.concat()", frames: ["main()"], vars: ["a ──▶ Pool#1", "b ──▶ Pool#1", "c ──▶ #H2"], heap: ["[Pool] Pool#1: \"LU\"", "[Heap] #H2: \"LU\"", "[Heap] (discarded): \"LU CSE\""], out: "", next: "Line 16-এ int[] scores তৈরি হবে।" },
        { line: 16, why: "Heap-এ int[] অ্যারে #A1 {80, 85} তৈরি হলো।", before: "scores: —", after: "scores ──▶ #A1[80, 85]", call: "—", frames: ["main()"], vars: ["scores ──▶ #A1"], heap: ["[Pool] Pool#1: \"LU\"", "[Heap] #H2: \"LU\"", "[Heap] #A1 int[]: [80, 85]"], out: "", next: "Line 17-এ boost(scores) কল হবে।" },
        { line: 17, why: "boost(scores) কল হলো—অ্যারের রেফারেন্স #A1 কপি হয়ে নতুন স্ট্যাক ফ্রেম boost()-এর marks-এ গেল।", before: "Stack: [main]", after: "Stack: [main, boost]", call: "boost(#A1)", frames: ["main()", "boost(marks ──▶ #A1)"], vars: ["marks ──▶ #A1"], heap: ["[Heap] #A1 int[]: [80, 85]"], out: "", next: "Line 5 চলবে।" },
        { line: 5, why: "marks[0] += 5 সরাসরি Heap-এর #A1[0]-কে 80 থেকে 85 করে দিল! এরপর boost() ফ্রেম পপ হবে।", before: "#A1[0] = 80", after: "#A1[0] = 85", call: "return to main()", frames: ["main()", "boost(marks ──▶ #A1)"], vars: ["marks ──▶ #A1"], heap: ["[Heap] #A1 int[]: [85, 85]"], out: "", next: "Line 18-এ প্রিন্ট শুরু হবে।" },
        { line: 18, why: "batch (66) ও student (\"Hussain\") প্রিন্ট হলো।", before: "out=\"\"", after: "out=\"66-Hussain\"", call: "println()", frames: ["main()"], vars: ["batch = 66", "student ──▶ #H1"], heap: ["[Heap] #A1 int[]: [85, 85]"], out: "66-Hussain", next: "Line 19 চলবে।" },
        { line: 19, why: "a==b (true: দুটোই Pool#1), a==c (false: Pool#1 ≠ #H2), a.equals(c) (true: টেক্সট \"LU\" এক)।", before: "out=\"66-Hussain\"", after: "out += \"true false true\"", call: "println()", frames: ["main()"], vars: ["a ──▶ Pool#1", "b ──▶ Pool#1", "c ──▶ #H2"], heap: ["[Pool] Pool#1: \"LU\"", "[Heap] #H2: \"LU\""], out: "66-Hussain\ntrue false true", next: "Line 20 চলবে।" },
        { line: 20, why: "a এখনো \"LU\" এবং scores[0] এখন 85 প্রিন্ট হলো।", before: "a=\"LU\", scores[0]=85", after: "Program finished", call: "println()", frames: ["main()"], vars: ["a ──▶ Pool#1", "scores ──▶ #A1"], heap: ["[Heap] #A1 int[]: [85, 85]"], out: "66-Hussain\ntrue false true\nLU | score0=85", next: "সমাপ্ত।" }
      ]
    },

    // --- 3. Classes, Objects, Constructors & this (Exam · LU PYQ) ---
    {
      id: "tr_ctor_this_alias",
      topic: "classes_constructors",
      topicLabel: "Classes, Objects & this",
      level: "Exam",
      source: "LU PYQ",
      title: "Constructor Chaining (this), Reference Aliasing & Pass-by-Value",
      summary: "this(...) দিয়ে কনস্ট্রাক্টর চেইনিং, রেফারেন্স অ্যালিয়াসিং (b2 = b1) এবং মেথডের ভেতরে প্যারামিটার রি-অ্যাসাইন করলে কেন মূল রেফারেন্স বদলায় না।",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "class Box {",
        "    int w;",
        "    String tag;",
        "    Box() {",
        "        this(5, \"Default\");",
        "    }",
        "    Box(int w, String tag) {",
        "        this.w = w;",
        "        this.tag = tag;",
        "    }",
        "}",
        "public class BoxTrace {",
        "    static void mutateAndReassign(Box x) {",
        "        x.w = 20;",
        "        x = new Box(99, \"Temp\");",
        "    }",
        "    public static void main(String[] args) {",
        "        Box b1 = new Box();",
        "        Box b2 = b1;",
        "        mutateAndReassign(b2);",
        "        System.out.println(b1.w + \" \" + b1.tag);",
        "        System.out.println(b2 == b1);",
        "    }",
        "}"
      ],
      expectedOutput: "20 Default\ntrue",
      englishExplanation: "new Box() invokes the no-arg constructor, which chains to Box(5, \"Default\") via this(...), creating object #B1. b2 = b1 copies the reference to #B1 (aliasing). In mutateAndReassign(b2), Java passes a copy of reference #B1 into x: x.w = 20 modifies #B1.w to 20, but x = new Box(99, \"Temp\") only redirects local parameter x to #B2 without changing b1 or b2. Hence b1.w is 20 and b2 == b1 remains true.",
      bengaliExplanation: "new Box() কল করলে this(5, \"Default\") দিয়ে প্যারামিটারাইজড কনস্ট্রাক্টর চলে #B1 বানায়। b2 = b1 একই অবজেক্ট #B1-কে পয়েন্ট করে। মেথডে x.w = 20 আসল #B1-কে বদলে 20 করে, কিন্তু x = new Box(99, \"Temp\") শুধু লোকাল প্যারামিটার x-এর অ্যাড্রেস বদলায়—caller-এর b1 বা b2 বদলায় না!",
      uml: [
        { name: "Box", relation: "", parent: "", fields: ["~ w: int", "~ tag: String"], methods: ["~ Box()", "~ Box(w: int, tag: String)"] },
        { name: "BoxTrace", relation: "uses", parent: "Box", fields: [], methods: ["~ mutateAndReassign(x: Box): void {static}", "+ main(args: String[]): void {static}"] }
      ],
      steps: [
        { line: 18, why: "new Box() কল হয়ে Heap-এ #B1 অ্যালোকেট হলো এবং no-arg Constructor Box() কল হলো।", before: "b1: —", after: "Calling Box()", call: "new Box()", frames: ["main()", "Box()"], vars: [], heap: ["#B1 Box { w: 0, tag: null }"], out: "", next: "Line 5-এ this(5, \"Default\") চলবে।" },
        { line: 5, why: "this(5, \"Default\") একই ক্লাসের ২-প্যারামিটার কনস্ট্রাক্টরে চেইন করল।", before: "#B1 { w:0, tag:null }", after: "Chaining to Box(5, \"Default\")", call: "this(5, \"Default\")", frames: ["main()", "Box()", "Box(5, \"Default\")"], vars: ["w = 5", "tag = \"Default\""], heap: ["#B1 Box { w: 0, tag: null }"], out: "", next: "Line 8 ও 9-এ ফিল্ড সেট হবে।" },
        { line: 8, why: "this.w = 5 এবং Line 9-এ this.tag = \"Default\" সেট হয়ে b1-এ #B1 রেফারেন্স রিটার্ন হলো।", before: "#B1 { w:0, tag:null }", after: "#B1 { w:5, tag:\"Default\" }", call: "return #B1", frames: ["main()"], vars: ["b1 ──▶ #B1"], heap: ["#B1 Box { w: 5, tag: \"Default\" }"], out: "", next: "Line 19 চলবে।" },
        { line: 19, why: "Reference Aliasing: b2 = b1 নতুন অবজেক্ট বানায়নি, b2-ও এখন #B1-কেই পয়েন্ট করছে।", before: "b2: —", after: "b2 ──▶ #B1", call: "—", frames: ["main()"], vars: ["b1 ──▶ #B1", "b2 ──▶ #B1"], heap: ["#B1 Box { w: 5, tag: \"Default\" }"], out: "", next: "Line 20-এ mutateAndReassign(b2) কল হবে।" },
        { line: 20, why: "Pass-by-Value: b2-এর রেফারেন্স কপি (#B1) প্যারামিটার x-এ পাস হলো।", before: "Stack: [main]", after: "x ──▶ #B1", call: "mutateAndReassign(#B1)", frames: ["main()", "mutateAndReassign(x ──▶ #B1)"], vars: ["x ──▶ #B1"], heap: ["#B1 Box { w: 5, tag: \"Default\" }"], out: "", next: "Line 14 চলবে।" },
        { line: 14, why: "x.w = 20 Heap-এর #B1 অবজেক্টের w-কে 5 থেকে 20 করে দিল (এটা b1 ও b2 দুজনেই দেখতে পাবে)।", before: "#B1.w = 5", after: "#B1.w = 20", call: "—", frames: ["main()", "mutateAndReassign(x ──▶ #B1)"], vars: ["x ──▶ #B1"], heap: ["#B1 Box { w: 20, tag: \"Default\" }"], out: "", next: "Line 15 চলবে।" },
        { line: 15, why: "x = new Box(99, \"Temp\") নতুন #B2 বানিয়ে শুধু লোকাল x-কে #B2-তে ঘুরিয়ে দিল; main()-এর b1/b2 এখনো #B1-এই আছে!", before: "x ──▶ #B1", after: "x ──▶ #B2 (main unaffected)", call: "new Box(99, \"Temp\")", frames: ["main()", "mutateAndReassign(x ──▶ #B2)"], vars: ["x ──▶ #B2"], heap: ["#B1 Box { w: 20, tag: \"Default\" }", "#B2 Box { w: 99, tag: \"Temp\" }"], out: "", next: "মেথড শেষ হয়ে Line 21 চলবে।" },
        { line: 21, why: "b1.w এখন 20 এবং b1.tag এখনো \"Default\" প্রিন্ট হলো।", before: "out=\"\"", after: "out=\"20 Default\"", call: "println()", frames: ["main()"], vars: ["b1 ──▶ #B1", "b2 ──▶ #B1"], heap: ["#B1 Box { w: 20, tag: \"Default\" }"], out: "20 Default", next: "Line 22 চলবে।" },
        { line: 22, why: "b2 == b1 → দুটোই #B1 পয়েন্ট করছে, তাই true প্রিন্ট হলো।", before: "b1==#B1, b2==#B1", after: "out += \"true\"", call: "println()", frames: ["main()"], vars: ["b1 ──▶ #B1", "b2 ──▶ #B1"], heap: ["#B1 Box { w: 20, tag: \"Default\" }"], out: "20 Default\ntrue", next: "সমাপ্ত।" }
      ]
    },

    // --- 4. Static vs Instance Members (Exam · LU PYQ) ---
    {
      id: "tr_static_lifecycle",
      topic: "static_instance",
      topicLabel: "Static vs Instance",
      level: "Exam",
      source: "LU PYQ",
      title: "Static Block, Instance Block, Constructor & Shared Counter",
      summary: "ক্লাস লোডে static block কখন চলে (main()-এর আগে!), আর একাধিক অবজেক্টে static counter কীভাবে শেয়ার হয়।",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "public class CounterLab {",
        "    static int total = 0;",
        "    int id;",
        "    static {",
        "        System.out.println(\"S-Block\");",
        "        total = 100;",
        "    }",
        "    {",
        "        total++;",
        "    }",
        "    CounterLab() {",
        "        this.id = total;",
        "        System.out.println(\"Ctor:\" + id);",
        "    }",
        "    public static void main(String[] args) {",
        "        System.out.println(\"Main\");",
        "        CounterLab c1 = new CounterLab();",
        "        CounterLab c2 = new CounterLab();",
        "        System.out.println(\"End:\" + CounterLab.total + \"/\" + c1.id + \"/\" + c2.id);",
        "    }",
        "}"
      ],
      expectedOutput: "S-Block\nMain\nCtor:101\nCtor:102\nEnd:102/101/102",
      englishExplanation: "A static initializer block executes once when the class is loaded into memory, strictly before main() runs, printing \"S-Block\" and setting total = 100. Then main() prints \"Main\". Each new CounterLab() runs the instance initializer block (incrementing shared static total) before the constructor body, assigning c1.id = 101 and c2.id = 102.",
      bengaliExplanation: "ক্লাস লোড হওয়ার সাথে সাথেই main()-এর আগে static block একবার চলে \"S-Block\" প্রিন্ট করে এবং total=100 করে। এরপর প্রতিবার new CounterLab() করলে আগে instance block চলে total++ করে, তারপর Constructor চলে id সেট করে (101, 102)।",
      uml: [
        { name: "CounterLab", relation: "", parent: "", fields: ["~ total: int {static}", "~ id: int"], methods: ["~ CounterLab()", "+ main(args: String[]): void {static}"] }
      ],
      steps: [
        { line: 4, why: "ক্লাস লোড হচ্ছে! main() শুরু হওয়ার আগেই static block একবার এক্সিকিউট হবে।", before: "total = 0", after: "prints \"S-Block\", total = 100", call: "<clinit> (Class Load)", frames: ["<clinit>"], vars: ["[static] total = 100"], heap: [], out: "S-Block", next: "এবার Line 15-এ main() শুরু হবে।" },
        { line: 16, why: "main() শুরু হয়ে \"Main\" প্রিন্ট করল।", before: "out=\"S-Block\"", after: "out += \"Main\"", call: "main()", frames: ["main()"], vars: ["[static] total = 100"], heap: [], out: "S-Block\nMain", next: "Line 17-এ c1 তৈরি হবে।" },
        { line: 9, why: "new CounterLab() চলায় Constructor বডির আগেই instance block চলল → shared total = 101।", before: "total = 100", after: "total = 101", call: "new CounterLab()", frames: ["main()", "CounterLab()"], vars: ["[static] total = 101"], heap: ["#C1 CounterLab { id: 0 }"], out: "S-Block\nMain", next: "Line 12-এ Constructor বডি চলবে।" },
        { line: 12, why: "this.id = 101 সেট হলো এবং Line 13-এ \"Ctor:101\" প্রিন্ট হলো।", before: "#C1.id = 0", after: "#C1.id = 101", call: "println()", frames: ["main()", "CounterLab()"], vars: ["[static] total = 101", "c1 ──▶ #C1"], heap: ["#C1 CounterLab { id: 101 }"], out: "S-Block\nMain\nCtor:101", next: "Line 18-এ c2 তৈরি হবে।" },
        { line: 9, why: "২য় অবজেক্ট c2-এর জন্য আবার instance block চলল (static block আর চলবে না!) → total = 102।", before: "total = 101", after: "total = 102", call: "new CounterLab()", frames: ["main()", "CounterLab()"], vars: ["[static] total = 102", "c1 ──▶ #C1"], heap: ["#C1 CounterLab { id: 101 }", "#C2 CounterLab { id: 0 }"], out: "S-Block\nMain\nCtor:101", next: "Line 12-এ c2.id সেট হবে।" },
        { line: 12, why: "c2.id = 102 সেট হলো এবং \"Ctor:102\" প্রিন্ট হলো।", before: "#C2.id = 0", after: "#C2.id = 102", call: "println()", frames: ["main()"], vars: ["[static] total = 102", "c1 ──▶ #C1", "c2 ──▶ #C2"], heap: ["#C1 CounterLab { id: 101 }", "#C2 CounterLab { id: 102 }"], out: "S-Block\nMain\nCtor:101\nCtor:102", next: "Line 19 চলবে।" },
        { line: 19, why: "শেয়ার্ড total (102), c1.id (101) ও c2.id (102) প্রিন্ট হলো।", before: "—", after: "End:102/101/102", call: "println()", frames: ["main()"], vars: ["[static] total = 102", "c1 ──▶ #C1", "c2 ──▶ #C2"], heap: ["#C1 CounterLab { id: 101 }", "#C2 CounterLab { id: 102 }"], out: "S-Block\nMain\nCtor:101\nCtor:102\nEnd:102/101/102", next: "সমাপ্ত।" }
      ]
    },

    // --- 5. Encapsulation & Access Modifiers (Easy · Course Practice) ---
    {
      id: "tr_encap_bank",
      topic: "encapsulation",
      topicLabel: "Encapsulation & Access",
      level: "Easy",
      source: "Course Practice",
      title: "Encapsulated BankAccount with Validation Guard",
      summary: "private balance ফিল্ড কীভাবে setter/withdraw ভ্যালিডেশন দিয়ে অবৈধ লেনদেন আটকায়।",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "class BankAccount {",
        "    private String owner;",
        "    private double balance;",
        "    public BankAccount(String owner, double initial) {",
        "        this.owner = owner;",
        "        this.balance = initial >= 0 ? initial : 0;",
        "    }",
        "    public boolean withdraw(double amount) {",
        "        if (amount <= 0 || amount > balance) {",
        "            return false;",
        "        }",
        "        balance -= amount;",
        "        return true;",
        "    }",
        "    public double getBalance() { return balance; }",
        "    public String getOwner() { return owner; }",
        "}",
        "public class EncapTrace {",
        "    public static void main(String[] args) {",
        "        BankAccount acc = new BankAccount(\"Rashed\", 500.0);",
        "        System.out.println(acc.withdraw(700.0));",
        "        System.out.println(acc.withdraw(150.0));",
        "        System.out.println(acc.getOwner() + \":\" + acc.getBalance());",
        "    }",
        "}"
      ],
      expectedOutput: "false\ntrue\nRashed:350.0",
      englishExplanation: "Because balance is private, external code can only change it through withdraw(). The first call withdraw(700.0) fails the guard (700 > 500) and returns false without changing balance. The second call withdraw(150.0) succeeds, reducing balance to 350.0 and returning true.",
      bengaliExplanation: "balance প্রাইভেট হওয়ায় বাইরে থেকে সরাসরি বদলানো যায় না। ৭০০ টাকা তুলতে গেলে (700 > 500) গার্ড কন্ডিশন false রিটার্ন করে ব্যালেন্স নিরাপদ রাখে; পরের ১৫০ টাকা বৈধ হওয়ায় balance কমে 350.0 হয়।",
      uml: [
        { name: "BankAccount", relation: "", parent: "", fields: ["- owner: String", "- balance: double"], methods: ["+ BankAccount(owner: String, initial: double)", "+ withdraw(amount: double): boolean", "+ getBalance(): double", "+ getOwner(): String"] }
      ],
      steps: [
        { line: 20, why: "BankAccount(\"Rashed\", 500.0) কনস্ট্রাক্টর কল হয়ে #BA1 তৈরি হলো; initial >= 0 সত্য হওয়ায় balance = 500.0।", before: "acc: —", after: "acc ──▶ #BA1 { owner:\"Rashed\", balance:500.0 }", call: "new BankAccount()", frames: ["main()"], vars: ["acc ──▶ #BA1"], heap: ["#BA1 BankAccount { owner: \"Rashed\", balance: 500.0 }"], out: "", next: "Line 21-এ withdraw(700.0) কল হবে।" },
        { line: 9, why: "withdraw(700.0): শর্ত amount > balance (700.0 > 500.0) সত্য! তাই Line 10 থেকে false রিটার্ন হবে।", before: "balance = 500.0, amount = 700.0", after: "returns false (balance unchanged)", call: "acc.withdraw(700.0)", frames: ["main()", "withdraw(700.0)"], vars: ["amount = 700.0"], heap: ["#BA1 BankAccount { owner: \"Rashed\", balance: 500.0 }"], out: "false", next: "Line 22-এ withdraw(150.0) কল হবে।" },
        { line: 12, why: "withdraw(150.0): ভ্যালিডেশন পাস! balance = 500.0 - 150.0 = 350.0 এবং true রিটার্ন হলো।", before: "balance = 500.0, amount = 150.0", after: "balance = 350.0, returns true", call: "acc.withdraw(150.0)", frames: ["main()", "withdraw(150.0)"], vars: ["amount = 150.0"], heap: ["#BA1 BankAccount { owner: \"Rashed\", balance: 350.0 }"], out: "false\ntrue", next: "Line 23-এ getter কল হবে।" },
        { line: 23, why: "getOwner() ও getBalance() দিয়ে \"Rashed:350.0\" প্রিন্ট হলো।", before: "—", after: "out += \"Rashed:350.0\"", call: "println()", frames: ["main()"], vars: ["acc ──▶ #BA1"], heap: ["#BA1 BankAccount { owner: \"Rashed\", balance: 350.0 }"], out: "false\ntrue\nRashed:350.0", next: "সমাপ্ত।" }
      ]
    },

    // --- 6. Inheritance, super & Constructor Chaining (Challenge · LU PYQ!) ---
    {
      id: "tr_pyq_device_laptop",
      topic: "inheritance_super",
      topicLabel: "Inheritance, super & Chaining",
      level: "Challenge",
      source: "LU PYQ",
      title: "LU Mid PYQ Trap: Parent Constructor Calling Overridden Method",
      summary: "LU-এর বিখ্যাত কঠিন Mid প্রশ্ন! super() চলার সময় Device() থেকে show() কল হলে ডায়নামিক ডিসপ্যাচে Laptop.show() চলে—তখন price থাকে 0!",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "class Device {",
        "    Device() {",
        "        System.out.println(\"Device ctor\");",
        "        show();",
        "    }",
        "    void show() {",
        "        System.out.println(\"Device\");",
        "    }",
        "}",
        "class Laptop extends Device {",
        "    int price;",
        "    Laptop() {",
        "        super();",
        "        this.price = 50000;",
        "        show();",
        "    }",
        "    @Override",
        "    void show() {",
        "        System.out.println(\"Laptop price: \" + price);",
        "    }",
        "}",
        "public class DeviceTrace {",
        "    public static void main(String[] args) {",
        "        Laptop l = new Laptop();",
        "    }",
        "}"
      ],
      expectedOutput: "Device ctor\nLaptop price: 0\nLaptop price: 50000",
      englishExplanation: "When new Laptop() executes, JVM allocates a Laptop object with default field value price = 0 and calls Laptop(), which invokes super() (Device()) first. Inside Device(), \"Device ctor\" is printed and show() is called. Because the runtime object is a Laptop and show() is overridden, dynamic method dispatch invokes Laptop.show() BEFORE this.price = 50000 executes, printing \"Laptop price: 0\". After Device() finishes, Laptop() sets price = 50000 and calls show() again, printing \"Laptop price: 50000\".",
      bengaliExplanation: "খুবই জরুরি PYQ ট্র্যাপ! new Laptop() করলে শুরুতে price-এর ডিফল্ট মান 0 থাকে। Laptop() প্রথমে super() দিয়ে Device() চালায়। Device()-এর ভেতর show() কল হলে ডায়নামিক ডিসপ্যাচে Laptop.show() চলে (Device.show() নয়!), আর তখনো this.price = 50000 না চলায় প্রিন্ট হয় \"Laptop price: 0\"! এরপর price=50000 হয়ে আবার show() প্রিন্ট করে \"Laptop price: 50000\"।",
      uml: [
        { name: "Laptop", relation: "extends (IS-A △)", parent: "Device", fields: ["~ price: int"], methods: ["~ Laptop()", "~ show(): void"] }
      ],
      steps: [
        { line: 24, why: "new Laptop() Heap-এ #L1 অবজেক্ট বানাল (ডিফল্ট price = 0) এবং Laptop() কনস্ট্রাক্টর কল করল।", before: "l: —", after: "#L1 Laptop { price: 0 }", call: "new Laptop()", frames: ["main()", "Laptop()"], vars: [], heap: ["#L1 Laptop (extends Device) { price: 0 }"], out: "", next: "Line 13-এ super() কল হবে।" },
        { line: 13, why: "super() প্যারেন্ট কনস্ট্রাক্টর Device() কল করল (this.price = 50000 এখনো চলেনি!)।", before: "#L1.price = 0", after: "Entering Device()", call: "super() -> Device()", frames: ["main()", "Laptop()", "Device()"], vars: [], heap: ["#L1 Laptop { price: 0 }"], out: "", next: "Line 3 চলবে।" },
        { line: 3, why: "Device() কনস্ট্রাক্টর \"Device ctor\" প্রিন্ট করল।", before: "out=\"\"", after: "out=\"Device ctor\"", call: "println()", frames: ["main()", "Laptop()", "Device()"], vars: [], heap: ["#L1 Laptop { price: 0 }"], out: "Device ctor", next: "Line 4-এ show() কল হবে—এখানেই আসল ট্র্যাপ!" },
        { line: 4, why: "আসল অবজেক্ট #L1 হলো Laptop! তাই Dynamic Dispatch-এ Device.show() নয়, ওভাররাইড করা Laptop.show() (Line 18) কল হবে!", before: "#L1.price = 0", after: "Dispatches to Laptop.show()", call: "this.show() -> Laptop.show()", frames: ["main()", "Laptop()", "Device()", "Laptop.show()"], vars: [], heap: ["#L1 Laptop { price: 0 }"], out: "Device ctor", next: "Line 19 চলবে।" },
        { line: 19, why: "Laptop.show() চলল, কিন্তু price এখনো ডিফল্ট 0! তাই \"Laptop price: 0\" প্রিন্ট হলো।", before: "price = 0", after: "out += \"Laptop price: 0\"", call: "println()", frames: ["main()", "Laptop()", "Device()", "Laptop.show()"], vars: [], heap: ["#L1 Laptop { price: 0 }"], out: "Device ctor\nLaptop price: 0", next: "Device() শেষ হয়ে Line 14-এ ফিরবে।" },
        { line: 14, why: "এবার Laptop() কনস্ট্রাক্টর this.price = 50000 অ্যাসাইন করল।", before: "#L1.price = 0", after: "#L1.price = 50000", call: "—", frames: ["main()", "Laptop()"], vars: [], heap: ["#L1 Laptop { price: 50000 }"], out: "Device ctor\nLaptop price: 0", next: "Line 15-এ আবার show() কল হবে।" },
        { line: 19, why: "দ্বিতীয়বার Laptop.show() চলে এখন \"Laptop price: 50000\" প্রিন্ট করল এবং l ──▶ #L1 সেট হলো।", before: "#L1.price = 50000", after: "out += \"Laptop price: 50000\"", call: "Laptop.show()", frames: ["main()"], vars: ["l ──▶ #L1"], heap: ["#L1 Laptop { price: 50000 }"], out: "Device ctor\nLaptop price: 0\nLaptop price: 50000", next: "সমাপ্ত।" }
      ]
    },

    // --- 7. Method Overloading vs Overriding + Field Hiding (Exam · LU PYQ) ---
    {
      id: "tr_overload_override_hiding",
      topic: "overload_override",
      topicLabel: "Overloading vs Overriding",
      level: "Exam",
      source: "LU PYQ",
      title: "Field Hiding (a.x) vs Overriding (a.f()) vs Static Hiding",
      summary: "LU Mid-এর সবচেয়ে জনপ্রিয় ৩টি ফাঁদ এক প্রোগ্রামে: Field কখনো override হয় না, static method hide হয়, শুধু instance method override হয়!",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "class Parent {",
        "    int x = 5;",
        "    static void tag() { System.out.println(\"P-static\"); }",
        "    void show() { System.out.println(\"P-show\"); }",
        "    void calc(int a) { System.out.println(\"int:\" + a); }",
        "    void calc(double a) { System.out.println(\"double:\" + a); }",
        "}",
        "class Child extends Parent {",
        "    int x = 9;",
        "    static void tag() { System.out.println(\"C-static\"); }",
        "    @Override",
        "    void show() { System.out.println(\"C-show\"); }",
        "}",
        "public class DispatchTrace {",
        "    public static void main(String[] args) {",
        "        Parent ref = new Child();",
        "        System.out.println(\"x=\" + ref.x);",
        "        ref.tag();",
        "        ref.show();",
        "        ref.calc(7);",
        "        ref.calc(7.5);",
        "    }",
        "}"
      ],
      expectedOutput: "x=5\nP-static\nC-show\nint:7\ndouble:7.5",
      englishExplanation: "With Parent ref = new Child(), field access (ref.x) and static method calls (ref.tag()) are resolved at compile time using the reference type (Parent), printing x=5 and P-static. Instance method ref.show() is overridden and resolved at runtime using the actual Child object, printing C-show. Overloaded calc(7) and calc(7.5) are resolved at compile time by argument type.",
      bengaliExplanation: "Parent ref = new Child() হলে: ১) ফিল্ড (ref.x) কখনো override হয় না → Reference টাইপ Parent-এর 5 দেয়। ২) static মেথড (ref.tag()) hide হয় → Parent-এর P-static দেয়। ৩) শুধু instance মেথড ref.show() রানটাইমে Child-এর C-show দেয়। ৪) calc(7) ও calc(7.5) কম্পাইল টাইমে Overloading দিয়ে ঠিক হয়।",
      uml: [
        { name: "Child", relation: "extends (IS-A △)", parent: "Parent", fields: ["~ x: int"], methods: ["~ tag(): void {static}", "~ show(): void"] }
      ],
      steps: [
        { line: 16, why: "Upcasting: Reference টাইপ Parent, কিন্তু Heap-এ তৈরি অবজেক্ট #CH1 হলো Child (যার ভেতর Parent.x=5 ও Child.x=9 দুটোই আছে)।", before: "ref: —", after: "ref (Parent) ──▶ #CH1 (Child)", call: "new Child()", frames: ["main()"], vars: ["ref (Parent) ──▶ #CH1"], heap: ["#CH1 Child { Parent.x: 5, Child.x: 9 }"], out: "", next: "Line 17-এ ref.x চেক হবে।" },
        { line: 17, why: "Field Hiding! ফিল্ড কখনো Override হয় না—রেফারেন্স টাইপ Parent হওয়ায় ref.x = 5 প্রিন্ট হলো (9 নয়!)।", before: "ref type = Parent", after: "out = \"x=5\"", call: "println()", frames: ["main()"], vars: ["ref (Parent) ──▶ #CH1"], heap: ["#CH1 Child { Parent.x: 5, Child.x: 9 }"], out: "x=5", next: "Line 18-এ static মেথড tag() কল হবে।" },
        { line: 18, why: "Method Hiding! static মেথডও রেফারেন্স টাইপ (Parent) অনুযায়ী কম্পাইল টাইমে বাঁধা পড়ে → P-static প্রিন্ট হলো।", before: "out=\"x=5\"", after: "out += \"P-static\"", call: "Parent.tag()", frames: ["main()"], vars: ["ref (Parent) ──▶ #CH1"], heap: ["#CH1 Child { Parent.x: 5, Child.x: 9 }"], out: "x=5\nP-static", next: "Line 19-এ overridden show() কল হবে।" },
        { line: 19, why: "Dynamic Method Dispatch! show() একটি non-static overridden মেথড, তাই রানটাইমে আসল অবজেক্ট Child-এর C-show প্রিন্ট হলো।", before: "actual obj = Child", after: "out += \"C-show\"", call: "Child.show()", frames: ["main()", "Child.show()"], vars: ["ref (Parent) ──▶ #CH1"], heap: ["#CH1 Child { Parent.x: 5, Child.x: 9 }"], out: "x=5\nP-static\nC-show", next: "Line 20 ও 21-এ Overloading চলবে।" },
        { line: 20, why: "Compile-time Overloading: 7 হলো int, তাই calc(int) কল হয়ে \"int:7\" প্রিন্ট হলো।", before: "arg = 7 (int)", after: "out += \"int:7\"", call: "Parent.calc(int)", frames: ["main()"], vars: ["ref ──▶ #CH1"], heap: ["#CH1 Child { Parent.x: 5, Child.x: 9 }"], out: "x=5\nP-static\nC-show\nint:7", next: "Line 21 চলবে।" },
        { line: 21, why: "7.5 হলো double, তাই calc(double) কল হয়ে \"double:7.5\" প্রিন্ট হলো।", before: "arg = 7.5 (double)", after: "out += \"double:7.5\"", call: "Parent.calc(double)", frames: ["main()"], vars: ["ref ──▶ #CH1"], heap: ["#CH1 Child { Parent.x: 5, Child.x: 9 }"], out: "x=5\nP-static\nC-show\nint:7\ndouble:7.5", next: "সমাপ্ত।" }
      ]
    },

    // --- 8. Runtime Polymorphism, Abstract Class & Interface (Challenge · Course Practice) ---
    {
      id: "tr_poly_abstract_interface",
      topic: "polymorphism_abstract",
      topicLabel: "Polymorphism, Abstract & Interface",
      level: "Challenge",
      source: "Course Practice",
      title: "Abstract Class + Interface + Polymorphic Array & instanceof",
      summary: "একটি Abstract ক্লাস, একটি Interface (default method-সহ), Polymorphic অ্যারে লুপ এবং নিরাপদ instanceof Downcasting।",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "interface Bonus {",
        "    default double bonus() { return 500.0; }",
        "}",
        "abstract class Staff {",
        "    String name;",
        "    Staff(String name) { this.name = name; }",
        "    abstract double pay();",
        "}",
        "class Dev extends Staff implements Bonus {",
        "    double base;",
        "    Dev(String name, double base) {",
        "        super(name);",
        "        this.base = base;",
        "    }",
        "    @Override",
        "    double pay() { return base + bonus(); }",
        "}",
        "class Intern extends Staff {",
        "    Intern(String name) { super(name); }",
        "    @Override",
        "    double pay() { return 8000.0; }",
        "}",
        "public class PolyTrace {",
        "    public static void main(String[] args) {",
        "        Staff[] team = { new Dev(\"Hussain\", 20000), new Intern(\"Rashed\") };",
        "        double total = 0;",
        "        for (Staff s : team) {",
        "            double p = s.pay();",
        "            total += p;",
        "            System.out.println(s.name + \"=\" + p + (s instanceof Bonus ? \" (B)\" : \"\"));",
        "        }",
        "        System.out.println(\"Total=\" + total);",
        "    }",
        "}"
      ],
      expectedOutput: "Hussain=20500.0 (B)\nRashed=8000.0\nTotal=28500.0",
      englishExplanation: "Staff is an abstract class whose constructor is invoked via super(name) by Dev and Intern. The polymorphic array Staff[] holds both objects. During iteration, s.pay() dispatches dynamically: Dev.pay() adds the default Bonus.bonus() (500.0) to 20000 yielding 20500.0 and matches instanceof Bonus; Intern.pay() returns 8000.0 and does not implement Bonus. Total is 28500.0.",
      bengaliExplanation: "Abstract class Staff-এর সরাসরি অবজেক্ট না বানানো গেলেও সাবক্লাস super(name) দিয়ে এর কনস্ট্রাক্টর চালায়। Staff[] অ্যারেতে Dev ও Intern দুটোই রাখা যায়। লুপে s.pay() রানটাইমে যার যার ওভাররাইড করা মেথড চালায়—Dev পায় 20000+500=20500.0 (Bonus আছে), Intern পায় 8000.0। মোট 28500.0।",
      uml: [
        { name: "Dev", relation: "extends Staff, implements Bonus", parent: "Staff / Bonus", fields: ["~ base: double"], methods: ["~ Dev(name: String, base: double)", "~ pay(): double"] },
        { name: "Intern", relation: "extends (IS-A △)", parent: "Staff", fields: [], methods: ["~ Intern(name: String)", "~ pay(): double"] }
      ],
      steps: [
        { line: 25, why: "Polymorphic Staff[] অ্যারে তৈরি হলো: team[0] ──▶ #D1 (Dev), team[1] ──▶ #I1 (Intern)। দুজনেই super(name) দিয়ে Staff.name সেট করেছে।", before: "team: —", after: "team ──▶ [#D1, #I1]", call: "new Dev(), new Intern()", frames: ["main()"], vars: ["team ──▶ #ARR"], heap: ["#D1 Dev { name:\"Hussain\", base:20000.0 }", "#I1 Intern { name:\"Rashed\" }"], out: "", next: "Line 26-এ total = 0 হবে।" },
        { line: 28, why: "লুপ ১ম ধাপ (s ──▶ #D1 Dev): ডায়নামিক ডিসপ্যাচে Dev.pay() কল হলো → 20000 + bonus()(500) = 20500.0।", before: "total = 0", after: "p = 20500.0, total = 20500.0", call: "Dev.pay() -> Bonus.bonus()", frames: ["main()", "Dev.pay()"], vars: ["s ──▶ #D1", "p = 20500.0", "total = 20500.0"], heap: ["#D1 Dev { name:\"Hussain\", base:20000.0 }", "#I1 Intern { name:\"Rashed\" }"], out: "", next: "Line 30 প্রিন্ট হবে।" },
        { line: 30, why: "s instanceof Bonus সত্য (Dev implements Bonus), তাই \"Hussain=20500.0 (B)\" প্রিন্ট হলো।", before: "out=\"\"", after: "out=\"Hussain=20500.0 (B)\"", call: "println()", frames: ["main()"], vars: ["s ──▶ #D1", "total = 20500.0"], heap: ["#D1 Dev", "#I1 Intern"], out: "Hussain=20500.0 (B)", next: "লুপের ২য় ধাপে s ──▶ #I1 (Intern) হবে।" },
        { line: 28, why: "লুপ ২য় ধাপ (s ──▶ #I1 Intern): Intern.pay() রিটার্ন করল 8000.0; total = 20500 + 8000 = 28500.0।", before: "total = 20500.0", after: "p = 8000.0, total = 28500.0", call: "Intern.pay()", frames: ["main()", "Intern.pay()"], vars: ["s ──▶ #I1", "p = 8000.0", "total = 28500.0"], heap: ["#D1 Dev", "#I1 Intern"], out: "Hussain=20500.0 (B)", next: "Line 30 প্রিন্ট হবে।" },
        { line: 30, why: "Intern কি Bonus ইমপ্লিমেন্ট করে? না (false)! তাই \"Rashed=8000.0\" প্রিন্ট হলো।", before: "s instanceof Bonus = false", after: "out += \"Rashed=8000.0\"", call: "println()", frames: ["main()"], vars: ["s ──▶ #I1", "total = 28500.0"], heap: ["#D1 Dev", "#I1 Intern"], out: "Hussain=20500.0 (B)\nRashed=8000.0", next: "Line 32-এ Total প্রিন্ট হবে।" },
        { line: 32, why: "লুপ শেষে \"Total=28500.0\" প্রিন্ট হলো।", before: "total = 28500.0", after: "Program finished", call: "println()", frames: ["main()"], vars: ["total = 28500.0"], heap: ["#D1 Dev", "#I1 Intern"], out: "Hussain=20500.0 (B)\nRashed=8000.0\nTotal=28500.0", next: "সমাপ্ত।" }
      ]
    },

    // --- 9. Exception Handling (Exam · Course Practice) ---
    {
      id: "tr_exception_finally",
      topic: "exceptions",
      topicLabel: "Exception Handling",
      level: "Exam",
      source: "Course Practice",
      title: "Custom Checked Exception, Stack Propagation & finally Guarantee",
      summary: "কাস্টম Exception থ্রো হলে কল-স্ট্যাক কীভাবে unwind হয়, নির্দিষ্ট catch কীভাবে ধরে এবং finally কেন সবসময় রান হয়।",
      input: "",
      javaVersion: "OpenJDK 17",
      code: [
        "class LowMarksException extends Exception {",
        "    LowMarksException(String msg) { super(msg); }",
        "}",
        "public class ExceptionTrace {",
        "    static void checkPass(int m) throws LowMarksException {",
        "        System.out.println(\"Check:\" + m);",
        "        if (m < 40) throw new LowMarksException(\"Fail:\" + m);",
        "        System.out.println(\"Passed\");",
        "    }",
        "    public static void main(String[] args) {",
        "        try {",
        "            checkPass(35);",
        "            System.out.println(\"AfterCall\");",
        "        } catch (LowMarksException e) {",
        "            System.out.println(\"Caught:\" + e.getMessage());",
        "        } finally {",
        "            System.out.println(\"Cleanup\");",
        "        }",
        "        System.out.println(\"Done\");",
        "    }",
        "}"
      ],
      expectedOutput: "Check:35\nCaught:Fail:35\nCleanup\nDone",
      englishExplanation: "checkPass(35) prints \"Check:35\" and throws a LowMarksException because 35 < 40. Both \"Passed\" (line 8) and \"AfterCall\" (line 13) are skipped as control jumps directly to the matching catch block, printing \"Caught:Fail:35\". The finally block always executes next (\"Cleanup\"), followed by \"Done\" after the try-catch-finally structure.",
      bengaliExplanation: "checkPass(35) প্রথমে \"Check:35\" প্রিন্ট করে 35 < 40 হওয়ায় LowMarksException থ্রো করে। ফলে Line 8 (\"Passed\") ও Line 13 (\"AfterCall\") দুটোই স্কিপ হয়ে সরাসরি catch ব্লকে ঢুকে \"Caught:Fail:35\" প্রিন্ট হয়। এরপর finally ব্লক অবশ্যই চলে \"Cleanup\" প্রিন্ট করে এবং শেষে \"Done\"।",
      uml: [
        { name: "LowMarksException", relation: "extends (IS-A △)", parent: "Exception", fields: [], methods: ["~ LowMarksException(msg: String)"] }
      ],
      steps: [
        { line: 12, why: "try ব্লকের ভেতর থেকে checkPass(35) কল হলো।", before: "Stack: [main]", after: "Stack: [main, checkPass(35)]", call: "checkPass(35)", frames: ["main()", "checkPass(m=35)"], vars: ["m = 35"], heap: [], out: "", next: "Line 6 চলবে।" },
        { line: 6, why: "\"Check:35\" কনসোলে প্রিন্ট হলো।", before: "out=\"\"", after: "out=\"Check:35\"", call: "println()", frames: ["main()", "checkPass(m=35)"], vars: ["m = 35"], heap: [], out: "Check:35", next: "Line 7-এ শর্ত m < 40 চেক হবে।" },
        { line: 7, why: "m < 40 (35 < 40) সত্য! নতুন LowMarksException(\"Fail:35\") থ্রো হলো। Line 8 (\"Passed\") এবং main()-এর Line 13 (\"AfterCall\") স্কিপ হয়ে সরাসরি catch ব্লকে জাম্প করবে!", before: "Normal flow", after: "THROWN #E1 LowMarksException", call: "throw new LowMarksException", frames: ["main() (unwound)"], vars: ["e ──▶ #E1"], heap: ["#E1 LowMarksException { msg: \"Fail:35\" }"], out: "Check:35", next: "Line 14-এর catch ব্লক এক্সেপশন ধরবে।", errType: "Runtime Exception (Caught)" },
        { line: 15, why: "catch (LowMarksException e) ম্যাচ করেছে! e.getMessage() দিয়ে \"Caught:Fail:35\" প্রিন্ট হলো।", before: "e.msg=\"Fail:35\"", after: "out += \"Caught:Fail:35\"", call: "e.getMessage()", frames: ["main()"], vars: ["e ──▶ #E1"], heap: ["#E1 LowMarksException { msg: \"Fail:35\" }"], out: "Check:35\nCaught:Fail:35", next: "Line 17-এ finally ব্লক চলবে।" },
        { line: 17, why: "finally ব্লক এক্সেপশন হোক বা না হোক—সবসময় চলে! \"Cleanup\" প্রিন্ট হলো।", before: "—", after: "out += \"Cleanup\"", call: "finally block", frames: ["main()"], vars: [], heap: [], out: "Check:35\nCaught:Fail:35\nCleanup", next: "Line 19 চলবে।" },
        { line: 19, why: "এক্সেপশন হ্যান্ডেল হয়ে যাওয়ায় প্রোগ্রাম ক্র্যাশ না করে স্বাভাবিকভাবে \"Done\" প্রিন্ট করে শেষ হলো।", before: "—", after: "Program finished cleanly", call: "println()", frames: ["main()"], vars: [], heap: [], out: "Check:35\nCaught:Fail:35\nCleanup\nDone", next: "সমাপ্ত।" }
      ]
    }
  ];

  // =========================================================================
  // 2. BROKEN CODE DOCTOR 2.0 (Full Programs, Single & Multi-Bug Diagnosis)
  // =========================================================================
  const BUGS_V2 = [
    {
      id: "b1",
      phase: "Mid",
      topic: "arrays_strings",
      title: "Scanner Buffer Skip + Wrong String Comparison (2 Bugs)",
      errorKind: "Logical Error",
      input: "66\nLU",
      linkedTraceId: "tr_string_pool_array",
      brokenCode: [
        "import java.util.Scanner;",
        "public class LoginBug {",
        "    public static void main(String[] args) {",
        "        Scanner sc = new Scanner(\"66\\nLU\\n\");",
        "        int batch = sc.nextInt();",
        "        String uni = sc.nextLine();",
        "        if (uni == \"LU\") {",
        "            System.out.println(\"Welcome \" + batch);",
        "        } else {",
        "            System.out.println(\"Denied: [\" + uni + \"]\");",
        "        }",
        "    }",
        "}"
      ],
      observedOutput: "Denied: []",
      expectedOutput: "Welcome 66",
      bugLines: {
        6: "nextInt() সংখ্যার পরের '\\n' বাফারে রেখে দেয়, তাই Line 6-এর sc.nextLine() খালি স্ট্রিং (\"\") পড়ে নেয়!",
        7: "String তুলনায় '==' মেমোরি অ্যাড্রেস চেক করে, কনটেন্ট নয়! Scanner থেকে আসা নতুন String-এর জন্য uni.equals(\"LU\") লাগবে।"
      },
      rootCause: "এখানে ২টি লজিক্যাল বাগ আছে: (১) nextInt()-এর পর বাফার ক্লিয়ার করার জন্য বাড়তি sc.nextLine() দেওয়া হয়নি; (২) String কনটেন্ট তুলনায় '==' ব্যবহার করা হয়েছে।",
      fixedCode: [
        "import java.util.Scanner;",
        "public class LoginBug {",
        "    public static void main(String[] args) {",
        "        Scanner sc = new Scanner(\"66\\nLU\\n\");",
        "        int batch = sc.nextInt();",
        "        sc.nextLine(); // বাফারের '\\n' ক্লিয়ার",
        "        String uni = sc.nextLine();",
        "        if (uni.equals(\"LU\")) {",
        "            System.out.println(\"Welcome \" + batch);",
        "        } else {",
        "            System.out.println(\"Denied: [\" + uni + \"]\");",
        "        }",
        "    }",
        "}"
      ],
      whyFixWorks: "বাড়তি sc.nextLine() অবশিষ্ট newline মুছে দেয় যাতে পরের লাইনে \"LU\" পড়া যায়, আর uni.equals(\"LU\") আসল টেক্সট তুলনা করে true দেয়।",
      tip: "জালাল স্যারের ২টি গোল্ডেন রুল একসাথে: nextInt()-এর পর sc.nextLine(), আর String-এ সবসময় .equals()!"
    },
    {
      id: "b2",
      phase: "Mid",
      topic: "static_instance",
      title: "Static Context Accessing Non-Static Field & Missing Return",
      errorKind: "Compile-time Error",
      input: "",
      linkedTraceId: "tr_static_lifecycle",
      brokenCode: [
        "public class StaticBug {",
        "    String student = \"Rashed\";",
        "    int getBonus(int score) {",
        "        if (score >= 80) return 5;",
        "    }",
        "    public static void main(String[] args) {",
        "        System.out.println(student);",
        "    }",
        "}"
      ],
      observedOutput: "Compile Error:\n1) missing return statement (line 5)\n2) non-static variable student cannot be referenced from a static context (line 7)",
      expectedOutput: "Rashed:5",
      bugLines: {
        4: "getBonus() শুধু if সত্য হলেই return করে; score < 80 হলে কোনো return না থাকায় কম্পাইলার 'missing return statement' এরর দেয়।",
        7: "static main() মেথড থেকে সরাসরি non-static ফিল্ড 'student' অ্যাক্সেস করা যায় না—আগে অবজেক্ট বানাতে হবে!"
      },
      rootCause: "কনস্ট্রাকশন ছাড়া static মেথড থেকে instance ফিল্ড কল করা এবং নন-ভয়েড মেথডের সব পাথে return না রাখা—দুটোই Java-তে Compile-time Error।",
      fixedCode: [
        "public class StaticBug {",
        "    String student = \"Rashed\";",
        "    int getBonus(int score) {",
        "        if (score >= 80) return 5;",
        "        return 0;",
        "    }",
        "    public static void main(String[] args) {",
        "        StaticBug obj = new StaticBug();",
        "        System.out.println(obj.student + \":\" + obj.getBonus(85));",
        "    }",
        "}"
      ],
      whyFixWorks: "সব কোড পাথে return 0 যোগ করায় কম্পাইলার সন্তুষ্ট হয়, এবং new StaticBug() অবজেক্ট তৈরি করে obj.student অ্যাক্সেস করা বৈধ।",
      tip: "static মেথডের ভেতর থেকে non-static কিছু ব্যবহার করতে হলে আগে অবজেক্ট তৈরি করো।"
    },
    {
      id: "b3",
      phase: "Mid",
      topic: "polymorphism_abstract",
      title: "Interface Method Visibility Reduction & Constructor Return Type",
      errorKind: "Compile-time Error",
      input: "",
      linkedTraceId: "tr_poly_abstract_interface",
      brokenCode: [
        "interface Drawable {",
        "    void draw();",
        "}",
        "public class CircleBug implements Drawable {",
        "    int r;",
        "    void CircleBug(int r) { this.r = r; }",
        "    void draw() {",
        "        System.out.println(\"Circle r=\" + r);",
        "    }",
        "    public static void main(String[] args) {",
        "        CircleBug c = new CircleBug(5);",
        "        c.draw();",
        "    }",
        "}"
      ],
      observedOutput: "Compile Error:\n1) attempting to assign weaker access privileges; was public (line 7)\n2) constructor CircleBug(int) is undefined because 'void CircleBug' is a method, not a constructor!",
      expectedOutput: "Circle r=5",
      bugLines: {
        6: "Constructor-এর কোনো return type (এমনকি void-ও) থাকতে পারে না! 'void CircleBug(int r)' লিখলে ওটা সাধারণ মেথড হয়ে যায়।",
        7: "Interface-এর মেথড ডিফল্টভাবে public abstract হয়; ইমপ্লিমেন্ট করার সময় public না দিলে visibility কমে গিয়ে কম্পাইল এরর আসে।"
      },
      rootCause: "Constructor-এ ভুল করে void দেওয়া এবং Interface মেথড ওভাররাইডে public বাদ দেওয়া।",
      fixedCode: [
        "interface Drawable {",
        "    void draw();",
        "}",
        "public class CircleBug implements Drawable {",
        "    int r;",
        "    CircleBug(int r) { this.r = r; }",
        "    @Override",
        "    public void draw() {",
        "        System.out.println(\"Circle r=\" + r);",
        "    }",
        "    public static void main(String[] args) {",
        "        CircleBug c = new CircleBug(5);",
        "        c.draw();",
        "    }",
        "}"
      ],
      whyFixWorks: "void সরানোয় CircleBug(int r) আসল কনস্ট্রাক্টর হিসেবে কাজ করে, আর public void draw() Interface-এর public কন্ট্রাক্ট বজায় রাখে।",
      tip: "Interface ইমপ্লিমেন্ট করলে সবসময় public লেখো, আর Constructor-এ কখনো void দিও না।"
    },
    {
      id: "b4",
      phase: "Final",
      topic: "exceptions",
      title: "Unreachable Catch Block & ArrayIndexOutOfBounds",
      errorKind: "Compile-time Error",
      input: "",
      linkedTraceId: "tr_exception_finally",
      brokenCode: [
        "public class CatchOrderBug {",
        "    public static void main(String[] args) {",
        "        int[] arr = {10, 20, 30};",
        "        try {",
        "            for (int i = 0; i <= arr.length; i++) {",
        "                System.out.print(arr[i] + \" \");",
        "            }",
        "        } catch (Exception e) {",
        "            System.out.println(\"General\");",
        "        } catch (ArrayIndexOutOfBoundsException e) {",
        "            System.out.println(\"Bounds\");",
        "        }",
        "    }",
        "}"
      ],
      observedOutput: "Compile Error: exception ArrayIndexOutOfBoundsException has already been caught (line 10)\n+ Off-by-one loop condition i <= arr.length (line 5) causes out-of-bounds access!",
      expectedOutput: "10 20 30 ",
      bugLines: {
        5: "অ্যারের শেষ ইনডেক্স arr.length - 1; i <= arr.length লিখলে i=3-এ ArrayIndexOutOfBoundsException হয়।",
        8: "সাধারণ catch (Exception e) আগে লিখলে নিচের নির্দিষ্ট ArrayIndexOutOfBoundsException ব্লকটি unreachable হয়ে কম্পাইল এরর দেয়!"
      },
      rootCause: "Multi-catch ব্লকে সবসময় Child (specific) এক্সেপশন আগে এবং Parent (Exception) পরে রাখতে হয়; আর অ্যারে লুপে i < arr.length হতে হয়।",
      fixedCode: [
        "public class CatchOrderBug {",
        "    public static void main(String[] args) {",
        "        int[] arr = {10, 20, 30};",
        "        try {",
        "            for (int i = 0; i < arr.length; i++) {",
        "                System.out.print(arr[i] + \" \");",
        "            }",
        "        } catch (ArrayIndexOutOfBoundsException e) {",
        "            System.out.println(\"Bounds\");",
        "        } catch (Exception e) {",
        "            System.out.println(\"General\");",
        "        }",
        "    }",
        "}"
      ],
      whyFixWorks: "i < arr.length দিয়ে অ্যারে বাউন্ড নিরাপদ রাখা হয়েছে এবং নির্দিষ্ট catch ব্লক আগে রাখায় কোড ক্লিনলি কম্পাইল হয়।",
      tip: "Catch অর্ডার: সবসময় Specific Exception আগে, General Exception সবার শেষে।"
    },
    {
      id: "b5",
      phase: "Final",
      topic: "classes_constructors",
      title: "Thread.run() vs Thread.start() Concurrency Trap",
      errorKind: "Logical Error",
      input: "",
      linkedTraceId: "",
      brokenCode: [
        "class Worker extends Thread {",
        "    public void run() {",
        "        System.out.println(\"Worker on: \" + Thread.currentThread().getName());",
        "    }",
        "}",
        "public class ThreadBug {",
        "    public static void main(String[] args) throws Exception {",
        "        Worker w = new Worker();",
        "        w.run();",
        "    }",
        "}"
      ],
      observedOutput: "Worker on: main  (কোনো নতুন থ্রেডই তৈরি হয়নি!)",
      expectedOutput: "Worker on: Thread-0",
      bugLines: {
        9: "w.run() কল করলে নতুন থ্রেড তৈরি হয় না—এটি main থ্রেডেই সাধারণ মেথডের মতো চলে। নতুন থ্রেড চালু করতে w.start() লাগবে!"
      },
      rootCause: "Thread.run() সরাসরি কল করায় JVM নতুন call stack তৈরি করেনি।",
      fixedCode: [
        "class Worker extends Thread {",
        "    public void run() {",
        "        System.out.println(\"Worker on: \" + Thread.currentThread().getName());",
        "    }",
        "}",
        "public class ThreadBug {",
        "    public static void main(String[] args) throws Exception {",
        "        Worker w = new Worker();",
        "        w.start();",
        "        w.join();",
        "    }",
        "}"
      ],
      whyFixWorks: "w.start() নতুন OS/JVM থ্রেড (Thread-0) চালু করে run() এক্সিকিউট করে, আর w.join() main থ্রেডকে ওয়ার্কার শেষ হওয়া পর্যন্ত অপেক্ষা করায়।",
      tip: "ল্যাবে নতুন থ্রেড তৈরি করতে সবসময় start() কল করবে, কখনো সরাসরি run() নয়।"
    },
    {
      id: "b6",
      phase: "Final",
      topic: "exceptions",
      title: "JDBC ResultSet Missing rs.next() & 0-Based Column Index",
      errorKind: "Runtime Exception",
      input: "",
      linkedTraceId: "",
      brokenCode: [
        "// Inside JDBC query method (after Connection & Statement created):",
        "ResultSet rs = st.executeQuery(\"SELECT name FROM Student\");",
        "String n = rs.getString(0);",
        "System.out.println(n);"
      ],
      observedOutput: "SQLException: Before start of result set / Column Index out of range, 0 < 1",
      expectedOutput: "Reads first row's name safely using rs.next() and column index 1",
      bugLines: {
        3: "ResultSet কার্সর শুরুতে প্রথম রো-এর আগে থাকে (আগে rs.next() কল করতে হয়) এবং JDBC কলাম ইনডেক্স 1 থেকে শুরু হয়, 0 নয়!"
      },
      rootCause: "JDBC ResultSet 1-based indexing ব্যবহার করে এবং কার্সর এগোনোর আগে ডেটা পড়লে SQLException থ্রো করে।",
      fixedCode: [
        "// Safe JDBC ResultSet reading:",
        "ResultSet rs = st.executeQuery(\"SELECT name FROM Student\");",
        "while (rs.next()) {",
        "    String n = rs.getString(1);",
        "    System.out.println(n);",
        "}"
      ],
      whyFixWorks: "while (rs.next()) কার্সরকে প্রতিটি রো-তে নেয়, আর rs.getString(1) প্রথম কলামের মান নিরাপদে পড়ে।",
      tip: "JDBC-তে ২টা রুল: আগে while(rs.next()), আর কলাম ইনডেক্স শুরু 1 থেকে!"
    }
  ];

  window.OOP_TRACING_DATA = {
    topics: TOPICS,
    programs: TRACING_PROGRAMS,
    bugs: BUGS_V2
  };
})();
