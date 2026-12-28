/* CSE-66 Study Hub — Dedicated Per-Topic Blog Stories (v220: Enriched with Steps & Verified Quizzes) */
(function () {
  if (!window.BLOG_STORIES) window.BLOG_STORIES = [];
  const EXTRA_STORIES = [
    {
      id: "oop_wrapper_casting",
      course: "oop",
      topicIds: [
        "oop_12"
      ],
      match: /wrapper|type casting|autoboxing|unboxing/,
      tag: "Wrapper & Casting",
      subtitle: "Autoboxing, Integer Cache (-128 থেকে 127) আর Widening বনাম Narrowing",
      hook: "`Integer a = 127, b = 127;` দিলে `a == b` true, কিন্তু `128` দিলেই কেন false হয়ে যায়?",
      roadmap: [
        "Primitive (`int`, `double`) বনাম Wrapper Class (`Integer`, `Double`)",
        "Autoboxing ও Unboxing-এর আসল মেকানিজম এবং `NullPointerException` ফাঁদ",
        "Integer Cache রেঞ্জ (`-128` থেকে `127`) — কেন `==` ব্যবহার করা বিপজ্জনক",
        "Implicit Widening বনাম Explicit Narrowing Type Casting"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব ৩-এর সামনে দাঁড়িয়ে Java-র একটা অদ্ভুত আউটপুট দেখে Rashed আর Shahadat মাথা চুলকাচ্ছে।"
        },
        {
          speaker: "Shahadat",
          text: "ভাই, Java-র মাথা খারাপ হয়ে গেছে! `Integer a = 100, b = 100;` লিখলে `a == b` আসে `true`, কিন্তু `200` লিখলেই আসে `false`! সংখ্যা বড় হলে কি `==` কাজ করা বন্ধ করে দেয়?"
        },
        {
          speaker: "Rashed",
          text: "আমার মনে হয় `int` আর `Integer` একই জিনিস, আর `(int) 9.99` লিখলে ওটা রাউন্ড হয়ে `10` হয়ে যাবে!"
        },
        {
          speaker: "Abdullah",
          text: "দুটোই ভুল, Rashed! `(int) 9.99` কখনো রাউন্ড করে না, সরাসরি দশমিকের পরের অংশ কেটে (**truncate**) `9` করে দেয়। আর `Integer` হলো অবজেক্ট—`int`-এর মতো প্রিমিটিভ না!"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! (১) মেমোরি বাঁচাতে JVM **`-128` থেকে `127`** পর্যন্ত `Integer` অবজেক্টগুলোকে **Integer Cache**-এ আগে থেকেই জমিয়ে রাখে। তাই `100` দুটো একই রেফারেন্স পায় (`a == b` true), কিন্তু `200` ক্যাশের বাইরে হওয়ায় Heap-এ দুটো আলাদা অবজেক্ট তৈরি হয় (`a == b` false)! তাই Wrapper তুলনায় সবসময় **`.equals()`** দেবে। (২) `int` থেকে `Integer` নিজে থেকেই হয়ে যাওয়াকে **Autoboxing** বলে, আর উল্টোটা **Unboxing**—কিন্তু `Integer x = null;` কে `int y = x;` করলে সাথে সাথে **`NullPointerException`** খাবে!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **Wrapper অবজেক্টে সবসময় `.equals()` দেবে (`==` শুধু `-128..127` ক্যাশে ধোঁকা দেয়), আর Narrowing Cast `(int) 9.99` রাউন্ড না করে সরাসরি `9` করে দেয়!**"
        }
      ],
      recap: [
        "Collections (`ArrayList<Integer>`) প্রিমিটিভ নেয় না, তাই Wrapper Class লাগে।",
        "Integer Cache রেঞ্জ `-128` থেকে `127`; এর বাইরে `==` রেফারেন্স তুলনা করে `false` দেয়—সবসময় `.equals()` ব্যবহার করো।",
        "Widening (`int -> double`) অটোমেটিক, কিন্তু Narrowing (`double -> int`) ম্যানুয়ালি কাস্ট করতে হয় এবং দশমিক অংশ ট্রাঙ্কেট হয়।"
      ],
      steps: [
        "**ধাপ 1:** Primitive (`int`, `double`) বনাম Wrapper Class (`Integer`, `Double`)",
        "**ধাপ 2:** Autoboxing ও Unboxing-এর আসল মেকানিজম এবং `NullPointerException` ফাঁদ",
        "**ধাপ 3:** Integer Cache রেঞ্জ (`-128` থেকে `127`) — কেন `==` ব্যবহার করা বিপজ্জনক",
        "**মনে রাখার সূত্র 1:** Collections (`ArrayList<Integer>`) প্রিমিটিভ নেয় না, তাই Wrapper Class লাগে।",
        "**মনে রাখার সূত্র 2:** Integer Cache রেঞ্জ `-128` থেকে `127`; এর বাইরে `==` রেফারেন্স তুলনা করে `false` দেয়—সবসময় `.equals()` ব্যবহার করো।"
      ],
      quiz: [
        {
          q: "static মেথড থেকে সরাসরি কোনটি অ্যাক্সেস করা যায়?",
          options: [
            "Non-static field",
            "this keyword",
            "অন্য static field ও static method",
            "super keyword"
          ],
          answer: 2,
          explain: "static কনটেক্সট থেকে সরাসরি শুধু static মেম্বারই অ্যাক্সেস করা যায়।"
        },
        {
          q: "Java 8 থেকে Interface-এ কোন ধরনের বডিসহ মেথড যোগ করা যায়?",
          options: [
            "default ও static",
            "abstract ও final",
            "protected",
            "constructor"
          ],
          answer: 0,
          explain: "Java 8-এ default এবং static মেথড বডিসহ সাপোর্ট যুক্ত হয়েছে।"
        }
      ]
    },
    {
      id: "oop_arrays_varargs",
      course: "oop",
      topicIds: [
        "oop_13"
      ],
      match: /arrays|varargs|matrix|jagged/,
      tag: "Arrays & Varargs",
      subtitle: "Jagged 2D Array, `arr.length` আর Varargs (`int... nums`)-এর নিয়ম",
      hook: "Java-তে 2D Array কি সবসময় আয়তাকার হতে হয়? আর একটা মেথডে দুটো Varargs দিলে কম্পাইলার রেগে যায় কেন?",
      roadmap: [
        "Java Array কীভাবে Heap-এ অবজেক্ট হিসেবে তৈরি হয় (ডিফল্ট ভ্যালু সহ)",
        "Jagged Array (প্রতিটি রো-এর কলাম সংখ্যা আলাদা হওয়া)",
        "Array-এর `arr.length` বনাম String-এর `s.length()` পার্থক্য",
        "Varargs (`int... nums`) লেখার ২টা বাধ্যতামূলক নিয়ম"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "মিডের আগে ম্যাট্রিক্স মাল্টিপ্লিকেশন প্র্যাকটিস করতে গিয়ে শাহাদাতের কোডে লাল দাগ ভর্তি।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `int[] a = new int[5];` লিখে `a[5] = 99;` দিলাম আর `a.length()` কল করলাম—দুটোতেই এরর! ৫ সাইজের অ্যারেতে ৫ নম্বর ইনডেক্স থাকবে না কেন?"
        },
        {
          speaker: "Rashed",
          text: "আমার আরেকটা প্রশ্ন—মেথডের প্যারামিটারে `void calc(int... a, String name)` লিখলাম, কম্পাইলার বলছে Varargs নাকি এখানে বসানো যাবে না!",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, অ্যারের ইনডেক্স `0` থেকে শুরু হয়—তাই ৫ সাইজের অ্যারের শেষ ইনডেক্স `4` (`length - 1`)। `a[5]` লিখলেই **`ArrayIndexOutOfBoundsException`** খাবে! আর অ্যারেতে `length` হলো ফিল্ড (`a.length`), মেথড (`length()`) না।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed-এর প্রশ্নের উত্তর খুব সোজা: **Varargs (`int... a`)** মানে যত খুশি আর্গুমেন্ট—তাই (১) এটা সবসময় প্যারামিটার লিস্টের **সবার শেষে** থাকতে হবে (`void calc(String name, int... a)`), এবং (২) একটা মেথডে **সর্বোচ্চ ১টা** Varargs থাকতে পারে। আরেকটা মজার জিনিস: Java-তে 2D Array আসলে *Array of Arrays*—তাই প্রতিটি রো-এর সাইজ আলাদা হতে পারে, একে **Jagged Array** বলে (`int[][] j = new int[3][]; j[0] = new int[2]; j[1] = new int[5];`)।"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **Array-তে `arr.length` (ফিল্ড), ইনডেক্স `0` থেকে `n-1`, 2D Array হতে পারে Jagged, আর Varargs (`...`) সবসময় প্যারামিটারের সবার শেষে মাত্র একটি!**"
        }
      ],
      recap: [
        "Java Array Heap-এ অবজেক্ট হিসেবে থাকে; `int[]` ডিফল্ট `0`, `boolean[]` ডিফল্ট `false`, অবজেক্ট অ্যারে ডিফল্ট `null` পায়।",
        "অ্যারের সাইজ `arr.length` (ব্র্যাকেট ছাড়া), কিন্তু String-এর সাইজ `str.length()`।",
        "Varargs (`Type... name`) প্যারামিটার লিস্টে সবার শেষে এবং সর্বোচ্চ একটি ব্যবহার করা যায়।"
      ],
      steps: [
        "**ধাপ 1:** Java Array কীভাবে Heap-এ অবজেক্ট হিসেবে তৈরি হয় (ডিফল্ট ভ্যালু সহ)",
        "**ধাপ 2:** Jagged Array (প্রতিটি রো-এর কলাম সংখ্যা আলাদা হওয়া)",
        "**ধাপ 3:** Array-এর `arr.length` বনাম String-এর `s.length()` পার্থক্য",
        "**মনে রাখার সূত্র 1:** Java Array Heap-এ অবজেক্ট হিসেবে থাকে; `int[]` ডিফল্ট `0`, `boolean[]` ডিফল্ট `false`, অবজেক্ট অ্যারে ডিফল্ট `null` পায়।",
        "**মনে রাখার সূত্র 2:** অ্যারের সাইজ `arr.length` (ব্র্যাকেট ছাড়া), কিন্তু String-এর সাইজ `str.length()`।"
      ],
      quiz: [
        {
          q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?",
          options: [
            "Native .exe file",
            "Bytecode (.class file)",
            "Object (.obj file)",
            "Assembly file"
          ],
          answer: 1,
          explain: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।"
        },
        {
          q: "double x = 9.99; int y = (int) x; — y এর মান কত হবে?",
          options: [
            "10",
            "9",
            "9.99",
            "Compile Error"
          ],
          answer: 1,
          explain: "Explicit narrowing cast দশমিক অংশ কেটে দেয় (truncate), রাউন্ড করে না।"
        }
      ]
    },
    {
      id: "dbms_er_model",
      course: "dbms",
      topicIds: [
        "dbms_6",
        "dbms_7",
        "dbms_10"
      ],
      match: /er model|cardinality|weak entity|eer|er-to-relational/,
      tag: "ER Model & EER",
      subtitle: "Entity, Weak Entity, Cardinality (1:1, 1:N, M:N) আর ER-to-Table ম্যাপিং",
      hook: "M:N রিলেশনশিপকে আলাদা টেবিল না বানিয়ে বিদ্যমান টেবিলে রাখলে ডাটাবেস কেন ভেঙে পড়ে?",
      roadmap: [
        "Strong Entity বনাম Weak Entity (Double Rectangle ও Partial Key)",
        "Attribute-এর ধরন: Composite, Multivalued (Double Oval) ও Derived (Dashed Oval)",
        "Cardinality Ratio: `1:1`, `1:N`, `M:N` এবং Total বনাম Partial Participation",
        "ER Diagram থেকে Relational Table বানানোর ৪টা গোল্ডেন রুল"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "CSE-3113 ক্লাসের পর হোয়াইটবোর্ডের সামনে বসে University Management-এর ER Diagram আঁকছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "`Student` আর `Course`-এর মধ্যে `M:N` সম্পর্ক—আলাদা টেবিল বানানোর কী দরকার? `Student` টেবিলেই `course_id` কলামে কমা দিয়ে সব কোর্স লিখে রাখলেই তো হয়!"
        },
        {
          speaker: "Rashed",
          text: "আর `Dependent` (কর্মচারীর সন্তান) তো এমপ্লয়ি ছাড়াও থাকতে পারে, ওটাকে Weak Entity (Double Rectangle) বানানোর কী দরকার?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, একটা সেলে কমা দিয়ে একাধিক `course_id` রাখলে 1NF-ই ভেঙে যাবে! কুয়েরি করা, গ্রেড রাখা বা একটা কোর্স ড্রপ করা অসম্ভব হয়ে পড়বে।"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! ER-to-Relational ম্যাপিংয়ের সহজ নিয়ম: (১) **`M:N` রিলেশনশিপ** মানেই বাধ্যতামূলক **নতুন Junction Table** (যেমন `Enrolls(student_id, course_id, grade)`) যেখানে দুটো Primary Key মিলে Composite PK হয়। (২) **`1:N` রিলেশনশিপে** Foreign Key সবসময় **`N`-এর পাশের টেবিলে** যায়। (৩) **Weak Entity**-র নিজস্ব Primary Key নেই, শুধু **Partial Key** (ড্যাশ আন্ডারলাইন) আছে—তাই Owner Entity-র PK + Partial Key মিলে এর PK হয়, এবং এর Participation সবসময় **Total (Double Line)**!"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **`1:N`-এ FK যায় `N`-এর দিকে, `M:N`-এ হয় নতুন টেবিল, Multivalued Attribute-ও পায় নতুন টেবিল, আর Weak Entity-র PK = Owner PK + Partial Key!**"
        }
      ],
      recap: [
        "Strong Entity = সিঙ্গেল আয়তক্ষেত্র; Weak Entity = ডাবল আয়তক্ষেত্র (Partial Key ড্যাশড আন্ডারলাইন ও Total Participation)।",
        "`1:N` সম্পর্কে Foreign Key সবসময় `N`-সাইডের টেবিলে বসে; `M:N` সম্পর্কে নতুন রিলেশন টেবিল বানাতে হয়।",
        "Multivalued Attribute (যেমন `phone_no`) আলাদা টেবিলে যায়; Derived Attribute (যেমন `age`) টেবিলে স্টোর করতে হয় না।"
      ],
      steps: [
        "**ধাপ 1:** Strong Entity বনাম Weak Entity (Double Rectangle ও Partial Key)",
        "**ধাপ 2:** Attribute-এর ধরন: Composite, Multivalued (Double Oval) ও Derived (Dashed Oval)",
        "**ধাপ 3:** Cardinality Ratio: `1:1`, `1:N`, `M:N` এবং Total বনাম Partial Participation",
        "**মনে রাখার সূত্র 1:** Strong Entity = সিঙ্গেল আয়তক্ষেত্র; Weak Entity = ডাবল আয়তক্ষেত্র (Partial Key ড্যাশড আন্ডারলাইন ও Total Participation)।",
        "**মনে রাখার সূত্র 2:** `1:N` সম্পর্কে Foreign Key সবসময় `N`-সাইডের টেবিলে বসে; `M:N` সম্পর্কে নতুন রিলেশন টেবিল বানাতে হয়।"
      ],
      quiz: [
        {
          q: "দুটি Strong Entity-এর মধ্যে M:N সম্পর্ক থাকলে রিলেশনাল স্কিমায় কয়টি টেবিল লাগে?",
          options: [
            "১টি",
            "২টি",
            "৩টি",
            "৪টি"
          ],
          answer: 2,
          explain: "দুটি Entity টেবিল + ১টি নতুন Junction/Bridge টেবিল = মোট ৩টি টেবিল।"
        },
        {
          q: "ER ডায়াগ্রামে Derived Attribute কোন প্রতীক দিয়ে দেখানো হয়?",
          options: [
            "Double Oval",
            "Dashed Oval",
            "Double Rectangle",
            "Diamond"
          ],
          answer: 1,
          explain: "Derived Attribute (যেমন DOB থেকে Age) Dashed Oval দিয়ে দেখানো হয়।"
        }
      ]
    },
    {
      id: "dbms_keys_constraints",
      course: "dbms",
      topicIds: [
        "dbms_8",
        "dbms_9"
      ],
      match: /keys in dbms|integrity constraints|super to foreign/,
      tag: "Keys & Constraints",
      subtitle: "Super Key, Candidate Key, Primary Key বনাম Foreign Key আর Referential Integrity",
      hook: "একটা টেবিলে কি একাধিক Primary Key থাকতে পারে? আর Foreign Key কি `NULL` হতে পারে?",
      roadmap: [
        "Super Key বনাম Candidate Key (Minimal Super Key) পার্থক্য",
        "Primary Key, Alternate Key এবং Composite Key",
        "Entity Integrity (`PK != NULL`) বনাম Referential Integrity (`FK` নিয়ম)",
        "`ON DELETE CASCADE` বনাম `SET NULL` বনাম `RESTRICT`"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ক্লাসের আগে নোট মেলাতে গিয়ে Super Key আর Candidate Key নিয়ে গুলিয়ে ফেলেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "`{student_id, name}` তো প্রতিটি স্টুডেন্টকে ইউনিকভাবে চেনায়—তাহলে এটাও তো Candidate Key! আর Foreign Key-তে কখনো `NULL` দেওয়া যাবে না!"
        },
        {
          speaker: "Rashed",
          text: "একটা টেবিলে কি `id` আর `email` দুটোকেই আলাদা আলাদা Primary Key বানানো যায়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "না Rashed, একটা টেবিলে **Primary Key সবসময় একটাই** (তবে সেটা একাধিক কলাম মিলে Composite হতে পারে)। বাকি Candidate Key-গুলোকে বলে **Alternate Key**।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, `{student_id, name}` হলো **Super Key**, কিন্তু Candidate Key না! কারণ ওখান থেকে `name` বাদ দিলেও শুধু `{student_id}` একাই ইউনিক—অর্থাৎ **Minimal Super Key**-ই হলো Candidate Key। আরেকটা বড় পরীক্ষার ফাঁদ: **Entity Integrity** বলে Primary Key কখনো `NULL` হতে পারবে না, কিন্তু **Foreign Key `NULL` হতে পারে** (যদি না `NOT NULL` দেওয়া থাকে), অথবা প্যারেন্ট টেবিলের কোনো ভ্যালিড PK-এর সাথে মিলতে হবে (**Referential Integrity**)!"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **সব Candidate Key-ই Super Key, কিন্তু শুধু Minimal-টাই Candidate Key; Primary Key কখনো `NULL` হয় না, তবে Foreign Key `NULL` হতে পারে!**"
        }
      ],
      recap: [
        "Super Key = ইউনিকভাবে রো চেনায়; Candidate Key = যার কোনো প্রপার সাবসেট Super Key না (Minimal)।",
        "টেবিলে Primary Key একটিই; অব্যবহৃত Candidate Key-গুলো হলো Alternate Key।",
        "Entity Integrity: PK-এর কোনো অংশ `NULL` হতে পারে না। Referential Integrity: FK হয় `NULL`, নয়তো Parent PK-তে থাকতে হবে।"
      ],
      steps: [
        "**ধাপ 1:** Super Key বনাম Candidate Key (Minimal Super Key) পার্থক্য",
        "**ধাপ 2:** Primary Key, Alternate Key এবং Composite Key",
        "**ধাপ 3:** Entity Integrity (`PK != NULL`) বনাম Referential Integrity (`FK` নিয়ম)",
        "**মনে রাখার সূত্র 1:** Super Key = ইউনিকভাবে রো চেনায়; Candidate Key = যার কোনো প্রপার সাবসেট Super Key না (Minimal)।",
        "**মনে রাখার সূত্র 2:** টেবিলে Primary Key একটিই; অব্যবহৃত Candidate Key-গুলো হলো Alternate Key।"
      ],
      quiz: [
        {
          q: "Minimal Super Key-কে কী বলা হয়?",
          options: [
            "Foreign Key",
            "Candidate Key",
            "Alternate Key",
            "Composite Key"
          ],
          answer: 1,
          explain: "যার কোনো প্রপার সাবসেট Super Key নয়, সেই Minimal Super Key হলো Candidate Key।"
        },
        {
          q: "Entity Integrity Constraint অনুযায়ী Primary Key-এর মান কখনো কী হতে পারে না?",
          options: [
            "Integer",
            "Unique",
            "NULL",
            "Composite"
          ],
          answer: 2,
          explain: "Primary Key-এর কোনো অংশ কখনো NULL হতে পারে না।"
        }
      ]
    },
    {
      id: "dbms_rel_algebra",
      course: "dbms",
      topicIds: [
        "dbms_11",
        "dbms_12",
        "dbms_13"
      ],
      match: /relational algebra|division|joins/,
      tag: "Relational Algebra",
      subtitle: "Selection ($\\sigma$), Projection ($\\pi$), Join ($\\bowtie$) আর Division ($\\div$) অপারেটর",
      hook: "$\\sigma$ আর $\\pi$ কোনটা রো ছাঁকে আর কোনটা কলাম? আর 'সকল কোর্স নিয়েছে এমন স্টুডেন্ট' বের করতে কেন Division ($\\div$) লাগে?",
      roadmap: [
        "Selection ($\\sigma$ — Horizontal Row Filter) বনাম Projection ($\\pi$ — Vertical Column Filter)",
        "Union-Compatibility শর্ত (`∪`, `∩`, `−` চালানোর আগে)",
        "Cartesian Product ($\\times$), Natural Join ($\\bowtie$) ও Outer Joins",
        "Division ($\\div$) অপারেটর দিয়ে 'ALL' টাইপের প্রশ্ন সমাধান"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "মিড-টার্মের আগের দিন Relational Algebra-র সিম্বল দেখে মাথা ঘুরছে Rashed-এর।"
        },
        {
          speaker: "Shahadat",
          text: "$\\pi_{\\text{cgpa}>3.5}(\\text{Student})$ লিখলেই তো ৩.৫-এর বেশি CGPA ওয়ালা স্টুডেন্ট বের হয়ে যাবে! আর দুটো টেবিলে Union ($\\cup$) চালাতে কলাম সংখ্যা সমান না হলেও চলে!"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, পরীক্ষায় যখন বলে 'যে স্টুডেন্ট **সবগুলো** CSE কোর্স নিয়েছে তাকে বের করো', তখন Join দিয়েই কি করা যায় না?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, তুমি $\\sigma$ আর $\\pi$ উল্টো করে ফেলেছ! **$\\sigma$ (Select)** হলো রো ফিল্টার (শর্ত দিয়ে), আর **$\\pi$ (Project)** হলো কলাম বাছাই (এবং অটোমেটিক ডুপ্লিকেট বাদ দেয়)!"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! (১) সঠিক লেখা হবে $\\pi_{\\text{name}}(\\sigma_{\\text{cgpa}>3.5}(\\text{Student}))$। (২) `∪`, `∩`, `−` চালাতে দুটো রিলেশন **Union-Compatible** হতে হয়—মানে একই সংখ্যক কলাম আর সামঞ্জস্যপূর্ণ ডোমেইন। (৩) আর Rashed, প্রশ্নে **'for all / every / সবগুলো'** দেখলেই বুঝবে ওটা **Division ($\\div$)**! $R(A,B) \\div S(B)$ সেইসব $A$ রিটার্ন করে, যারা $S$-এর *প্রতিটি* $B$-এর সাথে যুক্ত।"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **$\\sigma$ ছাঁকে Row, $\\pi$ নেয় Column (ডুপ্লিকেট ছাড়া), Natural Join ($\\bowtie$) মিলিয়ে নেয় কমন অ্যাট্রিবিউট, আর 'ALL' দেখলেই Division ($\\div$)!**"
        }
      ],
      recap: [
        "Selection ($\\sigma_p(R)$) হরাইজন্টাল রো ফিল্টার; Projection ($\\pi_L(R)$) ভার্টিক্যাল কলাম সিলেক্ট ও ডুপ্লিকেট রিমুভ করে।",
        "Set অপারেশন (`∪`, `∩`, `−`)-এর জন্য সমান সংখ্যক কলাম ও মিল থাকা ডোমেইন (Union-Compatibility) বাধ্যতামূলক।",
        "Division ($R \\div S$) 'যারা সবগুলো আইটেম নিয়েছে'—এই ধরনের Universal Quantification প্রশ্নে ব্যবহৃত হয়।"
      ],
      steps: [
        "**ধাপ 1:** Selection ($\\sigma$ — Horizontal Row Filter) বনাম Projection ($\\pi$ — Vertical Column Filter)",
        "**ধাপ 2:** Union-Compatibility শর্ত (`∪`, `∩`, `−` চালানোর আগে)",
        "**ধাপ 3:** Cartesian Product ($\\times$), Natural Join ($\\bowtie$) ও Outer Joins",
        "**মনে রাখার সূত্র 1:** Selection ($\\sigma_p(R)$) হরাইজন্টাল রো ফিল্টার; Projection ($\\pi_L(R)$) ভার্টিক্যাল কলাম সিলেক্ট ও ডুপ্লিকেট রিমুভ করে।",
        "**মনে রাখার সূত্র 2:** Set অপারেশন (`∪`, `∩`, `−`)-এর জন্য সমান সংখ্যক কলাম ও মিল থাকা ডোমেইন (Union-Compatibility) বাধ্যতামূলক।"
      ],
      quiz: [
        {
          q: "Relational Algebra-তে কোন অপারেটর নির্দিষ্ট রো (Tuple) ফিল্টার করে?",
          options: [
            "Projection (π)",
            "Selection (σ)",
            "Rename (ρ)",
            "Division (÷)"
          ],
          answer: 1,
          explain: "Selection (σ) শর্ত অনুযায়ী রো ফিল্টার করে; Projection (π) কলাম বাছে।"
        },
        {
          q: "\"Find students who enrolled in ALL courses\" — কোন Relational Algebra অপারেটর ব্যবহৃত হয়?",
          options: [
            "Union (∪)",
            "Natural Join (⋈)",
            "Division (÷)",
            "Set Difference (−)"
          ],
          answer: 2,
          explain: "\"ALL / Every\" ধরনের কুয়েরির জন্য Division (÷) অপারেটর ব্যবহৃত হয়।"
        }
      ]
    },
    {
      id: "dbms_fd_norm_123",
      course: "dbms",
      topicIds: [
        "dbms_16",
        "dbms_17"
      ],
      match: /functional dependencies|axioms|normalization i|1nf|2nf|3nf/,
      tag: "FD & 1NF–3NF",
      subtitle: "Armstrong's Axioms, Attribute Closure ($X^+$) আর 1NF, 2NF, 3NF-এর আসল শর্ত",
      hook: "Partial Dependency আর Transitive Dependency না চিনলে পরীক্ষায় Normalization-এর ১০ মার্কস কীভাবে হারাবে?",
      roadmap: [
        "Functional Dependency ($X \\to Y$) এবং Armstrong's 3 Axioms (Reflexivity, Augmentation, Transitivity)",
        "Attribute Closure ($X^+$) বের করে Candidate Key শনাক্ত করার শর্টকাট",
        "1NF (Atomic Values), 2NF (No Partial Dependency), 3NF (No Transitive Dependency)",
        "Update, Insertion ও Deletion Anomaly কীভাবে দূর হয়"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনালের আগে লাইব্রেরিতে `R(A,B,C,D)`-এর Candidate Key আর Normal Form বের করছে CSE-66-এর গ্রুপ।"
        },
        {
          speaker: "Shahadat",
          text: "একটা টেবিলে যদি `AB -> C` আর `B -> D` থাকে, তাহলে কোনো সমস্যা নেই—দুটোতেই তো বাঁয়ে Key-এর অংশ আছে, তাই টেবিলটা 2NF-এ আছে!"
        },
        {
          speaker: "Rashed",
          text: "আর `student_id -> dept_id` আর `dept_id -> hod_name` থাকলে ওটা কোন Normal Form ভাঙে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, ওটাই তো **Partial Dependency**! Candidate Key হলো `AB`, কিন্তু নন-প্রাইম অ্যাট্রিবিউট `D` পুরো `AB`-এর বদলে শুধু `B`-এর ওপর নির্ভর করছে—তাই **2NF ভেঙে গেছে**!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed-এর উদাহরণটা হলো **Transitive Dependency** (`PK -> Non-Prime -> Non-Prime`), যেটা **3NF ভাঙে**! শর্টকাট ফর্মুলা মনে রাখো: (১) **1NF**: প্রতিটি সেলে Atomic (একক) ভ্যালু। (২) **2NF**: 1NF + কোনো Partial Dependency নেই (যদি Candidate Key সিঙ্গেল অ্যাট্রিবিউট হয়, তবে টেবিল অটোমেটিক 2NF!)। (৩) **3NF**: প্রতিটি নন-ট্রিভিয়াল $X \\to Y$-এর জন্য হয় **$X$ একটি Super Key**, নয়তো **$Y$ একটি Prime Attribute**। Candidate Key খুঁজতে আগে সেই অ্যাট্রিবিউটগুলো ধরো যারা কোনো FD-এর ডান পাশে (RHS) নেই, তারপর তাদের **Closure ($X^+$)** বের করো!"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **2NF তাড়ায় Partial Dependency, 3NF তাড়ায় Transitive Dependency; আর 3NF-এর চূড়ান্ত শর্ত: প্রতিটা $X \\to Y$-তে হয় $X$ Super Key, নয়তো $Y$ Prime Attribute!**"
        }
      ],
      recap: [
        "Armstrong's 3 Axioms (Sound & Complete): Reflexivity ($Y \\subseteq X \\Rightarrow X \\to Y$), Augmentation, Transitivity।",
        "Candidate Key খুঁজতে RHS-এ অনুপস্থিত অ্যাট্রিবিউটগুলোর Closure ($X^+$) দিয়ে শুরু করো।",
        "1NF = Atomic; 2NF = No Partial Dep; 3NF = $X$ Super Key অথবা $Y$ Prime Attribute।"
      ],
      steps: [
        "**ধাপ 1:** Functional Dependency ($X \\to Y$) এবং Armstrong's 3 Axioms (Reflexivity, Augmentation, Transitivity)",
        "**ধাপ 2:** Attribute Closure ($X^+$) বের করে Candidate Key শনাক্ত করার শর্টকাট",
        "**ধাপ 3:** 1NF (Atomic Values), 2NF (No Partial Dependency), 3NF (No Transitive Dependency)",
        "**মনে রাখার সূত্র 1:** Armstrong's 3 Axioms (Sound & Complete): Reflexivity ($Y \\subseteq X \\Rightarrow X \\to Y$), Augmentation, Transitivity।",
        "**মনে রাখার সূত্র 2:** Candidate Key খুঁজতে RHS-এ অনুপস্থিত অ্যাট্রিবিউটগুলোর Closure ($X^+$) দিয়ে শুরু করো।"
      ],
      quiz: [
        {
          q: "Armstrong's Axioms-এ X → Y এবং Y → Z হলে X → Z — এই নিয়মের নাম কী?",
          options: [
            "Reflexivity",
            "Augmentation",
            "Transitivity",
            "Decomposition"
          ],
          answer: 2,
          explain: "X → Y এবং Y → Z থেকে X → Z পাওয়াকে Transitivity নিয়ম বলে।"
        },
        {
          q: "2NF (Second Normal Form) কোন ধরনের নির্ভরতা দূর করে?",
          options: [
            "Transitive Dependency",
            "Partial Dependency",
            "Multivalued Dependency",
            "Join Dependency"
          ],
          answer: 1,
          explain: "2NF-এ কোনো Non-prime attribute Candidate Key-এর আংশিক অংশের ওপর নির্ভর করতে পারে না।"
        }
      ]
    },
    {
      id: "dbms_bcnf_decomp",
      course: "dbms",
      topicIds: [
        "dbms_18"
      ],
      match: /bcnf|lossless|dep\. preservation/,
      tag: "BCNF & Decomposition",
      subtitle: "BCNF কেন 3NF-এর চেয়ে কড়া? আর Lossless Join বনাম Dependency Preservation",
      hook: "সব BCNF টেবিলই কি 3NF? আর BCNF-এ ভাঙতে গিয়ে কেন মাঝে মাঝে Dependency হারিয়ে যায়?",
      roadmap: [
        "BCNF-এর একমাত্র কঠোর শর্ত: প্রতিটি নন-ট্রিভিয়াল $X \\to Y$-তে $X$ অবশ্যই Super Key",
        "3NF বনাম BCNF — কখন 3NF হয় কিন্তু BCNF হয় না (Overlapping Candidate Keys)",
        "Lossless-Join Decomposition শর্ত: $(R_1 \\cap R_2) \\to R_1$ অথবা $(R_1 \\cap R_2) \\to R_2$",
        "কেন 3NF সবসময় Lossless + Dependency Preserving, কিন্তু BCNF শুধু Lossless গ্যারান্টি দেয়"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "একটা টেবিল 3NF-এ থাকার পরও স্যার ওটাকে BCNF না বলায় কনফিউজড হয়ে গেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "টেবিলটা তো 3NF-এ আছেই! তাহলে আবার BCNF চেক করার কী দরকার? আর যেকোনোভাবে টেবিল দুই ভাগ করলেই তো Join করলে আগের টেবিল ফেরত পাওয়া যায়!"
        },
        {
          speaker: "Rashed",
          text: "না, আগের দিন স্যার বলেছিলেন ভুলভাবে ভাঙলে নাকি ভুয়া রো (**Spurious Tuples**) চলে আসে—ওটা কীভাবে চেক করে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "সঠিক ধরেছ Rashed! কমন অ্যাট্রিবিউট ($R_1 \\cap R_2$) যদি $R_1$ অথবা $R_2$-এর কোনো একটার **Super Key** না হয়, তাহলে Natural Join করলে অতিরিক্ত ভুয়া রো তৈরি হয়—একে **Lossy Decomposition** বলে।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, 3NF-এ $X \\to Y$-তে $Y$ Prime Attribute হলে $X$ Super Key না হলেও ছাড় দেওয়া হয়। কিন্তু **BCNF কোনো ছাড় দেয় না**—প্রতিটি নন-ট্রিভিয়াল $X \\to Y$-তে বাঁ পাশের **$X$-কে অবশ্যই Super Key হতে হবে**! তাই **সব BCNF-ই 3NF**, কিন্তু সব 3NF BCNF না। তবে ট্রেড-অফ হলো: **3NF** সবসময় *Lossless + Dependency Preserving* দুটোই দিতে পারে, কিন্তু **BCNF** সবসময় *Lossless* দিলেও মাঝে মাঝে *Dependency Preservation* হারাতে পারে!"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **BCNF = প্রতিটি $X \\to Y$-তে $X$ Super Key; Lossless হতে হলে $(R_1 \\cap R_2)$ অবশ্যই $R_1$ বা $R_2$-এর Key হতে হবে!**"
        }
      ],
      recap: [
        "BCNF শর্ত: প্রতিটি নন-ট্রিভিয়াল $X \\to Y$-এর জন্য $X$ অবশ্যই Super Key (Prime Attribute-এর কোনো ছাড় নেই)।",
        "Lossless Join শর্ত: $R_1 \\cap R_2 \\to R_1$ অথবা $R_1 \\cap R_2 \\to R_2$ হতে হবে, নইলে Spurious Tuples তৈরি হয়।",
        "3NF সবসময় Lossless ও Dependency Preserving; BCNF সবসময় Lossless কিন্তু Dependency Preservation গ্যারান্টি করে না।"
      ],
      steps: [
        "**ধাপ 1:** BCNF-এর একমাত্র কঠোর শর্ত: প্রতিটি নন-ট্রিভিয়াল $X \\to Y$-তে $X$ অবশ্যই Super Key",
        "**ধাপ 2:** 3NF বনাম BCNF — কখন 3NF হয় কিন্তু BCNF হয় না (Overlapping Candidate Keys)",
        "**ধাপ 3:** Lossless-Join Decomposition শর্ত: $(R_1 \\cap R_2) \\to R_1$ অথবা $(R_1 \\cap R_2) \\to R_2$",
        "**মনে রাখার সূত্র 1:** BCNF শর্ত: প্রতিটি নন-ট্রিভিয়াল $X \\to Y$-এর জন্য $X$ অবশ্যই Super Key (Prime Attribute-এর কোনো ছাড় নেই)।",
        "**মনে রাখার সূত্র 2:** Lossless Join শর্ত: $R_1 \\cap R_2 \\to R_1$ অথবা $R_1 \\cap R_2 \\to R_2$ হতে হবে, নইলে Spurious Tuples তৈরি হয়।"
      ],
      quiz: [
        {
          q: "BCNF-এর শর্ত অনুযায়ী প্রতিটি Non-trivial FD X → Y-তে X অবশ্যই কী হতে হবে?",
          options: [
            "Prime Attribute",
            "Foreign Key",
            "Super Key",
            "Composite Key"
          ],
          answer: 2,
          explain: "BCNF-এ প্রতিটি Non-trivial FD-এর বাম পাশ (determinant) অবশ্যই একটি Super Key হতে হবে।"
        },
        {
          q: "Natural Join-এ দুটি টেবিলের মধ্যে কোনো কমন কলাম না থাকলে ফলাফল কী হয়?",
          options: [
            "Empty Set",
            "Error",
            "Cartesian Product",
            "Left Outer Join"
          ],
          answer: 2,
          explain: "কমন কলাম না থাকলে Natural Join সরাসরি Cartesian Product-এ পরিণত হয়।"
        }
      ]
    },
    {
      id: "dbms_indexing_btree",
      course: "dbms",
      topicIds: [
        "dbms_19",
        "dbms_20"
      ],
      match: /storage|indexing|b-tree|b\+ tree|hashing/,
      tag: "Indexing & B+ Tree",
      subtitle: "Dense বনাম Sparse Index, B-Tree বনাম B+ Tree আর Static বনাম Dynamic Hashing",
      hook: "আসল ডাটাবেসে (MySQL/PostgreSQL) B-Tree না ব্যবহার করে কেন সবসময় B+ Tree ব্যবহার করা হয়?",
      roadmap: [
        "Primary, Clustering ও Secondary Index; Dense বনাম Sparse Index",
        "B-Tree বনাম B+ Tree-এর মূল গঠনের পার্থক্য",
        "Range Query (`BETWEEN`, `>`) এ B+ Tree-র Leaf Linked List কীভাবে গেম বদলে দেয়",
        "Static Hashing-এর Bucket Overflow সমস্যা বনাম Extendible Hashing"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল সিলেবাসের Indexing চ্যাপ্টারে B-Tree আর B+ Tree-এর ডায়াগ্রাম নিয়ে আলোচনা চলছে।"
        },
        {
          speaker: "Shahadat",
          text: "B-Tree-তে তো Internal Node-এই ডেটা পাওয়া যায়, তাই আগেই সার্চ শেষ হয়ে যায়! তাহলে আধুনিক ডাটাবেসে B-Tree বাদ দিয়ে B+ Tree ইউজ করে কেন? আর যেকোনো কলামেই Sparse Index বানানো যায়!"
        },
        {
          speaker: "Rashed",
          text: "আর Range Query যেমন `WHERE salary BETWEEN 20000 AND 50000` চালালে Hashing কেন ভালো কাজ করে না?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, Hash ফাংশন ডেটাকে র‍্যান্ডমলি বাকেটে ছড়িয়ে দেয়—তাই `=` (exact match) $O(1)$-এ কাজ করলেও `BETWEEN` বা `<`/`>`-এ Hashing অচল! আর Shahadat, **Sparse Index** শুধু **সর্টেড (Ordered)** ফাইলেই কাজ করে, আনসর্টেড কলামে সবসময় **Dense Index** লাগে।"
        },
        {
          speaker: "Hussain",
          text: "আর **B+ Tree** জেতার ৩টা কারণ: (১) B+ Tree-তে আসল ডেটা/রেকর্ড পয়েন্টার **শুধু Leaf Node-এ** থাকে, Internal Node-এ শুধু Key থাকে—ফলে এক ব্লকে অনেক বেশি Key ধরে (**উচ্চ Fan-out**), ট্রি-র উচ্চতা কমে যায় এবং Disk I/O কমে। (২) সব Leaf Node একটা **Linked List** দিয়ে যুক্ত থাকে, তাই Range Query-তে একবার প্রথম Leaf খুঁজে পেলেই সোজা পাশের নোডে হেঁটে যাওয়া যায়! (৩) প্রতিটি সার্চেই সমান সময় লাগে (Balanced)।"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **B+ Tree-তে ডেটা থাকে শুধু Leaf-এ এবং Leaf-গুলো Linked List-এ যুক্ত—তাই কম Disk I/O ও সুপার-ফাস্ট Range Query; আর Hashing সেরা শুধু Exact Match (`=`)-এ!**"
        }
      ],
      recap: [
        "Dense Index-এ প্রতিটি সার্চ-কি-এর জন্য এন্ট্রি থাকে; Sparse Index শুধু সর্টেড ফাইলে প্রতি ব্লকের ১ম রেকর্ডের জন্য থাকে।",
        "B+ Tree-তে ডেটা পয়েন্টার শুধু Leaf-এ থাকায় Fan-out বেশি, উচ্চতা কম, এবং Leaf Linked List-এর কারণে Range Query দ্রুত।",
        "Hashing `=` (Point Query)-এর জন্য $O(1)$, কিন্তু Range Query-র জন্য অনুপযুক্ত।"
      ],
      steps: [
        "**ধাপ 1:** Primary, Clustering ও Secondary Index; Dense বনাম Sparse Index",
        "**ধাপ 2:** B-Tree বনাম B+ Tree-এর মূল গঠনের পার্থক্য",
        "**ধাপ 3:** Range Query (`BETWEEN`, `>`) এ B+ Tree-র Leaf Linked List কীভাবে গেম বদলে দেয়",
        "**মনে রাখার সূত্র 1:** Dense Index-এ প্রতিটি সার্চ-কি-এর জন্য এন্ট্রি থাকে; Sparse Index শুধু সর্টেড ফাইলে প্রতি ব্লকের ১ম রেকর্ডের জন্য থাকে।",
        "**মনে রাখার সূত্র 2:** B+ Tree-তে ডেটা পয়েন্টার শুধু Leaf-এ থাকায় Fan-out বেশি, উচ্চতা কম, এবং Leaf Linked List-এর কারণে Range Query দ্রুত।"
      ],
      quiz: [
        {
          q: "Unordered ফাইলের ওপর তৈরি Secondary Index সর্বদা কেমন হয়?",
          options: [
            "Sparse",
            "Dense",
            "Clustered",
            "Primary"
          ],
          answer: 1,
          explain: "ফাইল সর্টেড না থাকায় প্রতিটি রেকর্ডের জন্য এন্ট্রি রাখতে হয়, তাই Secondary Index সর্বদা Dense।"
        },
        {
          q: "Range Query (যেমন BETWEEN)-এর জন্য কোন ইনডেক্সিং সবচেয়ে দ্রুত?",
          options: [
            "Static Hashing",
            "B+ Tree",
            "Heap File",
            "Linear Hashing"
          ],
          answer: 1,
          explain: "B+ Tree-এর Leaf Node-গুলো সর্টেড এবং Linked List-এ যুক্ত থাকে বলে Range Query সুপার ফাস্ট।"
        }
      ]
    },
    {
      id: "dbms_query_opt",
      course: "dbms",
      topicIds: [
        "dbms_21"
      ],
      match: /query processing|optimization/,
      tag: "Query Optimization",
      subtitle: "Query Parsing, Heuristic Optimization (Push Selection Down) আর Cost-Based Plan",
      hook: "একই SQL-এর রেজাল্ট এক হলেও একটা প্ল্যানে লাগে ১০ সেকেন্ড, আরেকটায় ০.০১ সেকেন্ড—Optimizer কীভাবে ম্যাজিকটা করে?",
      roadmap: [
        "Query Processing-এর ৩ ধাপ: Parsing/Translation → Optimization → Evaluation",
        "Heuristic Optimization রুল: Selection ($\\sigma$) ও Projection ($\\pi$) যতটা সম্ভব নিচে (আগে) নামানো",
        "Pipelining বনাম Materialization ইভ্যালুয়েশন",
        "Cost-Based Optimization (Disk I/O, Block Transfer, Selectivity)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "একটা বড় Join কুয়েরি রান করতে অনেক সময় লাগায় Query Optimization টপিকটা নিয়ে বসেছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "আগে দুটো বড় টেবিল Join ($\\bowtie$) করে তারপর `WHERE dept='CSE'` ($\\sigma$) চালালেই তো সহজ! ফলাফল তো একই আসবে, স্পিডে আর কী তফাত হবে?"
        },
        {
          speaker: "Rashed",
          text: "একই কুয়েরির কি একাধিক Execution Plan হতে পারে? Optimizer কোনটাকে সেরা ধরে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, ধরো দুটো টেবিলে ১ লাখ করে রো আছে—আগে Join করলে কোটি রো-এর ইন্টারমিডিয়েট টেবিল তৈরি হয়ে মেমোরি ভরে যাবে! আগে `WHERE` ($\\sigma$) চালিয়ে ১০০টা রো আলাদা করে তারপর Join করলে কাজটা হাজার গুণ দ্রুত হয়।"
        },
        {
          speaker: "Hussain",
          text: "এটাই **Heuristic Query Optimization**-এর ১ নম্বর গোল্ডেন রুল: **Push Selection ($\\sigma$) and Projection ($\\pi$) down the query tree**—যাতে Join-এর আগেই রো আর কলামের সংখ্যা যতটা সম্ভব কমে আসে! আর Rashed, **Cost-Based Optimizer** প্রতিটি প্ল্যানের আনুমানিক **Disk I/O (Block Transfers ও Seeks)** হিসাব করে সবচেয়ে কম খরচের প্ল্যান বেছে নেয়। আর ইন্টারমিডিয়েট রেজাল্ট ডিস্কে না লিখে সরাসরি পরের অপারেটরে পাঠানোকে **Pipelining** বলে।"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **Query Optimization-এর মূল মন্ত্র: Selection ($\\sigma$) ও Projection ($\\pi$) আগে করো, Join ($\\bowtie$) পরে করো, আর Cost-Based Optimizer সবচেয়ে কম Disk I/O প্ল্যান বেছে নেয়!**"
        }
      ],
      recap: [
        "Query Processing ধাপ: Parser (Relational Algebra-য় রূপান্তর) → Optimizer (সেরা Execution Plan) → Evaluation Engine।",
        "Heuristic Rule: Selection ($\\sigma$) ও Projection ($\\pi$) Join-এর আগে চালালে ইন্টারমিডিয়েট রেজাল্টের সাইজ নাটকীয়ভাবে কমে।",
        "Cost-Based Optimization-এ প্রধান খরচ হলো Disk Block Transfers ও Seeks।"
      ],
      steps: [
        "**ধাপ 1:** Query Processing-এর ৩ ধাপ: Parsing/Translation → Optimization → Evaluation",
        "**ধাপ 2:** Heuristic Optimization রুল: Selection ($\\sigma$) ও Projection ($\\pi$) যতটা সম্ভব নিচে (আগে) নামানো",
        "**ধাপ 3:** Pipelining বনাম Materialization ইভ্যালুয়েশন",
        "**মনে রাখার সূত্র 1:** Query Processing ধাপ: Parser (Relational Algebra-য় রূপান্তর) → Optimizer (সেরা Execution Plan) → Evaluation Engine।",
        "**মনে রাখার সূত্র 2:** Heuristic Rule: Selection ($\\sigma$) ও Projection ($\\pi$) Join-এর আগে চালালে ইন্টারমিডিয়েট রেজাল্টের সাইজ নাটকীয়ভাবে কমে।"
      ],
      quiz: [
        {
          q: "Relational Algebra-তে কোন অপারেটর নির্দিষ্ট রো (Tuple) ফিল্টার করে?",
          options: [
            "Projection (π)",
            "Selection (σ)",
            "Rename (ρ)",
            "Division (÷)"
          ],
          answer: 1,
          explain: "Selection (σ) শর্ত অনুযায়ী রো ফিল্টার করে; Projection (π) কলাম বাছে।"
        },
        {
          q: "Heuristic Query Optimization-এ কোন অপারেশনটি Join-এর আগে করা উচিত?",
          options: [
            "Sorting",
            "Selection (σ) & Projection (π)",
            "Cartesian Product",
            "Grouping"
          ],
          answer: 1,
          explain: "Join-এর আগে Selection ও Projection করলে Intermediate টেবিল ছোট হয় ও I/O কমে।"
        }
      ]
    },
    {
      id: "dbms_acid_serial",
      course: "dbms",
      topicIds: [
        "dbms_22",
        "dbms_23"
      ],
      match: /transactions|acid|schedules|serializability/,
      tag: "ACID & Serializability",
      subtitle: "ACID প্রপার্টি, Transaction States আর Precedence Graph দিয়ে Conflict Serializability",
      hook: "বিকাশে টাকা পাঠানোর মাঝপথে সার্ভার ক্র্যাশ করলে টাকা গায়েব হয় না কেন? আর Precedence Graph-এ সাইকেল থাকলে কী হয়?",
      roadmap: [
        "ACID-এর ৪ স্তম্ভ: Atomicity, Consistency, Isolation, Durability",
        "Transaction State Diagram: Active → Partially Committed → Committed / Failed → Aborted",
        "Conflict Operations (একই ডেটায় অন্তত একটি `Write`)",
        "Precedence Graph এঁকে Conflict Serializability যাচাই (Cycle = Not Serializable)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ক্লাস শেষে ব্যাংক ট্রান্সফারের উদাহরণ দিয়ে ACID আর Precedence Graph প্র্যাকটিস করছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "দুটো ট্রানজ্যাকশন একসাথে `Read(A)` করলে ওটা Conflict হবে! আর `COMMIT` করার পর কারেন্ট চলে গেলে ডাটাবেসের পরিবর্তন মুছে যাবে!"
        },
        {
          speaker: "Rashed",
          text: "পরীক্ষায় একটা Schedule দেখে কীভাবে ৩০ সেকেন্ডে বুঝব ওটা Conflict Serializable কি না?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `Read-Read` কখনো Conflict না! Conflict হতে হলে (১) আলাদা ট্রানজ্যাকশন, (২) একই ডেটা আইটেম, এবং (৩) **অন্তত একটা `Write`** থাকতে হবে (`R-W`, `W-R`, `W-W`)। আর `COMMIT`-এর পর ডেটা স্থায়ীভাবে থেকে যাওয়ার গ্যারান্টিই হলো **Durability (D)**!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed-এর ৩০ সেকেন্ডের শর্টকাট: প্রতিটা ট্রানজ্যাকশনকে নোড ধরে **Precedence Graph** আঁকো। $T_i$-এর কোনো অপারেশন $T_j$-এর সাথে Conflict করলে $T_i \\to T_j$ তীর দাও। গ্রাফে যদি **কোনো Cycle না থাকে (DAG)**, তবে Schedule-টি **Conflict Serializable** (আর Topological Sort-ই হলো সমতুল্য Serial Order); আর **Cycle থাকলে Not Conflict Serializable**! আর মনে রাখবে: **Atomicity** মানে *All or Nothing*—হয় টাকা কাটা ও জমা দুটোই হবে, নয়তো কিছুই না।"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **ACID: Atomicity (All/None), Consistency (Valid State), Isolation (No Interference), Durability (Permanent); আর Precedence Graph-এ Cycle নেই মানেই Conflict Serializable!**"
        }
      ],
      recap: [
        "ACID: Atomicity (Recovery Manager), Durability (Recovery Manager), Isolation (Concurrency Control), Consistency (App/DBMS)।",
        "Conflict Pair = ভিন্ন ট্রানজ্যাকশন + একই ডেটা + অন্তত একটি Write (`R-W`, `W-R`, `W-W`); `R-R` কনফ্লিক্ট নয়।",
        "Precedence Graph-এ Cycle না থাকলে Schedule-টি Conflict Serializable; প্রতিটা Conflict Serializable শিডিউলই View Serializable।"
      ],
      steps: [
        "**ধাপ 1:** ACID-এর ৪ স্তম্ভ: Atomicity, Consistency, Isolation, Durability",
        "**ধাপ 2:** Transaction State Diagram: Active → Partially Committed → Committed / Failed → Aborted",
        "**ধাপ 3:** Conflict Operations (একই ডেটায় অন্তত একটি `Write`)",
        "**মনে রাখার সূত্র 1:** ACID: Atomicity (Recovery Manager), Durability (Recovery Manager), Isolation (Concurrency Control), Consistency (App/DBMS)।",
        "**মনে রাখার সূত্র 2:** Conflict Pair = ভিন্ন ট্রানজ্যাকশন + একই ডেটা + অন্তত একটি Write (`R-W`, `W-R`, `W-W`); `R-R` কনফ্লিক্ট নয়।"
      ],
      quiz: [
        {
          q: "Transaction সফলভাবে Commit হওয়ার পর সিস্টেম ক্র্যাশ করলেও ডেটা হার না মানা কোন ACID প্রপার্টি?",
          options: [
            "Atomicity",
            "Consistency",
            "Isolation",
            "Durability"
          ],
          answer: 3,
          explain: "Durability নিশ্চিত করে যে Committed ডেটা সিস্টেম ফেইলিউরেও স্থায়ী থাকে।"
        },
        {
          q: "Precedence Graph-এ কোনো Cycle না থাকলে Schedule-টি কেমন?",
          options: [
            "Not Serializable",
            "Conflict Serializable",
            "Deadlocked",
            "Non-recoverable"
          ],
          answer: 1,
          explain: "Precedence Graph অ্যাসাইক্লিক (Cycle-free) হলে Schedule-টি Conflict Serializable।"
        }
      ]
    },
    {
      id: "dbms_2pl_deadlock",
      course: "dbms",
      topicIds: [
        "dbms_24"
      ],
      match: /concurrency|2pl|deadlock|timestamp/,
      tag: "2PL & Deadlock",
      subtitle: "Shared/Exclusive Lock, Two-Phase Locking (2PL), Strict 2PL আর Wait-Die / Wound-Wait",
      hook: "Basic 2PL কি Deadlock আর Cascading Rollback আটকাতে পারে? নাকি Strict 2PL দরকার?",
      roadmap: [
        "Shared Lock (`S` — শুধু Read) বনাম Exclusive Lock (`X` — Read + Write)",
        "Two-Phase Locking (2PL): Growing Phase (শুধু Lock নেওয়া) ও Shrinking Phase (শুধু Unlock)",
        "Basic 2PL বনাম Strict 2PL (Commit/Abort পর্যন্ত সব `X`-lock ধরে রাখা)",
        "Deadlock Prevention: Wait-Die (Non-preemptive) বনাম Wound-Wait (Preemptive) ও Wait-for Graph"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Concurrency Control-এর টেবিল দেখে 2PL আর Deadlock নিয়ে তর্ক জমেছে।"
        },
        {
          speaker: "Shahadat",
          text: "Basic 2PL ব্যবহার করলেই তো সব ঝামেলা শেষ—এতে না Deadlock হবে, না Cascading Rollback হবে! আর একটা Lock ছাড়ার পর দরকার হলে আবার নতুন Lock নেওয়া যাবে!"
        },
        {
          speaker: "Rashed",
          text: "Wait-Die আর Wound-Wait-এ কোনটায় পুরনো (Older) ট্রানজ্যাকশন অপেক্ষা করে আর কোনটায় নতুনটাকে মেরে ফেলে—সবসময় গুলিয়ে ফেলি!",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, 2PL-এর মূল নিয়মই হলো **একবার একটা Lock ছাড়লে (Shrinking Phase শুরু হলে) আর কোনো নতুন Lock নেওয়া যাবে না!** আর Basic 2PL শুধু Conflict Serializability গ্যারান্টি দেয়—এটা Deadlock বা Cascading Rollback আটকায় না!"
        },
        {
          speaker: "Hussain",
          text: "Cascading Rollback আটকাতে লাগে **Strict 2PL**, যেখানে সব **Exclusive (`X`) Lock** ধরে রাখা হয় একদম `COMMIT` বা `ABORT` পর্যন্ত। আর Rashed, Wait-Die ও Wound-Wait মনে রাখার সুপার ট্রিক: **Older = ছোট Timestamp ($TS$)**। **(১) Wait-Die:** *Old waits, Young dies* (বড়রা অপেক্ষা করে, ছোটরা মরে/রোলব্যাক হয়)। **(২) Wound-Wait:** *Old wounds (kills) Young, Young waits* (বড়রা ছোটদের সরিয়ে দেয়, ছোটরা অপেক্ষা করে)।"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **2PL দেয় Serializability, Strict 2PL আটকায় Cascading Rollback (কিন্তু Deadlock নয়); আর Wait-Die-এ Old waits, Wound-Wait-এ Old wounds Young!**"
        }
      ],
      recap: [
        "Lock Compatibility: `S-S` একসাথে থাকতে পারে; কিন্তু `X` কারো সাথে (`S` বা `X`) শেয়ার করা যায় না।",
        "2PL: Growing Phase-এ শুধু Lock acquire, Shrinking Phase-এ শুধু Lock release; Strict 2PL সব `X`-lock Commit/Abort পর্যন্ত রাখে।",
        "Timestamp Ordering Deadlock-ফ্রি; Wait-Die (Old waits, Young dies) ও Wound-Wait (Old wounds Young, Young waits) দিয়ে Deadlock প্রতিরোধ হয়।"
      ],
      steps: [
        "**ধাপ 1:** Shared Lock (`S` — শুধু Read) বনাম Exclusive Lock (`X` — Read + Write)",
        "**ধাপ 2:** Two-Phase Locking (2PL): Growing Phase (শুধু Lock নেওয়া) ও Shrinking Phase (শুধু Unlock)",
        "**ধাপ 3:** Basic 2PL বনাম Strict 2PL (Commit/Abort পর্যন্ত সব `X`-lock ধরে রাখা)",
        "**মনে রাখার সূত্র 1:** Lock Compatibility: `S-S` একসাথে থাকতে পারে; কিন্তু `X` কারো সাথে (`S` বা `X`) শেয়ার করা যায় না।",
        "**মনে রাখার সূত্র 2:** 2PL: Growing Phase-এ শুধু Lock acquire, Shrinking Phase-এ শুধু Lock release; Strict 2PL সব `X`-lock Commit/Abort পর্যন্ত রাখে।"
      ],
      quiz: [
        {
          q: "Cascading Rollback আটকাতে কোন 2PL প্রটোকল ব্যবহৃত হয়?",
          options: [
            "Basic 2PL",
            "Strict 2PL",
            "No-Locking",
            "Read Uncommitted"
          ],
          answer: 1,
          explain: "Strict 2PL-এ সব Exclusive (X) লক Commit/Abort পর্যন্ত ধরে রাখা হয়, তাই Dirty Read ও Cascading Rollback হয় না।"
        },
        {
          q: "Wait-Die ডেডলক প্রিভেনশন স্কিমে পুরোনো ট্রানজেকশন (ছোট TS) নতুনটির লক চাইলে কী করে?",
          options: [
            "Dies (Abort)",
            "Waits",
            "Wounds Young",
            "Ignores"
          ],
          answer: 1,
          explain: "Wait-Die-তে Old waits for Young; Young dies if it requests Old's lock।"
        }
      ]
    },
    {
      id: "dbms_recovery_nosql",
      course: "dbms",
      topicIds: [
        "dbms_26",
        "dbms_27"
      ],
      match: /recovery|checkpoints|db security|nosql/,
      tag: "Recovery & NoSQL",
      subtitle: "Write-Ahead Logging (WAL), UNDO/REDO, Checkpoints আর SQL বনাম NoSQL (CAP)",
      hook: "সিস্টেম ক্র্যাশের পর কোন ট্রানজ্যাকশন UNDO হবে আর কোনটা REDO? আর NoSQL-এ CAP Theorem কী বলে?",
      roadmap: [
        "Write-Ahead Logging (WAL): ডেটা ডিস্কে লেখার আগে Log রেকর্ড ফ্ল্যাশ করা",
        "Deferred Update (শুধু REDO) বনাম Immediate Update (UNDO + REDO)",
        "Checkpoint কীভাবে রিকভারির সময় কমায়",
        "DB Security (SQL Injection, RBAC) এবং NoSQL-এর ৪ ধরন ও CAP Theorem"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল রিভিশনের শেষ দিকে Recovery Log আর NoSQL নিয়ে আলোচনা করছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "ক্র্যাশের আগে যে ট্রানজ্যাকশন `COMMIT` হয়ে গেছে সেটাকে UNDO করতে হবে, আর যেটা অসম্পূর্ণ ছিল সেটাকে REDO! আর NoSQL মানেই নাকি SQL একেবারে নিষিদ্ধ!"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, লগ ফাইলে যদি লাখ লাখ ট্রানজ্যাকশন থাকে, রিকভারির সময় কি একদম শুরু থেকে সব পড়তে হয়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, একদম উল্টো বলেছ! যেটা **`COMMIT` হয়ে গেছে** (অর্থাৎ লগে `<Ti, commit>` আছে) সেটার পরিবর্তন ধরে রাখতে **REDO** করতে হয়; আর যেটা **অসম্পূর্ণ** (`<Ti, start>` আছে কিন্তু commit নেই) সেটাকে **UNDO** করে রোলব্যাক করতে হয়!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, শুরু থেকে সব পড়ার ঝামেলা কমাতেই **Checkpoint** ব্যবহার হয়—সিস্টেম শুধু **শেষ Checkpoint-এর পর** যেসব ট্রানজ্যাকশন অ্যাক্টিভ ছিল বা শুরু হয়েছে, সেগুলোর ওপরই UNDO/REDO চালায়। আর NoSQL মানে *Not Only SQL*—বড় আনস্ট্রাকচার্ড ডেটা ও হরাইজন্টাল স্কেলিংয়ের জন্য (Document: MongoDB, Key-Value: Redis, Column: Cassandra, Graph: Neo4j)। **CAP Theorem** বলে ডিস্ট্রিবিউটেড সিস্টেমে *Consistency, Availability, Partition Tolerance*-এর মধ্যে একসাথে সর্বোচ্চ **যেকোনো ২টি** গ্যারান্টি করা যায়!"
        },
        {
          speaker: "Mahdi Sir",
          text: "এক লাইনে মনে রাখো — **WAL-এ আগে Log পরে Disk; Commit-হওয়া ট্রানজ্যাকশন = REDO, অসম্পূর্ণ = UNDO; আর CAP Theorem-এ একসাথে ৩টার মধ্যে সর্বোচ্চ ২টি!**"
        }
      ],
      recap: [
        "WAL (Write-Ahead Logging): ডেটাবেস ব্লক ডিস্কে লেখার আগেই সংশ্লিষ্ট Log রেকর্ড ডিস্কে লিখতে হয়।",
        "Crash Recovery: লগে `<Ti, commit>` থাকলে REDO, আর শুধু `<Ti, start>` থাকলে UNDO; Checkpoint-এর আগে শেষ হওয়া ট্রানজ্যাকশন আর ধরতে হয় না।",
        "NoSQL = Not Only SQL (Document, Key-Value, Column-Family, Graph); CAP Theorem-এ P (Partition Tolerance) থাকলে C অথবা A বাছতে হয়।"
      ],
      steps: [
        "**ধাপ 1:** Write-Ahead Logging (WAL): ডেটা ডিস্কে লেখার আগে Log রেকর্ড ফ্ল্যাশ করা",
        "**ধাপ 2:** Deferred Update (শুধু REDO) বনাম Immediate Update (UNDO + REDO)",
        "**ধাপ 3:** Checkpoint কীভাবে রিকভারির সময় কমায়",
        "**মনে রাখার সূত্র 1:** WAL (Write-Ahead Logging): ডেটাবেস ব্লক ডিস্কে লেখার আগেই সংশ্লিষ্ট Log রেকর্ড ডিস্কে লিখতে হয়।",
        "**মনে রাখার সূত্র 2:** Crash Recovery: লগে `<Ti, commit>` থাকলে REDO, আর শুধু `<Ti, start>` থাকলে UNDO; Checkpoint-এর আগে শেষ হওয়া ট্রানজ্যাকশন আর ধরতে হয় না।"
      ],
      quiz: [
        {
          q: "কোন লগ-বেসড রিকভারি পদ্ধতিতে UNDO করার প্রয়োজন হয় না?",
          options: [
            "Immediate Update",
            "Deferred Update",
            "Shadow Paging",
            "Dirty Write"
          ],
          answer: 1,
          explain: "Deferred Update-এ Commit-এর আগে ডিস্কে লেখা হয় না, তাই শুধু REDO লাগে।"
        },
        {
          q: "SQL Injection প্রতিরোধের সবচেয়ে কার্যকর উপায় কোনটি?",
          options: [
            "String Concatenation",
            "PreparedStatement / Parameterized Query",
            "HTML Encoding",
            "Disabling Indexes"
          ],
          answer: 1,
          explain: "PreparedStatement ইউজার ইনপুটকে SQL কোড নয় বরং ডেটা হিসেবে ট্রিট করে।"
        }
      ]
    },
    {
      id: "dbmslab_ddl_dml",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_2",
        "dbmsLab_3",
        "dbmsLab_4"
      ],
      match: /ddl|integrity constraints|dml|insert|update|delete/,
      tag: "DDL & DML Lab",
      subtitle: "CREATE, ALTER, DROP বনাম DELETE, TRUNCATE আর Constraint ভায়োলেশন",
      hook: "`DELETE`, `TRUNCATE` আর `DROP`-এর মধ্যে কোনটা `ROLLBACK` করা যায় আর কোনটা পুরো টেবিলই উড়িয়ে দেয়?",
      roadmap: [
        "DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) বনাম DML (`INSERT`, `UPDATE`, `DELETE`)",
        "কলাম লেভেল ও টেবিল লেভেল Constraints (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, `UNIQUE`, `DEFAULT`)",
        "`DELETE` বনাম `TRUNCATE` বনাম `DROP`-এর ৩টি বড় পার্থক্য",
        "`WHERE` ছাড়া `UPDATE`/`DELETE` চালানোর ভয়াবহ ফাঁদ"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "SQL ল্যাবে প্র্যাকটিস করতে গিয়ে Shahadat এক কমান্ডে পুরো `students` টেবিলের সব রো মুছে দিয়েছে!"
        },
        {
          speaker: "Shahadat",
          text: "ভাই সর্বনাশ! আমি `DELETE FROM students;` লিখলাম কিন্তু `WHERE` দিতে ভুলে গেছি—এখন `TRUNCATE` আর `DROP` তো একই কাজ করে, সবই কি `ROLLBACK` দিয়ে ফেরত আনা যাবে?"
        },
        {
          speaker: "Rashed",
          text: "আমি আবার `ALTER TABLE` দিয়ে নতুন কলাম যোগ করতে গিয়ে `UPDATE TABLE` লিখে সিনট্যাক্স এরর খাচ্ছি!",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, টেবিলের **স্ট্রাকচার** (কলাম যোগ/বাদ/টাইপ) বদলাতে লাগে **DDL `ALTER TABLE`**, আর রো-এর **ডেটা** বদলাতে লাগে **DML `UPDATE`**!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, তিনটার পার্থক্য মাথায় গেঁথে রাখো: (১) **`DELETE`** হলো DML—`WHERE` দিয়ে নির্দিষ্ট রো মোছা যায় এবং ট্রানজ্যাকশনের ভেতর **`ROLLBACK` করা যায়**। (২) **`TRUNCATE`** হলো DDL—সব রো একসাথে মুছে দেয় (টেবিলের স্ট্রাকচার থাকে), কিন্তু সাধারণত `ROLLBACK` হয় না ও `WHERE` নেয় না। (৩) **`DROP`** হলো DDL—ডেটা + স্ট্রাকচার পুরো টেবিলই চিরতরে ডিলিট করে দেয়!"
        },
        {
          speaker: "Mugdho Sir",
          text: "ল্যাবে এক লাইনে মনে রাখো — **স্ট্রাকচার বদলাতে `ALTER` (DDL), ডেটা বদলাতে `UPDATE` (DML), আর `DELETE` ≠ `TRUNCATE` ≠ `DROP`!**"
        }
      ],
      recap: [
        "DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) টেবিলের কাঠামো নিয়ে কাজ করে এবং Auto-Commit হয়।",
        "DML (`INSERT`, `UPDATE`, `DELETE`) রো-এর ডেটা নিয়ে কাজ করে; `UPDATE`/`DELETE`-এ সবসময় আগে `WHERE` চেক করো।",
        "`DELETE` রো মোছে (Rollback সম্ভব), `TRUNCATE` সব রো মোছে (স্ট্রাকচার থাকে), `DROP` পুরো টেবিলই মুছে দেয়।"
      ],
      steps: [
        "**ধাপ 1:** DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) বনাম DML (`INSERT`, `UPDATE`, `DELETE`)",
        "**ধাপ 2:** কলাম লেভেল ও টেবিল লেভেল Constraints (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, `UNIQUE`, `DEFAULT`)",
        "**ধাপ 3:** `DELETE` বনাম `TRUNCATE` বনাম `DROP`-এর ৩টি বড় পার্থক্য",
        "**মনে রাখার সূত্র 1:** DDL (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`) টেবিলের কাঠামো নিয়ে কাজ করে এবং Auto-Commit হয়।",
        "**মনে রাখার সূত্র 2:** DML (`INSERT`, `UPDATE`, `DELETE`) রো-এর ডেটা নিয়ে কাজ করে; `UPDATE`/`DELETE`-এ সবসময় আগে `WHERE` চেক করো।"
      ],
      quiz: [
        {
          q: "View-এর WHERE শর্ত ভঙ্গকারী INSERT আটকাতে কোন অপশন যোগ করা হয়?",
          options: [
            "WITH GRANT OPTION",
            "WITH CHECK OPTION",
            "FORCE",
            "CASCADE"
          ],
          answer: 1,
          explain: "WITH CHECK OPTION শর্ত অমান্যকারী ইনসার্ট/আপডেট ব্লক করে।"
        },
        {
          q: "টেবিলের স্ট্রাকচার রেখে শুধু সব রো ফাঁকা করতে কোন কমান্ড ব্যবহার হয়?",
          options: [
            "DROP TABLE",
            "TRUNCATE TABLE",
            "ALTER TABLE",
            "REMOVE TABLE"
          ],
          answer: 1,
          explain: "TRUNCATE TABLE সব রো মুছে দেয় কিন্তু টেবিলের স্ট্রাকচার অক্ষত রাখে।"
        }
      ]
    },
    {
      id: "dbmslab_select_where",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_5",
        "dbmsLab_6"
      ],
      match: /select|distinct|order by|where|like|null|string, math/,
      tag: "SELECT & WHERE Lab",
      subtitle: "`IS NULL` বনাম `= NULL`, `LIKE` ওয়াইল্ডকার্ড (`%`, `_`) আর `ORDER BY` ট্রিকস",
      hook: "`WHERE phone = NULL` লিখলে SQL একটা রো-ও দেখায় না কেন?",
      roadmap: [
        "`SELECT DISTINCT` ও `ORDER BY col ASC/DESC` (একাধিক কলামে সর্টিং)",
        "`WHERE`, `BETWEEN`, `IN` এবং `LIKE` ওয়াইল্ডকার্ড (`%` = ০ বা ততোধিক, `_` = ঠিক ১ অক্ষর)",
        "`NULL`-এর থ্রি-ভ্যালুড লজিক: কেন `= NULL` নয়, সবসময় `IS NULL` / `IS NOT NULL`",
        "String (`UPPER`, `SUBSTR`, `CONCAT`), Math (`ROUND`, `MOD`) ও Date ফাংশন"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব শিট-৬ সলভ করতে গিয়ে `NULL` ভ্যালু খুঁজতে না পেরে বিরক্ত Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "টেবিলে চোখের সামনে ৫টা স্টুডেন্টের `email` খালি (`NULL`) দেখছি, অথচ `SELECT * FROM students WHERE email = NULL;` দিলে খালি রেজাল্ট আসছে! MySQL কি নষ্ট হয়ে গেল?"
        },
        {
          speaker: "Rashed",
          text: "আর `LIKE 'A%'` আর `LIKE 'A_'`-এর মধ্যে পার্থক্য কী? দুটোই তো 'A' দিয়ে শুরু নাম দেখাবে!",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "না Rashed! `%` মানে **যেকোনো সংখ্যক অক্ষর** (০, ১ বা অনেক)—তাই `'A%'` ম্যাচ করবে `Ali`, `Ahmed`, `A` সব। কিন্তু `_` (আন্ডারস্কোর) মানে **ঠিক একটি অক্ষর**—তাই `'A_'` শুধু ২ অক্ষরের নাম (যেমন `Al`) ম্যাচ করবে!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, SQL-এ **`NULL` মানে শূন্য বা ফাঁকা স্ট্রিং নয়, `NULL` মানে Unknown!** তাই `NULL = NULL` কখনো `TRUE` হয় না, হয় `UNKNOWN`—যেটা `WHERE` বাদ দিয়ে দেয়। `NULL` চেক করতে সবসময় **`IS NULL`** বা **`IS NOT NULL`** লিখতে হয়! আরেকটা টিপস: `BETWEEN 10 AND 20` দুটো প্রান্তই (**inclusive**) ধরে।"
        },
        {
          speaker: "Mugdho Sir",
          text: "এক লাইনে মনে রাখো — **`NULL` চেক করতে সবসময় `IS NULL` (কখনো `= NULL` নয়), `%` মানে ০+ অক্ষর আর `_` মানে ঠিক ১টি অক্ষর!**"
        }
      ],
      recap: [
        "`NULL` = অজানা মান; `= NULL` বা `!= NULL` কাজ করে না, সবসময় `IS NULL` / `IS NOT NULL` ব্যবহার করো।",
        "`LIKE` প্যাটার্নে `%` মানে ০ বা ততোধিক অক্ষর, `_` মানে ঠিক ১টি অক্ষর।",
        "`BETWEEN a AND b` উভয় প্রান্ত (`a` ও `b`) অন্তর্ভুক্ত করে; `DISTINCT` ডুপ্লিকেট রো বাদ দেয়।"
      ],
      steps: [
        "**ধাপ 1:** `SELECT DISTINCT` ও `ORDER BY col ASC/DESC` (একাধিক কলামে সর্টিং)",
        "**ধাপ 2:** `WHERE`, `BETWEEN`, `IN` এবং `LIKE` ওয়াইল্ডকার্ড (`%` = ০ বা ততোধিক, `_` = ঠিক ১ অক্ষর)",
        "**ধাপ 3:** `NULL`-এর থ্রি-ভ্যালুড লজিক: কেন `= NULL` নয়, সবসময় `IS NULL` / `IS NOT NULL`",
        "**মনে রাখার সূত্র 1:** `NULL` = অজানা মান; `= NULL` বা `!= NULL` কাজ করে না, সবসময় `IS NULL` / `IS NOT NULL` ব্যবহার করো।",
        "**মনে রাখার সূত্র 2:** `LIKE` প্যাটার্নে `%` মানে ০ বা ততোধিক অক্ষর, `_` মানে ঠিক ১টি অক্ষর।"
      ],
      quiz: [
        {
          q: "কোনো কলামের মান NULL কি না তা চেক করার সঠিক SQL কোনটি?",
          options: [
            "WHERE col = NULL",
            "WHERE col == NULL",
            "WHERE col IS NULL",
            "WHERE col NULL"
          ],
          answer: 2,
          explain: "SQL-এ NULL চেক করতে সর্বদা IS NULL বা IS NOT NULL লিখতে হয়।"
        },
        {
          q: "ঠিক ৩ অক্ষরের নাম খুঁজতে LIKE প্যাটার্ন কোনটি?",
          options: [
            "LIKE '%%%'",
            "LIKE '___'",
            "LIKE '3%'",
            "LIKE '***'"
          ],
          answer: 1,
          explain: "Underscore (_) ঠিক একটি ক্যারেক্টার ম্যাচ করে, তাই তিনটি ___ মানে ঠিক ৩ অক্ষর।"
        }
      ]
    },
    {
      id: "dbmslab_agg_groupby",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_8",
        "dbmsLab_9"
      ],
      match: /aggregate|group by|having|set operations/,
      tag: "GROUP BY & HAVING",
      subtitle: "`WHERE` বনাম `HAVING`, `COUNT(*)` বনাম `COUNT(col)` আর `UNION` vs `UNION ALL`",
      hook: "`WHERE AVG(cgpa) > 3.5` লিখলেই SQL সাথে সাথে এরর মারে কেন?",
      roadmap: [
        "Aggregate Functions: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` এবং `NULL`-এর আচরণ",
        "`COUNT(*)` (সব রো গোনে) বনাম `COUNT(col)` (`NULL` বাদ দেয়)",
        "SQL এক্সিকিউশন অর্ডার: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`",
        "`UNION` (ডুপ্লিকেট বাদ) বনাম `UNION ALL` (সব রাখে, দ্রুত)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "প্রতিটি ডিপার্টমেন্টের গড় CGPA বের করতে গিয়ে `WHERE AVG(cgpa) > 3.5` লিখে এরর খেয়েছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "কী অদ্ভুত এরর: *Invalid use of group function*! `WHERE`-এ `AVG(cgpa) > 3.5` লিখলে দোষ কোথায়? আর `COUNT(*)` আর `COUNT(email)` তো একই সংখ্যা দেবে!"
        },
        {
          speaker: "Rashed",
          text: "আর `SELECT dept, name, AVG(cgpa) FROM student GROUP BY dept;` লিখলে অনেক সময় এরর দেয় কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, **`WHERE` চলে `GROUP BY`-এর আগে** (একটা একটা রো ফিল্টার করতে), তখনো গ্রুপই তৈরি হয়নি—তাই `WHERE`-এ `AVG`/`SUM`/`COUNT` লেখা যায় না! গ্রুপের ওপর শর্ত দিতে লাগে **`HAVING`**!"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! (১) মনে রাখো এক্সিকিউশন অর্ডার: **`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`**। (২) **`COUNT(*)`** সব রো গোনে (`NULL` সহ), কিন্তু **`COUNT(email)`** শুধু নন-NULL ভ্যালু গোনে। (৩) আর Rashed, `GROUP BY` ব্যবহার করলে `SELECT`-এ শুধু সেই কলামই রাখা যায় যেটা `GROUP BY`-তে আছে অথবা Aggregate ফাংশনের ভেতর আছে—তাই `dept` অনুযায়ী গ্রুপ করলে প্রতি ডিপার্টমেন্টে অনেকগুলো `name` থাকায় SQL বুঝতে পারে না কোন নাম দেখাবে!"
        },
        {
          speaker: "Mugdho Sir",
          text: "এক লাইনে মনে রাখো — **Row ফিল্টারে `WHERE` (গ্রুপের আগে), Group ফিল্টারে `HAVING` (গ্রুপের পরে), আর `COUNT(*)` গোনে সব রো কিন্তু `COUNT(col)` বাদ দেয় `NULL`!**"
        }
      ],
      recap: [
        "SQL লজিক্যাল অর্ডার: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`।",
        "`WHERE` রো ফিল্টার করে (Aggregate নিষিদ্ধ); `HAVING` গ্রুপ ফিল্টার করে (Aggregate বৈধ)।",
        "`COUNT(*)` সব রো গোনে; `COUNT(col)`, `SUM`, `AVG` সব `NULL` উপেক্ষা করে। `UNION` ডুপ্লিকেট বাদ দেয়, `UNION ALL` রাখে।"
      ],
      steps: [
        "**ধাপ 1:** Aggregate Functions: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX` এবং `NULL`-এর আচরণ",
        "**ধাপ 2:** `COUNT(*)` (সব রো গোনে) বনাম `COUNT(col)` (`NULL` বাদ দেয়)",
        "**ধাপ 3:** SQL এক্সিকিউশন অর্ডার: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`",
        "**মনে রাখার সূত্র 1:** SQL লজিক্যাল অর্ডার: `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`।",
        "**মনে রাখার সূত্র 2:** `WHERE` রো ফিল্টার করে (Aggregate নিষিদ্ধ); `HAVING` গ্রুপ ফিল্টার করে (Aggregate বৈধ)।"
      ],
      quiz: [
        {
          q: "গ্রুপিং করার পর গ্রুপ ফিল্টার করতে কোন ক্লজ ব্যবহৃত হয়?",
          options: [
            "WHERE",
            "ORDER BY",
            "HAVING",
            "DISTINCT"
          ],
          answer: 2,
          explain: "WHERE গ্রুপিংয়ের আগে Row ফিল্টার করে, HAVING গ্রুপিংয়ের পর Group ফিল্টার করে।"
        },
        {
          q: "কোন ফাংশনটি NULL ভ্যালুসহ টেবিলের মোট রো সংখ্যা গোনে?",
          options: [
            "COUNT(col)",
            "COUNT(*)",
            "SUM(*)",
            "TOTAL(*)"
          ],
          answer: 1,
          explain: "COUNT(*) NULL সহ সব রো গোনে; COUNT(col) NULL বাদ দেয়।"
        }
      ]
    },
    {
      id: "dbmslab_joins",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_15",
        "dbmsLab_16"
      ],
      match: /sql joins|inner|outer|self join/,
      tag: "SQL Joins Lab",
      subtitle: "INNER, LEFT, RIGHT, FULL OUTER আর SELF JOIN-এর ভিজ্যুয়াল পার্থক্য",
      hook: "যেসব স্টুডেন্ট এখনো কোনো কোর্স নেয়নি, তাদেরও লিস্টে দেখতে চাইলে `INNER JOIN` কেন ব্যর্থ হয়?",
      roadmap: [
        "`INNER JOIN` (শুধু ম্যাচ হওয়া রো) বনাম `LEFT JOIN` (বামের সব + ডানের ম্যাচ/NULL)",
        "`LEFT JOIN` + `WHERE right.id IS NULL` দিয়ে 'যারা নেয়নি' বের করার ক্লাসিক ট্রিক",
        "`SELF JOIN` (একই টেবিলকে দুটো Alias দিয়ে Join—যেমন Employee ও Manager)",
        "`ON` শর্ত না দিলে কেন `CROSS JOIN` (Cartesian Product) হয়ে যায়"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল ল্যাবের প্রথম ক্লাসে `students` আর `enrollments` টেবিল Join করতে গিয়ে কিছু স্টুডেন্ট গায়েব হয়ে গেছে!"
        },
        {
          speaker: "Shahadat",
          text: "ভাই, `students` টেবিলে ৫০ জন আছে, কিন্তু `INNER JOIN enrollments` চালালে মাত্র ৪২ জন আসছে! বাকি ৮ জন কোথায় গেল? আর একই টেবিলকে নিজের সাথে Join করার আবার কী দরকার?"
        },
        {
          speaker: "Rashed",
          text: "আমি যদি শুধু ওই ৮ জনকেই দেখতে চাই যারা **একটাও কোর্স নেয়নি**, তাহলে কীভাবে লিখব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, ওই ৮ জন এখনো কোনো কোর্সে এনরোল করেনি—তাই `INNER JOIN` ওদের বাদ দিয়ে দিয়েছে! ওদেরসহ ৫০ জনকে দেখতে হলে **`LEFT JOIN`** দাও, তাহলে ওদের কোর্সের জায়গায় `NULL` দেখাবে।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed-এর প্রশ্নের সুপার-ক্লাসিক উত্তর: `students LEFT JOIN enrollments ON ... WHERE enrollments.student_id IS NULL;` — ব্যস, শুধু এনরোল না করা ৮ জনই বের হয়ে আসবে! আর **SELF JOIN** লাগে যখন একই টেবিলের ভেতর সম্পর্ক থাকে—যেমন `employees` টেবিলে প্রতিটি কর্মীর `manager_id` আরেকজন কর্মীর `emp_id`। তখন `employees e JOIN employees m ON e.manager_id = m.emp_id` লিখতে হয়!"
        },
        {
          speaker: "Mugdho Sir",
          text: "এক লাইনে মনে রাখো — **ম্যাচ না হলে বাদ দিতে `INNER JOIN`, বামের সবাই রাখতে `LEFT JOIN`, 'নেই' খুঁজতে `LEFT JOIN + IS NULL`, আর একই টেবিলের ভেতর সম্পর্কে `SELF JOIN`!**"
        }
      ],
      recap: [
        "`INNER JOIN` শুধু উভয় টেবিলে ম্যাচ হওয়া রো দেখায়; `LEFT JOIN` বাম টেবিলের সব রো রাখে (ম্যাচ না হলে ডানে `NULL`)।",
        "`LEFT JOIN ... WHERE right_pk IS NULL` দিয়ে অমিল (unmatched) রেকর্ড বের করা হয়।",
        "`SELF JOIN`-এ একই টেবিলের জন্য দুটি আলাদা Alias (যেমন `e` ও `m`) দেওয়া বাধ্যতামূলক।"
      ],
      steps: [
        "**ধাপ 1:** `INNER JOIN` (শুধু ম্যাচ হওয়া রো) বনাম `LEFT JOIN` (বামের সব + ডানের ম্যাচ/NULL)",
        "**ধাপ 2:** `LEFT JOIN` + `WHERE right.id IS NULL` দিয়ে 'যারা নেয়নি' বের করার ক্লাসিক ট্রিক",
        "**ধাপ 3:** `SELF JOIN` (একই টেবিলকে দুটো Alias দিয়ে Join—যেমন Employee ও Manager)",
        "**মনে রাখার সূত্র 1:** `INNER JOIN` শুধু উভয় টেবিলে ম্যাচ হওয়া রো দেখায়; `LEFT JOIN` বাম টেবিলের সব রো রাখে (ম্যাচ না হলে ডানে `NULL`)।",
        "**মনে রাখার সূত্র 2:** `LEFT JOIN ... WHERE right_pk IS NULL` দিয়ে অমিল (unmatched) রেকর্ড বের করা হয়।"
      ],
      quiz: [
        {
          q: "একই টেবিলের ভেতর Employee-এর Manager খুঁজতে কোন Join লাগে?",
          options: [
            "CROSS JOIN",
            "SELF JOIN",
            "NATURAL JOIN",
            "FULL JOIN"
          ],
          answer: 1,
          explain: "একই টেবিলকে দুটি অ্যালিয়াস দিয়ে যুক্ত করাই SELF JOIN।"
        },
        {
          q: "দুই টেবিলে ম্যাচ করা রো ছাড়া বাকিগুলো বাদ দিতে কোন Join ব্যবহার হয়?",
          options: [
            "LEFT JOIN",
            "RIGHT JOIN",
            "INNER JOIN",
            "CROSS JOIN"
          ],
          answer: 2,
          explain: "INNER JOIN শুধু দুই টেবিলে ম্যাচ করা রো রিটার্ন করে।"
        }
      ]
    },
    {
      id: "dbmslab_subqueries",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_17",
        "dbmsLab_18"
      ],
      match: /subquer|correlated|exists/,
      tag: "Subqueries & EXISTS",
      subtitle: "Single-Row বনাম Multi-Row Subquery (`IN`, `ANY`, `ALL`), Correlated Subquery ও `EXISTS`",
      hook: "Subquery-তে `=` এর বদলে কখন `IN` লাগে? আর `NOT IN`-এর ভেতর একটা `NULL` থাকলে পুরো রেজাল্ট কেন ফাঁকা হয়ে যায়?",
      roadmap: [
        "Single-Row (`=`, `>`, `<`) বনাম Multi-Row (`IN`, `ANY`, `ALL`) Subquery",
        "2nd Highest Salary বের করার ক্লিন Subquery প্যাটার্ন",
        "Non-Correlated (একবার চলে) বনাম Correlated Subquery (প্রতিটি বাইরের রো-এর জন্য চলে)",
        "`EXISTS` / `NOT EXISTS` কেন `NOT IN` (NULL-ফাঁদ)-এর চেয়ে নিরাপদ ও দ্রুত"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাবে '2nd Highest Salary' আর ডিপার্টমেন্টের গড়ের চেয়ে বেশি বেতন পাওয়া কর্মীদের কুয়েরি লিখছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `WHERE dept_id = (SELECT dept_id FROM dept WHERE loc = 'Sylhet')` লিখলাম, এরর দিল *Subquery returns more than 1 row*! আর `NOT IN` এর ভেতর `NULL` থাকলে তো শুধু `NULL` বাদ যাবে, বাকিগুলো দেখাবে!"
        },
        {
          speaker: "Rashed",
          text: "নিজের ডিপার্টমেন্টের গড় বেতনের চেয়ে বেশি বেতন পায়—এমন কর্মী বের করতে গেলে সাধারণ Subquery কাজ করছে না কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, সিলেটে একাধিক ডিপার্টমেন্ট থাকলে Subquery একাধিক রো দেবে—তখন `=` কাজ করবে না, **`IN`** দিতে হবে! আর সাবধান: `NOT IN (1, 2, NULL)` মানে `x != 1 AND x != 2 AND x != NULL`, যেখানে `x != NULL` সবসময় `UNKNOWN`—ফলে **একটা রো-ও রিটার্ন হবে না**!"
        },
        {
          speaker: "Hussain",
          text: "সেজন্যই `NULL`-সেফ হতে **`NOT EXISTS`** ব্যবহার করা সেরা! আর Rashed, যেহেতু প্রতিটি কর্মীর বেতন তার *নিজের* ডিপার্টমেন্টের গড়ের সাথে তুলনা করতে হবে, তাই ভেতরের Subquery-কে বাইরের টেবিল (`e.dept_id`) রেফার করতে হয়—একেই বলে **Correlated Subquery**: `WHERE e.salary > (SELECT AVG(salary) FROM emp WHERE dept_id = e.dept_id)`। এটা বাইরের প্রতিটি রো-এর জন্য একবার করে চলে।"
        },
        {
          speaker: "Mugdho Sir",
          text: "এক লাইনে মনে রাখো — **একাধিক রো ফিরলে `=` নয় `IN`, নিজের গ্রুপের সাথে তুলনায় Correlated Subquery, আর `NULL` ফাঁদ এড়াতে `NOT IN`-এর বদলে `NOT EXISTS`!**"
        }
      ],
      recap: [
        "Single-row অপারেটর (`=`, `>`, `<`) শুধু ১টি মান নেয়; একাধিক মানের জন্য `IN`, `ANY`, `ALL` ব্যবহার করো।",
        "Correlated Subquery বাইরের কুয়েরির কলাম রেফার করে এবং বাইরের প্রতিটি রো-এর জন্য একবার করে এক্সিকিউট হয়।",
        "`NOT IN` লিস্টে একটি `NULL` থাকলে পুরো ফলাফল ফাঁকা হয়; তাই `NOT EXISTS` বেশি নিরাপদ ও শর্ট-সার্কিট হওয়ায় দ্রুত।"
      ],
      steps: [
        "**ধাপ 1:** Single-Row (`=`, `>`, `<`) বনাম Multi-Row (`IN`, `ANY`, `ALL`) Subquery",
        "**ধাপ 2:** 2nd Highest Salary বের করার ক্লিন Subquery প্যাটার্ন",
        "**ধাপ 3:** Non-Correlated (একবার চলে) বনাম Correlated Subquery (প্রতিটি বাইরের রো-এর জন্য চলে)",
        "**মনে রাখার সূত্র 1:** Single-row অপারেটর (`=`, `>`, `<`) শুধু ১টি মান নেয়; একাধিক মানের জন্য `IN`, `ANY`, `ALL` ব্যবহার করো।",
        "**মনে রাখার সূত্র 2:** Correlated Subquery বাইরের কুয়েরির কলাম রেফার করে এবং বাইরের প্রতিটি রো-এর জন্য একবার করে এক্সিকিউট হয়।"
      ],
      quiz: [
        {
          q: "সাবকুয়েরিতে NULL ভ্যালু থাকলে কোনটি নিরাপদভাবে সঠিক ফলাফল দেয়?",
          options: [
            "NOT IN",
            "NOT EXISTS",
            "!= ALL",
            "= ANY"
          ],
          answer: 1,
          explain: "NULL থাকলে NOT IN খালি রেজাল্ট দেয়, তাই NOT EXISTS নিরাপদ।"
        },
        {
          q: "কোনো কলামের মান NULL কি না তা চেক করার সঠিক SQL কোনটি?",
          options: [
            "WHERE col = NULL",
            "WHERE col == NULL",
            "WHERE col IS NULL",
            "WHERE col NULL"
          ],
          answer: 2,
          explain: "SQL-এ NULL চেক করতে সর্বদা IS NULL বা IS NOT NULL লিখতে হয়।"
        }
      ]
    },
    {
      id: "dbmslab_views_idx",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_19",
        "dbmsLab_20",
        "dbmsLab_21"
      ],
      match: /sql views|updatable views|check option|indexes & explain/,
      tag: "Views & EXPLAIN Lab",
      subtitle: "SQL Views, `WITH CHECK OPTION` আর `EXPLAIN` দিয়ে Full Table Scan বনাম Index Scan",
      hook: "View কি ডিস্কে আলাদা করে ডেটা কপি করে রাখে? আর `EXPLAIN`-এ `type: ALL` দেখলে কেন সতর্ক হবে?",
      roadmap: [
        "Virtual View (সেভড `SELECT` কুয়েরি) — সিকিউরিটি ও জটিল কুয়েরি সহজ করা",
        "কখন একটি View Updatable হয় না (`GROUP BY`, `DISTINCT`, `JOIN`, Aggregate থাকলে)",
        "`WITH CHECK OPTION` — View-এর শর্ত ভাঙা `INSERT`/`UPDATE` আটকে দেওয়া",
        "`CREATE INDEX` ও `EXPLAIN` দিয়ে কুয়েরি প্ল্যান (`ALL` vs `ref`/`range`) যাচাই"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "`DB_FOR_VIEWS` প্র্যাকটিস করতে গিয়ে View-এর ভেতর `INSERT` চালাতে গিয়ে আটকে গেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "View তো একটা নতুন কপি টেবিল—তাই `GROUP BY` দিয়ে বানানো View-তেও `UPDATE` করা যাবে! আর সব কলামে Index বানালে ডাটাবেস সবচেয়ে ফাস্ট হয়ে যাবে!"
        },
        {
          speaker: "Rashed",
          text: "একটা CSE স্টুডেন্টের View (`WHERE dept='CSE'`) বানিয়ে ওটার ভেতর দিয়ে `dept='EEE'` ইনসার্ট করলে সেটা ঢুকে গেল কীভাবে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, তুমি View বানানোর সময় শেষে **`WITH CHECK OPTION`** দাওনি! ওটা দিলে View-এর `WHERE` শর্ত না মানা কোনো `INSERT` বা `UPDATE` ডাটাবেস রিজেক্ট করে দেয়।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, (১) সাধারণ View কোনো ডেটা কপি করে না—এটা শুধু একটা **সেভড `SELECT` কুয়েরি (Virtual Table)**। (২) View-তে `GROUP BY`, `DISTINCT`, Aggregate বা মাল্টি-টেবিল Join থাকলে সেটা **Updatable নয়**। (৩) সব কলামে Index বানালে `SELECT` ফাস্ট হলেও প্রতিটি `INSERT`/`UPDATE`/`DELETE` স্লো হয়ে যাবে (কারণ প্রতিবার Index আপডেট করতে হয়)! `EXPLAIN SELECT ...` চালিয়ে দেখবে **`type: ALL`** (Full Table Scan) বদলে `ref` বা `range` হয়েছে কি না।"
        },
        {
          speaker: "Mugdho Sir",
          text: "এক লাইনে মনে রাখো — **View হলো Virtual Table, শর্ত ধরে রাখতে `WITH CHECK OPTION`, আর Index শুধু ঘন ঘন সার্চ করা কলামে—`EXPLAIN` দিয়ে `ALL` দূর হয়েছে কি না যাচাই করো!**"
        }
      ],
      recap: [
        "View ডেটা স্টোর করে না, শুধু সংরক্ষিত কুয়েরি চালায়; বেস টেবিল বদলালে View-তেও সাথে সাথে আপডেট দেখায়।",
        "`WITH CHECK OPTION` নিশ্চিত করে View-এর মাধ্যমে করা `INSERT`/`UPDATE` যেন View-এর `WHERE` শর্ত মেনে চলে।",
        "বেশি Index `WRITE` (`INSERT/UPDATE/DELETE`) স্লো করে; `EXPLAIN`-এ `type: ALL` মানে Full Table Scan।"
      ],
      steps: [
        "**ধাপ 1:** Virtual View (সেভড `SELECT` কুয়েরি) — সিকিউরিটি ও জটিল কুয়েরি সহজ করা",
        "**ধাপ 2:** কখন একটি View Updatable হয় না (`GROUP BY`, `DISTINCT`, `JOIN`, Aggregate থাকলে)",
        "**ধাপ 3:** `WITH CHECK OPTION` — View-এর শর্ত ভাঙা `INSERT`/`UPDATE` আটকে দেওয়া",
        "**মনে রাখার সূত্র 1:** View ডেটা স্টোর করে না, শুধু সংরক্ষিত কুয়েরি চালায়; বেস টেবিল বদলালে View-তেও সাথে সাথে আপডেট দেখায়।",
        "**মনে রাখার সূত্র 2:** `WITH CHECK OPTION` নিশ্চিত করে View-এর মাধ্যমে করা `INSERT`/`UPDATE` যেন View-এর `WHERE` শর্ত মেনে চলে।"
      ],
      quiz: [
        {
          q: "কুয়েরি Full Table Scan করছে নাকি Index ব্যবহার করছে তা দেখতে কোন কিওয়ার্ড লাগে?",
          options: [
            "DESCRIBE",
            "EXPLAIN",
            "SHOW PLAN",
            "INSPECT"
          ],
          answer: 1,
          explain: "EXPLAIN কুয়েরির এক্সিকিউশন প্ল্যান দেখায়।"
        },
        {
          q: "View-এর WHERE শর্ত ভঙ্গকারী INSERT আটকাতে কোন অপশন যোগ করা হয়?",
          options: [
            "WITH GRANT OPTION",
            "WITH CHECK OPTION",
            "FORCE",
            "CASCADE"
          ],
          answer: 1,
          explain: "WITH CHECK OPTION শর্ত অমান্যকারী ইনসার্ট/আপডেট ব্লক করে।"
        }
      ]
    },
    {
      id: "dbmslab_tx_proc_trig",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_23",
        "dbmsLab_25"
      ],
      match: /commit\/rollback|stored procedures|triggers/,
      tag: "TX, Proc & Triggers",
      subtitle: "`COMMIT`/`ROLLBACK`/`SAVEPOINT`, Stored Procedure বনাম Function আর `BEFORE`/`AFTER` Trigger",
      hook: "Stored Procedure আর Function-এর আসল তফাত কী? আর Trigger-এ `OLD` ও `NEW` কীওয়ার্ড কীভাবে কাজ করে?",
      roadmap: [
        "`START TRANSACTION`, `SAVEPOINT`, `ROLLBACK TO` এবং `COMMIT`",
        "Stored Procedure (`CALL`, `IN/OUT` প্যারামিটার) বনাম Function (`SELECT`-এ ব্যবহার, বাধ্যতামূলক `RETURN`)",
        "Trigger: `BEFORE`/`AFTER` × `INSERT`/`UPDATE`/`DELETE` এবং `OLD.col` বনাম `NEW.col`",
        "MySQL-এ `DELIMITER //` কেন বদলাতে হয়"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-২৫-এ অডিট লগ Trigger লিখতে গিয়ে `DELIMITER` আর `OLD`/`NEW` নিয়ে এরর খাচ্ছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `BEFORE INSERT` ট্রিগারে `OLD.salary` চেক করছি আর সেমিকোলন দিচ্ছি—দুটোতেই এরর! আর Stored Procedure তো `SELECT my_proc();` লিখে কল করা যায়!"
        },
        {
          speaker: "Rashed",
          text: "ট্রানজ্যাকশনের মাঝখানে শুধু শেষের ২টা ভুল স্টেপ বাতিল করে আগেরগুলো রাখতে চাইলে পুরো `ROLLBACK` দেওয়া ছাড়া উপায় কী?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, তার জন্যই আছে **`SAVEPOINT sp1;`**! পরে `ROLLBACK TO sp1;` দিলেই শুধু `sp1`-এর পরের কাজগুলো বাতিল হবে, আগেরগুলো অক্ষত থাকবে।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, ৩টা ল্যাব রুল নোট করো: (১) **`INSERT` ট্রিগারে শুধু `NEW`** থাকে (`OLD` নেই!), **`DELETE`-এ শুধু `OLD`** থাকে, আর **`UPDATE`-এ দুটোই (`OLD` ও `NEW`)** থাকে। (২) Procedure কল করতে হয় **`CALL my_proc();`** দিয়ে (একটি বা একাধিক বা শূন্য মান রিটার্ন করতে পারে); আর **Function** অবশ্যই একটি মান `RETURN` করে এবং `SELECT my_func()`-এ বসানো যায়। (৩) ভেতরে `;` থাকায় MySQL যাতে আগেভাগেই কমান্ড শেষ না ভাবে, তাই শুরুতে **`DELIMITER //`** দিয়ে শেষে আবার `DELIMITER ;` করতে হয়!"
        },
        {
          speaker: "Mugdho Sir",
          text: "এক লাইনে মনে রাখো — **আংশিক রোলব্যাকে `SAVEPOINT`, Procedure-এ `CALL` আর Function-এ `RETURN`, আর Trigger-এ `INSERT=NEW`, `DELETE=OLD`, `UPDATE=OLD+NEW`!**"
        }
      ],
      recap: [
        "`START TRANSACTION` → `SAVEPOINT` → `ROLLBACK TO` বা `COMMIT`; DDL চালালে অটো-কমিট হয়ে যায়।",
        "Stored Procedure `CALL` দিয়ে চলে ও `IN/OUT/INOUT` নেয়; Function বাধ্যতামূলক ১টি ভ্যালু `RETURN` করে ও `SELECT`-এ বসে।",
        "Trigger স্বয়ংক্রিয়ভাবে `BEFORE`/`AFTER` ইভেন্টে চলে; `INSERT`-এ `NEW`, `DELETE`-এ `OLD`, `UPDATE`-এ উভয়ই পাওয়া যায়।"
      ],
      steps: [
        "**ধাপ 1:** `START TRANSACTION`, `SAVEPOINT`, `ROLLBACK TO` এবং `COMMIT`",
        "**ধাপ 2:** Stored Procedure (`CALL`, `IN/OUT` প্যারামিটার) বনাম Function (`SELECT`-এ ব্যবহার, বাধ্যতামূলক `RETURN`)",
        "**ধাপ 3:** Trigger: `BEFORE`/`AFTER` × `INSERT`/`UPDATE`/`DELETE` এবং `OLD.col` বনাম `NEW.col`",
        "**মনে রাখার সূত্র 1:** `START TRANSACTION` → `SAVEPOINT` → `ROLLBACK TO` বা `COMMIT`; DDL চালালে অটো-কমিট হয়ে যায়।",
        "**মনে রাখার সূত্র 2:** Stored Procedure `CALL` দিয়ে চলে ও `IN/OUT/INOUT` নেয়; Function বাধ্যতামূলক ১টি ভ্যালু `RETURN` করে ও `SELECT`-এ বসে।"
      ],
      quiz: [
        {
          q: "BEFORE INSERT ট্রিগারে ইনসার্ট হতে যাওয়া নতুন মান কোন কিওয়ার্ড দিয়ে পাওয়া যায়?",
          options: [
            "OLD",
            "NEW",
            "THIS",
            "CURRENT"
          ],
          answer: 1,
          explain: "INSERT ট্রিগারে নতুন রো-এর কলাম NEW.col দিয়ে অ্যাক্সেস করা হয়।"
        },
        {
          q: "ট্রানজেকশনের পরিবর্তন স্থায়ীভাবে সেভ করতে কোন কমান্ড লাগে?",
          options: [
            "SAVEPOINT",
            "ROLLBACK",
            "COMMIT",
            "FLUSH"
          ],
          answer: 2,
          explain: "COMMIT ট্রানজেকশনের সব পরিবর্তন ডেটাবেসে স্থায়ী করে।"
        }
      ]
    },
    {
      id: "dbmslab_dcl_project",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_22",
        "dbmsLab_26",
        "dbmsLab_27",
        "dbmsLab_28"
      ],
      match: /live normalization|dcl security|grant|revoke|mini dbms project|final lab exam/,
      tag: "DCL & Final Viva",
      subtitle: "`GRANT`/`REVOKE` (Least Privilege), 3NF প্র্যাকটিক্যাল স্কিমা আর ফাইনাল ল্যাব ভাইভা",
      hook: "প্রজেক্ট ডেমোতে সবাইকে `GRANT ALL PRIVILEGES` দিলে স্যার কেন মার্কস কাটেন?",
      roadmap: [
        "DCL কমান্ড: `CREATE USER`, `GRANT SELECT, INSERT ON db.tbl TO user`, `REVOKE`",
        "Principle of Least Privilege এবং `WITH GRANT OPTION`-এর ঝুঁকি",
        "অবিন্যস্ত সিঙ্গেল টেবিলকে ল্যাবে ধাপে ধাপে 3NF স্কিমায় ভাঙা",
        "ফাইনাল ল্যাব ভাইভার টপ ৫ প্রশ্ন (Join, Group By, Normalization, ACID, Index)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল মিনি DBMS প্রজেক্ট ডেমোর আগে ডাটাবেস ইউজার পারমিশন আর স্কিমা রিভিউ করছে টিম।"
        },
        {
          speaker: "Shahadat",
          text: "প্রজেক্টের রিপোর্ট দেখার ইউজারকে `GRANT ALL PRIVILEGES ON *.*` দিয়ে দিয়েছি—যাতে কোনো পারমিশন এরর না আসে! অসুবিধা কী?"
        },
        {
          speaker: "Rashed",
          text: "আমি যদি কাউকে `WITH GRANT OPTION` দিয়ে পারমিশন দিই, পরে `REVOKE` করলে কী হয়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, রিপোর্ট দেখার ইউজারকে `DROP` বা `DELETE` পাওয়ার দেওয়া মারাত্মক সিকিউরিটি ভুল! একে বলে **Principle of Least Privilege**—যার শুধু পড়ার কাজ, তাকে শুধু `GRANT SELECT` দেবে!"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! আর Rashed, `WITH GRANT OPTION` দিলে ওই ইউজার অন্যকেও সেই পারমিশন দিতে পারে; পরে `REVOKE` করার সময় `CASCADE` দিলে সে যাদের পারমিশন দিয়েছিল তাদেরটাও চলে যায়। আর ফাইনাল প্রজেক্ট ও ভাইভায় ৩টা জিনিস মাস্ট: (১) সব টেবিল **3NF**-এ রাখা (ডুপ্লিকেট ডেটা ছাড়া), (২) প্রতিটি `FK`-তে সঠিক `ON DELETE` পলিসি দেওয়া, এবং (৩) `WHERE` বনাম `HAVING`, `LEFT JOIN`, `Subquery`, ও `ACID`—এই ৪টার লাইভ উদাহরণ মুখে রাখা!"
        },
        {
          speaker: "Mugdho Sir",
          text: "এক লাইনে মনে রাখো — **প্রয়োজনের বেশি পারমিশন কখনো নয় (Least Privilege = শুধু দরকারি `GRANT`), স্কিমা রাখো 3NF-এ, আর ভাইভায় প্রতিটা কুয়েরির লজিক্যাল অর্ডার পরিষ্কার বলো!**"
        }
      ],
      recap: [
        "DCL: `GRANT privilege ON db.table TO 'user'@'host'` এবং `REVOKE privilege ON db.table FROM 'user'@'host'`।",
        "Least Privilege: শুধু কাজ চালানোর ন্যূনতম অধিকার দাও (যেমন রিপোর্ট ইউজারকে শুধু `SELECT`)।",
        "ফাইনাল প্রজেক্ট চেকলিস্ট: 3NF স্কিমা, PK/FK/CHECK constraint, অন্তত ১টি View/Trigger এবং ক্লিন Join কুয়েরি।"
      ],
      steps: [
        "**ধাপ 1:** DCL কমান্ড: `CREATE USER`, `GRANT SELECT, INSERT ON db.tbl TO user`, `REVOKE`",
        "**ধাপ 2:** Principle of Least Privilege এবং `WITH GRANT OPTION`-এর ঝুঁকি",
        "**ধাপ 3:** অবিন্যস্ত সিঙ্গেল টেবিলকে ল্যাবে ধাপে ধাপে 3NF স্কিমায় ভাঙা",
        "**মনে রাখার সূত্র 1:** DCL: `GRANT privilege ON db.table TO 'user'@'host'` এবং `REVOKE privilege ON db.table FROM 'user'@'host'`।",
        "**মনে রাখার সূত্র 2:** Least Privilege: শুধু কাজ চালানোর ন্যূনতম অধিকার দাও (যেমন রিপোর্ট ইউজারকে শুধু `SELECT`)।"
      ],
      quiz: [
        {
          q: "View-এর WHERE শর্ত ভঙ্গকারী INSERT আটকাতে কোন অপশন যোগ করা হয়?",
          options: [
            "WITH GRANT OPTION",
            "WITH CHECK OPTION",
            "FORCE",
            "CASCADE"
          ],
          answer: 1,
          explain: "WITH CHECK OPTION শর্ত অমান্যকারী ইনসার্ট/আপডেট ব্লক করে।"
        },
        {
          q: "টেবিলের স্ট্রাকচার রেখে শুধু সব রো ফাঁকা করতে কোন কমান্ড ব্যবহার হয়?",
          options: [
            "DROP TABLE",
            "TRUNCATE TABLE",
            "ALTER TABLE",
            "REMOVE TABLE"
          ],
          answer: 1,
          explain: "TRUNCATE TABLE সব রো মুছে দেয় কিন্তু টেবিলের স্ট্রাকচার অক্ষত রাখে।"
        }
      ]
    },
    {
      id: "ooplab_constructors_encap",
      course: "oopLab",
      topicIds: [
        "oopLab_145",
        "oopLab_146"
      ],
      match: /constructors & encapsulation|static, final & overloading/,
      tag: "Constructor & Static Lab",
      subtitle: "Default Constructor হারানো, `this()` চেইনিং আর `static` মেথডে `this` ব্যবহারের এরর",
      hook: "নিজে Parameterized Constructor লেখার পর হঠাৎ `new Student()`-এ কম্পাইল এরর আসে কেন?",
      roadmap: [
        "Parameterized Constructor লিখলে Java কেন Default Constructor দেওয়া বন্ধ করে দেয়",
        "Constructor Chaining: `this(...)` সবসময় প্রথম লাইনে হতে হবে",
        "`private` ফিল্ড + ভ্যালিডেটেড Setter দিয়ে Encapsulation ল্যাব ইমপ্লিমেন্টেশন",
        "`static` মেথডের ভেতর থেকে নন-স্ট্যাটিক ভেরিয়েবল/মেথড ডাকার এরর ও Method Overloading"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-২ ও ল্যাব-৩ এর প্র্যাকটিস কোড রান করতে গিয়ে `cannot be referenced from a static context` এররে আটকে গেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `Student(String name)` কনস্ট্রাক্টর লেখার পর `new Student()` দিলাম—এরর! আর `static void show()`-এর ভেতর `this.name` প্রিন্ট করলেও এরর দিচ্ছে!"
        },
        {
          speaker: "Rashed",
          text: "Method Overloading-এ কি শুধু Return Type বদলে (`int add(int a)` আর `double add(int a)`) দুটো মেথড লেখা যায়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "না Rashed! কম্পাইলার প্যারামিটার লিস্ট (সংখ্যা, টাইপ বা ক্রম) দেখে Overloading চেনে—শুধু Return Type বদলালে *method already defined* এরর দেবে!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, ল্যাবের ২টা ক্লাসিক ফাঁদ: (১) তুমি ক্লাসে কোনো কনস্ট্রাক্টর না লিখলে Java ফ্রি-তে একটা No-Arg Default Constructor দেয়; কিন্তু একবার নিজে `Student(String name)` লিখে ফেললে ওটা আর দেয় না—তাই `new Student()` চাইলে ওটাও আলাদা করে লিখতে হবে! (২) `static` মেথড ক্লাসের নিজস্ব, কোনো অবজেক্ট ছাড়াই চলে—তাই ওর ভেতর `this` বা ইনস্ট্যান্স ভেরিয়েবল সরাসরি পাওয়া যায় না!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **নিজে কনস্ট্রাক্টর লিখলে Default Constructor নিজেও লিখে রাখো, `static` কনটেক্সটে `this` নিষিদ্ধ, আর Overloading-এ প্যারামিটার লিস্ট আলাদা হতেই হবে!**"
        }
      ],
      recap: [
        "Parameterized Constructor যোগ করলে No-Arg Constructor অটোমেটিক তৈরি হয় না—প্রয়োজনে ম্যানুয়ালি লিখতে হবে।",
        "`this(...)` কনস্ট্রাক্টর কল সবসময় কনস্ট্রাক্টরের একদম প্রথম স্টেটমেন্ট হতে হবে।",
        "`static` মেথড থেকে নন-স্ট্যাটিক মেম্বার অ্যাক্সেস করতে হলে অবজেক্ট বানিয়ে অ্যাক্সেস করতে হয়; Overloading-এ Return Type নয়, Parameter Signature আলাদা হতে হয়।"
      ],
      steps: [
        "**ধাপ 1:** Parameterized Constructor লিখলে Java কেন Default Constructor দেওয়া বন্ধ করে দেয়",
        "**ধাপ 2:** Constructor Chaining: `this(...)` সবসময় প্রথম লাইনে হতে হবে",
        "**ধাপ 3:** `private` ফিল্ড + ভ্যালিডেটেড Setter দিয়ে Encapsulation ল্যাব ইমপ্লিমেন্টেশন",
        "**মনে রাখার সূত্র 1:** Parameterized Constructor যোগ করলে No-Arg Constructor অটোমেটিক তৈরি হয় না—প্রয়োজনে ম্যানুয়ালি লিখতে হবে।",
        "**মনে রাখার সূত্র 2:** `this(...)` কনস্ট্রাক্টর কল সবসময় কনস্ট্রাক্টরের একদম প্রথম স্টেটমেন্ট হতে হবে।"
      ],
      quiz: [
        {
          q: "Scanner.nextInt()-এর পর nextLine() খালি স্ট্রিং রিটার্ন করে কেন?",
          options: [
            "বাগ",
            "বাফারে থাকা newline (\\n) পড়ে ফেলে",
            "মেমোরি ফুল",
            "ইনপুট বন্ধ হয়ে যায়"
          ],
          answer: 1,
          explain: "nextInt() এন্টার কী-এর \\n বাফারে রেখে দেয়, যা পরের nextLine() কনজিউম করে।"
        },
        {
          q: "Constructor কি সাবক্লাসে ওভাররাইড করা যায়?",
          options: [
            "হ্যাঁ",
            "না",
            "শুধু public হলে",
            "শুধু static হলে"
          ],
          answer: 1,
          explain: "Constructor ইনহেরিট হয় না, তাই ওভাররাইডও করা যায় না।"
        }
      ]
    },
    {
      id: "ooplab_inherit_abstract",
      course: "oopLab",
      topicIds: [
        "oopLab_147",
        "oopLab_148"
      ],
      match: /inheritance, super|abstract class & interface/,
      tag: "Inheritance & Interface Lab",
      subtitle: "`super()` কল, `@Override` চেক আর Interface-এ `public abstract` নিয়ম",
      hook: "Subclass-এ মেথড ওভাররাইড করার সময় `public` থেকে `protected` বা `default` করলে কম্পাইলার আটকে দেয় কেন?",
      roadmap: [
        "Constructor-এ `super(...)` দিয়ে Parent ক্লাস ইনিশিয়ালাইজ করা",
        "`@Override` অ্যানোটেশন কেন ল্যাবে সবসময় লেখা উচিত (টাইপো ধরার জন্য)",
        "Overriding-এ Access Modifier কমানো যায় না (Liskov Rule)",
        "Interface-এর মেথড ডিফল্টভাবে `public abstract` এবং ভেরিয়েবল `public static final`"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Exp-4 ও Exp-5 ল্যাবে `Payable` ইন্টারফেস ইমপ্লিমেন্ট করতে গিয়ে Shahadat-এর কোডে লাল দাগ।"
        },
        {
          speaker: "Shahadat",
          text: "ইন্টারফেসে `void pay();` লেখা ছিল, আমি ক্লাসে `void pay() { ... }` লিখলাম—কম্পাইলার বলছে *attempting to assign weaker access privileges*! ইন্টারফেসে তো `public` লেখাই ছিল না!"
        },
        {
          speaker: "Rashed",
          text: "আর `extends` দিয়ে কি একসাথে দুটো ক্লাস ইনহেরিট করা যায় না? `implements` দিয়ে তো একাধিক ইন্টারফেস লেখা যাচ্ছে!",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, Diamond Problem এড়াতে Java ক্লাসে Multiple Inheritance (`extends A, B`) নিষিদ্ধ—কিন্তু একাধিক ইন্টারফেস `implements A, B` সম্পূর্ণ বৈধ!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, ইন্টারফেসে তুমি `public` না লিখলেও প্রতিটি অ্যাবস্ট্র্যাক্ট মেথড গোপনে **`public abstract`** হয়ে থাকে! তাই ক্লাসে ইমপ্লিমেন্ট করার সময় `void pay()` লিখলে সেটা package-private (দুর্বল) হয়ে যায়—অবশ্যই **`public void pay()`** লিখতে হবে! আর প্রতিটি ওভাররাইডেড মেথডের ওপর **`@Override`** বসাবে, যাতে মেথডের নামে বা প্যারামিটারে বানান ভুল হলে কম্পাইলারই ধরে দেয়।"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **Interface মেথড ইমপ্লিমেন্ট করতে সবসময় `public` দাও, কনস্ট্রাক্টরের ১ম লাইনে `super()`, আর প্রতিটা ওভাররাইডে `@Override` বসাও!**"
        }
      ],
      recap: [
        "Interface-এর অ্যাবস্ট্র্যাক্ট মেথড স্বয়ংক্রিয়ভাবে `public abstract`; তাই ইমপ্লিমেন্টিং ক্লাসে অবশ্যই `public` দিতে হয়।",
        "ওভাররাইডিংয়ের সময় Access Modifier দুর্বল করা যায় না (যেমন `public` → `protected` নিষিদ্ধ)।",
        "`super(...)` দিয়ে Parent কনস্ট্রাক্টর কল করতে হয় এবং তা Subclass কনস্ট্রাক্টরের প্রথম লাইনে থাকে।"
      ],
      steps: [
        "**ধাপ 1:** Constructor-এ `super(...)` দিয়ে Parent ক্লাস ইনিশিয়ালাইজ করা",
        "**ধাপ 2:** `@Override` অ্যানোটেশন কেন ল্যাবে সবসময় লেখা উচিত (টাইপো ধরার জন্য)",
        "**ধাপ 3:** Overriding-এ Access Modifier কমানো যায় না (Liskov Rule)",
        "**মনে রাখার সূত্র 1:** Interface-এর অ্যাবস্ট্র্যাক্ট মেথড স্বয়ংক্রিয়ভাবে `public abstract`; তাই ইমপ্লিমেন্টিং ক্লাসে অবশ্যই `public` দিতে হয়।",
        "**মনে রাখার সূত্র 2:** ওভাররাইডিংয়ের সময় Access Modifier দুর্বল করা যায় না (যেমন `public` → `protected` নিষিদ্ধ)।"
      ],
      quiz: [
        {
          q: "equals() ওভাররাইড করলে সাথে আর কোন মেথডটি ওভাররাইড করা জরুরি?",
          options: [
            "clone()",
            "finalize()",
            "hashCode()",
            "wait()"
          ],
          answer: 2,
          explain: "HashMap/HashSet ঠিকমতো কাজ করার জন্য equals ও hashCode চুক্তি মানতে হয়।"
        },
        {
          q: "Downcasting নিরাপদ করতে কোন অপারেটর দিয়ে টাইপ চেক করা হয়?",
          options: [
            "typeof",
            "instanceof",
            "is",
            "cast"
          ],
          answer: 1,
          explain: "instanceof চেক করলে ClassCastException এড়ানো যায়।"
        }
      ]
    },
    {
      id: "ooplab_arrays_strings",
      course: "oopLab",
      topicIds: [
        "oopLab_m6",
        "oopLab_m7"
      ],
      match: /control flow, arrays|string & stringbuilder lab/,
      tag: "Matrix & StringBuilder Lab",
      subtitle: "ম্যাট্রিক্স গুণনের শর্ত ($A_{m\\times n} \\cdot B_{n\\times p}$) আর লুপে `String +=` বনাম `StringBuilder`",
      hook: "১ লাখ বার লুপে `s += i` লিখলে প্রোগ্রাম হ্যাং হয়ে যায়, অথচ `StringBuilder` ১ মিলিসেকেন্ডে শেষ করে কেন?",
      roadmap: [
        "2D Array ম্যাট্রিক্স গুণনের ৩টি নেস্টেড লুপ ও ডাইমেনশন চেক (`colsA == rowsB`)",
        "Enhanced For-Each লুপে অ্যারের এলিমেন্ট সরাসরি মডিফাই না হওয়ার কারণ",
        "Immutable `String` দিয়ে লুপে `+` করলে $O(n^2)$ মেমোরি ও সময় অপচয়",
        "`StringBuilder.append()`, `.reverse()` ও `.toString()` দিয়ে Palindrome/Text প্রসেসিং"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-৬ ও ৭-এ ম্যাট্রিক্স প্রোগ্রাম আর বড় স্ট্রিং রিভার্স করতে গিয়ে ল্যাপটপ স্লো হয়ে গেছে Shahadat-এর।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `for (int x : arr) { x = x * 2; }` লিখলাম, কিন্তু লুপের পর প্রিন্ট করলে অ্যারের মান আগের মতোই থাকছে! আর ১ লাখ বার `str = str + \"a\";` চালালে প্রোগ্রাম থমকে যাচ্ছে!"
        },
        {
          speaker: "Rashed",
          text: "ম্যাট্রিক্স গুণনে `C[i][j] += A[i][k] * B[k][j]` লেখার আগে কোন ডাইমেনশনটা সমান হওয়া বাধ্যতামূলক?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, প্রথম ম্যাট্রিক্স `A`-এর কলাম সংখ্যা (`A[0].length`) আর দ্বিতীয় ম্যাট্রিক্স `B`-এর রো সংখ্যা (`B.length`) সমান হতেই হবে! ফলাফল ম্যাট্রিক্সের সাইজ হবে `A.length × B[0].length`।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, (১) Enhanced `for (int x : arr)`-এ `x` হলো অ্যারের মানের একটা **কপি**, মূল এলিমেন্ট না—তাই অ্যারে আপডেট করতে হলে সাধারণ ইনডেক্স লুপ (`for (int i=0; i<arr.length; i++) arr[i] *= 2;`) লাগে! (২) `String` হলো **Immutable**—তাই লুপে প্রতিবার `str + \"a\"` দিলে পুরো পুরনো স্ট্রিং কপি হয়ে নতুন অবজেক্ট তৈরি হয় ($O(n^2)$)। লুপে স্ট্রিং জোড়া লাগাতে সবসময় **`StringBuilder`**-এর `sb.append(...)` ব্যবহার করবে ($O(n)$)!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **অ্যারে বদলাতে ইনডেক্স `for` লুপ (for-each নয়), ম্যাট্রিক্স গুণনে `A[0].length == B.length`, আর লুপে স্ট্রিং জোড়ায় সবসময় `StringBuilder`!**"
        }
      ],
      recap: [
        "Enhanced for-each লুপ শুধু রিড করার জন্য; প্রিমিটিভ অ্যারের মান বদলাতে ইনডেক্স `for` লুপ লাগে।",
        "ম্যাট্রিক্স গুণনে `A[m][n]` × `B[n][p]` = `C[m][p]`; না মিললে আগেই ভ্যালিডেশন মেসেজ দেখাও।",
        "লুপের ভেতর `String +=` এড়িয়ে `StringBuilder` (`append`, `reverse`, `toString`) ব্যবহার করলে সময় $O(n^2)$ থেকে $O(n)$-এ নামে।"
      ],
      steps: [
        "**ধাপ 1:** 2D Array ম্যাট্রিক্স গুণনের ৩টি নেস্টেড লুপ ও ডাইমেনশন চেক (`colsA == rowsB`)",
        "**ধাপ 2:** Enhanced For-Each লুপে অ্যারের এলিমেন্ট সরাসরি মডিফাই না হওয়ার কারণ",
        "**ধাপ 3:** Immutable `String` দিয়ে লুপে `+` করলে $O(n^2)$ মেমোরি ও সময় অপচয়",
        "**মনে রাখার সূত্র 1:** Enhanced for-each লুপ শুধু রিড করার জন্য; প্রিমিটিভ অ্যারের মান বদলাতে ইনডেক্স `for` লুপ লাগে।",
        "**মনে রাখার সূত্র 2:** ম্যাট্রিক্স গুণনে `A[m][n]` × `B[n][p]` = `C[m][p]`; না মিললে আগেই ভ্যালিডেশন মেসেজ দেখাও।"
      ],
      quiz: [
        {
          q: "লুপের ভেতর বারবার স্ট্রিং কনক্যাট করতে কোনটি সবচেয়ে দক্ষ?",
          options: [
            "String",
            "StringBuilder",
            "char",
            "Object"
          ],
          answer: 1,
          explain: "StringBuilder mutable হওয়ায় নতুন অবজেক্ট না বানিয়ে দ্রুত কনক্যাট করে।"
        },
        {
          q: "Scanner.nextInt()-এর পর nextLine() খালি স্ট্রিং রিটার্ন করে কেন?",
          options: [
            "বাগ",
            "বাফারে থাকা newline (\\n) পড়ে ফেলে",
            "মেমোরি ফুল",
            "ইনপুট বন্ধ হয়ে যায়"
          ],
          answer: 1,
          explain: "nextInt() এন্টার কী-এর \\n বাফারে রেখে দেয়, যা পরের nextLine() কনজিউম করে।"
        }
      ]
    },
    {
      id: "ooplab_pkg_comp_inner",
      course: "oopLab",
      topicIds: [
        "oopLab_m8",
        "oopLab_m9",
        "oopLab_m10"
      ],
      match: /packages & access|composition & aggregation|inner & anonymous/,
      tag: "Packages & Inner Lab",
      subtitle: "`protected` বনাম `default` প্যাকেজ অ্যাক্সেস, HAS-A Composition আর Anonymous Inner Class",
      hook: "একই প্রজেক্টের অন্য প্যাকেজ থেকে ক্লাস ইমপোর্ট করার পরও মেথড অ্যাক্সেস করা যাচ্ছে না কেন?",
      roadmap: [
        "৪টি Access Modifier টেবিল: `private`, `default` (package-private), `protected`, `public`",
        "Aggregation (দুর্বল HAS-A: বাইরে থেকে পাস করা) বনাম Composition (দৃঢ় HAS-A: ভেতরে `new` করা)",
        "Static Nested Class বনাম Non-Static Inner Class তৈরির সিনট্যাক্স",
        "Anonymous Inner Class দিয়ে অন-দ্য-স্পট ইন্টারফেস ইমপ্লিমেন্টেশন"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-৮ থেকে ১০-এ মাল্টি-প্যাকেজ প্রজেক্ট বানাতে গিয়ে `protected` আর `Inner Class` নিয়ে আটকেছে Rashed ও Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `model` প্যাকেজের ক্লাসে `int marks;` লিখে `main` প্যাকেজ থেকে অ্যাক্সেস করছি, কম্পাইলার বলছে *not public*! `private` তো দিইনি!"
        },
        {
          speaker: "Rashed",
          text: "ল্যাব-৯-এ `Car` আর `Engine`-কে Composition আর `Department` আর `Teacher`-কে Aggregation বলা হচ্ছে—কোডে এই দুটোর পার্থক্য কীভাবে বোঝাব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, কোনো মডিফায়ার না দিলে সেটা হয় **default (package-private)**—অর্থাৎ শুধু নিজের প্যাকেজের ভেতরই দেখা যায়, অন্য প্যাকেজ থেকে নয়! অন্য প্যাকেজে চাইলে `public` (অথবা সাবক্লাসের জন্য `protected`) দিতে হয়।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, কোডে পার্থক্য খুব পরিষ্কার: **Composition** (যেমন `Car` ধ্বংস হলে `Engine` শেষ)-এ `Car`-এর কনস্ট্রাক্টরের ভেতরেই `this.engine = new Engine();` বানানো হয়। আর **Aggregation** (যেমন `Department` না থাকলেও `Teacher` থাকে)-এ `Teacher` বাইরে তৈরি করে কনস্ট্রাক্টরে প্যারামিটার হিসেবে পাস করা হয় (`new Department(teacher)`)! আর একটা ইন্টারফেস শুধু একবারই লাগলে আলাদা ফাইল না বানিয়ে **Anonymous Inner Class** (`new Runnable() { ... }`) দিয়ে লিখে ফেলা যায়।"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **মডিফায়ার ছাড়া = শুধু নিজ প্যাকেজ, Composition = ভেতরে `new`, Aggregation = বাইরে থেকে পাস করা রেফারেন্স!**"
        }
      ],
      recap: [
        "Access ক্রম (সবচেয়ে সীমিত থেকে উন্মুক্ত): `private` → `default` (নিজ প্যাকেজ) → `protected` (প্যাকেজ + সাবক্লাস) → `public`।",
        "Composition: প্যারেন্ট ক্লাসের ভেতরেই চাইল্ড অবজেক্ট তৈরি হয়; Aggregation: বাইরে তৈরি অবজেক্ট রেফারেন্স হিসেবে পাস হয়।",
        "Static Nested Class বানাতে বাইরের অবজেক্ট লাগে না (`new Outer.Nested()`), কিন্তু Non-Static Inner Class-এ লাগে (`outer.new Inner()`)।"
      ],
      steps: [
        "**ধাপ 1:** ৪টি Access Modifier টেবিল: `private`, `default` (package-private), `protected`, `public`",
        "**ধাপ 2:** Aggregation (দুর্বল HAS-A: বাইরে থেকে পাস করা) বনাম Composition (দৃঢ় HAS-A: ভেতরে `new` করা)",
        "**ধাপ 3:** Static Nested Class বনাম Non-Static Inner Class তৈরির সিনট্যাক্স",
        "**মনে রাখার সূত্র 1:** Access ক্রম (সবচেয়ে সীমিত থেকে উন্মুক্ত): `private` → `default` (নিজ প্যাকেজ) → `protected` (প্যাকেজ + সাবক্লাস) → `public`।",
        "**মনে রাখার সূত্র 2:** Composition: প্যারেন্ট ক্লাসের ভেতরেই চাইল্ড অবজেক্ট তৈরি হয়; Aggregation: বাইরে তৈরি অবজেক্ট রেফারেন্স হিসেবে পাস হয়।"
      ],
      quiz: [
        {
          q: "কোনো মডিফায়ার না দিলে মেম্বারের অ্যাক্সেস স্কোপ কী হয়?",
          options: [
            "public",
            "private",
            "package-private (default)",
            "protected"
          ],
          answer: 2,
          explain: "ডিফল্ট অ্যাক্সেস শুধু একই প্যাকেজের ক্লাসগুলোকে অ্যাক্সেস দেয়।"
        },
        {
          q: "equals() ওভাররাইড করলে সাথে আর কোন মেথডটি ওভাররাইড করা জরুরি?",
          options: [
            "clone()",
            "finalize()",
            "hashCode()",
            "wait()"
          ],
          answer: 2,
          explain: "HashMap/HashSet ঠিকমতো কাজ করার জন্য equals ও hashCode চুক্তি মানতে হয়।"
        }
      ]
    },
    {
      id: "ooplab_wrapper_obj",
      course: "oopLab",
      topicIds: [
        "oopLab_m12",
        "oopLab_m13",
        "oopLab_m14"
      ],
      match: /wrapper classes & type casting|object class & equals|mid mini oop|mid lab exam/,
      tag: "Object Class & Mid Viva",
      subtitle: "`toString()`, `equals()`/`hashCode()` কন্ট্র্যাক্ট আর মিড ল্যাব ভাইভা প্রস্তুতি",
      hook: "`System.out.println(student)` চালালে `Student@3fee733d` প্রিন্ট হয় কেন? আর `equals()` ওভাররাইড করলে `hashCode()` কেন করতে হয়?",
      roadmap: [
        "`Object.toString()` ওভাররাইড করে মানুষের পড়ার উপযোগী আউটপুট বানানো",
        "`equals(Object o)` ওভাররাইডের ৪টি স্টেপ (`this == o`, `instanceof`, cast, field compare)",
        "`equals()` ও `hashCode()` কন্ট্র্যাক্ট (HashMap/HashSet-এ বাগ এড়াতে)",
        "মিড ল্যাব এক্সাম ও মিনি প্রজেক্টের ফাস্ট ডিবাগিং চেকলিস্ট"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "মিড ল্যাব মিনি প্রজেক্ট রান করে কনসোলে `Student@6d06d69c` দেখে চমকে গেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "ভাই, আমার স্টুডেন্টের নাম-আইডি প্রিন্ট না হয়ে `Student@6d06d69c` হিজিবিজি আসছে! আর একই ID-এর দুটো স্টুডেন্ট `s1.equals(s2)` দিলে `false` বলছে কেন?"
        },
        {
          speaker: "Rashed",
          text: "আমি `equals()` ওভাররাইড করলাম, কিন্তু IDE ওয়ার্নিং দিচ্ছে `hashCode()`-ও নাকি ওভাররাইড করতে হবে—না করলে কী সমস্যা?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, প্রতিটি ক্লাস গোপনে `java.lang.Object` থেকে আসে—ডিফল্ট `toString()` ক্লাসের নাম আর হ্যাশকোড প্রিন্ট করে, আর ডিফল্ট `equals()` শুধু মেমোরি ঠিকানা (`==`) চেক করে! তাই নিজের ক্লাসে দুটোই `@Override` করতে হয়।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, জাভার গোল্ডেন কন্ট্র্যাক্ট হলো: **`a.equals(b)` যদি `true` হয়, তবে `a.hashCode() == b.hashCode()` হতেই হবে!** নইলে `HashSet` বা `HashMap`-এ একই স্টুডেন্ট দুবার ঢুকে যাবে (কারণ ওরা আগে `hashCode()` দিয়ে বাকেট খোঁজে, তারপর `equals()` মেলায়)। `Objects.hash(id)` দিয়ে এক লাইনেই সঠিক `hashCode()` লেখা যায়!"
        },
        {
          speaker: "Jalal Sir",
          text: "মিড ল্যাবের আগে এক লাইনে মনে রাখো — **সুন্দর প্রিন্টের জন্য `toString()`, কনটেন্ট তুলনায় `equals()` + `hashCode()` জোড়ায় ওভাররাইড, আর `equals()`-এর প্যারামিটার সবসময় `Object o`!**"
        }
      ],
      recap: [
        "`System.out.println(obj)` স্বয়ংক্রিয়ভাবে `obj.toString()` কল করে; ওভাররাইড না করলে `ClassName@hexHash` দেখায়।",
        "`equals(Object o)` ওভাররাইড করার সময় প্যারামিটার `Student` নয়, `Object` দিতে হবে—নইলে সেটা Overload হয়ে যাবে।",
        "`equals()` ওভাররাইড করলে অবশ্যই `hashCode()`-ও ওভাররাইড করো (`Objects.hash(...)`), নইলে `HashSet`/`HashMap` ভেঙে যায়।"
      ],
      steps: [
        "**ধাপ 1:** `Object.toString()` ওভাররাইড করে মানুষের পড়ার উপযোগী আউটপুট বানানো",
        "**ধাপ 2:** `equals(Object o)` ওভাররাইডের ৪টি স্টেপ (`this == o`, `instanceof`, cast, field compare)",
        "**ধাপ 3:** `equals()` ও `hashCode()` কন্ট্র্যাক্ট (HashMap/HashSet-এ বাগ এড়াতে)",
        "**মনে রাখার সূত্র 1:** `System.out.println(obj)` স্বয়ংক্রিয়ভাবে `obj.toString()` কল করে; ওভাররাইড না করলে `ClassName@hexHash` দেখায়।",
        "**মনে রাখার সূত্র 2:** `equals(Object o)` ওভাররাইড করার সময় প্যারামিটার `Student` নয়, `Object` দিতে হবে—নইলে সেটা Overload হয়ে যাবে।"
      ],
      quiz: [
        {
          q: "equals() ওভাররাইড করলে সাথে আর কোন মেথডটি ওভাররাইড করা জরুরি?",
          options: [
            "clone()",
            "finalize()",
            "hashCode()",
            "wait()"
          ],
          answer: 2,
          explain: "HashMap/HashSet ঠিকমতো কাজ করার জন্য equals ও hashCode চুক্তি মানতে হয়।"
        },
        {
          q: "Constructor কি সাবক্লাসে ওভাররাইড করা যায়?",
          options: [
            "হ্যাঁ",
            "না",
            "শুধু public হলে",
            "শুধু static হলে"
          ],
          answer: 1,
          explain: "Constructor ইনহেরিট হয় না, তাই ওভাররাইডও করা যায় না।"
        }
      ]
    },
    {
      id: "ooplab_exceptions_file",
      course: "oopLab",
      topicIds: [
        "oopLab_149",
        "oopLab_f5"
      ],
      match: /exception handling|file i\/o & serialization/,
      tag: "Exceptions & File I/O Lab",
      subtitle: "Custom Exception, `try-with-resources`, `BufferedReader` আর `Serializable` (`transient`)",
      hook: "ফাইলে লেখা শেষ হওয়ার পর ফাইল খালি দেখাচ্ছে কেন? আর পাসওয়ার্ড ফিল্ড সিরিয়ালাইজেশন থেকে লুকাবে কীভাবে?",
      roadmap: [
        "Custom Exception বানানো (`extends Exception` বনাম `extends RuntimeException`)",
        "`try-with-resources` (`try (BufferedReader br = ...)`) দিয়ে অটোমেটিক `close()`",
        "`FileWriter`/`BufferedWriter`-এ `flush()`/`close()` ভুলে গেলে ডেটা না লেখার কারণ",
        "`ObjectOutputStream` Serialization ও `transient` কীওয়ার্ড (পাসওয়ার্ড বাদ দেওয়া)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Exp-6 ও Lab-19-এ স্টুডেন্ট ডেটা ফাইলে সেভ করে দেখছে ফাইল ০ বাইট!"
        },
        {
          speaker: "Shahadat",
          text: "আমি `BufferedWriter` দিয়ে ১০০ লাইন লিখলাম, কোনো এরর নেই—কিন্তু নোটপ্যাডে খুললে ফাইল একদম খালি! আর `ObjectOutputStream` দিয়ে অবজেক্ট সেভ করতে গেলেই `NotSerializableException` মারছে!"
        },
        {
          speaker: "Rashed",
          text: "অবজেক্ট ফাইলে সেভ করার সময় যদি চাই `password` ফিল্ডটা সেভ না হোক, তাহলে কী লিখব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `BufferedWriter` ডেটা প্রথমে RAM বাফারে রাখে—তুমি `close()` বা `flush()` করোনি বলে ডিস্কে যায়নি! `try (BufferedWriter bw = ...)` (**try-with-resources**) ব্যবহার করলে ব্লক শেষেই অটোমেটিক `flush()` ও `close()` হয়ে যায়।"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! আর অবজেক্ট সিরিয়ালাইজ করতে হলে ক্লাসের মাথায় অবশ্যই **`implements Serializable`** (Marker Interface) দিতে হবে—নইলে `NotSerializableException` খাবে। আর Rashed, যে ফিল্ডটা ফাইলে সেভ করতে চাও না, তার আগে **`transient`** (`private transient String password;`) বসিয়ে দাও—তাহলে ডিসিরিয়ালাইজ করার সময় ওটা `null` হয়ে আসবে, আসল পাসওয়ার্ড লিক হবে না!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **ফাইল I/O-তে সবসময় `try-with-resources` (ফাইল লিক ও ফাঁকা ফাইল এড়াতে), Serialization-এ `implements Serializable`, আর গোপন ফিল্ডে `transient`!**"
        }
      ],
      recap: [
        "`try-with-resources` `AutoCloseable` রিসোর্সগুলোকে এক্সেপশন হলেও নিরাপদে `flush()` ও `close()` করে।",
        "Checked Exception (`IOException`) `try-catch` বা `throws` দিয়ে হ্যান্ডেল করতেই হয়।",
        "অবজেক্ট বাইট-স্ট্রিমে সেভ করতে `implements Serializable` লাগে; `transient` ও `static` ফিল্ড সিরিয়ালাইজ হয় না।"
      ],
      steps: [
        "**ধাপ 1:** Custom Exception বানানো (`extends Exception` বনাম `extends RuntimeException`)",
        "**ধাপ 2:** `try-with-resources` (`try (BufferedReader br = ...)`) দিয়ে অটোমেটিক `close()`",
        "**ধাপ 3:** `FileWriter`/`BufferedWriter`-এ `flush()`/`close()` ভুলে গেলে ডেটা না লেখার কারণ",
        "**মনে রাখার সূত্র 1:** `try-with-resources` `AutoCloseable` রিসোর্সগুলোকে এক্সেপশন হলেও নিরাপদে `flush()` ও `close()` করে।",
        "**মনে রাখার সূত্র 2:** Checked Exception (`IOException`) `try-catch` বা `throws` দিয়ে হ্যান্ডেল করতেই হয়।"
      ],
      quiz: [
        {
          q: "কোন কিওয়ার্ড দিলে একটি ফিল্ড Serialization-এ সেভ হয় না?",
          options: [
            "static",
            "volatile",
            "transient",
            "final"
          ],
          answer: 2,
          explain: "transient ফিল্ড Serialization প্রক্রিয়ায় স্কিপ হয়।"
        },
        {
          q: "Scanner.nextInt()-এর পর nextLine() খালি স্ট্রিং রিটার্ন করে কেন?",
          options: [
            "বাগ",
            "বাফারে থাকা newline (\\n) পড়ে ফেলে",
            "মেমোরি ফুল",
            "ইনপুট বন্ধ হয়ে যায়"
          ],
          answer: 1,
          explain: "nextInt() এন্টার কী-এর \\n বাফারে রেখে দেয়, যা পরের nextLine() কনজিউম করে।"
        }
      ]
    },
    {
      id: "ooplab_collections_gen",
      course: "oopLab",
      topicIds: [
        "oopLab_150",
        "oopLab_f4"
      ],
      match: /generics, collections|collections: set, map/,
      tag: "Collections & Comparator",
      subtitle: "`ArrayList` vs `HashSet` vs `HashMap`, Frequency Counter আর `Comparable` বনাম `Comparator`",
      hook: "একই `Student` লিস্টকে একবার CGPA অনুযায়ী আর একবার নাম অনুযায়ী সর্ট করতে হলে কোন ইন্টারফেস লাগবে?",
      roadmap: [
        "`List` (অর্ডার্ড, ডুপ্লিকেট আছে) বনাম `Set` (ইউনিক) বনাম `Map` (Key-Value)",
        "`HashMap.getOrDefault(k, 0) + 1` দিয়ে ওয়ার্ড/ফ্রিকোয়েন্সি কাউন্টার ১ লাইনে",
        "`Comparable` (`compareTo` — ১টা ন্যাচারাল সর্ট) বনাম `Comparator` (`compare` — একাধিক কাস্টম সর্ট)",
        "লুপের ভেতর `list.remove()` চালালে `ConcurrentModificationException` এড়ানোর উপায়"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Lab-18-এ স্টুডেন্টদের রেজাল্ট লিস্ট সর্ট করতে গিয়ে `Collections.sort(list)`-এ কম্পাইল এরর খাচ্ছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "`ArrayList<Integer>` তো এক লাইনে সর্ট হয়, কিন্তু `ArrayList<Student>` দিলেই এরর দিচ্ছে! আর `HashMap`-এ একই Key দুবার `put()` করলে দুটো ভ্যালুই থাকবে তো?"
        },
        {
          speaker: "Rashed",
          text: "আমি চাই কখনো CGPA দিয়ে, কখনো আবার Name দিয়ে সর্ট করতে—`Comparable` না `Comparator`, কোনটা ইউজ করব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `HashMap`-এ Key ইউনিক—একই Key আবার `put()` করলে আগের ভ্যালুটা **ওভাররাইট** হয়ে যায়! আর `Student` কীভাবে সর্ট হবে Java নিজে জানে না, তাই `Comparable` বা `Comparator` দিতে হয়।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, (১) ক্লাসের ভেতর একটাই ডিফল্ট অর্ডার (যেমন ID অনুযায়ী) দিতে **`Comparable<Student>`** (`compareTo`) ইমপ্লিমেন্ট করো। (২) কিন্তু একাধিক উপায়ে সর্ট করতে (যেমন CGPA বা Name) লাগবে **`Comparator`**—জাভা ৮-এ মাত্র ১ লাইনে লেখা যায়: `list.sort(Comparator.comparingDouble(Student::getCgpa).reversed());`! আর সাবধান: `for-each` লুপে `list.remove()` করলে `ConcurrentModificationException` খাবে—এর বদলে `list.removeIf(...)` বা `Iterator.remove()` ব্যবহার করবে!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **ডুপ্লিকেট বাদে `HashSet`, $O(1)$ লুকআপে `HashMap`, এক সর্টে `Comparable`, মাল্টিপল সর্টে `Comparator`!**"
        }
      ],
      recap: [
        "`ArrayList` = ডুপ্লিকেট ও ইনডেক্সড; `HashSet` = ডুপ্লিকেট নেই; `HashMap` = ইউনিক Key → Value ($O(1)$ গড় সময়)।",
        "`Comparable` ক্লাসের ভেতর ১টি ন্যাচারাল সর্ট (`compareTo`); `Comparator` বাইরে থেকে যেকোনো সংখ্যক সর্ট রুল (`compare`)।",
        "লুপ চলাকালীন এলিমেন্ট মুছতে `Iterator.remove()` বা `list.removeIf(predicate)` ব্যবহার করো।"
      ],
      steps: [
        "**ধাপ 1:** `List` (অর্ডার্ড, ডুপ্লিকেট আছে) বনাম `Set` (ইউনিক) বনাম `Map` (Key-Value)",
        "**ধাপ 2:** `HashMap.getOrDefault(k, 0) + 1` দিয়ে ওয়ার্ড/ফ্রিকোয়েন্সি কাউন্টার ১ লাইনে",
        "**ধাপ 3:** `Comparable` (`compareTo` — ১টা ন্যাচারাল সর্ট) বনাম `Comparator` (`compare` — একাধিক কাস্টম সর্ট)",
        "**মনে রাখার সূত্র 1:** `ArrayList` = ডুপ্লিকেট ও ইনডেক্সড; `HashSet` = ডুপ্লিকেট নেই; `HashMap` = ইউনিক Key → Value ($O(1)$ গড় সময়)।",
        "**মনে রাখার সূত্র 2:** `Comparable` ক্লাসের ভেতর ১টি ন্যাচারাল সর্ট (`compareTo`); `Comparator` বাইরে থেকে যেকোনো সংখ্যক সর্ট রুল (`compare`)।"
      ],
      quiz: [
        {
          q: "ইউনিক ও সর্টেড এলিমেন্ট সংরক্ষণে কোন কালেকশন সেরা?",
          options: [
            "ArrayList",
            "HashSet",
            "TreeSet",
            "LinkedList"
          ],
          answer: 2,
          explain: "TreeSet ডুপ্লিকেট বাদ দেয় এবং সর্টেড অর্ডারে রাখে।"
        },
        {
          q: "নতুন থ্রেড চালু করতে কোন মেথড কল করতে হয়?",
          options: [
            "t.run()",
            "t.start()",
            "t.init()",
            "t.execute()"
          ],
          answer: 1,
          explain: "t.start() নতুন কল-স্ট্যাক তৈরি করে থ্রেড চালু করে; t.run() শুধু সাধারণ মেথড কল।"
        }
      ]
    },
    {
      id: "ooplab_threads_sync",
      course: "oopLab",
      topicIds: [
        "oopLab_151",
        "oopLab_f6"
      ],
      match: /multithreading & jdbc|thread synchronization & lock/,
      tag: "Threads & Sync Lab",
      subtitle: "`t.start()` vs `t.run()`, `join()`, Race Condition আর `synchronized` / `ReentrantLock`",
      hook: "দুটো থ্রেড ১০০০ বার করে `count++` চালানোর পর উত্তর ২০০০ না এসে ১৭৪৩ এলো কেন?",
      roadmap: [
        "`t.start()` (নতুন কল স্ট্যাক ও থ্রেড) বনাম `t.run()` (মেইন থ্রেডেই সাধারণ কল)",
        "`t.join()` না দিলে মেইন থ্রেড আগেই `count = 0` প্রিন্ট করে ফেলার বাগ",
        "Race Condition কেন হয় (`count++` ৩ ধাপের নন-অ্যাটমিক অপারেশন: read-add-write)",
        "`synchronized` ব্লক, `AtomicInteger` ও Deadlock এড়াতে Lock Ordering"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Lab-20-এ ব্যাংক অ্যাকাউন্ট ডেপোজিট প্রোগ্রামে প্রতিবার রান করলে ভিন্ন ভিন্ন ব্যালেন্স দেখে হতবাক সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "ভাই জাদু নাকি! দুটো থ্রেড ১০০০ করে `balance++` করছে—কখনো আসছে ১৮২০, কখনো ১৯৫৪, কখনো ২০০০! আর `t1.run(); t2.run();` দিলে ঠিকই ২০০০ আসে!"
        },
        {
          speaker: "Rashed",
          text: "আর `t1.start()` দেওয়ার পরের লাইনেই `System.out.println(balance)` লিখলে `0` দেখাচ্ছে কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `t.run()` কোনো নতুন থ্রেডই বানায় না—মেইন থ্রেডে একটার পর একটা চলে বলে ২০০০ আসে! আসল প্যারালাল চালাতে **`t.start()`** লাগে। আর Rashed, মেইন থ্রেড চাইল্ড থ্রেডের কাজ শেষ হওয়ার আগেই প্রিন্ট করে দিয়েছে—তাই আগে **`t1.join(); t2.join();`** দিতে হবে!"
        },
        {
          speaker: "Hussain",
          text: "আর ভুল উত্তর আসার কারণ হলো **Race Condition**! `balance++` এক ধাপের কাজ না—CPU এটাকে ৩ ধাপে করে (*Read → Add 1 → Write*)। দুটো থ্রেড একসাথে একই মান পড়ে +1 লিখলে একটা আপডেট হারিয়ে যায়! সমাধান: ক্রিটিক্যাল সেকশনকে **`synchronized`** মেথড/ব্লকে রাখো, অথবা `ReentrantLock` (`try/finally`-তে `unlock()`), অথবা কাউন্টারের জন্য **`AtomicInteger`** ব্যবহার করো!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **থ্রেড চালু করতে `start()`, শেষ হওয়ার অপেক্ষায় `join()`, আর Race Condition আটকাতে `synchronized` বা `AtomicInteger`!**"
        }
      ],
      recap: [
        "`start()` নতুন থ্রেড তৈরি করে; `run()` সরাসরি কল করলে সাধারণ মেথডের মতো মেইন থ্রেডেই চলে।",
        "`t.join()` মেইন থ্রেডকে অপেক্ষা করায় যতক্ষণ না `t` শেষ হয়।",
        "শেয়ার্ড ভেরিয়েবলে একাধিক থ্রেড লিখলে `synchronized`, `ReentrantLock` (অবশ্যই `finally`-তে `unlock()`), বা `AtomicInteger` লাগে।"
      ],
      steps: [
        "**ধাপ 1:** `t.start()` (নতুন কল স্ট্যাক ও থ্রেড) বনাম `t.run()` (মেইন থ্রেডেই সাধারণ কল)",
        "**ধাপ 2:** `t.join()` না দিলে মেইন থ্রেড আগেই `count = 0` প্রিন্ট করে ফেলার বাগ",
        "**ধাপ 3:** Race Condition কেন হয় (`count++` ৩ ধাপের নন-অ্যাটমিক অপারেশন: read-add-write)",
        "**মনে রাখার সূত্র 1:** `start()` নতুন থ্রেড তৈরি করে; `run()` সরাসরি কল করলে সাধারণ মেথডের মতো মেইন থ্রেডেই চলে।",
        "**মনে রাখার সূত্র 2:** `t.join()` মেইন থ্রেডকে অপেক্ষা করায় যতক্ষণ না `t` শেষ হয়।"
      ],
      quiz: [
        {
          q: "JDBC-তে INSERT/UPDATE/DELETE চালানোর মেথড কোনটি?",
          options: [
            "executeQuery()",
            "executeUpdate()",
            "runSQL()",
            "commitQuery()"
          ],
          answer: 1,
          explain: "SELECT-এর জন্য executeQuery() এবং DML পরিবর্তনের জন্য executeUpdate()।"
        },
        {
          q: "Scanner.nextInt()-এর পর nextLine() খালি স্ট্রিং রিটার্ন করে কেন?",
          options: [
            "বাগ",
            "বাফারে থাকা newline (\\n) পড়ে ফেলে",
            "মেমোরি ফুল",
            "ইনপুট বন্ধ হয়ে যায়"
          ],
          answer: 1,
          explain: "nextInt() এন্টার কী-এর \\n বাফারে রেখে দেয়, যা পরের nextLine() কনজিউম করে।"
        }
      ]
    },
    {
      id: "ooplab_lambda_stream",
      course: "oopLab",
      topicIds: [
        "oopLab_f7",
        "oopLab_f8"
      ],
      match: /lambda & functional|java stream api/,
      tag: "Lambda & Stream API",
      subtitle: "`@FunctionalInterface`, Lambda সিনট্যাক্স আর Stream-এর `filter → map → collect` পাইপলাইন",
      hook: "একটা Stream-এ একবার `forEach` চালানোর পর আবার ব্যবহার করলে `IllegalStateException` দেয় কেন?",
      roadmap: [
        "Functional Interface (ঠিক ১টি Abstract Method): `Predicate`, `Function`, `Consumer`, `Supplier`",
        "Lambda Expression `(a, b) -> a + b` এবং Method Reference `System.out::println`",
        "Stream Intermediate Ops (`filter`, `map`, `sorted` — Lazy) বনাম Terminal Ops (`collect`, `reduce`, `count`)",
        "Stream-এর ২টি নিয়ম: মূল Collection বদলায় না, এবং একবার কনজিউম হলে পুনরায় ব্যবহার করা যায় না"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Lab-21 ও Lab-22-এ বিশাল `for` লুপ বাদ দিয়ে Stream API দিয়ে ২ লাইনে ডেটা প্রসেস করছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `list.stream().filter(x -> x > 50).map(x -> x * 2);` লিখলাম—কিন্তু কিছুই হচ্ছে না! আর একটা Stream ভেরিয়েবলে দুবার `count()` কল করলেই ক্র্যাশ করছে!"
        },
        {
          speaker: "Rashed",
          text: "একটা ইন্টারফেসে `default` বা `static` মেথড থাকলে কি সেটা আর `@FunctionalInterface` থাকে না?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, থাকে! `@FunctionalInterface`-এর শর্ত হলো **ঠিক একটি Abstract Method** থাকতে হবে—যত খুশি `default` বা `static` মেথড থাকলেও সমস্যা নেই।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, Stream হলো **Lazy**! তুমি শুধু `filter` আর `map` (Intermediate Operations) লিখেছ, কোনো **Terminal Operation** (যেমন `.toList()`, `.collect(...)`, `.forEach(...)`, বা `.reduce(...)`) দাওনি—তাই পাইপলাইন চালু-ই হয়নি! আর Stream হলো নদীর স্রোতের মতো—**একবার Terminal অপারেশন চললেই Stream শেষ হয়ে যায়**, দ্বিতীয়বার চালালে `IllegalStateException` দেবে। আবার চাইলে `list.stream()` দিয়ে নতুন Stream নাও!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **Stream হলো Lazy (Terminal Op ছাড়া চলে না), একবারই কনজিউম হয়, আর মূল List কখনো বদলায় না!**"
        }
      ],
      recap: [
        "`@FunctionalInterface` = ঠিক ১টি Abstract Method (`Predicate<T>`, `Function<T,R>`, `Consumer<T>`, `Supplier<T>`)।",
        "Stream-এ Intermediate অপারেশন (`filter`, `map`, `sorted`) Lazy—Terminal অপারেশন (`collect`, `forEach`, `reduce`, `count`) না দিলে এক্সিকিউট হয় না।",
        "একটি Stream একবারই ব্যবহার করা যায় এবং এটি সোর্স কালেকশনকে পরিবর্তন করে না।"
      ],
      steps: [
        "**ধাপ 1:** Functional Interface (ঠিক ১টি Abstract Method): `Predicate`, `Function`, `Consumer`, `Supplier`",
        "**ধাপ 2:** Lambda Expression `(a, b) -> a + b` এবং Method Reference `System.out::println`",
        "**ধাপ 3:** Stream Intermediate Ops (`filter`, `map`, `sorted` — Lazy) বনাম Terminal Ops (`collect`, `reduce`, `count`)",
        "**মনে রাখার সূত্র 1:** `@FunctionalInterface` = ঠিক ১টি Abstract Method (`Predicate<T>`, `Function<T,R>`, `Consumer<T>`, `Supplier<T>`)।",
        "**মনে রাখার সূত্র 2:** Stream-এ Intermediate অপারেশন (`filter`, `map`, `sorted`) Lazy—Terminal অপারেশন (`collect`, `forEach`, `reduce`, `count`) না দিলে এক্সিকিউট হয় না।"
      ],
      quiz: [
        {
          q: "Lambda Expression কোন ধরনের ইন্টারফেসে ব্যবহার করা যায়?",
          options: [
            "Marker Interface",
            "Functional Interface",
            "Abstract Class",
            "যেকোনো ইন্টারফেস"
          ],
          answer: 1,
          explain: "মাত্র একটি Abstract Method থাকা Functional Interface-এ Lambda কাজ করে।"
        },
        {
          q: "Java-তে অ্যারের দৈর্ঘ্য জানার সঠিক সিনট্যাক্স কোনটি?",
          options: [
            "arr.length()",
            "arr.size()",
            "arr.length",
            "len(arr)"
          ],
          answer: 2,
          explain: "অ্যারের ক্ষেত্রে .length একটি ফিল্ড; String-এ .length() মেথড।"
        }
      ]
    },
    {
      id: "ooplab_swing_jdbc_final",
      course: "oopLab",
      topicIds: [
        "oopLab_f10",
        "oopLab_f11",
        "oopLab_f12",
        "oopLab_f13"
      ],
      match: /swing gui|swing event|jdbc crud|design patterns|final project integration/,
      tag: "Swing, JDBC & Patterns",
      subtitle: "Swing Event Dispatch Thread, JDBC `PreparedStatement` (SQL Injection রক্ষা) আর Singleton/Factory",
      hook: "JDBC-তে স্ট্রিং জোড়া দিয়ে `Statement` লিখলে লগইন স্ক্রিন কীভাবে হ্যাক হয়ে যায়?",
      roadmap: [
        "Swing GUI তৈরি করতে `SwingUtilities.invokeLater(...)` (EDT) ও `ActionListener` Lambda",
        "JDBC ৫ ধাপ: Driver → `Connection` → `PreparedStatement` → `ResultSet` → Close",
        "`Statement` বনাম `PreparedStatement` (`?` প্লেসহোল্ডার দিয়ে SQL Injection প্রতিরোধ)",
        "ফাইনাল প্রজেক্টে Singleton (DB Connection) ও Factory/Observer প্যাটার্ন"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল Swing + MySQL CRUD প্রজেক্টের লগইন ফর্ম টেস্ট করতে গিয়ে Rashed এক ট্রিকে পাসওয়ার্ড ছাড়াই লগইন করে ফেলেছে!"
        },
        {
          speaker: "Shahadat",
          text: "আরে! Rashed ইউজারনেমে `' OR '1'='1` লিখে দিল আর আমার লগইন স্ক্রিন ওপেন হয়ে গেল! আমি তো ঠিকঠাক `\"SELECT * FROM users WHERE user='\" + u + \"'\"` লিখেছিলাম!"
        },
        {
          speaker: "Rashed",
          text: "আরেকটা সমস্যা—বাটনে ক্লিক করে বড় ডাটাবেস কুয়েরি চালালে পুরো Swing উইন্ডো ফ্রিজ (Not Responding) হয়ে যায় কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, ওটাই **SQL Injection**! ইউজারের ইনপুট সরাসরি `+` দিয়ে SQL স্ট্রিংয়ে বসালে হ্যাকার কুয়েরির লজিক পাল্টে দেয়। এর বদলে সবসময় **`PreparedStatement`** আর `?` প্লেসহোল্ডার (`ps.setString(1, u)`) ব্যবহার করতে হয়!"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! আর Rashed, Swing-এর সব UI আঁকা আর বাটন ক্লিক চলে একটা সিঙ্গেল থ্রেডে—**Event Dispatch Thread (EDT)**। তাই বাটন ক্লিকে ভারী JDBC কাজ চালালে UI জমে যায়; সমাধান হলো ব্যাকগ্রাউন্ডে **`SwingWorker`** বা আলাদা থ্রেড চালানো, আর UI আপডেট `SwingUtilities.invokeLater(...)`-এ করা। আর প্রজেক্টে পুরো অ্যাপের জন্য একটাই DB কানেকশন ম্যানেজার বানাতে **Singleton Pattern** ব্যবহার করবে!"
        },
        {
          speaker: "Jalal Sir",
          text: "ফাইনাল প্রজেক্টে এক লাইনে মনে রাখো — **JDBC-তে কখনো `+` দিয়ে SQL নয়, সবসময় `PreparedStatement` (`?`); Swing UI চালাবে EDT-তে, আর ভারী কাজ ব্যাকগ্রাউন্ড থ্রেডে!**"
        }
      ],
      recap: [
        "Swing GUI `SwingUtilities.invokeLater(...)` দিয়ে চালু করো এবং `ActionListener` Lambda (`btn.addActionListener(e -> ...)`) ব্যবহার করো।",
        "JDBC-তে `PreparedStatement` ব্যবহার করলে SQL Injection বন্ধ হয় এবং কুয়েরি প্রি-কম্পাইলড থাকায় দ্রুত চলে।",
        "ডাটাবেস প্রজেক্টে Singleton (একটি কানেকশন হোল্ডার) ও DAO/MVC লেয়ার আলাদা রাখলে কোড ক্লিন ও ভাইভা-ফ্রেন্ডলি হয়।"
      ],
      steps: [
        "**ধাপ 1:** Swing GUI তৈরি করতে `SwingUtilities.invokeLater(...)` (EDT) ও `ActionListener` Lambda",
        "**ধাপ 2:** JDBC ৫ ধাপ: Driver → `Connection` → `PreparedStatement` → `ResultSet` → Close",
        "**ধাপ 3:** `Statement` বনাম `PreparedStatement` (`?` প্লেসহোল্ডার দিয়ে SQL Injection প্রতিরোধ)",
        "**মনে রাখার সূত্র 1:** Swing GUI `SwingUtilities.invokeLater(...)` দিয়ে চালু করো এবং `ActionListener` Lambda (`btn.addActionListener(e -> ...)`) ব্যবহার করো।",
        "**মনে রাখার সূত্র 2:** JDBC-তে `PreparedStatement` ব্যবহার করলে SQL Injection বন্ধ হয় এবং কুয়েরি প্রি-কম্পাইলড থাকায় দ্রুত চলে।"
      ],
      quiz: [
        {
          q: "JDBC-তে INSERT/UPDATE/DELETE চালানোর মেথড কোনটি?",
          options: [
            "executeQuery()",
            "executeUpdate()",
            "runSQL()",
            "commitQuery()"
          ],
          answer: 1,
          explain: "SELECT-এর জন্য executeQuery() এবং DML পরিবর্তনের জন্য executeUpdate()।"
        },
        {
          q: "Singleton প্যাটার্নে ক্লাসের কনস্ট্রাক্টর কেমন হয়?",
          options: [
            "public",
            "protected",
            "private",
            "static"
          ],
          answer: 2,
          explain: "বাইরে থেকে নতুন অবজেক্ট তৈরি আটকাতে কনস্ট্রাক্টর private রাখা হয়।"
        }
      ]
    },
    {
      id: "eeelab_breadboard_kvl",
      course: "eeeLab",
      topicIds: [
        "eeeLab_m5",
        "eeeLab_m6",
        "eeeLab_m7"
      ],
      match: /breadboard|resistor color|ohm's law|kvl|voltage & current divider/,
      tag: "Breadboard & KVL Lab",
      subtitle: "Breadboard কন্টিনিউটি, Resistor Color Code, Ammeter সিরিজে বনাম Voltmeter প্যারালালে",
      hook: "Ammeter-কে রেজিস্টরের সাথে প্যারালালে লাগালেই মাল্টিমিটারের ফিউজ উড়ে যায় কেন?",
      roadmap: [
        "Breadboard-এর অভ্যন্তরীণ সংযোগ: মাঝের ৫-হোল কলাম শর্ট, সাইডের পাওয়ার রেল লম্বালম্বি",
        "৪-ব্যান্ড Resistor Color Code মনে রাখার সূত্র (BB ROY Great Britain Very Good Wife)",
        "Ammeter (অতি কম রেজিস্ট্যান্স → সিরিজে) বনাম Voltmeter (অতি বেশি রেজিস্ট্যান্স → প্যারালালে)",
        "KVL ($\\sum V = 0$), KCL ($\\sum I = 0$) ও Voltage Divider ($V_{\\text{out}} = V_{\\text{in}} \\frac{R_2}{R_1+R_2}$)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "EEE ল্যাবে প্রথমদিন রেজিস্টর বসিয়ে কারেন্ট মাপতে গিয়ে মাল্টিমিটারের প্রোব নিয়ে কনফিউজড Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমি ১ কিলো-ওহম রেজিস্টরের দুই মাথা একি কলামের দুটো ছিদ্রে বসিয়েছি, আর কারেন্ট মাপতে Ammeter-টা প্যারালালে ধরলাম—রিডিং জিরো আর স্পার্ক করল কেন?"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, Brown-Black-Red-Gold রেজিস্টরের মান কত হবে—১২ ওহম নাকি ১ কিলো-ওহম?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, Brown=1, Black=0, Red=$\\times 10^2$ (১০০), Gold=$\\pm 5\\%$ → মানে **$10 \\times 100 = 1000\\,\\Omega = 1\\,\\text{k}\\Omega \\pm 5\\%$**!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, তুমি দুটো ক্লাসিক ল্যাব ভুল করেছ: (১) ব্রেডবোর্ডের মাঝের একই ৫-হোল লাইনের সব ছিদ্র ভেতরে **শর্ট** করা—তাই রেজিস্টরের দুই পা একই লাইনে বসালে ওটা বাইপাস হয়ে শর্ট সার্কিট হয়ে যায়! সবসময় **আলাদা কলামে** বা মাঝের খাঁজের (trench) দুই পাশে বসাবে। (২) **Voltmeter** লাগাতে হয় **Parallel**-এ (কারণ এর রেজিস্ট্যান্স অনেক বেশি), কিন্তু **Ammeter** সবসময় সার্কিট কেটে **Series**-এ লাগাতে হয়—প্যারালালে লাগালে এর অতি কম রেজিস্ট্যান্সের কারণে বিশাল শর্ট-সার্কিট কারেন্ট ঢুকে ফিউজ উড়ে যায়!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "ল্যাবে এক লাইনে মনে রাখো — **রেজিস্টরের দুই পা কখনো ব্রেডবোর্ডের একই ৫-হোল লাইনে নয়; Voltmeter সবসময় Parallel-এ, আর Ammeter সবসময় Series-এ!**"
        }
      ],
      recap: [
        "Breadboard: মাঝের ৫-পিন গ্রুপ ভেতরে যুক্ত (খাঁজের এপার-ওপার বিচ্ছিন্ন); সাইডের `+/-` পাওয়ার রেল লম্বালম্বি যুক্ত।",
        "Resistor Color Code: প্রথম ২ ব্যান্ড ডিজিট, ৩য় ব্যান্ড মাল্টিপ্লায়ার ($10^n$), ৪র্থ ব্যান্ড টলারেন্স (Gold $\\pm 5\\%$, Silver $\\pm 10\\%$)।",
        "Voltmeter = Parallel (উচ্চ রোধ); Ammeter = Series (নিম্ন রোধ); পাওয়ার অফ করে তবেই রেজিস্ট্যান্স ($\\Omega$) মাপতে হয়।"
      ],
      steps: [
        "**ধাপ 1:** Breadboard-এর অভ্যন্তরীণ সংযোগ: মাঝের ৫-হোল কলাম শর্ট, সাইডের পাওয়ার রেল লম্বালম্বি",
        "**ধাপ 2:** ৪-ব্যান্ড Resistor Color Code মনে রাখার সূত্র (BB ROY Great Britain Very Good Wife)",
        "**ধাপ 3:** Ammeter (অতি কম রেজিস্ট্যান্স → সিরিজে) বনাম Voltmeter (অতি বেশি রেজিস্ট্যান্স → প্যারালালে)",
        "**মনে রাখার সূত্র 1:** Breadboard: মাঝের ৫-পিন গ্রুপ ভেতরে যুক্ত (খাঁজের এপার-ওপার বিচ্ছিন্ন); সাইডের `+/-` পাওয়ার রেল লম্বালম্বি যুক্ত।",
        "**মনে রাখার সূত্র 2:** Resistor Color Code: প্রথম ২ ব্যান্ড ডিজিট, ৩য় ব্যান্ড মাল্টিপ্লায়ার ($10^n$), ৪র্থ ব্যান্ড টলারেন্স (Gold $\\pm 5\\%$, Silver $\\pm 10\\%$)।"
      ],
      quiz: [
        {
          q: "Brown-Black-Red-Gold রেজিস্টরের মান কত?",
          options: [
            "100 Ω",
            "1 kΩ ±5%",
            "10 kΩ ±5%",
            "220 Ω"
          ],
          answer: 1,
          explain: "Brown(1) Black(0) × Red(10²) = 1000 Ω = 1 kΩ, Gold = ±5%।"
        },
        {
          q: "সার্কিটে কারেন্ট মাপতে অ্যামিটার/মাল্টিমিটার কীভাবে লাগাতে হয়?",
          options: [
            "Parallel-এ",
            "Series-এ",
            "পাওয়ার বন্ধ করে",
            "গ্রাউন্ড ছাড়া"
          ],
          answer: 1,
          explain: "কারেন্ট মাপতে সর্বদা Series-এ এবং ভোল্টেজ মাপতে Parallel-এ লাগাতে হয়।"
        }
      ]
    },
    {
      id: "eeelab_rectifier_ripple",
      course: "eeeLab",
      topicIds: [
        "eeeLab_153",
        "eeeLab_m9",
        "eeeLab_m10"
      ],
      match: /half & full-wave rectifier|center-tapped rectifier|ripple factor & efficiency/,
      tag: "Rectifier & Ripple Lab",
      subtitle: "Bridge vs Center-Tapped Rectifier, ক্যাপাসিটর ফিল্টার ও Oscilloscope-এ Ripple ($V_{r(pp)}$) মাপা",
      hook: "Bridge Rectifier-এ Oscilloscope-এর গ্রাউন্ড ক্লিপ ভুল জায়গায় লাগালে ডায়োড গরম হয়ে পুড়ে যায় কেন?",
      roadmap: [
        "Half-Wave ($f_{\\text{out}} = f_{\\text{in}}$) বনাম Full-Wave ($f_{\\text{out}} = 2f_{\\text{in}}$) ওয়েভফর্ম",
        "Bridge Rectifier-এ $V_{p(\\text{out})} = V_{p(\\text{in})} - 1.4\\text{V}$ (২টি সিলিকন ডায়োড সিরিজে)",
        "Capacitor Filter যোগ করলে রিপল কমে ($V_r \\approx \\frac{I_{DC}}{f C}$) এবং DC লেভেল বাড়ে",
        "DSO-তে `AC Coupling` মোডে গিয়ে ছোট রিপল ওয়েভ জুম করে মাপা এবং গ্রাউন্ড শর্ট সতর্কতা"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Exp-2 ও Lab-10-এ Bridge Rectifier-এর আউটপুটে $100\\,\\mu\\text{F}$ ক্যাপাসিটর লাগিয়ে রিপল মাপছে গ্রুপ।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, ইনপুট ছিল $10\\text{V}$ পিক, কিন্তু Bridge-এর আউটপুটে $8.6\\text{V}$ আসছে! আর ক্যাপাসিটর লাগানোর পর Oscilloscope-এ শুধু সোজা দাগ দেখায়—রিপল তো শূন্য হয়ে গেল!"
        },
        {
          speaker: "Rashed",
          text: "Bridge Rectifier-এ একসাথে দুটো Oscilloscope প্রোব (ইনপুট আর আউটপুটে) লাগালে সার্কিট শর্ট হয়ে যায় কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, Oscilloscope-এর দুটো চ্যানেলের কালো গ্রাউন্ড ক্লিপ ভেতরে একসাথে কমন গ্রাউন্ডে শর্ট করা থাকে! Bridge-এর ইনপুট আর আউটপুটের গ্রাউন্ড আলাদা—তাই দুটোতে গ্রাউন্ড ক্লিপ লাগালে একটা ডায়োড সরাসরি শর্ট হয়ে যায়!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, (১) Bridge Rectifier-এ প্রতি হাফ-সাইকেলে **২টা সিলিকন ডায়োড** সিরিজে কন্ডাক্ট করে—তাই $2 \\times 0.7\\text{V} = 1.4\\text{V}$ ড্রপ হয়ে $10 - 1.4 = 8.6\\text{V}$ আসাটাই একদম নিখুঁত! (২) ক্যাপাসিটর লাগালে রিপল শূন্য হয় না, ছোট হয়ে যায়—তাই DSO-কে **`DC` থেকে `AC Coupling`** মোডে নিয়ে Volts/Div কমালে সুন্দর করাতের দাঁতের মতো (sawtooth) রিপল ওয়েভ দেখা যাবে! আর Electrolytic ক্যাপাসিটরের মাইনাস (সাদা স্ট্রাইপ) পোলারিটি উল্টো লাগালে ক্যাপাসিটর ফুলে/ফেটে যেতে পারে!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "ল্যাবে এক লাইনে মনে রাখো — **Bridge-এ ভোল্টেজ ড্রপ $1.4\\text{V}$, ছোট রিপল মাপতে DSO-তে `AC Coupling`, আর Electrolytic ক্যাপাসিটরের পোলারিটি সবসময় দুবার চেক করো!**"
        }
      ],
      recap: [
        "Half-Wave: $\\gamma = 1.21$, $\\eta_{\\max} = 40.6\\%$; Full-Wave: $\\gamma = 0.482$, $\\eta_{\\max} = 81.2\\%$, আউটপুট ফ্রিকোয়েন্সি $2f$।",
        "Bridge-এ আউটপুট পিক = $V_m - 1.4\\text{V}$ (Center-Tapped-এ $V_m - 0.7\\text{V}$ কিন্তু PIV = $2V_m$)।",
        "ফিল্টার রিপল মাপতে Oscilloscope-এ `AC Coupling` ব্যবহার করো এবং ক্যাপাসিটরের `+/-` পোলারিটি নিশ্চিত করো।"
      ],
      steps: [
        "**ধাপ 1:** Half-Wave ($f_{\\text{out}} = f_{\\text{in}}$) বনাম Full-Wave ($f_{\\text{out}} = 2f_{\\text{in}}$) ওয়েভফর্ম",
        "**ধাপ 2:** Bridge Rectifier-এ $V_{p(\\text{out})} = V_{p(\\text{in})} - 1.4\\text{V}$ (২টি সিলিকন ডায়োড সিরিজে)",
        "**ধাপ 3:** Capacitor Filter যোগ করলে রিপল কমে ($V_r \\approx \\frac{I_{DC}}{f C}$) এবং DC লেভেল বাড়ে",
        "**মনে রাখার সূত্র 1:** Half-Wave: $\\gamma = 1.21$, $\\eta_{\\max} = 40.6\\%$; Full-Wave: $\\gamma = 0.482$, $\\eta_{\\max} = 81.2\\%$, আউটপুট ফ্রিকোয়েন্সি $2f$।",
        "**মনে রাখার সূত্র 2:** Bridge-এ আউটপুট পিক = $V_m - 1.4\\text{V}$ (Center-Tapped-এ $V_m - 0.7\\text{V}$ কিন্তু PIV = $2V_m$)।"
      ],
      quiz: [
        {
          q: "ফিল্টার ছাড়া ফুল-ওয়েভ রেক্টিফায়ারের সর্বোচ্চ দক্ষতা (Efficiency) কত?",
          options: [
            "40.6%",
            "50%",
            "81.2%",
            "95%"
          ],
          answer: 2,
          explain: "Half-Wave 40.6% এবং Full-Wave 81.2%।"
        },
        {
          q: "5V ইনপুটে সিলিকন ডায়োড OR গেটের আউটপুট ~4.3V আসে কেন?",
          options: [
            "রেজিস্টর নষ্ট",
            "সিলিকন ডায়োডের 0.7V ফরওয়ার্ড ড্রপ",
            "ব্যাটারি লো",
            "শর্ট সার্কিট"
          ],
          answer: 1,
          explain: "সিলিকন ডায়োডে প্রায় 0.7V ভোল্টেজ ড্রপ হয় (5 − 0.7 = 4.3V)।"
        }
      ]
    },
    {
      id: "eeelab_clipper_clamper_logic",
      course: "eeeLab",
      topicIds: [
        "eeeLab_154"
      ],
      match: /clippers & clampers|diode logic gates/,
      tag: "Clipper, Clamper & Logic Lab",
      subtitle: "Clipper-এ ওয়েভ কাটা, Clamper-এ DC শিফট (DSO `DC Coupling` মাস্ট!) ও Diode OR/AND গেট",
      hook: "Clamper সার্কিট ঠিক বানানোর পরও Oscilloscope-এ ওয়েভটা উপরে বা নিচে শিফট হচ্ছে না কেন?",
      roadmap: [
        "Clipper (ডায়োড + রেজিস্টর): পজিটিভ/নেগেটিভ অংশ কেটে দেয় (শেপ বদলায়)",
        "Clamper (ক্যাপাসিটর + ডায়োড + রেজিস্টর): শেপ অক্ষুণ্ণ রেখে পুরো ওয়েভকে উপরে/নিচে DC শিফট করে",
        "Clamper দেখার সময় DSO-কে অবশ্যই **`DC Coupling`**-এ রাখা (নইলে `AC` মোড DC শিফট মুছে দেয়!)",
        "Diode OR গেট (অ্যানোডে ইনপুট) বনাম Diode AND গেট (ক্যাথোডে ইনপুট + পুল-আপ রেজিস্টর)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Exp-3 ল্যাবে Positive Clamper বানিয়ে ২০ মিনিট ধরে মাথা ঘামাচ্ছে Shahadat—ওয়েভ মোটেও উপরে উঠছে না!"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমি ডায়োড, ক্যাপাসিটর, রেজিস্টর সব ঠিক লাগালাম, তবুও Oscilloscope-এ সাইন ওয়েভটা আগের মতোই মাঝখানে আছে—একটুও উপরে শিফট হয়নি!"
        },
        {
          speaker: "Rashed",
          text: "আর Diode OR গেটে $5\\text{V}$ ইনপুট দিলে আউটপুট $5\\text{V}$ না এসে $4.3\\text{V}$ আসছে কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, সিলিকন ডায়োডের ফরওয়ার্ড ড্রপ $0.7\\text{V}$! তাই $5\\text{V} - 0.7\\text{V} = 4.3\\text{V}$ আসাটাই একদম স্বাভাবিক (ডিজিটালে এটা `HIGH`/Logic 1 হিসেবেই ধরা হয়)।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, তোমার Clamper সার্কিট একদম ঠিক আছে—ভুলটা Oscilloscope-এ! আগের এক্সপেরিমেন্টের কারণে তোমার চ্যানেল **`AC Coupling`** মোডে ছিল, যেটা ইনপুটের DC কম্পোনেন্ট ব্লক করে দেয়! Clamper-এর কাজই হলো DC শিফট যোগ করা—তাই চ্যানেলটা **`DC Coupling`**-এ দাও, সাথে সাথে দেখবে পুরো ওয়েভটা $0\\text{V}$-এর ওপরে উঠে গেছে! আর মনে রাখবে: Clamper ঠিক কাজ করতে হলে $RC \\gg T$ (অর্থাৎ $5RC \\ge 10T$) হতে হবে।"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "এক লাইনে মনে রাখো — **Clamper-এর DC শিফট দেখতে DSO সবসময় `DC Coupling`-এ রাখবে, টাইম কনস্ট্যান্ট $RC \\gg T$, আর Diode Logic আউটপুটে $0.7\\text{V}$ ড্রপ স্বাভাবিক!**"
        }
      ],
      recap: [
        "Clipper ওয়েভের নির্দিষ্ট অংশ কেটে দেয় (ক্যাপাসিটর নেই); Clamper পিক-টু-পিক মান ঠিক রেখে DC লেভেল শিফট করে (ক্যাপাসিটর আছে)।",
        "Clamper ল্যাবে DSO `AC Coupling`-এ থাকলে DC শিফট দেখা যায় না—সবসময় `DC Coupling` সিলেক্ট করো।",
        "Diode OR গেটে উচ্চতম ইনপুট থেকে $0.7\\text{V}$ কম আউটপুট আসে; Diode AND গেটে পুল-আপ রেজিস্টর আবশ্যক।"
      ],
      steps: [
        "**ধাপ 1:** Clipper (ডায়োড + রেজিস্টর): পজিটিভ/নেগেটিভ অংশ কেটে দেয় (শেপ বদলায়)",
        "**ধাপ 2:** Clamper (ক্যাপাসিটর + ডায়োড + রেজিস্টর): শেপ অক্ষুণ্ণ রেখে পুরো ওয়েভকে উপরে/নিচে DC শিফট করে",
        "**ধাপ 3:** Clamper দেখার সময় DSO-কে অবশ্যই **`DC Coupling`**-এ রাখা (নইলে `AC` মোড DC শিফট মুছে দেয়!)",
        "**মনে রাখার সূত্র 1:** Clipper ওয়েভের নির্দিষ্ট অংশ কেটে দেয় (ক্যাপাসিটর নেই); Clamper পিক-টু-পিক মান ঠিক রেখে DC লেভেল শিফট করে (ক্যাপাসিটর আছে)।",
        "**মনে রাখার সূত্র 2:** Clamper ল্যাবে DSO `AC Coupling`-এ থাকলে DC শিফট দেখা যায় না—সবসময় `DC Coupling` সিলেক্ট করো।"
      ],
      quiz: [
        {
          q: "5V ইনপুটে সিলিকন ডায়োড OR গেটের আউটপুট ~4.3V আসে কেন?",
          options: [
            "রেজিস্টর নষ্ট",
            "সিলিকন ডায়োডের 0.7V ফরওয়ার্ড ড্রপ",
            "ব্যাটারি লো",
            "শর্ট সার্কিট"
          ],
          answer: 1,
          explain: "সিলিকন ডায়োডে প্রায় 0.7V ভোল্টেজ ড্রপ হয় (5 − 0.7 = 4.3V)।"
        },
        {
          q: "ফিল্টার ছাড়া ফুল-ওয়েভ রেক্টিফায়ারের সর্বোচ্চ দক্ষতা (Efficiency) কত?",
          options: [
            "40.6%",
            "50%",
            "81.2%",
            "95%"
          ],
          answer: 2,
          explain: "Half-Wave 40.6% এবং Full-Wave 81.2%।"
        }
      ]
    },
    {
      id: "eeelab_zener_led_err",
      course: "eeeLab",
      topicIds: [
        "eeeLab_155",
        "eeeLab_m11",
        "eeeLab_m12",
        "eeeLab_m13",
        "eeeLab_m14"
      ],
      match: /zener voltage regulator|led & special diodes|zener line & load|error analysis|mid lab exam/,
      tag: "Zener, LED & Error Lab",
      subtitle: "Zener Reverse-Bias রেগুলেশন, LED সিরিজ রেজিস্টর আর % Error রিপোর্ট লেখার নিয়ম",
      hook: "সিরিজ রেজিস্টর ছাড়া $5\\text{V}$ সাপ্লাইয়ে সরাসরি LED বা Zener লাগালে ২ সেকেন্ডেই পুড়ে যায় কেন?",
      roadmap: [
        "Zener Regulator-এ Zener সবসময় **Reverse Bias** এবং সাথে সিরিজ কারেন্ট-লিমিটিং রেজিস্টর $R_S$",
        "Line Regulation ($V_{\\text{in}}$ বদলে $V_L$ স্থির) বনাম Load Regulation ($R_L$ বদলে $V_L$ স্থির)",
        "LED-র জন্য সিরিজ রেজিস্টর হিসাব: $R = \\frac{V_S - V_{\\text{LED}}}{I_{\\text{LED}}}$ (যেমন $I \\approx 15\\text{–}20\\,\\text{mA}$)",
        "ল্যাব রিপোর্টে $\\%\\text{Error} = \\frac{|\\text{Theoretical} - \\text{Measured}|}{\\text{Theoretical}} \\times 100\\%$ ও মিড ভাইভা"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-১১ ও ১২-এ Zener আর লাল LED টেস্ট করতে গিয়ে হালকা পোড়া গন্ধ বের হয়েছে Shahadat-এর টেবিল থেকে!"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমি $5.1\\text{V}$ Zener-টা ফরওয়ার্ড বায়াসে লাগিয়েছি, কিন্তু আউটপুট $0.7\\text{V}$ আসছে! আর লাল LED-টা সরাসরি $5\\text{V}$-এ লাগাতেই এক ঝলক জ্বলে নিভে গেল!"
        },
        {
          speaker: "Rashed",
          text: "ল্যাব রিপোর্টে আমার থিওরেটিক্যাল মান $5.1\\text{V}$ আর মাপা মান $4.95\\text{V}$—পার্সেন্ট এরর কত হবে আর এটা কি গ্রহণযোগ্য?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, $\\%\\text{Error} = \\frac{|5.1 - 4.95|}{5.1} \\times 100\\% \\approx 2.94\\%$! রেজিস্টরের $\\pm 5\\%$ টলারেন্স আর মিটারের ইররের কারণে ৫%-এর নিচে এরর ল্যাবে একদম চমৎকার!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, (১) Zener ডায়োড ফরওয়ার্ড বায়াসে সাধারণ সিলিকন ডায়োডের মতোই $0.7\\text{V}$ দেয়—ভোল্টেজ রেগুলেটর হিসেবে কাজ করতে হলে একে সবসময় **Reverse Bias** (ক্যাথোডের কালো দাগ `+`-এর দিকে) এবং সিরিজে $R_S$ দিয়ে লাগাতে হয়! (২) লাল LED-র ফরওয়ার্ড ভোল্টেজ মাত্র $\\approx 2\\text{V}$ ও নিরাপদ কারেন্ট $15\\text{–}20\\,\\text{mA}$—তাই $5\\text{V}$ থেকে সরাসরি লাগালে অতিরিক্ত কারেন্টে পুড়ে যায়; সিরিজে $R = \\frac{5 - 2}{0.015} = 200\\,\\Omega$ (বা $220\\,\\Omega$) বসাতেই হবে!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "এক লাইনে মনে রাখো — **Zener রেগুলেটর সবসময় Reverse Bias + সিরিজ $R_S$, LED-তে সবসময় $220\\,\\Omega\\text{–}330\\,\\Omega$ কারেন্ট-লিমিটিং রেজিস্টর, আর রিপোর্টে তাত্ত্বিক ও ব্যবহারিক মানের % Error দেখাবে!**"
        }
      ],
      recap: [
        "Zener ডায়োড Reverse Bias-এ ব্রেকডাউন ভোল্টেজ $V_Z$ ধরে রাখে; ফরওয়ার্ড বায়াসে সাধারণ ডায়োডের মতো $0.7\\text{V}$।",
        "LED-র লম্বা পা = Anode (`+`), ছোট পা/চ্যাপ্টা ধার = Cathode (`-`); সবসময় সিরিজ রেজিস্টর $R = (V_S - V_F)/I_F$ লাগাও।",
        "$\\%\\text{Error} = \\frac{|\\text{Theo} - \\text{Exp}|}{\\text{Theo}} \\times 100\\%$; ল্যাব রিপোর্টে রেজিস্টর টলারেন্স ও যন্ত্রের ত্রুটি আলোচনা করবে।"
      ],
      steps: [
        "**ধাপ 1:** Zener Regulator-এ Zener সবসময় **Reverse Bias** এবং সাথে সিরিজ কারেন্ট-লিমিটিং রেজিস্টর $R_S$",
        "**ধাপ 2:** Line Regulation ($V_{\\text{in}}$ বদলে $V_L$ স্থির) বনাম Load Regulation ($R_L$ বদলে $V_L$ স্থির)",
        "**ধাপ 3:** LED-র জন্য সিরিজ রেজিস্টর হিসাব: $R = \\frac{V_S - V_{\\text{LED}}}{I_{\\text{LED}}}$ (যেমন $I \\approx 15\\text{–}20\\,\\text{mA}$)",
        "**মনে রাখার সূত্র 1:** Zener ডায়োড Reverse Bias-এ ব্রেকডাউন ভোল্টেজ $V_Z$ ধরে রাখে; ফরওয়ার্ড বায়াসে সাধারণ ডায়োডের মতো $0.7\\text{V}$।",
        "**মনে রাখার সূত্র 2:** LED-র লম্বা পা = Anode (`+`), ছোট পা/চ্যাপ্টা ধার = Cathode (`-`); সবসময় সিরিজ রেজিস্টর $R = (V_S - V_F)/I_F$ লাগাও।"
      ],
      quiz: [
        {
          q: "ভোল্টেজ রেগুলেটর হিসেবে Zener ডায়োড কীভাবে বায়াস করা হয়?",
          options: [
            "Forward Bias",
            "Reverse Bias",
            "Zero Bias",
            "AC Only"
          ],
          answer: 1,
          explain: "Zener ডায়োড Reverse Breakdown Region-এ ধ্রুব ভোল্টেজ ধরে রাখে।"
        },
        {
          q: "থিওরিটিক্যাল মান 10V এবং মেজার্ড মান 9.5V হলে % Error কত?",
          options: [
            "0.5%",
            "5%",
            "10%",
            "9.5%"
          ],
          answer: 1,
          explain: "|10 − 9.5| / 10 × 100% = 5%।"
        }
      ]
    },
    {
      id: "eeelab_bjt_switch_bias",
      course: "eeeLab",
      topicIds: [
        "eeeLab_156",
        "eeeLab_f4",
        "eeeLab_f5"
      ],
      match: /bjt characteristics|bjt as a switch|fixed vs voltage divider/,
      tag: "BJT Switch & Bias Lab",
      subtitle: "BC547/2N2222 পিনআউট, Saturation Switch আর Voltage-Divider Q-Point স্থিতিশীলতা",
      hook: "BJT-কে সুইচ হিসেবে ব্যবহার করতে গিয়ে $V_{CE}$ শূন্যের কাছাকাছি না নেমে $6\\text{V}$-এ আটকে আছে কেন?",
      roadmap: [
        "NPN ট্রানজিস্টর (2N2222 / BC547)-এর E-B-C পিনআউট মাল্টিমিটারে ডায়োড মোডে যাচাই",
        "BJT Switch: Cut-off (OFF: $I_B = 0$) বনাম Saturation (ON: $I_B > I_{C(\\text{sat})}/\\beta$, $V_{CE} \\approx 0.2\\text{V}$)",
        "Fixed Bias বনাম Voltage-Divider Bias (তাপমাত্রা বা $\\beta$ বদলালেও Q-Point নড়ে না)",
        "Base রেজিস্টর ছাড়া $5\\text{V}$ দিলে B-E জাংশন পুড়ে যাওয়ার ঝুঁকি"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল ল্যাবে 2N2222 ট্রানজিস্টর দিয়ে LED সুইচ বানাতে গিয়ে LED খুব হালকা জ্বলছে Shahadat-এর।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমি বেসে $1\\,\\text{M}\\Omega$ রেজিস্টর দিয়েছি, LED খুব টিমটিম করে জ্বলছে আর $V_{CE}$ মাপলে $6\\text{V}$ দেখাচ্ছে—সুইচ তো পুরো ON হচ্ছে না!"
        },
        {
          speaker: "Rashed",
          text: "দুইটা একই মডেলের ট্রানজিস্টর বদলে বসালে Fixed Bias-এ Q-Point বদলে যাচ্ছে, কিন্তু Voltage-Divider Bias-এ একই থাকছে কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, কারণ Fixed Bias-এ $I_C = \\beta I_B$ সরাসরি $\\beta$-র ওপর নির্ভরশীল! কিন্তু Voltage-Divider Bias-এ এমিটার রেজিস্টর $R_E$ নেগেটিভ ফিডব্যাক দিয়ে $I_C$-কে $\\beta$-নিরপেক্ষ করে রাখে!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, $1\\,\\text{M}\\Omega$ দেওয়ায় তোমার বেস কারেন্ট এতই কম যে ট্রানজিস্টর **Active Region**-এ আটকে আছে, **Saturation**-এ যায়নি! সুইচ পুরো ON করতে ($V_{CE(\\text{sat})} \\approx 0.2\\text{V}$) বেসে পর্যাপ্ত কারেন্ট ($I_B \\ge \\frac{I_C}{\\beta}$, প্র্যাকটিক্যালি $2\\times$ ওভারড্রাইভ, যেমন $R_B \\approx 1\\,\\text{k}\\Omega\\text{–}4.7\\,\\text{k}\\Omega$) দিতে হবে। আর সাবধান—$R_B$ একদম বাদ দিলে B-E জাংশন শর্ট হয়ে ট্রানজিস্টর পুড়ে যাবে!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "এক লাইনে মনে রাখো — **BJT Switch মানে Cut-off (OFF) আর Saturation ($V_{CE} \\approx 0.2\\text{V}$, ON); কখনো $R_B$ ছাড়া বেসে সাপ্লাই দেবে না, আর স্থির Q-Point-এর জন্য সেরা Voltage-Divider Bias!**"
        }
      ],
      recap: [
        "মাল্টিমিটারে Diode মোডে Base থেকে Emitter ও Collector দুদিকেই $\\approx 0.6\\text{–}0.7\\text{V}$ দেখায় (NPN-এ লাল প্রোব Base-এ)।",
        "BJT Switch ON হতে Saturation লাগে ($V_{CE} \\approx 0.2\\text{V}$, $I_B > I_{C(\\text{sat})}/\\beta$); Active Region-এ সুইচ অর্ধ-খোলা থেকে গরম হয়।",
        "Voltage-Divider Bias-এ $R_E$ থাকার কারণে $\\beta$ ও তাপমাত্রার পরিবর্তনেও Q-Point স্থিতিশীল থাকে।"
      ],
      steps: [
        "**ধাপ 1:** NPN ট্রানজিস্টর (2N2222 / BC547)-এর E-B-C পিনআউট মাল্টিমিটারে ডায়োড মোডে যাচাই",
        "**ধাপ 2:** BJT Switch: Cut-off (OFF: $I_B = 0$) বনাম Saturation (ON: $I_B > I_{C(\\text{sat})}/\\beta$, $V_{CE} \\approx 0.2\\text{V}$)",
        "**ধাপ 3:** Fixed Bias বনাম Voltage-Divider Bias (তাপমাত্রা বা $\\beta$ বদলালেও Q-Point নড়ে না)",
        "**মনে রাখার সূত্র 1:** মাল্টিমিটারে Diode মোডে Base থেকে Emitter ও Collector দুদিকেই $\\approx 0.6\\text{–}0.7\\text{V}$ দেখায় (NPN-এ লাল প্রোব Base-এ)।",
        "**মনে রাখার সূত্র 2:** BJT Switch ON হতে Saturation লাগে ($V_{CE} \\approx 0.2\\text{V}$, $I_B > I_{C(\\text{sat})}/\\beta$); Active Region-এ সুইচ অর্ধ-খোলা থেকে গরম হয়।"
      ],
      quiz: [
        {
          q: "BJT সুইচ ON (Saturation) অবস্থায় V_CE(sat) প্রায় কত থাকে?",
          options: [
            "12V",
            "5V",
            "0.2V",
            "0.7V"
          ],
          answer: 2,
          explain: "স্যাচুরেশন মোডে V_CE(sat) প্রায় 0.2V হয়।"
        },
        {
          q: "LED-এর লম্বা পা কোন টার্মিনাল নির্দেশ করে?",
          options: [
            "Cathode (−)",
            "Anode (+)",
            "Ground",
            "Base"
          ],
          answer: 1,
          explain: "লম্বা পা = Anode (+), ছোট পা ও চ্যাপ্টা প্রান্ত = Cathode (−)।"
        }
      ]
    },
    {
      id: "eeelab_ce_cc_amp",
      course: "eeeLab",
      topicIds: [
        "eeeLab_f6",
        "eeeLab_f7"
      ],
      match: /ce amplifier gain|emitter follower \(cc\)/,
      tag: "CE & CC Amp Lab",
      subtitle: "CE অ্যামপ্লিফায়ারের $180^\\circ$ ফেজ শিফট ও ক্লিপিং বনাম CC Emitter Follower বাফার ($A_v \\approx 1$)",
      hook: "Emitter Follower (CC)-এর ভোল্টেজ গেইন ১-এর চেয়েও একটু কম—তবুও সার্কিটে ওটা ব্যবহার করা হয় কেন?",
      roadmap: [
        "CE Amplifier: উচ্চ ভোল্টেজ গেইন, আউটপুট ইনপুটের সাথে **$180^\\circ$ Out-of-Phase**",
        "Bypass Capacitor $C_E$ খুললে কেন গেইন হঠাৎ কমে যায় (কিন্তু স্থিতিশীলতা বাড়ে)",
        "ইনপুট সিগন্যাল বেশি বড় দিলে বা Q-Point ঠিক না থাকলে আউটপুট **Clipping** হয়ে যাওয়া",
        "CC (Emitter Follower): $A_v \\approx 1$, $0^\\circ$ ফেজ শিফট, অতি উচ্চ $Z_{\\text{in}}$ ও নিম্ন $Z_{\\text{out}}$ (Impedance Matching Buffer)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Lab-20 ও Lab-21-এ Function Generator থেকে সাইন ওয়েভ দিয়ে CE আর CC অ্যামপ্লিফায়ারের গেইন মাপছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, CE অ্যামপ্লিফায়ারে ইনপুট $20\\,\\text{mV}$ থেকে বাড়িয়ে $200\\,\\text{mV}$ করতেই আউটপুট সাইন ওয়েভের ওপর-নিচ সমান হয়ে কেটে (flat-top) যাচ্ছে! আর CC সার্কিটে তো ভোল্টেজ বাড়লই না—ওটা বানিয়ে লাভ কী?"
        },
        {
          speaker: "Rashed",
          text: "CE অ্যামপ্লিফায়ারে এমিটারের পাশের ক্যাপাসিটর $C_E$ খুলে নিলে গেইন হঠাৎ ১০০ থেকে কমে ১০ হয়ে গেল কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, $C_E$ হলো **Bypass Capacitor**—এটা AC সিগন্যালের জন্য $R_E$-কে শর্ট করে দেয়, তাই গেইন হয় বিশাল ($A_v \\approx -R_C / r_e$)। ওটা খুললে AC-তেও $R_E$ ঢুকে পড়ে, ফলে গেইন কমে $A_v \\approx -R_C / R_E$ হয়ে যায়!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, (১) ইনপুট খুব বড় দিলে আউটপুট $V_{CC}$ আর $0\\text{V}$-এর সীমায় ধাক্কা খেয়ে **Clipping (Distortion)** হয়—তাই ছোট সিগন্যাল ($10\\text{–}50\\,\\text{mV}_{pp}$) দিয়ে টেস্ট করবে! (২) **CC (Emitter Follower)** ভোল্টেজ বাড়ানোর জন্য না—এর ইনপুট ইম্পিড্যান্স বিশাল আর আউটপুট ইম্পিড্যান্স খুব কম। তাই দুর্বল সেন্সর বা হাই-ইম্পিড্যান্স সোর্স দিয়ে ভারী লোড (যেমন স্পিকার) ড্রাইভ করতে **Buffer (Impedance Matching)** হিসেবে CC অপরিহার্য!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "এক লাইনে মনে রাখো — **CE দেয় উচ্চ Voltage Gain ও $180^\\circ$ Phase Shift (ছোট ইনপুট দাও নইলে Clipping হবে); আর CC হলো $A_v \\approx 1$, $0^\\circ$ Phase-এর Impedance Buffer!**"
        }
      ],
      recap: [
        "CE অ্যামপ্লিফায়ারে ইনপুট ও আউটপুটে $180^\\circ$ ফেজ পার্থক্য থাকে; $C_E$ বাইপাস ক্যাপাসিটর AC গেইন বাড়ায়।",
        "অতিরিক্ত বড় ইনপুট সিগন্যাল বা ভুল Q-Point-এর কারণে আউটপুট ওয়েভ Clip (flattened) হয়ে যায়।",
        "CC (Emitter Follower): $A_v \\approx 1$, $0^\\circ$ ফেজ শিফট, উচ্চ $Z_{\\text{in}}$, নিম্ন $Z_{\\text{out}}$ — লোডিং এফেক্ট দূর করতে Buffer হিসেবে ব্যবহৃত হয়।"
      ],
      steps: [
        "**ধাপ 1:** CE Amplifier: উচ্চ ভোল্টেজ গেইন, আউটপুট ইনপুটের সাথে **$180^\\circ$ Out-of-Phase**",
        "**ধাপ 2:** Bypass Capacitor $C_E$ খুললে কেন গেইন হঠাৎ কমে যায় (কিন্তু স্থিতিশীলতা বাড়ে)",
        "**ধাপ 3:** ইনপুট সিগন্যাল বেশি বড় দিলে বা Q-Point ঠিক না থাকলে আউটপুট **Clipping** হয়ে যাওয়া",
        "**মনে রাখার সূত্র 1:** CE অ্যামপ্লিফায়ারে ইনপুট ও আউটপুটে $180^\\circ$ ফেজ পার্থক্য থাকে; $C_E$ বাইপাস ক্যাপাসিটর AC গেইন বাড়ায়।",
        "**মনে রাখার সূত্র 2:** অতিরিক্ত বড় ইনপুট সিগন্যাল বা ভুল Q-Point-এর কারণে আউটপুট ওয়েভ Clip (flattened) হয়ে যায়।"
      ],
      quiz: [
        {
          q: "Common Collector (Emitter Follower)-এর ভোল্টেজ গেইন প্রায় কত?",
          options: [
            "0",
            "1",
            "100",
            "−10"
          ],
          answer: 1,
          explain: "Emitter Follower-এর ভোল্টেজ গেইন প্রায় 1 (Unity Gain Buffer)।"
        },
        {
          q: "Common Emitter অ্যামপ্লিফায়ারের ইনপুট ও আউটপুটের মাঝে ফেজ শিফট কত?",
          options: [
            "0°",
            "90°",
            "180°",
            "270°"
          ],
          answer: 2,
          explain: "CE অ্যামপ্লিফায়ার ইনপুট সিগন্যালকে 180° ইনভার্ট করে।"
        }
      ]
    },
    {
      id: "eeelab_jfet_mosfet",
      course: "eeeLab",
      topicIds: [
        "eeeLab_157"
      ],
      match: /jfet & mosfet|mosfet switch & inverter/,
      tag: "JFET & MOSFET Lab",
      subtitle: "Voltage-Controlled FET, $V_{GS(th)}$ থ্রেশহোল্ড, MOSFET Gate Pull-Down ও ESD সুরক্ষা",
      hook: "MOSFET সুইচ থেকে গেট তার খুলে নেওয়ার পরও LED জ্বলতেই থাকছে কেন?",
      roadmap: [
        "BJT (Current-Controlled, $I_B$) বনাম FET (Voltage-Controlled, $V_{GS}$, $I_G \\approx 0$)",
        "JFET ($V_{GS} \\le 0$, Pinch-Off $V_P$ ও $I_{DSS}$) বনাম E-MOSFET ($V_{GS} > V_{GS(th)}$)",
        "Floating Gate সমস্যা: গেটে $10\\,\\text{k}\\Omega$ Pull-Down রেজিস্টর না দিলে MOSFET বন্ধ হয় না কেন",
        "CMOS/MOSFET-এর পাতলা $\\text{SiO}_2$ গেট লেয়ারকে Static Electricity (ESD) থেকে বাঁচানো"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Lab-22-এ n-channel E-MOSFET দিয়ে সুইচ বানিয়ে অবাক হয়ে গেছে Shahadat—গেটের তার খুলে নেওয়ার পরও LED নেভে না!"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, ভূত নাকি! MOSFET-এর গেট থেকে $5\\text{V}$ তার খুলে নিয়েছি, তবুও LED জ্বলতেই আছে—হাত দিয়ে গেট ছুঁলেই হঠাৎ নিভে যাচ্ছে!"
        },
        {
          speaker: "Rashed",
          text: "JFET-এর Transfer Curve আঁকার সময় কি গেটে পজিটিভ ভোল্টেজ দেব নাকি নেগেটিভ?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, n-channel **JFET** কাজ করে রিভার্স-বায়াসড গেটে—তাই $V_{GS} = 0\\text{V}$ (সর্বোচ্চ কারেন্ট $I_{DSS}$) থেকে শুরু করে **নেগেটিভ** দিকে ($-1\\text{V}, -2\\text{V}...$) গিয়ে $V_P$ (Pinch-Off)-এ কারেন্ট শূন্য হয়! আর E-MOSFET-এ উল্টো: $V_{GS} > V_{GS(th)}$ পজিটিভ দিতে হয়।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, ওটা ভূত না—MOSFET-এর গেট হলো একটা খুদে **ক্যাপাসিটর** (ইনপুট রেজিস্ট্যান্স $10^{12}\\,\\Omega$-এর বেশি)! তাই $5\\text{V}$ তার খুলে নিলেও গেটের চার্জ যাওয়ার কোনো রাস্তা না থাকায় ওটা চার্জ হয়েই থাকে (Floating Gate), ফলে MOSFET ON-ই থাকে! সমাধান: গেট থেকে গ্রাউন্ডে একটা **$10\\,\\text{k}\\Omega$ Pull-Down রেজিস্টর** লাগিয়ে দাও, তাহলে ইনপুট সরালেই চার্জ ডিসচার্জ হয়ে সাথে সাথে OFF হবে! আর MOSFET-এর গেট খালি হাতে ঘষবে না—Static (ESD)-এ গেট অক্সাইড পুড়ে যেতে পারে।"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "এক লাইনে মনে রাখো — **FET ভোল্টেজ-কন্ট্রোলড ($I_G \\approx 0$), n-JFET-এ নেগেটিভ $V_{GS}$, E-MOSFET-এ $V_{GS} > V_{GS(th)}$, আর MOSFET সুইচে অবশ্যই গেট Pull-Down রেজিস্টর বসাবে!**"
        }
      ],
      recap: [
        "n-channel JFET: $V_{GS} \\le 0$ ($V_{GS}=0 \\Rightarrow I_D = I_{DSS}$, $V_{GS}=V_P \\Rightarrow I_D=0$); Shockley: $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$।",
        "n-channel E-MOSFET: $V_{GS} < V_{GS(th)}$-এ OFF, $V_{GS} > V_{GS(th)}$-এ ON; ইনভার্টার সার্কিটে ইনপুট HIGH হলে আউটপুট LOW।",
        "Floating Gate এড়াতে গেটে $10\\,\\text{k}\\Omega\\text{–}100\\,\\text{k}\\Omega$ Pull-Down রেজিস্টর ব্যবহার করো এবং ESD সতর্কতা মানো।"
      ],
      steps: [
        "**ধাপ 1:** BJT (Current-Controlled, $I_B$) বনাম FET (Voltage-Controlled, $V_{GS}$, $I_G \\approx 0$)",
        "**ধাপ 2:** JFET ($V_{GS} \\le 0$, Pinch-Off $V_P$ ও $I_{DSS}$) বনাম E-MOSFET ($V_{GS} > V_{GS(th)}$)",
        "**ধাপ 3:** Floating Gate সমস্যা: গেটে $10\\,\\text{k}\\Omega$ Pull-Down রেজিস্টর না দিলে MOSFET বন্ধ হয় না কেন",
        "**মনে রাখার সূত্র 1:** n-channel JFET: $V_{GS} \\le 0$ ($V_{GS}=0 \\Rightarrow I_D = I_{DSS}$, $V_{GS}=V_P \\Rightarrow I_D=0$); Shockley: $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$।",
        "**মনে রাখার সূত্র 2:** n-channel E-MOSFET: $V_{GS} < V_{GS(th)}$-এ OFF, $V_{GS} > V_{GS(th)}$-এ ON; ইনভার্টার সার্কিটে ইনপুট HIGH হলে আউটপুট LOW।"
      ],
      quiz: [
        {
          q: "MOSFET-এর আদর্শ Gate কারেন্ট (I_G) কত?",
          options: [
            "10 mA",
            "1 mA",
            "0 A (শূন্য)",
            "100 mA"
          ],
          answer: 2,
          explain: "SiO2 ইনসুলেশনের কারণে MOSFET-এর Gate কারেন্ট প্রায় শূন্য।"
        },
        {
          q: "5V ইনপুটে সিলিকন ডায়োড OR গেটের আউটপুট ~4.3V আসে কেন?",
          options: [
            "রেজিস্টর নষ্ট",
            "সিলিকন ডায়োডের 0.7V ফরওয়ার্ড ড্রপ",
            "ব্যাটারি লো",
            "শর্ট সার্কিট"
          ],
          answer: 1,
          explain: "সিলিকন ডায়োডে প্রায় 0.7V ভোল্টেজ ড্রপ হয় (5 − 0.7 = 4.3V)।"
        }
      ]
    },
    {
      id: "eeelab_opamp_555_final",
      course: "eeeLab",
      topicIds: [
        "eeeLab_158",
        "eeeLab_f9"
      ],
      match: /op-amp \(741\)|op-amp inverting|op-amp summing|op-amp integrator|active low-pass|555 timer/,
      tag: "Op-Amp 741 & 555 Lab",
      subtitle: "IC-741-এর $\\pm 12\\text{V}$ Dual Supply (পিন ৭ ও ৪), Virtual Ground, Active Filter আর 555 Astable",
      hook: "Op-Amp 741-এ Pin 4-এ $-12\\text{V}$ না দিয়ে Ground লাগালে সাইন ওয়েভের নিচের অর্ধেক গায়েব হয়ে যায় কেন?",
      roadmap: [
        "IC-741 পিনআউট: Pin 2 (`-`), Pin 3 (`+`), Pin 6 (Out), Pin 7 (`+V_{CC}`), Pin 4 (`-V_{EE}`)",
        "Inverting ($A_v = -R_f/R_1$) বনাম Non-Inverting ($A_v = 1 + R_f/R_1$) ও Saturation ($\\approx \\pm 10.5\\text{V}$)",
        "Summing, Integrator ($R_f$ সমান্তরালে দিয়ে DC স্যাচুরেশন রোধ) ও Active Filter ($f_c = \\frac{1}{2\\pi RC}$)",
        "555 Timer Astable Multivibrator: $f = \\frac{1.44}{(R_1 + 2R_2)C}$ ও Duty Cycle"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "IC-741 Op-Amp দিয়ে Inverting Amplifier বানিয়ে আউটপুটে শুধু পজিটিভ অর্ধ-তরঙ্গ দেখে অবাক Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমি Pin 7-এ $+12\\text{V}$ আর Pin 4-এ `GND` দিয়েছি—সাইন ওয়েভের নিচের অংশটা একদম কেটে সোজা লাইন হয়ে গেছে! আর ইনপুট $2\\text{V}$ দিয়ে গেইন $10$ বানালাম, আউটপুট $20\\text{V}$ না এসে $10.8\\text{V}$-এ আটকে গেল কেন?"
        },
        {
          speaker: "Rashed",
          text: "আর 555 Timer Astable সার্কিটে LED-র ব্লিঙ্কিং স্পিড অর্ধেক করতে হলে কোন কম্পোনেন্টটা দ্বিগুণ করব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, 555 Astable-এর ফ্রিকোয়েন্সি $f = \\frac{1.44}{(R_1 + 2R_2)C}$—তাই ক্যাপাসিটর $C$ দ্বিগুণ করলেই ফ্রিকোয়েন্সি ঠিক অর্ধেক হয়ে ব্লিঙ্কিং অর্ধেক স্লো হয়ে যাবে!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, IC-741-এর ২টা মাস্ট-নো ল্যাব নিয়ম: (১) AC সাইন ওয়েভের নেগেটিভ অংশ পেতে হলে Pin 4-এ `GND` নয়, অবশ্যই **$-12\\text{V}$ (Dual Supply)** দিতে হবে! (২) কোনো Op-Amp কখনো তার পাওয়ার সাপ্লাইয়ের বাইরে ভোল্টেজ বানাতে পারে না—তাই $\\pm 12\\text{V}$ সাপ্লাইয়ে $2\\text{V} \\times 10 = 20\\text{V}$ অসম্ভব, আউটপুট স্যাচুরেট হয়ে $\\approx \\pm 10.5\\text{V}$-এ আটকে যাবে! আর IC-র খাঁজ (notch) বাঁয়ে রেখে নিচ থেকে অ্যান্টি-ক্লকওয়াইজ পিন ১ থেকে ৮ গুনবে।"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "এক লাইনে মনে রাখো — **IC-741-এ Pin 7 = $+12\\text{V}$, Pin 4 = $-12\\text{V}$, আউটপুট কখনো সাপ্লাই ভোল্টেজ ছাড়ায় না, আর Inverting গেইন $-R_f/R_1$, Non-Inverting গেইন $1+R_f/R_1$!**"
        }
      ],
      recap: [
        "IC-741 পিন: 2 = Inverting (`-`), 3 = Non-Inverting (`+`), 4 = $-V_{EE}$, 6 = Output, 7 = $+V_{CC}$।",
        "Inverting: $A_v = -R_f/R_1$ ($180^\\circ$ shift); Non-Inverting: $A_v = 1 + R_f/R_1$ ($0^\\circ$ shift); স্যাচুরেশন $\\approx \\pm(V_{CC} - 1.5\\text{V})$।",
        "Active Low-Pass/High-Pass ফিল্টারে $f_c = \\frac{1}{2\\pi RC}$; 555 Astable ফ্রিকোয়েন্সি $f = \\frac{1.44}{(R_1+2R_2)C}$।"
      ],
      steps: [
        "**ধাপ 1:** IC-741 পিনআউট: Pin 2 (`-`), Pin 3 (`+`), Pin 6 (Out), Pin 7 (`+V_{CC}`), Pin 4 (`-V_{EE}`)",
        "**ধাপ 2:** Inverting ($A_v = -R_f/R_1$) বনাম Non-Inverting ($A_v = 1 + R_f/R_1$) ও Saturation ($\\approx \\pm 10.5\\text{V}$)",
        "**ধাপ 3:** Summing, Integrator ($R_f$ সমান্তরালে দিয়ে DC স্যাচুরেশন রোধ) ও Active Filter ($f_c = \\frac{1}{2\\pi RC}$)",
        "**মনে রাখার সূত্র 1:** IC-741 পিন: 2 = Inverting (`-`), 3 = Non-Inverting (`+`), 4 = $-V_{EE}$, 6 = Output, 7 = $+V_{CC}$।",
        "**মনে রাখার সূত্র 2:** Inverting: $A_v = -R_f/R_1$ ($180^\\circ$ shift); Non-Inverting: $A_v = 1 + R_f/R_1$ ($0^\\circ$ shift); স্যাচুরেশন $\\approx \\pm(V_{CC} - 1.5\\text{V})$।"
      ],
      quiz: [
        {
          q: "LM741 IC-এর কোন পিন থেকে আউটপুট নেওয়া হয়?",
          options: [
            "Pin 2",
            "Pin 3",
            "Pin 6",
            "Pin 7"
          ],
          answer: 2,
          explain: "LM741-এ Pin 6 = Output, Pin 2 = (−), Pin 3 = (+), Pin 7 = +Vcc, Pin 4 = −Vcc।"
        },
        {
          q: "Op-Amp Integrator-এ স্কয়ার ওয়েভ ইনপুট দিলে আউটপুট কেমন হয়?",
          options: [
            "Sine Wave",
            "Triangular Wave",
            "DC 0V",
            "Pulse"
          ],
          answer: 1,
          explain: "ধ্রুব ভোল্টেজের ইন্টিগ্রেশন র‍্যাম্প দেয়, ফলে স্কয়ার ওয়েভ → ট্রায়াঙ্গুলার ওয়েভ।"
        }
      ]
    },
    {
      id: "eee_semi_doping",
      course: "eee",
      topicIds: [
        "eee_65",
        "eee_66"
      ],
      match: /intrinsic & extrinsic|p-n junction & biasing/,
      tag: "Semiconductor & Doping",
      subtitle: "n-type ও p-type ডোপিং (তবুও চার্জ নিরপেক্ষ!), Majority/Minority ক্যারিয়ার ও Depletion Layer",
      hook: "n-type সেমিকন্ডাক্টরে এত অতিরিক্ত ইলেকট্রন থাকার পরও এর মোট ইলেকট্রিক চার্জ নেগেটিভ না হয়ে শূন্য (Neutral) হয় কেন?",
      roadmap: [
        "Intrinsic (খাঁটি Si/Ge, $n = p = n_i$) বনাম Extrinsic (ডোপিং করা) সেমিকন্ডাক্টর",
        "Pentavalent (Donor: P, As, Sb → n-type) বনাম Trivalent (Acceptor: B, Al, Ga → p-type)",
        "কেন n-type ও p-type উভয়ই সামগ্রিকভাবে Electrically Neutral",
        "Forward Bias (Depletion Layer সঙ্কুচিত) বনাম Reverse Bias (Depletion Layer প্রশস্ত)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "EEE-2121 ক্লাসের পর সেমিকন্ডাক্টর ডোপিং নিয়ে তর্কে মেতেছে Shahadat আর Rashed।"
        },
        {
          speaker: "Shahadat",
          text: "n-type সেমিকন্ডাক্টরে তো ইলেকট্রন বেশি থাকে, তাই ওটা নিশ্চয়ই নেগেটিভ চার্জযুক্ত! আর তাপমাত্রা বাড়ালে ধাতুর মতো সেমিকন্ডাক্টরের রেজিস্ট্যান্সও বেড়ে যায়!"
        },
        {
          speaker: "Rashed",
          text: "আর P-N জাংশনের মাঝখানে যে Depletion Region তৈরি হয়, ওখানে কি মুক্ত ইলেকট্রন আর হোল জমা থাকে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "দুটোই উল্টো, Shahadat! (১) Pentavalent ডোনার পরমাণু (যেমন ফসফরাস) নিজেই **নিউট্রাল**—ওটা ১টা অতিরিক্ত ইলেকট্রন দিলে নিজে $+1$ চার্জের স্থির আয়ন হয়, তাই মোট চার্জ **শূন্য (Electrically Neutral)**! (২) তাপমাত্রা বাড়লে সেমিকন্ডাক্টরের কোভ্যালেন্ট বন্ড ভেঙে আরও ইলেকট্রন-হোল তৈরি হয়—তাই এর **Negative Temperature Coefficient**, অর্থাৎ তাপমাত্রা বাড়লে রেজিস্ট্যান্স **কমে**!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, Depletion Region-এর নামই 'Depletion' কারণ ওখানে কোনো **মুক্ত ক্যারিয়ার (Free Electron/Hole) থাকে না**—থাকে শুধু স্থির (Immobile) ধনাত্মক ও ঋণাত্মক আয়ন, যা সিলিকনের জন্য $0.7\\text{V}$ (জার্মেনিয়াম $0.3\\text{V}$) ব্যারিয়ার পটেনশিয়াল তৈরি করে! Forward Bias করলে এই দেয়াল চিকন হয়ে কারেন্ট চলে; Reverse Bias করলে দেয়াল আরও চওড়া হয়।"
        },
        {
          speaker: "Rafa Ma'am",
          text: "এক লাইনে মনে রাখো — **n-type (Donor/Pentavalent) ও p-type (Acceptor/Trivalent) উভয়ই Electrically Neutral, তাপমাত্রা বাড়লে সেমিকন্ডাক্টরের রেজিস্ট্যান্স কমে, আর Depletion Layer-এ থাকে শুধু স্থির আয়ন!**"
        }
      ],
      recap: [
        "n-type = Pentavalent (P, As, Sb) ডোপিং, Majority = ইলেকট্রন; p-type = Trivalent (B, Al, Ga), Majority = হোল; উভয়ই সামগ্রিকভাবে Neutral।",
        "Mass Action Law: $n \\cdot p = n_i^2$; সেমিকন্ডাক্টরের Temperature Coefficient নেগেটিভ (তাপ বাড়লে পরিবাহিতা বাড়ে)।",
        "Forward Bias-এ Depletion Width কমে ($V_K \\approx 0.7\\text{V}$ Si, $0.3\\text{V}$ Ge); Reverse Bias-এ Depletion Width বাড়ে।"
      ],
      steps: [
        "**ধাপ 1:** Intrinsic (খাঁটি Si/Ge, $n = p = n_i$) বনাম Extrinsic (ডোপিং করা) সেমিকন্ডাক্টর",
        "**ধাপ 2:** Pentavalent (Donor: P, As, Sb → n-type) বনাম Trivalent (Acceptor: B, Al, Ga → p-type)",
        "**ধাপ 3:** কেন n-type ও p-type উভয়ই সামগ্রিকভাবে Electrically Neutral",
        "**মনে রাখার সূত্র 1:** n-type = Pentavalent (P, As, Sb) ডোপিং, Majority = ইলেকট্রন; p-type = Trivalent (B, Al, Ga), Majority = হোল; উভয়ই সামগ্রিকভাবে Neutral।",
        "**মনে রাখার সূত্র 2:** Mass Action Law: $n \\cdot p = n_i^2$; সেমিকন্ডাক্টরের Temperature Coefficient নেগেটিভ (তাপ বাড়লে পরিবাহিতা বাড়ে)।"
      ],
      quiz: [
        {
          q: "A x = new A(); A y = x; এখানে Heap-এ মোট কয়টি অবজেক্ট তৈরি হয়েছে?",
          options: [
            "0টি",
            "1টি",
            "2টি",
            "3টি"
          ],
          answer: 1,
          explain: "new একবারই কল হয়েছে, তাই Heap-এ অবজেক্ট মাত্র ১টি; x ও y দুটো রেফারেন্স।"
        },
        {
          q: "static ভ্যারিয়েবল Serialize হয় না কেন?",
          options: [
            "JVM এরর দেয়",
            "এটি ক্লাস-লেভেল ডেটা, অবজেক্টের নয়",
            "এটি private",
            "এটি final"
          ],
          answer: 1,
          explain: "Serialization শুধু অবজেক্টের instance state সেভ করে।"
        }
      ]
    },
    {
      id: "eee_diode_loadline",
      course: "eee",
      topicIds: [
        "eee_67",
        "eee_68"
      ],
      match: /diode models & load line|series & parallel diode/,
      tag: "Load Line & Diode Circuits",
      subtitle: "Ideal vs Practical Diode মডেল, DC Load Line ($Q$-Point) আর প্যারালাল Si + Ge ডায়োড ফাঁদ",
      hook: "একটা সিলিকন ($0.7\\text{V}$) আর একটা জার্মেনিয়াম ($0.3\\text{V}$) ডায়োড প্যারালালে লাগালে কোন ডায়োডটা চালু হবে?",
      roadmap: [
        "ডায়োডের ৩টি মডেল: Ideal ($0\\text{V}$), Practical/Constant Voltage Drop ($0.7\\text{V}$), Piecewise-Linear ($0.7\\text{V} + r_B$)",
        "DC Load Line আঁকার ২টি বিন্দু: X-অক্ষে $(E, 0)$ এবং Y-অক্ষে $(0, E/R)$",
        "ডায়োড ক্যারেক্টারিস্টিক কার্ভ ও Load Line-এর ছেদবিন্দুই হলো **Q-Point** $(V_{DQ}, I_{DQ})$",
        "প্যারালাল Si + Ge ডায়োডে কম থ্রেশহোল্ডের ($0.3\\text{V}$) ডায়োড পুরো ভোল্টেজ ক্ল্যাম্প করে দেয়!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "Boylestad-এর চ্যাপ্টার-২ এর একটা প্যারালাল ডায়োড সার্কিট (একটা Si, একটা Ge) সলভ করতে গিয়ে আটকে গেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "সাপ্লাই $10\\text{V}$ তো $0.7\\text{V}$ আর $0.3\\text{V}$ দুটোর চেয়েই বড়—তাই Si আর Ge দুটো ডায়োডই ON হবে, আর আউটপুট ভোল্টেজ হবে দুটোর গড় $0.5\\text{V}$!"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, পরীক্ষায় DC Load Line আঁকতে বললে ওই সরলরেখার ২টা প্রান্তবিন্দু (Intercepts) কীভাবে বের করব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, KVL থেকে $I_D = \\frac{E - V_D}{R}$। (১) $I_D = 0$ বসালে X-অক্ষে বিন্দু **$(E, 0)$**, আর (২) $V_D = 0$ বসালে Y-অক্ষে বিন্দু **$(0, E/R)$**—এই দুই বিন্দু যোগ করলেই DC Load Line, আর ডায়োড কার্ভকে যেখানে কাটে সেটাই **Q-Point**!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, প্যারালাল সার্কিটে ভোল্টেজ তো দুটো শাখায় সমান হতেই হবে! সাপ্লাই $0\\text{V}$ থেকে ওঠার সাথে সাথে $0.3\\text{V}$-এ পৌঁছানো মাত্রই **Ge ডায়োডটা ON হয়ে নোডের ভোল্টেজ $0.3\\text{V}$-এ আটকে (clamp) দেয়**! ফলে Si ডায়োডটা কখনোই $0.7\\text{V}$ পায় না—তাই **Si থাকবে OFF**, আর পুরো কারেন্ট যাবে শুধু **Ge ডায়োড** দিয়ে! তবে দুটোই যদি সিলিকন হতো, তাহলে দুটোই ON হয়ে সমান অর্ধেক-অর্ধেক কারেন্ট ভাগাভাগি করত।"
        },
        {
          speaker: "Rafa Ma'am",
          text: "এক লাইনে মনে রাখো — **প্যারালালে Si ($0.7\\text{V}$) ও Ge ($0.3\\text{V}$) থাকলে শুধু Ge ON হয়ে ভোল্টেজ $0.3\\text{V}$-এ ক্ল্যাম্প করে (Si OFF); আর Load Line-এর দুই প্রান্ত $(E,0)$ ও $(0, E/R)$!**"
        }
      ],
      recap: [
        "ডায়োড মডেল: Ideal ($0\\text{V}$ শর্ট), Practical ($0.7\\text{V}$ ব্যাটারি), Piecewise-Linear ($0.7\\text{V} + r_{\\text{avg}}$)।",
        "DC Load Line: $(E, 0)$ এবং $(0, E/R)$ যোগ করা সরলরেখা; এর ঢাল $-1/R$ এবং কার্ভের ছেদবিন্দু Q-Point।",
        "প্যারালাল Si + Ge ডায়োডে শুধু Ge ($0.3\\text{V}$) কন্ডাক্ট করে ও ভোল্টেজ $0.3\\text{V}$-এ আটকে রাখে; Si থাকে OFF।"
      ],
      steps: [
        "**ধাপ 1:** ডায়োডের ৩টি মডেল: Ideal ($0\\text{V}$), Practical/Constant Voltage Drop ($0.7\\text{V}$), Piecewise-Linear ($0.7\\text{V} + r_B$)",
        "**ধাপ 2:** DC Load Line আঁকার ২টি বিন্দু: X-অক্ষে $(E, 0)$ এবং Y-অক্ষে $(0, E/R)$",
        "**ধাপ 3:** ডায়োড ক্যারেক্টারিস্টিক কার্ভ ও Load Line-এর ছেদবিন্দুই হলো **Q-Point** $(V_{DQ}, I_{DQ})$",
        "**মনে রাখার সূত্র 1:** ডায়োড মডেল: Ideal ($0\\text{V}$ শর্ট), Practical ($0.7\\text{V}$ ব্যাটারি), Piecewise-Linear ($0.7\\text{V} + r_{\\text{avg}}$)।",
        "**মনে রাখার সূত্র 2:** DC Load Line: $(E, 0)$ এবং $(0, E/R)$ যোগ করা সরলরেখা; এর ঢাল $-1/R$ এবং কার্ভের ছেদবিন্দু Q-Point।"
      ],
      quiz: [
        {
          q: "5V ইনপুটে সিলিকন ডায়োড OR গেটের আউটপুট ~4.3V আসে কেন?",
          options: [
            "রেজিস্টর নষ্ট",
            "সিলিকন ডায়োডের 0.7V ফরওয়ার্ড ড্রপ",
            "ব্যাটারি লো",
            "শর্ট সার্কিট"
          ],
          answer: 1,
          explain: "সিলিকন ডায়োডে প্রায় 0.7V ভোল্টেজ ড্রপ হয় (5 − 0.7 = 4.3V)।"
        },
        {
          q: "super() কনস্ট্রাক্টরের কোন লাইনে থাকতে হবে?",
          options: [
            "যেকোনো লাইনে",
            "প্রথম লাইনে",
            "শেষ লাইনে",
            "প্যারেন্ট ক্লাসে"
          ],
          answer: 1,
          explain: "super() অবশ্যই কনস্ট্রাক্টরের প্রথম স্টেটমেন্ট হতে হবে।"
        }
      ]
    },
    {
      id: "eee_special_diodes",
      course: "eee",
      topicIds: [
        "eee_61"
      ],
      match: /special purpose diodes/,
      tag: "Special Diodes",
      subtitle: "LED, Photodiode, Schottky, Varactor আর Tunnel Diode — কে কোন বায়াসে কী কাজ করে",
      hook: "সিলিকন দিয়ে LED বানানো যায় না কেন? আর Varactor Diode কীভাবে ভোল্টেজ-কন্ট্রোলড ক্যাপাসিটর হিসেবে কাজ করে?",
      roadmap: [
        "LED (Forward Bias, GaAs/GaP — Direct Bandgap) বনাম Photodiode (Reverse Bias — আলোর তীব্রতা মাপা)",
        "Schottky Diode (Metal-Semiconductor, $V_F \\approx 0.2\\text{–}0.3\\text{V}$, অতি দ্রুত সুইচিং)",
        "Varactor Diode (Reverse Bias — ভোল্টেজ বাড়ালে Depletion চওড়া হয়ে ক্যাপাসিট্যান্স কমে: FM Tuning)",
        "Tunnel Diode (অতিরিক্ত হেভি ডোপিং → Negative Resistance Region → হাই-ফ্রিকোয়েন্সি অসিলেটর)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "মিডের আগে ৫টা স্পেশাল ডায়োডের বায়াসিং আর ব্যবহার একসাথে মুখস্থ করতে গিয়ে গুলিয়ে ফেলেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "সব ডায়োডই তো Forward Bias-এ কাজ করে—Photodiode আর Varactor Diode-ও নিশ্চয়ই Forward Bias-এ চলে! আর সাধারণ Silicon দিয়েই তো সস্তায় LED বানানো যেত!"
        },
        {
          speaker: "Rashed",
          text: "Tunnel Diode-এর গ্রাফে হঠাৎ কারেন্ট ভোল্টেজ বাড়ার সাথে কমে যায় কেন? ওটাকে কি Negative Resistance বলে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "একদম ঠিক ধরেছ Rashed! Tunnel Diode-এ সাধারণ ডায়োডের চেয়ে প্রায় ১০০০ গুণ বেশি ডোপিং করা হয়, তাই কোয়ান্টাম টানেলিংয়ের কারণে একটা নির্দিষ্ট রেঞ্জে ভোল্টেজ বাড়ালে কারেন্ট **কমে**—এটাই **Negative Resistance Region**, যা মাইক্রোওয়েভ অসিলেটরে দারুণ কাজে লাগে!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, সিলিকন হলো **Indirect Bandgap** ম্যাটেরিয়াল—ইলেকট্রন-হোল রিকম্বিনেশনে আলো না দিয়ে তাপ বের করে! তাই LED বানাতে **GaAs, GaP, GaN** (Direct Bandgap) লাগে এবং LED চলে **Forward Bias**-এ। কিন্তু **Photodiode** (আলো পড়লে রিভার্স কারেন্ট বাড়ে) ও **Varactor Diode** (রিভার্স ভোল্টেজ দিয়ে ক্যাপাসিট্যান্স বদলানো) দুটোই চলে **Reverse Bias**-এ! আর **Schottky Diode** (Metal-Semiconductor) চলে Forward Bias-এ মাত্র $0.2\\text{–}0.3\\text{V}$ ড্রপ ও জিরো রিভার্স রিকভারি টাইম নিয়ে (SMPS/হাই-স্পিড সুইচিংয়ে)!"
        },
        {
          speaker: "Rafa Ma'am",
          text: "এক লাইনে মনে রাখো — **Forward-এ চলে LED (GaAs/GaP) ও Schottky (ফাস্ট সুইচিং); Reverse-এ চলে Zener (রেগুলেটর), Photodiode (সেন্সর) ও Varactor (টিউনিং ক্যাপাসিটর); আর Tunnel Diode-এ Negative Resistance!**"
        }
      ],
      recap: [
        "LED: Forward Bias, Direct Bandgap (GaAs/GaP/InGaN), সিলিকন নয়। Photodiode: Reverse Bias, আলোতে রিভার্স কারেন্ট সমানুপাতিক।",
        "Varactor: Reverse Bias-এ ভেরিয়েবল ক্যাপাসিটর ($V_R \\uparrow \\Rightarrow W \\uparrow \\Rightarrow C \\downarrow$), রেডিও/টিভি টিউনিংয়ে ব্যবহৃত।",
        "Schottky: Metal-Semiconductor জাংশন, কম $V_F$ ($\\approx 0.25\\text{V}$), হাই-স্পিড সুইচিং। Tunnel: হেভি ডোপিং, Negative Resistance।"
      ],
      steps: [
        "**ধাপ 1:** LED (Forward Bias, GaAs/GaP — Direct Bandgap) বনাম Photodiode (Reverse Bias — আলোর তীব্রতা মাপা)",
        "**ধাপ 2:** Schottky Diode (Metal-Semiconductor, $V_F \\approx 0.2\\text{–}0.3\\text{V}$, অতি দ্রুত সুইচিং)",
        "**ধাপ 3:** Varactor Diode (Reverse Bias — ভোল্টেজ বাড়ালে Depletion চওড়া হয়ে ক্যাপাসিট্যান্স কমে: FM Tuning)",
        "**মনে রাখার সূত্র 1:** LED: Forward Bias, Direct Bandgap (GaAs/GaP/InGaN), সিলিকন নয়। Photodiode: Reverse Bias, আলোতে রিভার্স কারেন্ট সমানুপাতিক।",
        "**মনে রাখার সূত্র 2:** Varactor: Reverse Bias-এ ভেরিয়েবল ক্যাপাসিটর ($V_R \\uparrow \\Rightarrow W \\uparrow \\Rightarrow C \\downarrow$), রেডিও/টিভি টিউনিংয়ে ব্যবহৃত।"
      ],
      quiz: [
        {
          q: "LED-এর লম্বা পা কোন টার্মিনাল নির্দেশ করে?",
          options: [
            "Cathode (−)",
            "Anode (+)",
            "Ground",
            "Base"
          ],
          answer: 1,
          explain: "লম্বা পা = Anode (+), ছোট পা ও চ্যাপ্টা প্রান্ত = Cathode (−)।"
        },
        {
          q: "BEFORE INSERT ট্রিগারে ইনসার্ট হতে যাওয়া নতুন মান কোন কিওয়ার্ড দিয়ে পাওয়া যায়?",
          options: [
            "OLD",
            "NEW",
            "THIS",
            "CURRENT"
          ],
          answer: 1,
          explain: "INSERT ট্রিগারে নতুন রো-এর কলাম NEW.col দিয়ে অ্যাক্সেস করা হয়।"
        }
      ]
    },
    {
      id: "eee_bjt_alpha_beta",
      course: "eee",
      topicIds: [
        "eee_83",
        "eee_73"
      ],
      match: /bjt construction|alpha-beta|ce, cb & cc/,
      tag: "BJT α–β & CE/CB/CC",
      subtitle: "Emitter হেভি ডোপিং, Base পাতলা কেন? $\\alpha$–$\\beta$ সম্পর্ক আর CE, CB, CC-এর তুলনা",
      hook: "দুটো ডায়োড পিঠাপিঠি জোড়া লাগালে কি ট্রানজিস্টর (BJT) হয়ে যায়? আর $\\alpha = 0.99$ হলে $\\beta$ কত?",
      roadmap: [
        "BJT গঠন: Emitter (সবচেয়ে বেশি ডোপড), Base (খুব পাতলা ও হালকা ডোপড), Collector (সবচেয়ে বড় এরিয়া — তাপ ছাড়ার জন্য)",
        "কেন ২টি আলাদা ডায়োড পিঠাপিঠি বসালে ট্রানজিস্টর কাজ করে না",
        "কারেন্ট সম্পর্ক: $I_E = I_B + I_C$, $\\alpha = I_C/I_E < 1$, $\\beta = I_C/I_B$, এবং $\\beta = \\frac{\\alpha}{1-\\alpha}$",
        "CE (ভোল্টেজ+কারেন্ট গেইন, $180^\\circ$) বনাম CB (হাই ফ্রিকোয়েন্সি, $A_i < 1$) বনাম CC (বাফার, $A_v \\approx 1$)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল সিলেবাসের BJT চ্যাপ্টারের প্রথম দিনেই ২টি ডায়োড দিয়ে ট্রানজিস্টর বানানোর আইডিয়া নিয়ে এসেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "NPN ট্রানজিস্টর মানে তো দুটো ডায়োড ব্যাক-টু-ব্যাক লাগানো—তাহলে ল্যাবে দুটো 1N4007 ডায়োড উল্টো করে জুড়ে দিলেই তো ট্রানজিস্টর হয়ে যাবে! আর $\\alpha$-এর মান তো সবসময় ১-এর বড় হয়!"
        },
        {
          speaker: "Rashed",
          text: "CE, CB আর CC-এর মধ্যে কোন কনফিগারেশনটা সবচেয়ে বেশি ব্যবহার হয় আর কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, দুটো আলাদা ডায়োড জুড়লে মাঝখানের ধাতব তারে ইলেকট্রন-হোল রিকম্বাইন হয়ে শেষ হয়ে যায়—ট্রানজিস্টর অ্যাকশনের জন্য Base-কে হতে হয় **অতি পাতলা ($<1\\,\\mu\\text{m}$) ও হালকা ডোপড**, যাতে এমিটারের ৯৯% ক্যারিয়ার বেস পেরিয়ে সোজা কালেক্টরে ঢুকে পড়ে!"
        },
        {
          speaker: "Hussain",
          text: "আর অঙ্কের সূত্র একদম পাকা রাখো: যেহেতু $I_E = I_C + I_B$, তাই $I_C$ সবসময় $I_E$-এর চেয়ে সামান্য কম—ফলে **$\\alpha = \\frac{I_C}{I_E}$ সবসময় $1$-এর চেয়ে কম** (যেমন $0.95\\text{–}0.995$)। আর **$\\beta = \\frac{\\alpha}{1 - \\alpha}$**—যেমন $\\alpha = 0.99$ হলে $\\beta = \\frac{0.99}{0.01} = 99$! আর Rashed, **CE (Common Emitter)** সবচেয়ে জনপ্রিয় কারণ একমাত্র এটিতেই **উচ্চ Voltage Gain ও উচ্চ Current Gain** দুটোই পাওয়া যায় (অর্থাৎ সর্বোচ্চ Power Gain, $180^\\circ$ ফেজ শিফট সহ); CB-তে $A_i < 1$, আর CC-তে $A_v \\approx 1$!"
        },
        {
          speaker: "Rafa Ma'am",
          text: "এক লাইনে মনে রাখো — **Emitter = হেভি ডোপড, Base = অতি পাতলা ও হালকা ডোপড, Collector = সবচেয়ে বড়; $\\alpha < 1$, $\\beta = \\frac{\\alpha}{1-\\alpha}$; আর সর্বোচ্চ Power Gain দেয় CE কনফিগারেশন!**"
        }
      ],
      recap: [
        "BJT ডোপিং ক্রম: Emitter > Collector > Base; সাইজ ক্রম: Collector > Emitter > Base (কালেক্টরে তাপ অপচয় বেশি)।",
        "$I_E = I_C + I_B$; $\\alpha = I_C/I_E$ ($0.95\\text{–}0.995$), $\\beta = I_C/I_B$ ($20\\text{–}300$), $\\beta = \\frac{\\alpha}{1-\\alpha}$, $\\alpha = \\frac{\\beta}{\\beta+1}$।",
        "CE = সর্বোচ্চ Power Gain ও $180^\\circ$ phase shift; CB = নিম্ন $Z_{in}$ ও হাই ফ্রিকোয়েন্সি; CC = উচ্চ $Z_{in}$, নিম্ন $Z_{out}$, $A_v \\approx 1$ বাফার।"
      ],
      steps: [
        "**ধাপ 1:** BJT গঠন: Emitter (সবচেয়ে বেশি ডোপড), Base (খুব পাতলা ও হালকা ডোপড), Collector (সবচেয়ে বড় এরিয়া — তাপ ছাড়ার জন্য)",
        "**ধাপ 2:** কেন ২টি আলাদা ডায়োড পিঠাপিঠি বসালে ট্রানজিস্টর কাজ করে না",
        "**ধাপ 3:** কারেন্ট সম্পর্ক: $I_E = I_B + I_C$, $\\alpha = I_C/I_E < 1$, $\\beta = I_C/I_B$, এবং $\\beta = \\frac{\\alpha}{1-\\alpha}$",
        "**মনে রাখার সূত্র 1:** BJT ডোপিং ক্রম: Emitter > Collector > Base; সাইজ ক্রম: Collector > Emitter > Base (কালেক্টরে তাপ অপচয় বেশি)।",
        "**মনে রাখার সূত্র 2:** $I_E = I_C + I_B$; $\\alpha = I_C/I_E$ ($0.95\\text{–}0.995$), $\\beta = I_C/I_B$ ($20\\text{–}300$), $\\beta = \\frac{\\alpha}{1-\\alpha}$, $\\alpha = \\frac{\\beta}{\\beta+1}$।"
      ],
      quiz: [
        {
          q: "Common Collector (Emitter Follower)-এর ভোল্টেজ গেইন প্রায় কত?",
          options: [
            "0",
            "1",
            "100",
            "−10"
          ],
          answer: 1,
          explain: "Emitter Follower-এর ভোল্টেজ গেইন প্রায় 1 (Unity Gain Buffer)।"
        },
        {
          q: "BJT সুইচ ON (Saturation) অবস্থায় V_CE(sat) প্রায় কত থাকে?",
          options: [
            "12V",
            "5V",
            "0.2V",
            "0.7V"
          ],
          answer: 2,
          explain: "স্যাচুরেশন মোডে V_CE(sat) প্রায় 0.2V হয়।"
        }
      ]
    },
    {
      id: "eee_mosfet_de",
      course: "eee",
      topicIds: [
        "eee_75"
      ],
      match: /mosfet \(d-mosfet & e-mosfet\)/,
      tag: "D-MOSFET & E-MOSFET",
      subtitle: "Normally-ON D-MOSFET বনাম Normally-OFF E-MOSFET ($I_D = k(V_{GS} - V_{GS(th)})^2$)",
      hook: "D-MOSFET-এ $V_{GS} = 0\\text{V}$ দিলেও কারেন্ট চলে, কিন্তু E-MOSFET-এ চলে না কেন?",
      roadmap: [
        "MOSFET-এর $\\text{SiO}_2$ ইনসুলেটিং লেয়ার → ইনপুট ইম্পিড্যান্স $10^{12}\\text{–}10^{15}\\,\\Omega$ ($I_G = 0$)",
        "D-MOSFET (Depletion-type): আগে থেকেই চ্যানেল বানানো থাকে (Normally ON) — নেগেটিভ ও পজিটিভ দুই $V_{GS}$-এই চলে!",
        "E-MOSFET (Enhancement-type): চ্যানেল থাকে না (Normally OFF) — $V_{GS} > V_{GS(th)}$ হলে ইনডিউসড চ্যানেল তৈরি হয়",
        "E-MOSFET সূত্র: $I_D = k(V_{GS} - V_{GS(th)})^2$ এবং CMOS ডিজিটাল সার্কিটে E-MOSFET-এর ব্যবহার"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "বোর্ডে D-MOSFET আর E-MOSFET-এর সিম্বলের ভাঙা দাগ বনাম টানা দাগ দেখে কনফিউজড Rashed ও Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "JFET-এর মতো E-MOSFET-এও তো Shockley সূত্র $I_D = I_{DSS}(1 - V_{GS}/V_P)^2$ বসালেই অঙ্ক হয়ে যাবে! আর দুটোর সিম্বলে ভাঙা দাগের কোনো আলাদা মানে আছে নাকি?"
        },
        {
          speaker: "Rashed",
          text: "কম্পিউটার প্রসেসরের বিলিয়ন বিলিয়ন ট্রানজিস্টরে BJT না দিয়ে E-MOSFET (CMOS) ব্যবহার করা হয় কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, সিম্বলের ভাঙা দাগটাই সবচেয়ে বড় ক্লু! **D-MOSFET**-এ আগে থেকেই চ্যানেল তৈরি থাকে (তাই **টানা সলিড লাইন**, Normally ON, এবং এতে Shockley সূত্র চলে—উপরন্তু পজিটিভ $V_{GS}$-এ Enhancement মোডেও চলে!)। কিন্তু **E-MOSFET**-এ কোনো স্থায়ী চ্যানেল নেই (তাই **৩ টুকরো ভাঙা লাইন**, Normally OFF)!"
        },
        {
          speaker: "Hussain",
          text: "তাই E-MOSFET-এ $I_{DSS}$ বা Shockley সূত্র **খাটবে না**! এর নিজস্ব সূত্র হলো: **$I_D = k(V_{GS} - V_{GS(th)})^2$** (যেখানে $V_{GS} \\ge V_{GS(th)}$ হলেই শুধু কারেন্ট চলে, আর $k = \\frac{I_{D(\\text{on})}}{(V_{GS(\\text{on})} - V_{GS(th)})^2}$)। আর Rashed, প্রসেসরে **E-MOSFET (CMOS)** সেরা কারণ: (১) জায়গা খুব কম লাগে, (২) গেট কারেন্ট $I_G \\approx 0$ হওয়ায় স্ট্যাটিক পাওয়ার খরচ প্রায় শূন্য, এবং (৩) Normally OFF হওয়ায় ডিজিটাল `0`/`1` সুইচ হিসেবে নিখুঁত!"
        },
        {
          speaker: "Rafa Ma'am",
          text: "এক লাইনে মনে রাখো — **D-MOSFET = সলিড লাইন (Normally ON, Shockley সূত্র চলে); E-MOSFET = ভাঙা লাইন (Normally OFF, $I_D = k(V_{GS} - V_{GS(th)})^2$, ডিজিটাল IC-র রাজা)!**"
        }
      ],
      recap: [
        "D-MOSFET: চ্যানেল বিদ্যমান (Normally ON), Depletion ($V_{GS} < 0$) ও Enhancement ($V_{GS} > 0$) উভয় মোডে চলে; Shockley সূত্র প্রযোজ্য।",
        "E-MOSFET: চ্যানেল নেই (Normally OFF), $V_{GS} > V_{GS(th)}$ হলে চ্যানেল ইনডিউস হয়; $I_D = k(V_{GS} - V_{GS(th)})^2$।",
        "MOSFET-এর $\\text{SiO}_2$ স্তরের কারণে $I_G \\approx 0$ এবং ইনপুট ইম্পিড্যান্স JFET-এর চেয়েও বহুগুণ বেশি।"
      ],
      steps: [
        "**ধাপ 1:** MOSFET-এর $\\text{SiO}_2$ ইনসুলেটিং লেয়ার → ইনপুট ইম্পিড্যান্স $10^{12}\\text{–}10^{15}\\,\\Omega$ ($I_G = 0$)",
        "**ধাপ 2:** D-MOSFET (Depletion-type): আগে থেকেই চ্যানেল বানানো থাকে (Normally ON) — নেগেটিভ ও পজিটিভ দুই $V_{GS}$-এই চলে!",
        "**ধাপ 3:** E-MOSFET (Enhancement-type): চ্যানেল থাকে না (Normally OFF) — $V_{GS} > V_{GS(th)}$ হলে ইনডিউসড চ্যানেল তৈরি হয়",
        "**মনে রাখার সূত্র 1:** D-MOSFET: চ্যানেল বিদ্যমান (Normally ON), Depletion ($V_{GS} < 0$) ও Enhancement ($V_{GS} > 0$) উভয় মোডে চলে; Shockley সূত্র প্রযোজ্য।",
        "**মনে রাখার সূত্র 2:** E-MOSFET: চ্যানেল নেই (Normally OFF), $V_{GS} > V_{GS(th)}$ হলে চ্যানেল ইনডিউস হয়; $I_D = k(V_{GS} - V_{GS(th)})^2$।"
      ],
      quiz: [
        {
          q: "MOSFET-এর আদর্শ Gate কারেন্ট (I_G) কত?",
          options: [
            "10 mA",
            "1 mA",
            "0 A (শূন্য)",
            "100 mA"
          ],
          answer: 2,
          explain: "SiO2 ইনসুলেশনের কারণে MOSFET-এর Gate কারেন্ট প্রায় শূন্য।"
        },
        {
          q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?",
          options: [
            "Native .exe file",
            "Bytecode (.class file)",
            "Object (.obj file)",
            "Assembly file"
          ],
          answer: 1,
          explain: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।"
        }
      ]
    },
    {
      id: "eee_opamp_apps",
      course: "eee",
      topicIds: [
        "eee_77"
      ],
      match: /summing, integrator & differentiator/,
      tag: "Op-Amp Math Circuits",
      subtitle: "Virtual Ground দিয়ে Summing Amplifier, Integrator (Square → Triangle) আর Differentiator",
      hook: "Integrator সার্কিটে Square Wave ইনপুট দিলে আউটপুটে নিখুঁত Triangular Wave বের হয়ে আসে কীভাবে?",
      roadmap: [
        "Virtual Ground ($V_- = V_+ = 0\\text{V}$) ও $I_- = I_+ = 0$ দিয়ে যেকোনো Op-Amp সার্কিট ২ লাইনে ডেরাইভ করা",
        "Inverting Summing Amplifier: $V_o = -R_f\\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\frac{V_3}{R_3}\\right)$",
        "Op-Amp Integrator (ফিডব্যাকে $C$): $V_o = -\\frac{1}{RC}\\int V_i\\,dt$ — Square → Triangular Wave",
        "Op-Amp Differentiator (ইনপুটে $C$): $V_o = -RC\\frac{dV_i}{dt}$ — উচ্চ ফ্রিকোয়েন্সির Noise সমস্যা"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনালের আগে Op-Amp Integrator আর Differentiator-এর সূত্র ও ক্যাপাসিটরের অবস্থান নিয়ে দ্বন্দ্বে পড়েছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "ইনপুটে ক্যাপাসিটর দিলে Integrator আর ফিডব্যাকে ক্যাপাসিটর দিলে Differentiator—একই তো কথা! আর ইনপুটে Square Wave দিলে তো আউটপুটেও বড় Square Wave-ই আসবে!"
        },
        {
          speaker: "Rashed",
          text: "প্র্যাকটিক্যাল Integrator-এ ফিডব্যাক ক্যাপাসিটরের সাথে প্যারালালে একটা বড় রেজিস্টর $R_f$ জুড়ে দেওয়া হয় কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, তুমি ঠিক উল্টো বলেছ! **Integrator**-এ ক্যাপাসিটর থাকে **ফিডব্যাকে** ($C_f$) আর রেজিস্টর ইনপুটে ($R$)—ফলে ধ্রুবক (Square Wave-এর ফ্ল্যাট অংশ) ইন্টিগ্রেট করলে ঢালু সরলরেখা হয়, অর্থাৎ **Square Wave → Triangular Wave**! আর **Differentiator**-এ ক্যাপাসিটর থাকে **ইনপুটে** ($C$) আর রেজিস্টর ফিডব্যাকে ($R_f$)—এতে Triangular Wave দিলে Square Wave পাওয়া যায়!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed-এর প্রশ্নটা ফাইনালের হট ভাইভা কোয়েশ্চন: DC ($f=0$)-তে ক্যাপাসিটর **Open Circuit** ($X_C = \\infty$), তাই আইডিয়াল Integrator-এ সামান্য DC offset ভোল্টেজ থাকলেও গেইন অসীম হয়ে আউটপুট সাথে সাথে স্যাচুরেট হয়ে যায়! ফিডব্যাকে প্যারালাল রেজিস্টর $R_f$ লাগালে DC গেইন $-R_f/R$-এ সীমাবদ্ধ থাকে। আর **Summing Amplifier**-এ সব ইনপুট রেজিস্টর সমান ($R_1=R_2=R_f$) হলে সোজা $V_o = -(V_1 + V_2 + V_3)$!"
        },
        {
          speaker: "Rafa Ma'am",
          text: "এক লাইনে মনে রাখো — **ফিডব্যাকে $C$ = Integrator ($V_o = -\\frac{1}{RC}\\int V_i\\,dt$, Square → Triangle); ইনপুটে $C$ = Differentiator ($V_o = -RC\\frac{dV_i}{dt}$, Triangle → Square); আর সব ডেরিভেশনের চাবি Virtual Ground!**"
        }
      ],
      recap: [
        "Summing Amplifier: $V_o = -R_f(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\dots)$; $R_f = R/n$ নিলে Averaging Amplifier হয়।",
        "Integrator (ফিডব্যাকে $C$): $V_o = -\\frac{1}{RC}\\int V_i\\,dt$; DC স্যাচুরেশন রোধে $C$-এর সমান্তরালে বড় $R_f$ দেওয়া হয়।",
        "Differentiator (ইনপুটে $C$): $V_o = -RC\\frac{dV_i}{dt}$; উচ্চ ফ্রিকোয়েন্সিতে গেইন বেড়ে Noise অ্যামপ্লিফাই করে বলে ইনপুটে ছোট সিরিজ $R_i$ দেওয়া হয়।"
      ],
      steps: [
        "**ধাপ 1:** Virtual Ground ($V_- = V_+ = 0\\text{V}$) ও $I_- = I_+ = 0$ দিয়ে যেকোনো Op-Amp সার্কিট ২ লাইনে ডেরাইভ করা",
        "**ধাপ 2:** Inverting Summing Amplifier: $V_o = -R_f\\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\frac{V_3}{R_3}\\right)$",
        "**ধাপ 3:** Op-Amp Integrator (ফিডব্যাকে $C$): $V_o = -\\frac{1}{RC}\\int V_i\\,dt$ — Square → Triangular Wave",
        "**মনে রাখার সূত্র 1:** Summing Amplifier: $V_o = -R_f(\\frac{V_1}{R_1} + \\frac{V_2}{R_2} + \\dots)$; $R_f = R/n$ নিলে Averaging Amplifier হয়।",
        "**মনে রাখার সূত্র 2:** Integrator (ফিডব্যাকে $C$): $V_o = -\\frac{1}{RC}\\int V_i\\,dt$; DC স্যাচুরেশন রোধে $C$-এর সমান্তরালে বড় $R_f$ দেওয়া হয়।"
      ],
      quiz: [
        {
          q: "Op-Amp Integrator-এ স্কয়ার ওয়েভ ইনপুট দিলে আউটপুট কেমন হয়?",
          options: [
            "Sine Wave",
            "Triangular Wave",
            "DC 0V",
            "Pulse"
          ],
          answer: 1,
          explain: "ধ্রুব ভোল্টেজের ইন্টিগ্রেশন র‍্যাম্প দেয়, ফলে স্কয়ার ওয়েভ → ট্রায়াঙ্গুলার ওয়েভ।"
        },
        {
          q: "সার্কিটে কারেন্ট মাপতে অ্যামিটার/মাল্টিমিটার কীভাবে লাগাতে হয়?",
          options: [
            "Parallel-এ",
            "Series-এ",
            "পাওয়ার বন্ধ করে",
            "গ্রাউন্ড ছাড়া"
          ],
          answer: 1,
          explain: "কারেন্ট মাপতে সর্বদা Series-এ এবং ভোল্টেজ মাপতে Parallel-এ লাগাতে হয়।"
        }
      ]
    },
    {
      id: "stat_data_freq",
      course: "stat",
      topicIds: [
        "stat_92",
        "stat_93"
      ],
      match: /data types, scales|frequency distribution & graphs/,
      tag: "Scales & Frequency Graphs",
      subtitle: "NOIR স্কেল (Nominal, Ordinal, Interval, Ratio), Histogram বনাম Bar Chart আর Ogive",
      hook: "$0^\\circ\\text{C}$ তাপমাত্রা কি Ratio Scale নাকি Interval Scale? আর Histogram-এর স্তম্ভগুলোর মাঝে কোনো ফাঁক থাকে না কেন?",
      roadmap: [
        "৪টি Measurement Scale (NOIR): Nominal (নাম/ক্যাটাগরি), Ordinal (ক্রম), Interval (True Zero নেই), Ratio (True Zero আছে)",
        "Probability Sampling (Simple Random, Stratified, Cluster, Systematic) বনাম Non-Probability",
        "Histogram (Continuous ডেটা, ফাঁক নেই, ক্ষেত্রফল $\\propto$ ফ্রিকোয়েন্সি) বনাম Bar Chart (Discrete, ফাঁক আছে)",
        "Frequency Polygon এবং Less-than / More-than Ogive (ছেদবিন্দুই Median!)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "MAT-3151-এর প্রথম সপ্তাহে স্কেল অব মেজারমেন্ট আর গ্রাফ আঁকতে গিয়ে গুলিয়ে ফেলেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "সেলসিয়াস তাপমাত্রায় তো $0^\\circ\\text{C}$ আছে—তাহলে এটা অবশ্যই Ratio Scale, আর $40^\\circ\\text{C}$ মানে $20^\\circ\\text{C}$-এর ঠিক দ্বিগুণ গরম! আর Histogram আর Bar Chart তো একই জিনিস!"
        },
        {
          speaker: "Rashed",
          text: "একটা Less-than Ogive আর একটা More-than Ogive একই গ্রাফে আঁকলে ওরা যে বিন্দুতে ক্রস করে, সেটা কী নির্দেশ করে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, Less-than ও More-than Ogive-এর ছেদবিন্দু থেকে X-অক্ষে লম্ব টানলেই সরাসরি **Median** পাওয়া যায়! আর Histogram-এর সর্বোচ্চ স্তম্ভের কোণাকুণি রেখা টেনে পাওয়া যায় **Mode**!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, $0^\\circ\\text{C}$ মানে তাপের অনুপস্থিতি (True Zero) নয়—পানি জমে যাওয়ার একটা কৃত্রিম পয়েন্ট! তাই সেলসিয়াস/ফারেনহাইট হলো **Interval Scale** (অনুপাত বলা যায় না); কিন্তু **Kelvin** ($0\\text{K}$ = পরম শূন্য), ওজন, উচ্চতা, আয়—এসব হলো **Ratio Scale**! মনে রাখার শর্টকাট **NOIR**: **N**ominal (রক্তের গ্রুপ) < **O**rdinal (গ্রেড A/B/C) < **I**nterval ($^\\circ\\text{C}$, IQ) < **R**atio (উচ্চতা, টাকা)। আর **Bar Chart**-এ ক্যাটাগরির মাঝে ফাঁক থাকে, কিন্তু **Histogram** কন্টিনিউয়াস ক্লাস বাউন্ডারির ওপর আঁকা হয় বলে কোনো ফাঁক থাকে না!"
        },
        {
          speaker: "Shammi Ma'am",
          text: "এক লাইনে মনে রাখো — **NOIR ক্রম মনে রাখো ($^\\circ\\text{C}$ = Interval, Kelvin/টাকা = Ratio), Histogram-এ ফাঁক নেই (Mode বের হয়), আর দুই Ogive-এর ছেদবিন্দু = Median!**"
        }
      ],
      recap: [
        "NOIR: Nominal (লেবেল), Ordinal (র‍্যাঙ্ক), Interval (সমান ব্যবধান, True Zero নেই—যেমন $^\\circ\\text{C}$), Ratio (True Zero আছে—যেমন টাকা, কেজি)।",
        "Histogram কন্টিনিউয়াস ডেটার জন্য (ফাঁক নেই, ক্ষেত্রফল $\\propto$ গণসংখ্যা); Bar Chart ক্যাটাগরিক্যাল ডেটার জন্য (ফাঁক আছে)।",
        "Less-than Ogive ও More-than Ogive-এর ছেদবিন্দু X-অক্ষে Median দেয়; Sturges' Rule: ক্লাস সংখ্যা $k = 1 + 3.322\\log_{10} N$।"
      ],
      steps: [
        "**ধাপ 1:** ৪টি Measurement Scale (NOIR): Nominal (নাম/ক্যাটাগরি), Ordinal (ক্রম), Interval (True Zero নেই), Ratio (True Zero আছে)",
        "**ধাপ 2:** Probability Sampling (Simple Random, Stratified, Cluster, Systematic) বনাম Non-Probability",
        "**ধাপ 3:** Histogram (Continuous ডেটা, ফাঁক নেই, ক্ষেত্রফল $\\propto$ ফ্রিকোয়েন্সি) বনাম Bar Chart (Discrete, ফাঁক আছে)",
        "**মনে রাখার সূত্র 1:** NOIR: Nominal (লেবেল), Ordinal (র‍্যাঙ্ক), Interval (সমান ব্যবধান, True Zero নেই—যেমন $^\\circ\\text{C}$), Ratio (True Zero আছে—যেমন টাকা, কেজি)।",
        "**মনে রাখার সূত্র 2:** Histogram কন্টিনিউয়াস ডেটার জন্য (ফাঁক নেই, ক্ষেত্রফল $\\propto$ গণসংখ্যা); Bar Chart ক্যাটাগরিক্যাল ডেটার জন্য (ফাঁক আছে)।"
      ],
      quiz: [
        {
          q: "JVM-এর Runtime Data Area-তে কোনটি থাকে না?",
          options: [
            "Heap",
            "Stack",
            "Method Area",
            "Hard Disk Cache"
          ],
          answer: 3,
          explain: "JVM Runtime Data Area-তে Method Area, Heap, Stack, PC Register ও Native Method Stack থাকে।"
        },
        {
          q: "কুয়েরি Full Table Scan করছে নাকি Index ব্যবহার করছে তা দেখতে কোন কিওয়ার্ড লাগে?",
          options: [
            "DESCRIBE",
            "EXPLAIN",
            "SHOW PLAN",
            "INSPECT"
          ],
          answer: 1,
          explain: "EXPLAIN কুয়েরির এক্সিকিউশন প্ল্যান দেখায়।"
        }
      ]
    },
    {
      id: "stat_median_partition",
      course: "stat",
      topicIds: [
        "stat_95"
      ],
      match: /median, mode & partition/,
      tag: "Median & Partition Values",
      subtitle: "Grouped Median/Mode সূত্র, Quartiles ($Q_1, Q_2, Q_3$), Deciles ও Percentiles-এর একক শর্টকাট",
      hook: "Quartiles, Deciles আর Percentiles-এর ১০০টা আলাদা সূত্র মুখস্থ না করে মাত্র ১টা সূত্র দিয়ে সব কীভাবে বের করবে?",
      roadmap: [
        "Grouped Data Median: $M_e = L + \\frac{\\frac{N}{2} - F_c}{f_m} \\times h$ (এবং Inclusive ক্লাসকে আগে Exclusive করা!)",
        "Grouped Data Mode: $M_o = L + \\frac{\\Delta_1}{\\Delta_1 + \\Delta_2} \\times h$",
        "Partition Values: $Q_i$ (৪ ভাগ: $\\frac{iN}{4}$), $D_i$ (১০ ভাগ: $\\frac{iN}{10}$), $P_i$ (১০০ ভাগ: $\\frac{iN}{100}$)",
        "মিলগুলো মনে রাখো: $Q_2 = D_5 = P_{50} = \\text{Median}$"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "মিডের অঙ্ক প্র্যাকটিস করতে গিয়ে $Q_3$, $D_7$, $P_{85}$-এর আলাদা আলাদা সূত্র মুখস্থ করতে গিয়ে হিমশিম খাচ্ছে Rashed ও Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "ক্লাস দেওয়া আছে `10-19`, `20-29`, `30-39`—এখানে $L = 20$ আর ক্লাস ইন্টারভাল $h = 9$ বসালেই তো Median বের হয়ে যাবে!"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, $Q_1, Q_3, D_4, P_{75}$—এতগুলো Partition Value-র সূত্র কি আলাদা আলাদা মুখস্থ করতে হবে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, ওটা **Inclusive Class** (`10-19`, `20-29`)—মাঝে ১ ফাঁক আছে! Grouped Median বা Mode করার আগে অবশ্যই $0.5$ বিয়োগ-যোগ করে **Exclusive Boundary** (`9.5-19.5`, `19.5-29.5`) বানাতে হবে! ফলে $L = 19.5$ আর $h = 10$ হবে (৯ নয়)!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, মাত্র **একটাই মাস্টার সূত্র**: $L + \\frac{\\text{Position} - F_c}{f} \\times h$! শুধু $\\text{Position}$-টা বদলে দাও: Median-এ $\\frac{N}{2}$, **$i$-th Quartile ($Q_i$)**-এ $\\frac{iN}{4}$, **$i$-th Decile ($D_i$)**-এ $\\frac{iN}{10}$, আর **$i$-th Percentile ($P_i$)**-এ $\\frac{iN}{100}$! ব্যস, সব কেল্লা ফতে! আর এমসিকিউর জন্য মনে রাখবে: **$Q_2 = D_5 = P_{50} = \\text{Median}$**!"
        },
        {
          speaker: "Shammi Ma'am",
          text: "এক লাইনে মনে রাখো — **Inclusive ক্লাস দেখলেই আগে $\\pm 0.5$ দিয়ে Exclusive করো, আর একই Median সূত্রে $\\frac{N}{2}$ এর বদলে $\\frac{iN}{4}$ ($Q_i$), $\\frac{iN}{10}$ ($D_i$) বা $\\frac{iN}{100}$ ($P_i$) বসাও!**"
        }
      ],
      recap: [
        "Inclusive ক্লাস (`10-19`, `20-29`) থাকলে অবশ্যই Exclusive (`9.5-19.5`, `19.5-29.5`) বানিয়ে $L$ ও $h$ বের করতে হবে।",
        "একক সূত্র: $L + \\frac{k - F_c}{f} \\times h$ যেখানে $k = \\frac{N}{2}$ (Median), $\\frac{iN}{4}$ ($Q_i$), $\\frac{iN}{10}$ ($D_i$), $\\frac{iN}{100}$ ($P_i$)।",
        "Mode: $L + \\frac{f_1 - f_0}{2f_1 - f_0 - f_2} \\times h$; সম্পর্ক: $Q_2 = D_5 = P_{50} = \\text{Median}$।"
      ],
      steps: [
        "**ধাপ 1:** Grouped Data Median: $M_e = L + \\frac{\\frac{N}{2} - F_c}{f_m} \\times h$ (এবং Inclusive ক্লাসকে আগে Exclusive করা!)",
        "**ধাপ 2:** Grouped Data Mode: $M_o = L + \\frac{\\Delta_1}{\\Delta_1 + \\Delta_2} \\times h$",
        "**ধাপ 3:** Partition Values: $Q_i$ (৪ ভাগ: $\\frac{iN}{4}$), $D_i$ (১০ ভাগ: $\\frac{iN}{10}$), $P_i$ (১০০ ভাগ: $\\frac{iN}{100}$)",
        "**মনে রাখার সূত্র 1:** Inclusive ক্লাস (`10-19`, `20-29`) থাকলে অবশ্যই Exclusive (`9.5-19.5`, `19.5-29.5`) বানিয়ে $L$ ও $h$ বের করতে হবে।",
        "**মনে রাখার সূত্র 2:** একক সূত্র: $L + \\frac{k - F_c}{f} \\times h$ যেখানে $k = \\frac{N}{2}$ (Median), $\\frac{iN}{4}$ ($Q_i$), $\\frac{iN}{10}$ ($D_i$), $\\frac{iN}{100}$ ($P_i$)।"
      ],
      quiz: [
        {
          q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?",
          options: [
            "Native .exe file",
            "Bytecode (.class file)",
            "Object (.obj file)",
            "Assembly file"
          ],
          answer: 1,
          explain: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।"
        },
        {
          q: "JVM-এর কোন অংশটি বারবার চলা কোডকে নেটিভ মেশিন কোডে রূপান্তর করে স্পিড বাড়ায়?",
          options: [
            "ClassLoader",
            "Bytecode Verifier",
            "JIT Compiler",
            "Garbage Collector"
          ],
          answer: 2,
          explain: "Just-In-Time (JIT) Compiler হট কোড নেটিভ মেশিন কোডে কম্পাইল করে।"
        }
      ]
    },
    {
      id: "stat_index_numbers",
      course: "stat",
      topicIds: [
        "stat_89"
      ],
      match: /index numbers/,
      tag: "Index Numbers",
      subtitle: "Laspeyres ($q_0$), Paasche ($q_1$) আর Fisher's Ideal Index ($\\sqrt{L \\times P}$) কেন 'Ideal'?",
      hook: "Laspeyres আর Paasche দুটোই থাকতে Fisher's Index-কেই কেন 'Ideal Index Number' বলা হয়?",
      roadmap: [
        "Base Year ($p_0, q_0$) বনাম Current Year ($p_1, q_1$) — দাম ও পরিমাণের পরিবর্তন মাপা",
        "Laspeyres Index (Base-year weight $q_0$): $L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100$ (Upward Bias)",
        "Paasche Index (Current-year weight $q_1$): $P = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100$ (Downward Bias)",
        "Fisher's Ideal Index: $F = \\sqrt{L \\times P}$ — একমাত্র যা **Time Reversal** ও **Factor Reversal** উভয় টেস্ট পাস করে!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "মিডের শেষ চ্যাপ্টার Index Numbers-এ Laspeyres আর Paasche-র সূত্র গুলিয়ে ফেলেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "Laspeyres আর Paasche-র মধ্যে কোনটায় $q_0$ আর কোনটায় $q_1$ বসে সবসময় ভুলে যাই! আর Fisher তো শুধু দুটোর গড় $\\frac{L+P}{2}$ করে দিলেই হতো!"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, পরীক্ষায় প্রায়ই আসে—Fisher's Index-কে কেন 'Ideal' বলা হয়? কী উত্তর লিখব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, সুপার শর্টকাট মনে রাখো: **L**aspeyres আগে আসে (বর্ণমালায় L আগে) → তাই **আগের বছরের পরিমাণ $q_0$**! **P**aasche পরে আসে → তাই **পরের/বর্তমান বছরের পরিমাণ $q_1$**! আর Fisher হলো গাণিতিক গড় নয়, **জ্যামিতিক গড় (GM)**: $F = \\sqrt{L \\times P}$!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, Fisher's Index-কে **Ideal Index** বলার ৩টা কারণ পরীক্ষায় বুলেট করে লিখবে: (১) এটি Base ও Current উভয় বছরের পরিমাণ ($q_0, q_1$) বিবেচনা করে, (২) এটি Geometric Mean ব্যবহার করায় Laspeyres-এর Upward Bias ও Paasche-র Downward Bias ব্যালেন্স করে, এবং (৩) এটিই একমাত্র ইনডেক্স যা **Time Reversal Test** ($P_{01} \\times P_{10} = 1$) এবং **Factor Reversal Test** ($P_{01} \\times Q_{01} = V_{01}$) **দুটোই পাস করে**!"
        },
        {
          speaker: "Shammi Ma'am",
          text: "এক লাইনে মনে রাখো — **Laspeyres = $q_0$, Paasche = $q_1$, Fisher = $\\sqrt{L \\times P}$ (GM); এবং Fisher-ই Ideal কারণ এটি Time Reversal ও Factor Reversal উভয় টেস্ট পাস করে!**"
        }
      ],
      recap: [
        "Laspeyres: $L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0}\\times 100$ (বেস-ইয়ার $q_0$); Paasche: $P = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1}\\times 100$ (কারেন্ট-ইয়ার $q_1$)।",
        "Fisher's Ideal Index: $F = \\sqrt{L \\times P}$ (জ্যামিতিক গড়, গাণিতিক গড় নয়)।",
        "Consistency Tests: Time Reversal ($P_{01}\\cdot P_{10} = 1$) ও Factor Reversal ($P_{01}\\cdot Q_{01} = \\frac{\\sum p_1 q_1}{\\sum p_0 q_0}$) — Fisher উভয়ই সিদ্ধ করে।"
      ],
      steps: [
        "**ধাপ 1:** Base Year ($p_0, q_0$) বনাম Current Year ($p_1, q_1$) — দাম ও পরিমাণের পরিবর্তন মাপা",
        "**ধাপ 2:** Laspeyres Index (Base-year weight $q_0$): $L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0} \\times 100$ (Upward Bias)",
        "**ধাপ 3:** Paasche Index (Current-year weight $q_1$): $P = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1} \\times 100$ (Downward Bias)",
        "**মনে রাখার সূত্র 1:** Laspeyres: $L = \\frac{\\sum p_1 q_0}{\\sum p_0 q_0}\\times 100$ (বেস-ইয়ার $q_0$); Paasche: $P = \\frac{\\sum p_1 q_1}{\\sum p_0 q_1}\\times 100$ (কারেন্ট-ইয়ার $q_1$)।",
        "**মনে রাখার সূত্র 2:** Fisher's Ideal Index: $F = \\sqrt{L \\times P}$ (জ্যামিতিক গড়, গাণিতিক গড় নয়)।"
      ],
      quiz: [
        {
          q: "Swing কম্পোনেন্টকে কেন Lightweight বলা হয়?",
          options: [
            "ফাইল সাইজ ছোট",
            "OS নেটিভ পিয়ার ছাড়াই সম্পূর্ণ Java-তে আঁকা হয়",
            "RAM নেয় না",
            "মেথড কম"
          ],
          answer: 1,
          explain: "Swing OS-এর নেটিভ উইজেটের ওপর নির্ভর করে না।"
        },
        {
          q: "একটি ক্লাসে কি একাধিক কনস্ট্রাক্টর থাকতে পারে?",
          options: [
            "না",
            "হ্যাঁ, ভিন্ন প্যারামিটারসহ (Overloading)",
            "সর্বোচ্চ ২টি",
            "শুধু abstract ক্লাসে"
          ],
          answer: 1,
          explain: "প্যারামিটার লিস্ট ভিন্ন হলে যত খুশি কনস্ট্রাক্টর ওভারলোড করা যায়।"
        }
      ]
    },
    {
      id: "stat_spearman_reg",
      course: "stat",
      topicIds: [
        "stat_111",
        "stat_112"
      ],
      match: /spearman rank|linear regression & least squares/,
      tag: "Spearman & Regression",
      subtitle: "Spearman Rank ($\\rho = 1 - \\frac{6\\sum d^2}{n(n^2-1)}$) আর Regression Slope ($b_{yx} \\cdot b_{xy} = r^2$)",
      hook: "দুটো Regression লাইন সবসময় $(\\bar{x}, \\bar{y})$ বিন্দুতে ছেদ করে কেন? আর $b_{yx} = 1.5$ ও $b_{xy} = 0.8$ কি কখনো সম্ভব?",
      roadmap: [
        "Spearman's Rank Correlation ($\\rho$): গুণগত/র‍্যাঙ্ক ডেটায় $\\rho = 1 - \\frac{6\\sum d^2}{n(n^2 - 1)}$ (Tie হলে $\\frac{m^3-m}{12}$ যোগ)",
        "Least Squares Regression লাইন: $Y$ on $X$ ($y - \\bar{y} = b_{yx}(x - \\bar{x})$) বনাম $X$ on $Y$",
        "Regression-এর ৩টি গোল্ডেন প্রপার্টি: উভয় লাইন $(\\bar{x}, \\bar{y})$ দিয়ে যায়, $b_{yx}$ ও $b_{xy}$-এর চিহ্ন এক, এবং $r = \\pm\\sqrt{b_{yx} \\cdot b_{xy}}$",
        "কেন $b_{yx} \\cdot b_{xy} \\le 1$ হতেই হবে (নইলে $|r| > 1$ অসম্ভব!)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল সাজেসনের Regression অঙ্ক করে $b_{yx} = 1.5$ আর $b_{xy} = 0.8$ বের করে খুশি হয়ে গেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "দেখো আমার অঙ্ক মিলে গেছে: $b_{yx} = 1.5$ আর $b_{xy} = 0.8$! আর $Y$ on $X$ আর $X$ on $Y$ তো একই রেখা, খালি $x$ আর $y$ এপাশ-ওপাশ করলেই হলো!"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, Spearman Rank Correlation-এ যদি দুজন স্টুডেন্টের নম্বর সমান হয়ে যায় (Tie), তখন র‍্যাঙ্ক কীভাবে দেব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, সমান নম্বর হলে তাদের প্রাপ্য পজিশনগুলোর **গড় র‍্যাঙ্ক** দেবে (যেমন ৩ ও ৪ নম্বরে টাই হলে দুজনকেই $3.5$), আর সূত্রে $\\sum d^2$-এর সাথে প্রতিটি টাইয়ের জন্য $\\frac{m^3 - m}{12}$ যোগ করবে!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, তোমার অঙ্কে ১০০% ভুল আছে! কারণ **$r^2 = b_{yx} \\cdot b_{xy}$**—তোমার মান গুণ করলে আসে $1.5 \\times 0.8 = 1.2 > 1$, যা অসম্ভব (কারণ $-1 \\le r \\le 1$)! অর্থাৎ দুটো রিগ্রেশন কো-এফিশিয়েন্ট একসাথে ১-এর বড় হতে পারে না, এবং দুটোর **চিহ্ন সবসময় একই** হতে হয়! আর $Y$ on $X$ ও $X$ on $Y$ শুধু $r = \\pm 1$ হলেই এক রেখা হয়—নইলে দুটো আলাদা রেখা যারা ঠিক **$(\\bar{x}, \\bar{y})$** বিন্দুতে ছেদ করে!"
        },
        {
          speaker: "Shammi Ma'am",
          text: "এক লাইনে মনে রাখো — **দুটি Regression লাইন সবসময় $(\\bar{x}, \\bar{y})$-এ ছেদ করে, $r = \\pm\\sqrt{b_{yx}\\cdot b_{xy}}$ (চিহ্ন $b$-এর মতো), $b_{yx}\\cdot b_{xy} \\le 1$, আর Spearman-এ $\\rho = 1 - \\frac{6\\sum d^2}{n(n^2-1)}$!**"
        }
      ],
      recap: [
        "Spearman Rank: $\\rho = 1 - \\frac{6\\sum d^2}{n(n^2-1)}$; টাই থাকলে $\\sum d^2$-এ $\\sum \\frac{m^3-m}{12}$ যোগ হয়।",
        "Regression প্রপার্টি: (১) দুই লাইন $(\\bar{x}, \\bar{y})$-এ ছেদ করে, (২) $b_{yx}, b_{xy}, r$ একই চিহ্নের, (৩) $b_{yx}\\cdot b_{xy} = r^2 \\le 1$।",
        "$r = 0$ হলে দুই Regression লাইন পরস্পর লম্ব ($90^\\circ$); $|r| = 1$ হলে তারা মিলে একটি রেখা হয়ে যায়।"
      ],
      steps: [
        "**ধাপ 1:** Spearman's Rank Correlation ($\\rho$): গুণগত/র‍্যাঙ্ক ডেটায় $\\rho = 1 - \\frac{6\\sum d^2}{n(n^2 - 1)}$ (Tie হলে $\\frac{m^3-m}{12}$ যোগ)",
        "**ধাপ 2:** Least Squares Regression লাইন: $Y$ on $X$ ($y - \\bar{y} = b_{yx}(x - \\bar{x})$) বনাম $X$ on $Y$",
        "**ধাপ 3:** Regression-এর ৩টি গোল্ডেন প্রপার্টি: উভয় লাইন $(\\bar{x}, \\bar{y})$ দিয়ে যায়, $b_{yx}$ ও $b_{xy}$-এর চিহ্ন এক, এবং $r = \\pm\\sqrt{b_{yx} \\cdot b_{xy}}$",
        "**মনে রাখার সূত্র 1:** Spearman Rank: $\\rho = 1 - \\frac{6\\sum d^2}{n(n^2-1)}$; টাই থাকলে $\\sum d^2$-এ $\\sum \\frac{m^3-m}{12}$ যোগ হয়।",
        "**মনে রাখার সূত্র 2:** Regression প্রপার্টি: (১) দুই লাইন $(\\bar{x}, \\bar{y})$-এ ছেদ করে, (২) $b_{yx}, b_{xy}, r$ একই চিহ্নের, (৩) $b_{yx}\\cdot b_{xy} = r^2 \\le 1$।"
      ],
      quiz: [
        {
          q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?",
          options: [
            "Native .exe file",
            "Bytecode (.class file)",
            "Object (.obj file)",
            "Assembly file"
          ],
          answer: 1,
          explain: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।"
        },
        {
          q: "টেক্সট ফাইল দ্রুত লাইন-বাই-লাইন পড়ার জন্য সেরা ক্লাস কোনটি?",
          options: [
            "FileInputStream",
            "BufferedReader",
            "ObjectOutputStream",
            "DataInputStream"
          ],
          answer: 1,
          explain: "BufferedReader বাফারিং করে এবং readLine() মেথড দেয়।"
        }
      ]
    },
    {
      id: "stat_random_var_exp",
      course: "stat",
      topicIds: [
        "stat_101"
      ],
      match: /random variables & expectation/,
      tag: "Random Variables & E(X)",
      subtitle: "PMF বনাম PDF, Mathematical Expectation $E(X)$ আর $\\text{Var}(aX + b) = a^2\\text{Var}(X)$",
      hook: "Continuous Random Variable-এ কোনো নির্দিষ্ট একটি বিন্দুতে $P(X = 5)$ সবসময় শূন্য হয় কেন?",
      roadmap: [
        "Discrete (PMF: $\\sum p(x) = 1$) বনাম Continuous (PDF: $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$)",
        "কেন Continuous ভেরিয়েবলে $P(X = c) = 0$ এবং $P(a \\le X \\le b) = P(a < X < b)$",
        "Expectation $E(X) = \\sum x\\,p(x)$ ও শর্টকাট Variance: $\\text{Var}(X) = E(X^2) - [E(X)]^2$",
        "লিনিয়ার প্রপার্টি: $E(aX + b) = aE(X) + b$, কিন্তু $\\text{Var}(aX + b) = a^2\\text{Var}(X)$!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনালের Random Variable শিট সলভ করতে গিয়ে $\\text{Var}(3X + 5)$ বের করতে গিয়ে ভুল করে বসেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "$\\text{Var}(X) = 4$ দেওয়া আছে—তাহলে $\\text{Var}(3X + 5) = 3(4) + 5 = 17$ হবে! আর $E(X^2)$ মানে তো $[E(X)]^2$-ই!"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, Continuous PDF-এ $P(X = 2)$ সবসময় $0$ হয় কেন? ২ মানটা কি কখনো আসতে পারে না?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, Continuous ভেরিয়েবলে সম্ভাবনা হলো কার্ভের নিচের **ক্ষেত্রফল** ($\\int_a^b f(x)\\,dx$)। একটি একক বিন্দু $x = 2$-এর কোনো প্রস্থ নেই, তাই $\\int_2^2 f(x)\\,dx = 0$! এখানে সবসময় একটি রেঞ্জের ($a < X < b$) সম্ভাবনা মাপা হয়।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, দুটো মারাত্মক ভুল ধরে নাও: (১) **Variance কখনো ধ্রুবক যোগে বদলায় না**, আর গুণ করলে **বর্গ ($a^2$)** হয়ে বের হয়! অর্থাৎ $\\text{Var}(3X + 5) = 3^2 \\cdot \\text{Var}(X) + 0 = 9 \\times 4 = 36$! (২) $E(X^2)$ আর $[E(X)]^2$ এক না—এই দুটোর পার্থক্যই হলো Variance: **$\\text{Var}(X) = E(X^2) - [E(X)]^2$**! যেহেতু Variance $\\ge 0$, তাই সবসময় $E(X^2) \\ge [E(X)]^2$।"
        },
        {
          speaker: "Shammi Ma'am",
          text: "এক লাইনে মনে রাখো — **Continuous-এ $P(X=c)=0$, $\\text{Var}(X) = E(X^2) - [E(X)]^2$, আর $\\text{Var}(aX + b) = a^2\\text{Var}(X)$ ($+b$ গায়েব হয়ে যায়)!**"
        }
      ],
      recap: [
        "Discrete PMF: $p(x) \\ge 0, \\sum p(x) = 1$; Continuous PDF: $f(x) \\ge 0, \\int f(x)\\,dx = 1$, এবং $P(X = c) = 0$।",
        "$E(aX + b) = aE(X) + b$; $\\text{Var}(X) = E(X^2) - [E(X)]^2$; $\\text{Var}(aX + b) = a^2\\text{Var}(X)$।",
        "স্বাধীন (Independent) হলে $E(XY) = E(X)E(Y)$ এবং $\\text{Var}(X \\pm Y) = \\text{Var}(X) + \\text{Var}(Y)$ (বিয়োগেও প্লাস!)।"
      ],
      steps: [
        "**ধাপ 1:** Discrete (PMF: $\\sum p(x) = 1$) বনাম Continuous (PDF: $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$)",
        "**ধাপ 2:** কেন Continuous ভেরিয়েবলে $P(X = c) = 0$ এবং $P(a \\le X \\le b) = P(a < X < b)$",
        "**ধাপ 3:** Expectation $E(X) = \\sum x\\,p(x)$ ও শর্টকাট Variance: $\\text{Var}(X) = E(X^2) - [E(X)]^2$",
        "**মনে রাখার সূত্র 1:** Discrete PMF: $p(x) \\ge 0, \\sum p(x) = 1$; Continuous PDF: $f(x) \\ge 0, \\int f(x)\\,dx = 1$, এবং $P(X = c) = 0$।",
        "**মনে রাখার সূত্র 2:** $E(aX + b) = aE(X) + b$; $\\text{Var}(X) = E(X^2) - [E(X)]^2$; $\\text{Var}(aX + b) = a^2\\text{Var}(X)$।"
      ],
      quiz: [
        {
          q: "একটি ক্লাসের int instance variable-এর ডিফল্ট ভ্যালু কত?",
          options: [
            "null",
            "1",
            "0",
            "Garbage value"
          ],
          answer: 2,
          explain: "Heap অবজেক্টের int ফিল্ডের ডিফল্ট ভ্যালু 0।"
        },
        {
          q: "কোনো ক্লাস একটি abstract মেথড ধারণ করলে ক্লাসটিকে কী করতে হবে?",
          options: [
            "final",
            "static",
            "abstract",
            "private"
          ],
          answer: 2,
          explain: "একটিও abstract মেথড থাকলে পুরো ক্লাসটি abstract হতে হবে।"
        }
      ]
    },
    {
      id: "stat_sampling_hyp",
      course: "stat",
      topicIds: [
        "stat_104"
      ],
      match: /sampling & hypothesis testing/,
      tag: "Hypothesis Testing",
      subtitle: "Null ($H_0$) বনাম Alternative ($H_1$), Type I ($\\alpha$) vs Type II ($\\beta$) Error আর $z$-test vs $t$-test",
      hook: "নিরপরাধ আসামিকে জেল দেওয়া Type I Error নাকি Type II Error? আর $p\\text{-value} < \\alpha$ হলে $H_0$ রাখব নাকি বাদ দেব?",
      roadmap: [
        "Central Limit Theorem (CLT): $n \\ge 30$ হলে $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$, Standard Error $SE = \\sigma/\\sqrt{n}$",
        "Null Hypothesis ($H_0$: কোনো পার্থক্য নেই, `=`) বনাম Alternative ($H_1$: `<`, `>`, বা `≠`)",
        "Type I Error ($\\alpha$: সত্য $H_0$ রিজেক্ট) বনাম Type II Error ($\\beta$: মিথ্যা $H_0$ অ্যাকসেপ্ট)",
        "কখন $z$-test ($n \\ge 30$ বা $\\sigma$ জানা) বনাম $t$-test ($n < 30$ ও $\\sigma$ অজানা) এবং $p$-value সিদ্ধান্ত"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল পরীক্ষার আগে Hypothesis Testing-এর Type I আর Type II Error নিয়ে আদালত-আদালত উদাহরণ টানছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "যখন $p\\text{-value} < \\alpha$ ($0.05$) হয়, তখন তো $H_0$ অ্যাকসেপ্ট করতে হয়! আর স্যাম্পল সাইজ $n = 15$ আর $\\sigma$ অজানা থাকলেও $z$-test দিলেই তো উত্তর মিলবে!"
        },
        {
          speaker: "Rashed",
          text: "Type I Error ($\\alpha$) আর Type II Error ($\\beta$)-এর মধ্যে কোনটা বেশি বিপজ্জনক আর সহজে মনে রাখব কীভাবে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, আদালতের উদাহরণ ধরো—$H_0$: আসামি নিরপরাধ। **Type I Error ($\\alpha$ — False Positive):** নিরপরাধ মানুষকে দোষী বানিয়ে সাজা দেওয়া (*সত্য $H_0$ রিজেক্ট*)! **Type II Error ($\\beta$ — False Negative):** দোষী মানুষকে খালাস দেওয়া (*মিথ্যা $H_0$ রিজেক্ট না করা*)! তাই Type I সাধারণত বেশি মারাত্মক।"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, ২টা গোল্ডেন ছড়া মনে রাখো: (১) **\"If $p$ is low, $H_0$ must go!\"** — অর্থাৎ **$p\\text{-value} < \\alpha$ হলে $H_0$ রিজেক্ট** (আর $p \\ge \\alpha$ হলে Fail to reject $H_0$)। (২) **$z$-test** চলে যখন পপুলেশন $\\sigma$ জানা থাকে অথবা বড় স্যাম্পল ($n \\ge 30$); কিন্তু **$n < 30$ এবং $\\sigma$ অজানা** হলে অবশ্যই **$t$-test** ($df = n - 1$) ব্যবহার করতে হবে!"
        },
        {
          speaker: "Shammi Ma'am",
          text: "এক লাইনে মনে রাখো — **Type I ($\\alpha$) = সত্য $H_0$ বাতিল, Type II ($\\beta$) = মিথ্যা $H_0$ মেনে নেওয়া; $p < \\alpha$ মানেই Reject $H_0$; আর ছোট স্যাম্পল ($n<30$) + অজানা $\\sigma$ মানেই $t$-test!**"
        }
      ],
      recap: [
        "Standard Error of Mean: $SE = \\frac{\\sigma}{\\sqrt{n}}$; $n$ চারগুণ করলে Standard Error অর্ধেক হয়।",
        "Type I Error ($\\alpha$) = Reject true $H_0$; Type II Error ($\\beta$) = Fail to reject false $H_0$; Power of Test = $1 - \\beta$।",
        "সিদ্ধান্ত: $|z_{\\text{cal}}| > z_{\\text{tab}}$ বা $p < \\alpha \\Rightarrow$ Reject $H_0$। $n < 30$ ও $\\sigma$ অজানা হলে $t$-test ($df = n-1$)।"
      ],
      steps: [
        "**ধাপ 1:** Central Limit Theorem (CLT): $n \\ge 30$ হলে $\\bar{X} \\sim N(\\mu, \\sigma^2/n)$, Standard Error $SE = \\sigma/\\sqrt{n}$",
        "**ধাপ 2:** Null Hypothesis ($H_0$: কোনো পার্থক্য নেই, `=`) বনাম Alternative ($H_1$: `<`, `>`, বা `≠`)",
        "**ধাপ 3:** Type I Error ($\\alpha$: সত্য $H_0$ রিজেক্ট) বনাম Type II Error ($\\beta$: মিথ্যা $H_0$ অ্যাকসেপ্ট)",
        "**মনে রাখার সূত্র 1:** Standard Error of Mean: $SE = \\frac{\\sigma}{\\sqrt{n}}$; $n$ চারগুণ করলে Standard Error অর্ধেক হয়।",
        "**মনে রাখার সূত্র 2:** Type I Error ($\\alpha$) = Reject true $H_0$; Type II Error ($\\beta$) = Fail to reject false $H_0$; Power of Test = $1 - \\beta$।"
      ],
      quiz: [
        {
          q: "থিওরিটিক্যাল মান 10V এবং মেজার্ড মান 9.5V হলে % Error কত?",
          options: [
            "0.5%",
            "5%",
            "10%",
            "9.5%"
          ],
          answer: 1,
          explain: "|10 − 9.5| / 10 × 100% = 5%।"
        },
        {
          q: "কোনো কলামের মান NULL কি না তা চেক করার সঠিক SQL কোনটি?",
          options: [
            "WHERE col = NULL",
            "WHERE col == NULL",
            "WHERE col IS NULL",
            "WHERE col NULL"
          ],
          answer: 2,
          explain: "SQL-এ NULL চেক করতে সর্বদা IS NULL বা IS NOT NULL লিখতে হয়।"
        }
      ]
    },
    {
      id: "cad_ieee754",
      course: "cad",
      topicIds: [
        "cad_40"
      ],
      match: /floating-point|ieee-754/,
      tag: "IEEE-754 Floating Point",
      subtitle: "Single Precision (1-8-23), Biased Exponent (+127), Hidden 1 আর `0.1 + 0.2 != 0.3` রহস্য",
      hook: "IEEE-754 ৩২-বিট ফরম্যাটে এক্সপোনেন্ট সরাসরি না লিখে `+127` যোগ (Bias) করা হয় কেন?",
      roadmap: [
        "IEEE-754 Single Precision (32-bit): 1-bit Sign, 8-bit Biased Exponent (+127), 23-bit Fraction/Mantissa",
        "Double Precision (64-bit): 1-bit Sign, 11-bit Biased Exponent (+1023), 52-bit Fraction",
        "Normalized ফর্ম $1.\\text{xxxxx} \\times 2^e$ — কেন শুরুর `1.` (Implicit/Hidden Bit) স্টোর করতে হয় না",
        "স্পেশাল কেস: Exponent `00000000` (Zero/Subnormal) এবং `11111111` (Infinity ও NaN)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "CSE-3121-এ `-13.25`-কে ৩২-বিট IEEE-754 বাইনারিতে কনভার্ট করতে গিয়ে ১ বিট ভুল করে বসেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "`-13.25` মানে `-1101.01` = `-1.10101 × 2^3`। আমি এক্সপোনেন্টের ঘরে সরাসরি `3` (`00000011`) আর ম্যান্টিসায় `110101...` বসিয়ে দিলাম—হয়ে গেল না?"
        },
        {
          speaker: "Rashed",
          text: "আচ্ছা, $0.1 + 0.2$ কম্পিউটারে একদম ঠিকঠাক $0.3$ না হয়ে `0.30000000000000004` দেখায় কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, কারণ ডেসিমেলে $1/3 = 0.333...$ যেমন শেষ হয় না, তেমনি বাইনারিতে $0.1$ হলো অসীম পুনরাবৃত্ত ভগ্নাংশ (`0.0001100110011...`)—২৩ বা ৫২ বিটে কেটে ফেললে সূক্ষ্ম রাউন্ডিং এরর থেকে যায়!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, তুমি ২টা ক্ল্যাসিক ভুল করেছ: (১) IEEE-754 Single Precision-এ এক্সপোনেন্টে সবসময় **Bias `+127`** যোগ করতে হয়—তাই $E = 3 + 127 = 130$ (`10000010`)! (Bias দেওয়ার কারণ হলো নেগেটিভ এক্সপোনেন্টও পজিটিভ হিসেবে দ্রুত তুলনা করা যায়)। (২) Normalized ফর্ম `1.10101`-এর দশমিকের আগের **`1.` হলো Hidden/Implicit Bit**—ওটা ম্যান্টিসায় লেখা হয় না! তাই ম্যান্টিসা হবে শুধু দশমিকের পরের অংশ `10101000...` (মোট ২৩ বিট), আর Sign Bit = `1` (নেগেটিভ)!"
        },
        {
          speaker: "Bipul Sir",
          text: "এক লাইনে মনে রাখো — **IEEE-754 (32-bit) = 1 Sign + 8 Exponent ($e + 127$) + 23 Fraction (দশমিকের আগের Hidden `1` বাদ দিয়ে); আর Double-এ 1-11-52 (Bias `+1023`)!**"
        }
      ],
      recap: [
        "Single Precision (32-bit): Sign (1) + Exponent (8, Bias 127) + Mantissa (23); Double Precision (64-bit): 1 + 11 (Bias 1023) + 52।",
        "Normalized সংখ্যা $(-1)^S \\times (1.F)_2 \\times 2^{E - 127}$; শুরুর `1.` স্টোর না করে ১ বিট অতিরিক্ত সূক্ষ্মতা পাওয়া যায়।",
        "Exponent সব `1` (`255`) + Mantissa `0` = $\\pm\\infty$; Exponent সব `1` + Mantissa $\\ne 0$ = `NaN`।"
      ],
      steps: [
        "**ধাপ 1:** IEEE-754 Single Precision (32-bit): 1-bit Sign, 8-bit Biased Exponent (+127), 23-bit Fraction/Mantissa",
        "**ধাপ 2:** Double Precision (64-bit): 1-bit Sign, 11-bit Biased Exponent (+1023), 52-bit Fraction",
        "**ধাপ 3:** Normalized ফর্ম $1.\\text{xxxxx} \\times 2^e$ — কেন শুরুর `1.` (Implicit/Hidden Bit) স্টোর করতে হয় না",
        "**মনে রাখার সূত্র 1:** Single Precision (32-bit): Sign (1) + Exponent (8, Bias 127) + Mantissa (23); Double Precision (64-bit): 1 + 11 (Bias 1023) + 52।",
        "**মনে রাখার সূত্র 2:** Normalized সংখ্যা $(-1)^S \\times (1.F)_2 \\times 2^{E - 127}$; শুরুর `1.` স্টোর না করে ১ বিট অতিরিক্ত সূক্ষ্মতা পাওয়া যায়।"
      ],
      quiz: [
        {
          q: "static মেথড থেকে সরাসরি কোনটি অ্যাক্সেস করা যায়?",
          options: [
            "Non-static field",
            "this keyword",
            "অন্য static field ও static method",
            "super keyword"
          ],
          answer: 2,
          explain: "static কনটেক্সট থেকে সরাসরি শুধু static মেম্বারই অ্যাক্সেস করা যায়।"
        },
        {
          q: "Java 8 থেকে Interface-এ কোন ধরনের বডিসহ মেথড যোগ করা যায়?",
          options: [
            "default ও static",
            "abstract ও final",
            "protected",
            "constructor"
          ],
          answer: 0,
          explain: "Java 8-এ default এবং static মেথড বডিসহ সাপোর্ট যুক্ত হয়েছে।"
        }
      ]
    },
    {
      id: "cad_vm_paging",
      course: "cad",
      topicIds: [
        "cad_46"
      ],
      match: /virtual memory & page replacement/,
      tag: "Virtual Memory & Paging",
      subtitle: "Page Table, TLB, Page Fault, FIFO বনাম LRU বনাম Optimal আর Belady's Anomaly",
      hook: "RAM-এ ফ্রেম সংখ্যা বাড়ালে তো Page Fault কমার কথা—কিন্তু FIFO অ্যালগরিদমে উল্টো বেড়ে যায় কেন?",
      roadmap: [
        "Virtual Address = Page Number ($p$) + Page Offset ($d$); Offset কখনো বদলায় না!",
        "TLB (Translation Lookaside Buffer) — Page Table-এর সুপার-ফাস্ট হার্ডওয়্যার ক্যাশ",
        "Page Replacement: FIFO, Optimal (তাত্ত্বিক সেরা) এবং LRU (বাস্তবে সেরা — Temporal Locality)",
        "Belady's Anomaly (FIFO-তে ফ্রেম বাড়ালেও Page Fault বাড়তে পারে; LRU ও Optimal-এ কখনো না)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল সিলেবাসের Page Replacement অঙ্ক করতে গিয়ে ৩ ফ্রেমের বদলে ৪ ফ্রেম দিয়ে অবাক হয়ে গেছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "ভাই, `1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5` স্ট্রিংয়ে FIFO চালালাম—৩টা ফ্রেমে Page Fault হলো ৯টা, কিন্তু ফ্রেম বাড়িয়ে ৪টা করতেই Fault বেড়ে ১০টা হয়ে গেল! আমার হিসাবে নিশ্চয়ই ভুল হয়েছে!"
        },
        {
          speaker: "Rashed",
          text: "আর Virtual Address থেকে Physical Address বানাতে প্রতিবার RAM-এর Page Table পড়লে তো মেমোরি অ্যাক্সেস দ্বিগুণ স্লো হয়ে যাবে—CPU এটা কীভাবে ফাস্ট করে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Rashed, সেজন্যই MMU-এর ভেতর থাকে **TLB (Translation Lookaside Buffer)**—সাম্প্রতিক Page-to-Frame ম্যাপিংগুলো এখানে থাকে বলে ৯৮%+ সময় ১ সাইকেলেই ট্রান্সলেশন হয়ে যায়!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat, তোমার হিসাব একদমই ভুল হয়নি—তুমি নিজের হাতে **Belady's Anomaly** প্রমাণ করে ফেলেছ! FIFO শুধু কোন পেজ আগে ঢুকেছে তা দেখে, কত ঘন ঘন ব্যবহার হচ্ছে তা দেখে না—তাই ফ্রেম বাড়ালে মাঝে মাঝে Page Fault উল্টো বেড়ে যায়! কিন্তু **LRU (Least Recently Used)** এবং **Optimal** হলো Stack Algorithm—এগুলোতে ফ্রেম বাড়ালে Page Fault কখনোই বাড়ে না! আর মনে রাখবে: পেজ সাইজ $4\\,\\text{KB} = 2^{12}$ হলে শেষের **১২ বিট (Offset)** ভার্চুয়াল ও ফিজিক্যাল দুটো অ্যাড্রেসেই হুবহু এক থাকে।"
        },
        {
          speaker: "Bipul Sir",
          text: "এক লাইনে মনে রাখো — **TLB ফাস্ট করে Address Translation, Page Offset কখনো বদলায় না, আর Belady's Anomaly শুধু FIFO-তে হয়—LRU ও Optimal-এ কখনো না!**"
        }
      ],
      recap: [
        "Page Offset বিট = $\\log_2(\\text{Page Size})$; ভার্চুয়াল থেকে ফিজিক্যাল ট্রান্সলেশনে শুধু Page Number বদলে Frame Number হয়, Offset অপরিবর্তিত।",
        "Effective Access Time (TLB সহ): $EAT = h(t_{\\text{TLB}} + t_m) + (1 - h)(t_{\\text{TLB}} + 2t_m)$।",
        "Belady's Anomaly: FIFO-তে ফ্রেম বাড়ালে Page Fault বাড়তে পারে; Stack Algorithm হওয়ায় LRU ও Optimal এ থেকে মুক্ত।"
      ],
      steps: [
        "**ধাপ 1:** Virtual Address = Page Number ($p$) + Page Offset ($d$); Offset কখনো বদলায় না!",
        "**ধাপ 2:** TLB (Translation Lookaside Buffer) — Page Table-এর সুপার-ফাস্ট হার্ডওয়্যার ক্যাশ",
        "**ধাপ 3:** Page Replacement: FIFO, Optimal (তাত্ত্বিক সেরা) এবং LRU (বাস্তবে সেরা — Temporal Locality)",
        "**মনে রাখার সূত্র 1:** Page Offset বিট = $\\log_2(\\text{Page Size})$; ভার্চুয়াল থেকে ফিজিক্যাল ট্রান্সলেশনে শুধু Page Number বদলে Frame Number হয়, Offset অপরিবর্তিত।",
        "**মনে রাখার সূত্র 2:** Effective Access Time (TLB সহ): $EAT = h(t_{\\text{TLB}} + t_m) + (1 - h)(t_{\\text{TLB}} + 2t_m)$।"
      ],
      quiz: [
        {
          q: "মেথড কল ফ্রেম ও লোকাল ভ্যারিয়েবল কোথায় থাকে?",
          options: [
            "Heap",
            "Stack",
            "Method Area",
            "Disk"
          ],
          answer: 1,
          explain: "প্রতিটি থ্রেডের Stack-এ মেথড কল ফ্রেম ও লোকাল ভ্যারিয়েবল স্টোর হয়।"
        },
        {
          q: "new কিওয়ার্ড দিয়ে তৈরি অবজেক্ট কোথায় স্টোর হয়?",
          options: [
            "Stack",
            "Heap",
            "PC Register",
            "CPU Cache"
          ],
          answer: 1,
          explain: "সব Java অবজেক্ট রানটাইমে Heap মেমোরিতে তৈরি হয়।"
        }
      ]
    },
    {
      id: "cad_vector_multi",
      course: "cad",
      topicIds: [
        "cad_49"
      ],
      match: /vector & multiprocessor/,
      tag: "Flynn, Vector & MESI",
      subtitle: "Flynn's Taxonomy (SISD/SIMD/MISD/MIMD), Vector Processing (GPU) ও Cache Coherence (MESI)",
      hook: "মাল্টিকোর CPU-তে Core-1 তার নিজস্ব ক্যাশে `x = 10` আপডেট করলে Core-2 পুরনো `x = 5` পড়ে ভুল উত্তর পায় না কেন?",
      roadmap: [
        "Flynn's Taxonomy: SISD (সাধারণ সিঙ্গেল CPU), SIMD (Vector/GPU), MISD (তাত্ত্বিক/Fault-Tolerant), MIMD (মাল্টিকোর)",
        "Vector Processor: একটি ইনস্ট্রাকশনে পুরো অ্যারের ওপর প্যারালাল অপারেশন + Memory Interleaving",
        "Shared-Memory Multiprocessor: UMA (SMP) বনাম NUMA আর্কিটেকচার",
        "Cache Coherence সমস্যা ও Snooping Protocol (**MESI**: Modified, Exclusive, Shared, Invalid)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনালের শেষ চ্যাপ্টারে GPU (SIMD) আর মাল্টিকোর CPU (MIMD)-এর পার্থক্য নিয়ে আলোচনা চলছে।"
        },
        {
          speaker: "Shahadat",
          text: "মাল্টিকোর ল্যাপটপ মানেই তো SIMD—কারণ অনেকগুলো কোর একসাথে চলছে! আর প্রতিটা কোরের নিজস্ব L1 ক্যাশ থাকলে তো ডেটা মিলবে না!"
        },
        {
          speaker: "Rashed",
          text: "তাহলে AI বা গ্রাফিক্সের কাজ CPU-র চেয়ে GPU-তে এত দ্রুত হয় কেন? GPU কোন ক্যাটাগরিতে পড়ে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, মাল্টিকোর CPU হলো **MIMD** (Multiple Instruction, Multiple Data)—প্রতিটি কোর আলাদা আলাদা প্রোগ্রাম বা থ্রেড চালাতে পারে! আর Rashed, **GPU ও Vector Processor** হলো **SIMD** (Single Instruction, Multiple Data)—একই ইনস্ট্রাকশন একসাথে হাজার হাজার পিক্সেল বা ম্যাট্রিক্স এলিমেন্টের ওপর চালায় বলেই AI ও গেমিং এত ফাস্ট!"
        },
        {
          speaker: "Hussain",
          text: "আর Shahadat-এর দ্বিতীয় প্রশ্নটাই হলো **Cache Coherence Problem**! প্রতিটি কোরের নিজস্ব L1 ক্যাশ থাকলেও হার্ডওয়্যার **Bus Snooping (MESI Protocol)** দিয়ে সব ক্যাশ সিঙ্ক রাখে: যখন Core-1 কোনো ব্লক বদলে **Modified (M)** করে, তখন বাসে সিগন্যাল পাঠিয়ে বাকি সব কোরের ওই কপিকে **Invalid (I)** করে দেয়—ফলে Core-2 কখনোই পুরনো (stale) ডেটা পড়ে না!"
        },
        {
          speaker: "Bipul Sir",
          text: "এক লাইনে মনে রাখো — **GPU/Vector = SIMD, Multicore CPU = MIMD, UMA-তে সবার মেমোরি ল্যাটেন্সি সমান, আর Cache Coherence ঠিক রাখে MESI (Modified, Exclusive, Shared, Invalid) প্রোটোকল!**"
        }
      ],
      recap: [
        "Flynn's Taxonomy: SISD (ইউনিপ্রসেসর), SIMD (Vector/GPU/Array), MISD (বিরল/Redundant), MIMD (মাল্টিকোর ও ক্লাস্টার)।",
        "UMA (Uniform Memory Access)-এ সব প্রসেসরের মেমোরি অ্যাক্সেস সময় সমান; NUMA-তে লোকাল মেমোরি দ্রুত, রিমোট মেমোরি ধীর।",
        "MESI প্রোটোকল (Modified, Exclusive, Shared, Invalid) মাল্টিকোর প্রসেসরে Cache Coherence নিশ্চিত করে।"
      ],
      steps: [
        "**ধাপ 1:** Flynn's Taxonomy: SISD (সাধারণ সিঙ্গেল CPU), SIMD (Vector/GPU), MISD (তাত্ত্বিক/Fault-Tolerant), MIMD (মাল্টিকোর)",
        "**ধাপ 2:** Vector Processor: একটি ইনস্ট্রাকশনে পুরো অ্যারের ওপর প্যারালাল অপারেশন + Memory Interleaving",
        "**ধাপ 3:** Shared-Memory Multiprocessor: UMA (SMP) বনাম NUMA আর্কিটেকচার",
        "**মনে রাখার সূত্র 1:** Flynn's Taxonomy: SISD (ইউনিপ্রসেসর), SIMD (Vector/GPU/Array), MISD (বিরল/Redundant), MIMD (মাল্টিকোর ও ক্লাস্টার)।",
        "**মনে রাখার সূত্র 2:** UMA (Uniform Memory Access)-এ সব প্রসেসরের মেমোরি অ্যাক্সেস সময় সমান; NUMA-তে লোকাল মেমোরি দ্রুত, রিমোট মেমোরি ধীর।"
      ],
      quiz: [
        {
          q: "ভুল Downcasting করলে রানটাইমে কী হয়?",
          options: [
            "NullPointerException",
            "ClassCastException",
            "Compile Error",
            "ArithmeticException"
          ],
          answer: 1,
          explain: "ভুল টাইপে কাস্ট করলে ClassCastException থ্রো হয়।"
        },
        {
          q: "Local variable initialize না করে প্রিন্ট করলে কী হয়?",
          options: [
            "0 প্রিন্ট হয়",
            "null প্রিন্ট হয়",
            "Compile-time Error",
            "Runtime Exception"
          ],
          answer: 2,
          explain: "Local variable কোনো ডিফল্ট ভ্যালু পায় না, তাই কম্পাইল এরর দেয়।"
        }
      ]
    },
    {
      id: "oop_nested_inner",
      course: "oop",
      topicIds: [
        "oop_3"
      ],
      match: /nested & inner classes/,
      tag: "Nested & Inner Classes",
      subtitle: "Static Nested বনাম Non-Static Inner Class, Local Class আর Anonymous Inner Class",
      hook: "একটা ক্লাসের ভেতর আরেকটা ক্লাস লেখার দরকার কী? আর `Outer.Nested` বানাতে কখন `outer.new` লাগে?",
      roadmap: [
        "৪ ধরনের Nested Class: Static Nested, Member Inner, Local Inner ও Anonymous Inner",
        "Static Nested Class বনাম Member Inner Class-এর অবজেক্ট তৈরির সিনট্যাক্স পার্থক্য",
        "Member Inner Class কীভাবে `Outer`-এর `private` ফিল্ডও সরাসরি অ্যাক্সেস করতে পারে",
        "Local ও Anonymous ক্লাসে ব্যবহৃত লোকাল ভেরিয়েবল কেন `final` বা `effectively final` হতে হয়"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-১০ ও লেকচার-১১-এর Nested Class কোড ট্রেসিং করতে গিয়ে `new Outer.Inner()` লিখে কম্পাইল এরর খেয়েছে Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `Outer.Inner obj = new Outer.Inner();` লিখলাম—এরর দিচ্ছে! অথচ `static class Helper` দিলে ওটা ঠিকই কাজ করছে! দুটোর মধ্যে তফাত কী?"
        },
        {
          speaker: "Rashed",
          text: "মেথডের ভেতরের Local বা Anonymous Inner Class থেকে বাইরের লোকাল ভেরিয়েবল `count++` করতে গেলে কম্পাইলার মানা করে কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, **Static Nested Class** বাইরের অবজেক্ট ছাড়াই বাঁচে—তাই `new Outer.Helper()` বৈধ। কিন্তু **Non-Static (Member) Inner Class** সবসময় একটি বাইরের `Outer` অবজেক্টের সাথে বাঁধা থাকে—তাই আগে `Outer out = new Outer();` বানিয়ে তারপর **`out.new Inner()`** লিখতে হয় (আর এর বিনিময়ে সে `Outer`-এর সব `private` মেম্বার সরাসরি অ্যাক্সেস করতে পারে)!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, মেথডের লোকাল ভেরিয়েবল থাকে **Stack**-এ, মেথড শেষ হলেই মুছে যায়; কিন্তু Anonymous/Local ক্লাসের অবজেক্ট **Heap**-এ পরেও বেঁচে থাকতে পারে! তাই Java ওই ভেরিয়েবলের একটা কপি ক্যাপচার করে রাখে—আর কপি যাতে আসল ভেরিয়েবলের সাথে অমিল না হয়, সেজন্য লোকাল ভেরিয়েবলকে অবশ্যই **`final` বা `effectively final`** (মান বদলানো যাবে না) হতে হয়!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **Static Nested-এ `new Outer.Nested()` (বাইরের অবজেক্ট লাগে না), Member Inner-এ `outer.new Inner()` (`private` অ্যাক্সেস পায়), আর Local/Anonymous-এ লোকাল ভেরিয়েবল `effectively final`!**"
        }
      ],
      recap: [
        "Static Nested Class: বাইরের অবজেক্ট ছাড়া তৈরি হয় (`new Outer.Nested()`), শুধু `Outer`-এর `static` মেম্বার অ্যাক্সেস করে।",
        "Member Inner Class: `outer.new Inner()` দিয়ে তৈরি হয় এবং `Outer`-এর `private` ফিল্ডসহ সবকিছু অ্যাক্সেস করতে পারে।",
        "Local ও Anonymous Inner Class যেসব লোকাল ভেরিয়েবল ব্যবহার করে, সেগুলো অবশ্যই `final` বা `effectively final` হতে হয়।"
      ],
      steps: [
        "**ধাপ 1:** ৪ ধরনের Nested Class: Static Nested, Member Inner, Local Inner ও Anonymous Inner",
        "**ধাপ 2:** Static Nested Class বনাম Member Inner Class-এর অবজেক্ট তৈরির সিনট্যাক্স পার্থক্য",
        "**ধাপ 3:** Member Inner Class কীভাবে `Outer`-এর `private` ফিল্ডও সরাসরি অ্যাক্সেস করতে পারে",
        "**মনে রাখার সূত্র 1:** Static Nested Class: বাইরের অবজেক্ট ছাড়া তৈরি হয় (`new Outer.Nested()`), শুধু `Outer`-এর `static` মেম্বার অ্যাক্সেস করে।",
        "**মনে রাখার সূত্র 2:** Member Inner Class: `outer.new Inner()` দিয়ে তৈরি হয় এবং `Outer`-এর `private` ফিল্ডসহ সবকিছু অ্যাক্সেস করতে পারে।"
      ],
      quiz: [
        {
          q: "Student s1 = new Student(); Student s2 = new Student(); System.out.println(s1 == s2); আউটপুট কী?",
          options: [
            "true",
            "false",
            "Compile Error",
            "null"
          ],
          answer: 1,
          explain: "== রেফারেন্স অ্যাড্রেস তুলনা করে; দুটি আলাদা Heap অবজেক্টের অ্যাড্রেস ভিন্ন, তাই false।"
        },
        {
          q: "static ব্লক কখন এক্সিকিউট হয়?",
          options: [
            "অবজেক্ট তৈরির পর",
            "main() শেষ হলে",
            "ক্লাস লোডের সময় (main()-এর আগে)",
            "প্রতিবার মেথড কল হলে"
          ],
          answer: 2,
          explain: "ক্লাস প্রথমবার লোড হলেই static block মাত্র একবার চলে।"
        }
      ]
    },
    {
      id: "oop_concurrency_exec",
      course: "oop",
      topicIds: [
        "oop_21"
      ],
      match: /concurrency & executorservice/,
      tag: "ExecutorService & Future",
      subtitle: "Thread Pool (`ExecutorService`), `Runnable` বনাম `Callable`/`Future` আর `shutdown()`",
      hook: "১০০০টা রিকোয়েস্টের জন্য ১০০০টা `new Thread()` বানালে সার্ভার ক্র্যাশ করে কেন? আর `ExecutorService` কীভাবে বাঁচায়?",
      roadmap: [
        "প্রতিবার `new Thread()` বানানোর খরচ (OS Stack Memory + Context Switching Overhead)",
        "`Executors.newFixedThreadPool(n)` — সীমিত থ্রেড বারবার পুনর্ব্যবহার (Thread Pool)",
        "`Runnable` (`void`, checked exception নয়) বনাম `Callable<V>` (`V` রিটার্ন করে, `throws Exception`) + `Future<V>`",
        "`executor.shutdown()` ভুলে গেলে JVM প্রোগ্রাম কখনোই বন্ধ না হওয়ার ফাঁদ!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "লেকচার-১৬-এ `ExecutorService` চালিয়ে কাজ শেষ হওয়ার পরও IDE-র লাল Stop বাটন জ্বলেই আছে দেখে অবাক Shahadat।"
        },
        {
          speaker: "Shahadat",
          text: "ভাই, আমার সব টাস্ক তো প্রিন্ট হয়ে শেষ হয়ে গেছে—তবুও প্রোগ্রাম বন্ধ হচ্ছে না কেন? আর `Runnable` থাকতেই আবার `Callable` বানানোর কী দরকার ছিল?"
        },
        {
          speaker: "Rashed",
          text: "`future.get()` কল করলে কি সাথে সাথে উত্তর চলে আসে, নাকি থ্রেড ব্লক হয়ে অপেক্ষা করে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, Thread Pool-এর ওয়ার্কার থ্রেডগুলো নতুন টাস্কের জন্য জীবিত হয়ে অপেক্ষা করে—তুমি শেষে **`executor.shutdown()`** কল করোনি বলেই JVM বন্ধ হচ্ছে না!"
        },
        {
          speaker: "Hussain",
          text: "একদম ঠিক! আর `Runnable`-এর `run()` মেথড `void`—অর্থাৎ কোনো রেজাল্ট রিটার্ন করতে পারে না এবং checked exception ছুড়তে পারে না। কিন্তু **`Callable<V>`**-এর `call()` মেথড একটি ভ্যালু **`V` রিটার্ন করে** এবং `executor.submit(callable)` দিলে হাতে একটা রিসিট পাওয়া যায়—যার নাম **`Future<V>`**! আর Rashed, হ্যাঁ—**`future.get()` হলো Blocking Call**: রেজাল্ট রেডি না হওয়া পর্যন্ত বর্তমান থ্রেডকে অপেক্ষা করায় (তাই টাইমআউট সহ `future.get(2, TimeUnit.SECONDS)` দেওয়া নিরাপদ)!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **হাজার `new Thread()` নয়, `ExecutorService` Thread Pool ইউজ করো; রেজাল্ট পেতে `Callable` + `Future.get()`, আর শেষে অবশ্যই `shutdown()`!**"
        }
      ],
      recap: [
        "Thread Pool (`Executors.newFixedThreadPool(n)`) সীমিত থ্রেড রিইউজ করে মেমোরি ও Context Switch খরচ কমায়।",
        "`Runnable.run()` রিটার্ন করে `void`; `Callable<V>.call()` রেজাল্ট রিটার্ন করে ও checked exception থ্রো করতে পারে, যার ফলাফল থাকে `Future<V>`-তে।",
        "টাস্ক সাবমিট শেষে অবশ্যই `executor.shutdown()` কল করো (নইলে Non-Daemon পুল থ্রেডের কারণে JVM থামবে না)।"
      ],
      steps: [
        "**ধাপ 1:** প্রতিবার `new Thread()` বানানোর খরচ (OS Stack Memory + Context Switching Overhead)",
        "**ধাপ 2:** `Executors.newFixedThreadPool(n)` — সীমিত থ্রেড বারবার পুনর্ব্যবহার (Thread Pool)",
        "**ধাপ 3:** `Runnable` (`void`, checked exception নয়) বনাম `Callable<V>` (`V` রিটার্ন করে, `throws Exception`) + `Future<V>`",
        "**মনে রাখার সূত্র 1:** Thread Pool (`Executors.newFixedThreadPool(n)`) সীমিত থ্রেড রিইউজ করে মেমোরি ও Context Switch খরচ কমায়।",
        "**মনে রাখার সূত্র 2:** `Runnable.run()` রিটার্ন করে `void`; `Callable<V>.call()` রেজাল্ট রিটার্ন করে ও checked exception থ্রো করতে পারে, যার ফলাফল থাকে `Future<V>`-তে।"
      ],
      quiz: [
        {
          q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?",
          options: [
            "Native .exe file",
            "Bytecode (.class file)",
            "Object (.obj file)",
            "Assembly file"
          ],
          answer: 1,
          explain: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।"
        },
        {
          q: "Student s1 = new Student(); Student s2 = new Student(); System.out.println(s1 == s2); আউটপুট কী?",
          options: [
            "true",
            "false",
            "Compile Error",
            "null"
          ],
          answer: 1,
          explain: "== রেফারেন্স অ্যাড্রেস তুলনা করে; দুটি আলাদা Heap অবজেক্টের অ্যাড্রেস ভিন্ন, তাই false।"
        }
      ]
    },
    {
      id: "oop_generics_wildcards",
      course: "oop",
      topicIds: [
        "oop_23"
      ],
      match: /generics wildcards|type erasure/,
      tag: "Wildcards & Type Erasure",
      subtitle: "Invariance (`List<Integer>` ≠ `List<Number>`), PECS রুল (`extends`/`super`) ও Type Erasure",
      hook: "`Integer` তো `Number`-এর সাবক্লাস—তবুও `List<Number> list = new ArrayList<Integer>();` কম্পাইল এরর দেয় কেন?",
      roadmap: [
        "Arrays are Covariant (`Number[] = new Integer[5]`), কিন্তু Generics are **Invariant**!",
        "Wildcards: Unbounded (`?`), Upper-Bounded (`? extends Number`), Lower-Bounded (`? super Integer`)",
        "Joshua Bloch-এর **PECS রুল**: *Producer `extends`, Consumer `super`*",
        "Type Erasure: রানটাইমে `<T>` মুছে `Object` (বা Bound) হয়ে যায় — তাই `new T()` বা `instanceof List<String>` নিষিদ্ধ!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল সিলেবাসের লেকচার-১৮-এ Generics Wildcard-এর `? extends` আর `? super` দেখে মাথা ঘুরছে সবার।"
        },
        {
          speaker: "Shahadat",
          text: "`Integer` যখন `Number`-এর চাইল্ড, তখন `List<Number> nums = new ArrayList<Integer>();` লিখতে বাধা কোথায়? আর রানটাইমে `if (obj instanceof List<String>)` লিখলে কম্পাইলার এরর দিচ্ছে কেন?"
        },
        {
          speaker: "Rashed",
          text: "একটা মেথডে কখন `List<? extends Number>` দেব আর কখন `List<? super Integer>`—সবসময় গুলিয়ে ফেলি!",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, ধরো `List<Number> nums = new ArrayList<Integer>();` অ্যালাউ করল—তাহলে পরের লাইনে তুমি `nums.add(3.14);` (`Double`) ঢুকিয়ে দিতে পারতে, অথচ ভেতরে আসলে `Integer` লিস্ট! এই টাইপ-সেফটি ভাঙা আটকাতেই Java Generics হলো **Invariant**!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, জশুয়া ব্লখের ৪ অক্ষরের জাদু-সূত্র **PECS (Producer Extends, Consumer Super)** মনে রাখো: (১) লিস্ট থেকে শুধু **পড়বে (Producer)** → **`List<? extends Number>`** (এতে `add()` করা যায় না, শুধু `Number` হিসেবে রিড করা যায়)। (২) লিস্টে **ডেটা ঢোকাবে (Consumer)** → **`List<? super Integer>`** (এতে নিরাপদে `Integer` অ্যাড করা যায়)। আর Shahadat, কম্পাইলের পর Java ব্যাকওয়ার্ড কম্প্যাটিবিলিটির জন্য `<String>` টাইপ মুছে ফেলে (**Type Erasure**) — রানটাইমে শুধু raw `List` থাকে, তাই `instanceof List<String>` বা `new T()` সম্ভব নয়!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **Generics হলো Invariant; পড়ার জন্য `? extends` (Producer), লেখার জন্য `? super` (Consumer) — PECS; আর Type Erasure-এর কারণে রানটাইমে `<T>`-এর অস্তিত্ব নেই!**"
        }
      ],
      recap: [
        "Generics Invariant: `Integer` সাবক্লাস হলেও `List<Integer>` কখনো `List<Number>`-এর সাবটাইপ নয়।",
        "PECS রুল: Producer `extends` (শুধু রিড করতে `? extends T`), Consumer `super` (অ্যাড/রাইট করতে `? super T`)।",
        "Type Erasure: কম্পাইল টাইমে টাইপ চেক শেষে `<T>` মুছে `Object` (বা Upper Bound) হয়ে যায়; তাই `new T()` ও `instanceof List<String>` অবৈধ।"
      ],
      steps: [
        "**ধাপ 1:** Arrays are Covariant (`Number[] = new Integer[5]`), কিন্তু Generics are **Invariant**!",
        "**ধাপ 2:** Wildcards: Unbounded (`?`), Upper-Bounded (`? extends Number`), Lower-Bounded (`? super Integer`)",
        "**ধাপ 3:** Joshua Bloch-এর **PECS রুল**: *Producer `extends`, Consumer `super`*",
        "**মনে রাখার সূত্র 1:** Generics Invariant: `Integer` সাবক্লাস হলেও `List<Integer>` কখনো `List<Number>`-এর সাবটাইপ নয়।",
        "**মনে রাখার সূত্র 2:** PECS রুল: Producer `extends` (শুধু রিড করতে `? extends T`), Consumer `super` (অ্যাড/রাইট করতে `? super T`)।"
      ],
      quiz: [
        {
          q: "Student s1 = new Student(); Student s2 = new Student(); System.out.println(s1 == s2); আউটপুট কী?",
          options: [
            "true",
            "false",
            "Compile Error",
            "null"
          ],
          answer: 1,
          explain: "== রেফারেন্স অ্যাড্রেস তুলনা করে; দুটি আলাদা Heap অবজেক্টের অ্যাড্রেস ভিন্ন, তাই false।"
        },
        {
          q: "Parent p = new Child(); — একে কী বলে?",
          options: [
            "Downcasting",
            "Upcasting",
            "Type Promotion",
            "Boxing"
          ],
          answer: 1,
          explain: "Child অবজেক্টকে Parent রেফারেন্সে রাখাকে Upcasting বলে।"
        }
      ]
    },
    {
      id: "dbmslab_er_to_sql",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_11",
        "dbmsLab_12"
      ],
      match: /er.*sql|schema.*mapping|referential|on delete cascade/,
      tag: "ER to SQL & FK Actions",
      subtitle: "Parent-First টেবিল অর্ডার, Composite PK (`PRIMARY KEY (sid, cid)`) ও `ON DELETE CASCADE`/`SET NULL`",
      hook: "ER ডায়াগ্রাম দেখে `CREATE TABLE` লিখতে গেলেই `Cannot add foreign key constraint` এরর আসে কেন?",
      roadmap: [
        "Parent-First নিয়ম: আগে রেফারেন্সড (Parent) টেবিল (`Department`, `Student`), পরে Child (`Enrollment`) বানাও!",
        "M:N রিলেশনশিপ → আলাদা Junction টেবিল + Composite Primary Key (`PRIMARY KEY (sid, cid)`)",
        "Referential Actions: `ON DELETE CASCADE`, `ON DELETE SET NULL`, `ON DELETE RESTRICT`",
        "Weak Entity-এর Primary Key = Owner-এর PK + Partial Key (Discriminator)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "DBMS ল্যাবে University ER ডায়াগ্রাম থেকে MySQL-এ টেবিল বানাতে গিয়েই লাল এররে আটকে গেছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "স্যার, আমি `Enrollment` টেবিলটা সবার আগে তৈরি করতে গেলাম—`FOREIGN KEY (sid) REFERENCES Student(sid)` লিখতেই MySQL এরর দিচ্ছে! কোড তো ঠিকই আছে!"
        },
        {
          speaker: "Rashed",
          text: "আর `Student` ও `Course`-এর M:N রিলেশনশিপে দুটো কলাম মিলে প্রাইমারি কি কীভাবে লিখব? আর প্যারেন্ট রো ডিলিট করলে চাইল্ড রো-এর কী হয়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `Student` টেবিলটাই যদি ডাটাবেসে না থাকে, `Enrollment` কাকে রেফারেন্স করবে? তাই **Parent-First অর্ডার** মানতে হয়—আগে `Department` ও `Student` বানাও, শেষে `Enrollment`!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, M:N রিলেশনের জন্য আলাদা Junction টেবিল বানিয়ে টেবিল-লেভেলে `PRIMARY KEY (sid, cid)` লিখতে হয়। আর প্যারেন্ট ডিলিট আচরণ তুমি ফরেন কি-তেই ঠিক করে দেবে: **`ON DELETE CASCADE`** দিলে চাইল্ড রো-ও অটো ডিলিট হবে, **`ON DELETE SET NULL`** দিলে চাইল্ডের FK কলাম `NULL` হয়ে যাবে, আর **`ON DELETE RESTRICT`** দিলে চাইল্ড থাকা অবস্থায় প্যারেন্ট ডিলিটই করতে দেবে না!"
        },
        {
          speaker: "Mugdho Sir",
          text: "ভেরি গুড! মনে রেখো—**আগে Parent পরে Child (`CREATE`), আর `DROP TABLE`-এর সময় ঠিক উল্টো: আগে Child পরে Parent!**"
        }
      ],
      recap: [
        "টেবিল তৈরির অর্ডার: সবসময় আগে Parent (যাকে রেফারেন্স করা হচ্ছে), পরে Child টেবিল।",
        "M:N রিলেশনশিপ মানেই আলাদা Junction টেবিল এবং `PRIMARY KEY (col1, col2)` কম্পোজিট কি।",
        "`ON DELETE CASCADE` (চাইল্ডও ডিলিট), `SET NULL` (FK ফাঁকা), `RESTRICT` (ডিলিট ব্লক) — ল্যাব ভাইভার হট প্রশ্ন!"
      ],
      steps: [
        "**ধাপ 1:** Parent-First নিয়ম: আগে রেফারেন্সড (Parent) টেবিল (`Department`, `Student`), পরে Child (`Enrollment`) বানাও!",
        "**ধাপ 2:** M:N রিলেশনশিপ → আলাদা Junction টেবিল + Composite Primary Key (`PRIMARY KEY (sid, cid)`)",
        "**ধাপ 3:** Referential Actions: `ON DELETE CASCADE`, `ON DELETE SET NULL`, `ON DELETE RESTRICT`",
        "**মনে রাখার সূত্র 1:** টেবিল তৈরির অর্ডার: সবসময় আগে Parent (যাকে রেফারেন্স করা হচ্ছে), পরে Child টেবিল।",
        "**মনে রাখার সূত্র 2:** M:N রিলেশনশিপ মানেই আলাদা Junction টেবিল এবং `PRIMARY KEY (col1, col2)` কম্পোজিট কি।"
      ],
      quiz: [
        {
          q: "কোনো কলামের মান NULL কি না তা চেক করার সঠিক SQL কোনটি?",
          options: [
            "WHERE col = NULL",
            "WHERE col == NULL",
            "WHERE col IS NULL",
            "WHERE col NULL"
          ],
          answer: 2,
          explain: "SQL-এ NULL চেক করতে সর্বদা IS NULL বা IS NOT NULL লিখতে হয়।"
        },
        {
          q: "SQL কুয়েরি এক্সিকিউশনের সঠিক ক্রম কোনটি?",
          options: [
            "SELECT → FROM → WHERE",
            "FROM → WHERE → GROUP BY → HAVING → SELECT",
            "WHERE → FROM → SELECT",
            "FROM → SELECT → WHERE"
          ],
          answer: 1,
          explain: "ইঞ্জিন আগে FROM ও WHERE, তারপর GROUP BY/HAVING এবং শেষে SELECT ও ORDER BY চালায়।"
        }
      ]
    },
    {
      id: "dbmslab_mid_viva",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_13",
        "dbmsLab_14"
      ],
      match: /mid.*sql|viva.*prep|limit.*offset|clause.*order/,
      tag: "Mid SQL & Viva Prep",
      subtitle: "SQL ক্লজ অর্ডার, `ORDER BY` + `LIMIT`/`OFFSET` দিয়ে N-th Highest বের করা ও ভাইভার টপ ৩ ফাঁদ",
      hook: "`SELECT` কোয়েরিতে `WHERE` আর `HAVING` একসাথে লিখলে কোনটা আগে, আর ২য় সর্বোচ্চ স্যালারি কীভাবে বের করব?",
      roadmap: [
        "SQL লেখার অর্ডার: `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`",
        "SQL এক্সিকিউশন অর্ডার: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `LIMIT`",
        "Top-N ও 2nd Highest: `ORDER BY salary DESC LIMIT 1 OFFSET 1` (ডুপ্লিকেট এড়াতে `DISTINCT`!)",
        "Mid Viva Top 3: `DELETE` vs `TRUNCATE`, `WHERE` vs `HAVING`, `COUNT(*)` vs `COUNT(col)`"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "মিড ল্যাব টেস্ট ও ভাইভার আগে SQL কোয়েরি প্র্যাকটিস করতে গিয়ে ক্লজের অর্ডার আর 2nd Highest স্যালারি নিয়ে তর্ক চলছে।"
        },
        {
          speaker: "Shahadat",
          text: "`SELECT dept, AVG(salary) AS avg_sal FROM emp WHERE avg_sal > 50000 GROUP BY dept;`—এটা রান করলে `Unknown column 'avg_sal' in 'where clause'` বলে কেন?"
        },
        {
          speaker: "Rashed",
          text: "আর ভাইভাতে যদি বলে টেবিল থেকে ২য় সর্বোচ্চ স্যালারি বের করো, `ORDER BY salary DESC LIMIT 1 OFFSET 1` লিখলেই কি সবসময় ঠিক উত্তর আসবে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, SQL লেখার সময় `SELECT` আগে লিখলেও ইঞ্জিন **এক্সিকিউট করে `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT`** অর্ডারে! তাই `WHERE` চালানোর সময় `avg_sal` অ্যালাইয়াস বা এগ্রিগেট তৈরিই হয়নি—গ্রুপ ফিল্টার করতে হবে **`HAVING AVG(salary) > 50000`** দিয়ে!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, সাবধান! যদি দুজন এমপ্লয়ির স্যালারিই সর্বোচ্চ `90000` হয়, তবে সাধারণ `LIMIT 1 OFFSET 1` তোমাকে আবার `90000`-ই ফেরত দেবে! তাই **`SELECT DISTINCT salary FROM emp ORDER BY salary DESC LIMIT 1 OFFSET 1`** লিখতে হবে। আর ভাইভায় `DELETE` (DML, `WHERE` চলে, Rollback হয়) বনাম `TRUNCATE` (DDL, পুরো টেবিল খালি, Rollback হয় না) অবশ্যই দেখে যেও!"
        },
        {
          speaker: "Mugdho Sir",
          text: "একদম খাঁটি কথা! **এক্সিকিউশন অর্ডার, `DISTINCT` + `LIMIT`/`OFFSET`, আর `COUNT(*)` বনাম `COUNT(col)`**—এই তিনটা পারলে মিড ভাইভায় ফুল মার্কস নিশ্চিত!"
        }
      ],
      recap: [
        "SQL লেখার অর্ডার: `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`।",
        "এক্সিকিউশন অর্ডারে `WHERE` আগে চলে (`SELECT` ও `GROUP BY`-এর আগে), তাই এগ্রিগেট ফিল্টারে `HAVING` লাগে।",
        "2nd Highest বের করতে `SELECT DISTINCT col ... ORDER BY col DESC LIMIT 1 OFFSET 1` ব্যবহার করো।"
      ],
      steps: [
        "**ধাপ 1:** SQL লেখার অর্ডার: `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`",
        "**ধাপ 2:** SQL এক্সিকিউশন অর্ডার: `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `ORDER BY` → `LIMIT`",
        "**ধাপ 3:** Top-N ও 2nd Highest: `ORDER BY salary DESC LIMIT 1 OFFSET 1` (ডুপ্লিকেট এড়াতে `DISTINCT`!)",
        "**মনে রাখার সূত্র 1:** SQL লেখার অর্ডার: `SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`।",
        "**মনে রাখার সূত্র 2:** এক্সিকিউশন অর্ডারে `WHERE` আগে চলে (`SELECT` ও `GROUP BY`-এর আগে), তাই এগ্রিগেট ফিল্টারে `HAVING` লাগে।"
      ],
      quiz: [
        {
          q: "ডুপ্লিকেট বাদ না দিয়ে দুটি SELECT-এর ফলাফল একত্রিত করতে কোনটি লাগে?",
          options: [
            "UNION",
            "UNION ALL",
            "INTERSECT",
            "JOIN"
          ],
          answer: 1,
          explain: "UNION ALL ডুপ্লিকেটসহ সব রো একত্রিত করে এবং UNION-এর চেয়ে ফাস্ট।"
        },
        {
          q: "SQL কুয়েরি এক্সিকিউশনের সঠিক ক্রম কোনটি?",
          options: [
            "SELECT → FROM → WHERE",
            "FROM → WHERE → GROUP BY → HAVING → SELECT",
            "WHERE → FROM → SELECT",
            "FROM → SELECT → WHERE"
          ],
          answer: 1,
          explain: "ইঞ্জিন আগে FROM ও WHERE, তারপর GROUP BY/HAVING এবং শেষে SELECT ও ORDER BY চালায়।"
        }
      ]
    },
    {
      id: "dbmslab_string_date_fn",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_7"
      ],
      match: /string.*function|date.*function|substring|concat|datediff/,
      tag: "String, Math & Date",
      subtitle: "1-Indexed `SUBSTRING`, `CONCAT` NULL ফাঁদ (`COALESCE`/`CONCAT_WS`), `ROUND` ও `DATEDIFF`",
      hook: "Java-র মতো `SUBSTRING(name, 0, 3)` লিখতেই MySQL খালি স্ট্রিং ফেরত দিল কেন? আর `middle_name` NULL হলে পুরো নাম NULL হয়ে গেল কেন?",
      roadmap: [
        "SQL-এ স্ট্রিং **1-Indexed**: প্রথম অক্ষরের পজিশন `1`, `0` নয় (`SUBSTRING('CSE66', 1, 3)` → `'CSE'`)",
        "`CONCAT` NULL Trap: যেকোনো একটি আর্গুমেন্ট `NULL` হলে পুরো রেজাল্ট `NULL`! সমাধান: `CONCAT_WS` বা `COALESCE`",
        "Math Functions: `ROUND(3.456, 2)` → `3.46`, `CEIL(3.1)` → `4`, `FLOOR(3.9)` → `3`, `MOD(10, 3)` → `1`",
        "Date Functions: `NOW()`, `CURDATE()`, `DATEDIFF(end_date, start_date)` (প্রথমটি থেকে দ্বিতীয়টি বিয়োগ!)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-৭-এ স্টুডেন্টের ফুল নেম আর এনরোলমেন্টের বয়স বের করতে গিয়ে Java-র অভ্যাস আর `NULL` ভ্যালুতে ধাক্কা খেয়েছে শাহাদাত।"
        },
        {
          speaker: "Shahadat",
          text: "আমি `CONCAT(first_name, ' ', middle_name, ' ', last_name)` দিলাম—যাদের `middle_name` নেই, তাদের পুরো নামটাই `NULL` দেখাচ্ছে! আর `SUBSTRING('Dhaka', 0, 3)`-এ কিছুই আসছে না!"
        },
        {
          speaker: "Rashed",
          text: "আমার আবার `DATEDIFF('2026-01-01', '2026-01-10')` মাইনাস `-9` দেখাচ্ছে—আর্গুমেন্ট কোনটা আগে বসবে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, SQL-এ ইনডেক্স **1 থেকে শুরু** হয়, 0 থেকে নয়! তাই `SUBSTRING('Dhaka', 1, 3)` দেবে `'Dha'`। আর `CONCAT`-এ একটা `NULL` ঢুকলেই পুরো স্ট্রিং `NULL` হয়ে যায়—তাই **`CONCAT_WS(' ', first_name, middle_name, last_name)`** (এটা `NULL` ইগনোর করে) অথবা **`COALESCE(middle_name, '')`** ব্যবহার করো!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, MySQL-এর `DATEDIFF(d1, d2)` হিসাব করে **`d1 - d2`**! তাই পজিটিভ দিন পেতে বড় বা পরের তারিখটা আগে দিতে হবে: `DATEDIFF('2026-01-10', '2026-01-01')` → `9`। একইভাবে `ROUND(val, 2)` দুই দশমিক ঘর রাউন্ড করে, আর `UPPER()`/`TRIM()` দিয়ে সার্চ ক্লিন করা যায়।"
        },
        {
          speaker: "Mugdho Sir",
          text: "ল্যাবে এই তিনটা ছোট্ট ভুলই সবচেয়ে বেশি হয়—**1-indexed `SUBSTRING`, `CONCAT`-এর `NULL` ফাঁদ, আর `DATEDIFF(later, earlier)`**—এগুলো নোট করে রাখো!"
        }
      ],
      recap: [
        "SQL `SUBSTRING(str, 1, len)` হলো **1-indexed** (`0` দিলে কাজ করে না)।",
        "`CONCAT` যেকোনো `NULL` পেলেই পুরো আউটপুট `NULL` করে দেয়—সমাধান `CONCAT_WS()` বা `COALESCE()`।",
        "`DATEDIFF(date1, date2)` মানে `date1 - date2`; পজিটিভ পার্থক্যের জন্য পরের তারিখ আগে দাও।"
      ],
      steps: [
        "**ধাপ 1:** SQL-এ স্ট্রিং **1-Indexed**: প্রথম অক্ষরের পজিশন `1`, `0` নয় (`SUBSTRING('CSE66', 1, 3)` → `'CSE'`)",
        "**ধাপ 2:** `CONCAT` NULL Trap: যেকোনো একটি আর্গুমেন্ট `NULL` হলে পুরো রেজাল্ট `NULL`! সমাধান: `CONCAT_WS` বা `COALESCE`",
        "**ধাপ 3:** Math Functions: `ROUND(3.456, 2)` → `3.46`, `CEIL(3.1)` → `4`, `FLOOR(3.9)` → `3`, `MOD(10, 3)` → `1`",
        "**মনে রাখার সূত্র 1:** SQL `SUBSTRING(str, 1, len)` হলো **1-indexed** (`0` দিলে কাজ করে না)।",
        "**মনে রাখার সূত্র 2:** `CONCAT` যেকোনো `NULL` পেলেই পুরো আউটপুট `NULL` করে দেয়—সমাধান `CONCAT_WS()` বা `COALESCE()`।"
      ],
      quiz: [
        {
          q: "কোনো কলামের মান NULL কি না তা চেক করার সঠিক SQL কোনটি?",
          options: [
            "WHERE col = NULL",
            "WHERE col == NULL",
            "WHERE col IS NULL",
            "WHERE col NULL"
          ],
          answer: 2,
          explain: "SQL-এ NULL চেক করতে সর্বদা IS NULL বা IS NOT NULL লিখতে হয়।"
        },
        {
          q: "SQL কুয়েরি এক্সিকিউশনের সঠিক ক্রম কোনটি?",
          options: [
            "SELECT → FROM → WHERE",
            "FROM → WHERE → GROUP BY → HAVING → SELECT",
            "WHERE → FROM → SELECT",
            "FROM → SELECT → WHERE"
          ],
          answer: 1,
          explain: "ইঞ্জিন আগে FROM ও WHERE, তারপর GROUP BY/HAVING এবং শেষে SELECT ও ORDER BY চালায়।"
        }
      ]
    },
    {
      id: "dbmslab_set_ops",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_10"
      ],
      match: /set.*operation|union all|intersect|except/,
      tag: "Set Operations in SQL",
      subtitle: "`UNION` vs `UNION ALL`, `INTERSECT`/`EXCEPT` বিকল্প ও Union-Compatibility নিয়ম",
      hook: "দুটো কোয়েরি `UNION` করতেই `The used SELECT statements have a different number of columns` এরর দিল কেন?",
      roadmap: [
        "Union-Compatibility: দুটো `SELECT`-এ **একই সংখ্যক কলাম** ও **কম্প্যাটিবল ডেটা টাইপ** থাকতে হবে",
        "`UNION` ডুপ্লিকেট মুছে দেয় (সর্টিং লাগে, একটু স্লো), আর **`UNION ALL`** সব রো রাখে (ফাস্ট!)",
        "`INTERSECT` (কমন রো) ও `EXCEPT` (প্রথমটায় আছে, দ্বিতীয়টায় নেই)—পুরনো MySQL-এ `INNER JOIN` ও `NOT EXISTS` বিকল্প",
        "`ORDER BY` শুধু সবার শেষে একবার বসে, আর কলামের নাম আসে **প্রথম `SELECT`** থেকে!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-১০-এ `CSE` আর `EEE` ক্লাবের মেম্বার লিস্ট একসাথে জোড়া দিতে গিয়ে `UNION`-এর এররে পড়েছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "আমি প্রথম `SELECT`-এ `id, name, cgpa` নিলাম, আর দ্বিতীয় `SELECT`-এ `id, name` নিয়ে `UNION` দিলাম—রানই হচ্ছে না! আবার মাঝে `ORDER BY` দিলেও সিনট্যাক্স এরর!"
        },
        {
          speaker: "Rashed",
          text: "`UNION` আর `UNION ALL`-এর পার্থক্য কী? আর আমার ল্যাব পিসির MySQL-এ `EXCEPT` সাপোর্ট না করলে কীভাবে পার্থক্য বের করব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, সেট অপারেশনে দুটো `SELECT`-এর কলাম সংখ্যা **হুবহু সমান** আর ডেটা টাইপ সামঞ্জস্যপূর্ণ (**Union-Compatible**) হতে হয়! আর `ORDER BY` কখনো মাঝের কোয়েরিতে বসে না—সবার শেষে একদম ফাইনাল রেজাল্টের ওপর বসে।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, **`UNION`** ডুপ্লিকেট রো রিমুভ করে (যার জন্য ইন্টারনাল সর্টিং লাগে), কিন্তু **`UNION ALL`** ডুপ্লিকেট রাখে বলে অনেক ফাস্ট। আর পুরনো MySQL (<8.0.31)-এ `INTERSECT`-এর বদলে **`INNER JOIN` (বা `IN`)** এবং `EXCEPT`-এর বদলে **`LEFT JOIN ... WHERE b.id IS NULL` বা `NOT EXISTS`** লিখলেই হুবহু একই কাজ হয়!"
        },
        {
          speaker: "Mugdho Sir",
          text: "ঠিক বলেছ! **JOIN দুটো টেবিলকে পাশাপাশি (Columns) জোড়ে, আর UNION/Set Ops দুটো রেজাল্টকে উপর-নিচে (Rows) জোড়ে**—এই মূল পার্থক্যটা ভুলো না!"
        }
      ],
      recap: [
        "Set Operations-এ প্রতিটি `SELECT`-এ কলাম সংখ্যা সমান ও ডেটা টাইপ কম্প্যাটিবল হতে হবে।",
        "`UNION` ডুপ্লিকেট বাদ দেয়; `UNION ALL` ডুপ্লিকেট রাখে এবং পারফরম্যান্সে ফাস্ট।",
        "কলামের হেডার আসে প্রথম `SELECT` থেকে এবং `ORDER BY` বসে সবার শেষে; `EXCEPT` না চললে `NOT EXISTS` বা `LEFT JOIN ... IS NULL` ব্যবহার করো।"
      ],
      steps: [
        "**ধাপ 1:** Union-Compatibility: দুটো `SELECT`-এ **একই সংখ্যক কলাম** ও **কম্প্যাটিবল ডেটা টাইপ** থাকতে হবে",
        "**ধাপ 2:** `UNION` ডুপ্লিকেট মুছে দেয় (সর্টিং লাগে, একটু স্লো), আর **`UNION ALL`** সব রো রাখে (ফাস্ট!)",
        "**ধাপ 3:** `INTERSECT` (কমন রো) ও `EXCEPT` (প্রথমটায় আছে, দ্বিতীয়টায় নেই)—পুরনো MySQL-এ `INNER JOIN` ও `NOT EXISTS` বিকল্প",
        "**মনে রাখার সূত্র 1:** Set Operations-এ প্রতিটি `SELECT`-এ কলাম সংখ্যা সমান ও ডেটা টাইপ কম্প্যাটিবল হতে হবে।",
        "**মনে রাখার সূত্র 2:** `UNION` ডুপ্লিকেট বাদ দেয়; `UNION ALL` ডুপ্লিকেট রাখে এবং পারফরম্যান্সে ফাস্ট।"
      ],
      quiz: [
        {
          q: "ডুপ্লিকেট বাদ না দিয়ে দুটি SELECT-এর ফলাফল একত্রিত করতে কোনটি লাগে?",
          options: [
            "UNION",
            "UNION ALL",
            "INTERSECT",
            "JOIN"
          ],
          answer: 1,
          explain: "UNION ALL ডুপ্লিকেটসহ সব রো একত্রিত করে এবং UNION-এর চেয়ে ফাস্ট।"
        },
        {
          q: "SQL কুয়েরি এক্সিকিউশনের সঠিক ক্রম কোনটি?",
          options: [
            "SELECT → FROM → WHERE",
            "FROM → WHERE → GROUP BY → HAVING → SELECT",
            "WHERE → FROM → SELECT",
            "FROM → SELECT → WHERE"
          ],
          answer: 1,
          explain: "ইঞ্জিন আগে FROM ও WHERE, তারপর GROUP BY/HAVING এবং শেষে SELECT ও ORDER BY চালায়।"
        }
      ]
    },
    {
      id: "dbmslab_stored_proc",
      course: "dbmsLab",
      topicIds: [
        "dbmsLab_24"
      ],
      match: /stored procedure|stored function|delimiter|inout/,
      tag: "Procedures & Functions",
      subtitle: "Stored Procedure (`IN`/`OUT`/`INOUT`, `CALL`) vs Function (`RETURNS`/`RETURN`, `SELECT`) ও `DELIMITER //`",
      hook: "Stored Procedure লিখতে গেলে শুরুতে `DELIMITER //` না দিলে MySQL অর্ধেক কোডেই সিনট্যাক্স এরর দেয় কেন?",
      roadmap: [
        "`DELIMITER //` কেন? বডির ভেতরের `;` দেখে MySQL যেন প্রসিডিউর শেষ ভেবে না বসে!",
        "Stored Procedure: `IN`, `OUT`, `INOUT` প্যারামিটার নেয়, **`CALL proc_name(...)`** দিয়ে চালাতে হয়, DML (`INSERT`/`UPDATE`) করতে পারে",
        "Stored Function: অবশ্যই **`RETURNS type`** ও ভেতরে **`RETURN val`** থাকতে হয়, সরাসরি **`SELECT func(col)`**-এ ব্যবহার করা যায়",
        "ব্যাচ প্রসেসিং ও সিকিউরিটি: লজিক সার্ভার-সাইডে কম্পাইল হয়ে থাকে → নেটওয়ার্ক ট্রাফিক কমে"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল ল্যাবে Stored Procedure লিখতে গিয়ে `BEGIN ... END` ব্লকের ভেতরে সেমিকোলন `;` দিয়েই এরর খাচ্ছে শাহাদাত।"
        },
        {
          speaker: "Shahadat",
          text: "স্যার, `CREATE PROCEDURE` লিখে ভেতরে `SELECT * FROM emp;` দিতেই MySQL সাথে সাথে এরর দিয়ে থেমে যাচ্ছে! `END`-পর্যন্তই যাচ্ছে না!"
        },
        {
          speaker: "Rashed",
          text: "আর Stored Procedure আর Stored Function-এর মূল পার্থক্য কী? কোনটা কখন বানাব?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, MySQL ডিফল্টভাবে `;` দেখলেই ভাবে স্টেটমেন্ট শেষ! তাই প্রসিডিউরের আগে **`DELIMITER //`** দিয়ে শেষ চিহ্ন বদলে দিতে হয়, বডি শেষে `END //`, আর একদম পরে আবার **`DELIMITER ;`** ফিরিয়ে আনতে হয়।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, সোজা হিসাব: (১) **Stored Function** সবসময় একটি ভ্যালু রিটার্ন করবেই (`RETURNS` + `RETURN`), তাই তুমি এটাকে সরাসরি **`SELECT calc_grade(marks) FROM student;`**-এর ভেতর কল করতে পারো। (২) **Stored Procedure** রিটার্ন বাধ্যতামূলক নয় (`IN`, `OUT`, `INOUT` দিয়ে একাধিক আউটপুট দিতে পারে), DML ট্রানজ্যাকশন চালাতে পারে, আর এটাকে আলাদা করে **`CALL update_salary(101, 5000);`** দিয়ে ডাকতে হয়!"
        },
        {
          speaker: "Mugdho Sir",
          text: "চমৎকার! ভাইভার ১ লাইনের উত্তর: **Function = `SELECT`-এ বসে এবং ১টা ভ্যালু `RETURN` করে; Procedure = `CALL` দিয়ে চলে, `IN`/`OUT`/`INOUT` নেয় এবং DML অ্যাকশন চালায়!**"
        }
      ],
      recap: [
        "MySQL-এ প্রসিডিউর/ফাংশন বডির `;` আটকাতে আগে `DELIMITER //` এবং শেষে `DELIMITER ;` দিতে হয়।",
        "Stored Procedure: `CALL` দিয়ে চলে, `IN`/`OUT`/`INOUT` সাপোর্ট করে, `INSERT`/`UPDATE`/`DELETE` চালাতে পারে।",
        "Stored Function: `RETURNS` ও `RETURN` বাধ্যতামূলক, সরাসরি `SELECT` বা `WHERE` ক্লজে ব্যবহার করা যায়।"
      ],
      steps: [
        "**ধাপ 1:** `DELIMITER //` কেন? বডির ভেতরের `;` দেখে MySQL যেন প্রসিডিউর শেষ ভেবে না বসে!",
        "**ধাপ 2:** Stored Procedure: `IN`, `OUT`, `INOUT` প্যারামিটার নেয়, **`CALL proc_name(...)`** দিয়ে চালাতে হয়, DML (`INSERT`/`UPDATE`) করতে পারে",
        "**ধাপ 3:** Stored Function: অবশ্যই **`RETURNS type`** ও ভেতরে **`RETURN val`** থাকতে হয়, সরাসরি **`SELECT func(col)`**-এ ব্যবহার করা যায়",
        "**মনে রাখার সূত্র 1:** MySQL-এ প্রসিডিউর/ফাংশন বডির `;` আটকাতে আগে `DELIMITER //` এবং শেষে `DELIMITER ;` দিতে হয়।",
        "**মনে রাখার সূত্র 2:** Stored Procedure: `CALL` দিয়ে চলে, `IN`/`OUT`/`INOUT` সাপোর্ট করে, `INSERT`/`UPDATE`/`DELETE` চালাতে পারে।"
      ],
      quiz: [
        {
          q: "ডুপ্লিকেট বাদ না দিয়ে দুটি SELECT-এর ফলাফল একত্রিত করতে কোনটি লাগে?",
          options: [
            "UNION",
            "UNION ALL",
            "INTERSECT",
            "JOIN"
          ],
          answer: 1,
          explain: "UNION ALL ডুপ্লিকেটসহ সব রো একত্রিত করে এবং UNION-এর চেয়ে ফাস্ট।"
        },
        {
          q: "সাবকুয়েরিতে NULL ভ্যালু থাকলে কোনটি নিরাপদভাবে সঠিক ফলাফল দেয়?",
          options: [
            "NOT IN",
            "NOT EXISTS",
            "!= ALL",
            "= ANY"
          ],
          answer: 1,
          explain: "NULL থাকলে NOT IN খালি রেজাল্ট দেয়, তাই NOT EXISTS নিরাপদ।"
        }
      ]
    },
    {
      id: "dbms_three_schema",
      course: "dbms",
      topicIds: [
        "dbms_2",
        "dbms_3"
      ],
      match: /three.?schema|data independence|ansi.?sparc|external.*conceptual/,
      tag: "3-Schema & Independence",
      subtitle: "External / Conceptual / Internal লেভেল, Logical vs Physical Data Independence ও Data Dictionary",
      hook: "ডাটাবেসের হার্ডডিস্কে স্টোরেজ ফাইল বা ইনডেক্স বদলালে কি আমাদের অ্যাপের SQL কোডও বদলাতে হয়?",
      roadmap: [
        "ANSI-SPARC ৩-স্কিমা আর্কিটেকচার: **External (View)** → **Conceptual (Logical)** → **Internal (Physical)**",
        "**Physical Data Independence**: Internal স্কিমা (ইনডেক্স, ফাইল অর্গানাইজেশন) বদলালেও Conceptual স্কিমা বদলায় না (সহজ!)",
        "**Logical Data Independence**: Conceptual স্কিমা (নতুন কলাম/টেবিল) বদলালেও External View/অ্যাপ ভাঙে না (তুলনামূলক কঠিন!)",
        "**Data Dictionary (System Catalog)**: ডেটা সম্পর্কে ডেটা (**Metadata**) — টেবিলের নাম, টাইপ, কনস্ট্রেইন্ট সংরক্ষণ করে"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "DBMS থিওরি লেকচারে ANSI-SPARC-এর তিন তলা ডায়াগ্রাম এঁকে ডেটা ইনডিপেন্ডেন্স বোঝাচ্ছেন মাহদী স্যার।"
        },
        {
          speaker: "Shahadat",
          text: "স্যার, এই ৩টা লেভেল—External, Conceptual, Internal—পড়ে আমার শুধু মুখস্থ মনে হচ্ছে! বাস্তবে এগুলোর দরকারটা কী? সরাসরি ফাইল রাখলেই তো হতো!"
        },
        {
          speaker: "Rashed",
          text: "আর পরীক্ষায় Logical vs Physical Data Independence-এর মধ্যে কোনটা অর্জন করা বেশি কঠিন—এটা সবসময় আসে, লজিকটা কী?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, একটা ইউনিভার্সিটি পোর্টাল ভাবো: **External Level** হলো স্টুডেন্ট আর টিচারের আলাদা আলাদা ড্যাশবোর্ড (View); **Conceptual Level** হলো পুরো ডাটাবেসের লজিক্যাল ডিজাইন (সব টেবিল ও রিলেশন); আর **Internal Level** হলো হার্ডডিস্কে ডেটা কীভাবে B+ Tree বা বাইট আকারে সেভ আছে!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, এই ৩ স্তরের মাঝের ম্যাপিংয়ের কারণেই আসে **Data Independence**: (১) হার্ডডিস্কে B+ Tree ইনডেক্স যোগ করলে (Internal বদলালে) টেবিলের লজিক (Conceptual) বদলায় না—এটাই **Physical Data Independence**। (২) টেবিলে নতুন কলাম যোগ বা টেবিল স্প্লিট করলে (Conceptual বদলালে) ইউজারের অ্যাপ/ভিউ (External) না ভাঙাই **Logical Data Independence**—এটা বেশি কঠিন, কারণ অ্যাপ্লিকেশন কোড লজিক্যাল স্ট্রাকচারের ওপর সরাসরি নির্ভর করে!"
        },
        {
          speaker: "Mahdi Sir",
          text: "একদম নিখুঁত! আর মনে রেখো—এই তিন স্তরের সব **Metadata** (টেবিলের নাম, কলাম টাইপ, ইউজার পারমিশন) জমা থাকে **Data Dictionary (System Catalog)**-এ!"
        }
      ],
      recap: [
        "3-Schema Levels: External (User Views), Conceptual (Logical tables/relations), Internal (Physical storage/indexes).",
        "Physical Data Independence = Internal বদলালেও Conceptual নিরাপদ; Logical Data Independence = Conceptual বদলালেও External নিরাপদ (অর্জন করা কঠিন)।",
        "Data Dictionary (System Catalog) হলো Metadata-র ভান্ডার।"
      ],
      steps: [
        "**ধাপ 1:** ANSI-SPARC ৩-স্কিমা আর্কিটেকচার: **External (View)** → **Conceptual (Logical)** → **Internal (Physical)**",
        "**ধাপ 2:** **Physical Data Independence**: Internal স্কিমা (ইনডেক্স, ফাইল অর্গানাইজেশন) বদলালেও Conceptual স্কিমা বদলায় না (সহজ!)",
        "**ধাপ 3:** **Logical Data Independence**: Conceptual স্কিমা (নতুন কলাম/টেবিল) বদলালেও External View/অ্যাপ ভাঙে না (তুলনামূলক কঠিন!)",
        "**মনে রাখার সূত্র 1:** 3-Schema Levels: External (User Views), Conceptual (Logical tables/relations), Internal (Physical storage/indexes).",
        "**মনে রাখার সূত্র 2:** Physical Data Independence = Internal বদলালেও Conceptual নিরাপদ; Logical Data Independence = Conceptual বদলালেও External নিরাপদ (অর্জন করা কঠিন)।"
      ],
      quiz: [
        {
          q: "Internal/Physical storage বদলালেও Conceptual Schema অপরিবর্তিত থাকাকে কী বলে?",
          options: [
            "Logical Data Independence",
            "Physical Data Independence",
            "View Independence",
            "Schema Mapping"
          ],
          answer: 1,
          explain: "স্টোরেজ লেভেল পরিবর্তনে Conceptual Schema না বদলানোই Physical Data Independence।"
        },
        {
          q: "ডেটাবেসের Metadata (টেবিলের নাম, কলাম, কনস্ট্রেইন্ট) কোথায় সংরক্ষিত থাকে?",
          options: [
            "Buffer Pool",
            "Data Dictionary / System Catalog",
            "Query Cache",
            "Transaction Log"
          ],
          answer: 1,
          explain: "Data Dictionary বা System Catalog-এ ডেটাবেসের সব Metadata থাকে।"
        }
      ]
    },
    {
      id: "dbms_data_models_lang",
      course: "dbms",
      topicIds: [
        "dbms_4",
        "dbms_5"
      ],
      match: /data model|schema.*instance|intension|ddl.*dml|codd/,
      tag: "Data Models & SQL Types",
      subtitle: "Hierarchical/Network/Relational (E.F. Codd), Schema (Intension) vs Instance (Extension) ও DDL/DML/DCL/TCL",
      hook: "ডাটাবেস Schema আর Instance-এর পার্থক্য কি শুধুই সংজ্ঞা, নাকি প্রোগ্রামিংয়ের Class আর Object-এর মতো?",
      roadmap: [
        "Data Models: Hierarchical (Tree, 1:N), Network (Graph, M:N), **Relational (E.F. Codd, 1970 — Tables)**, Object-Oriented",
        "**Schema (Intension)** = স্থায়ী কাঠামো/ব্লুপ্রিন্ট (খুব কম বদলায়) vs **Instance (Extension)** = নির্দিষ্ট মুহূর্তের ডেটা স্ন্যাপশট (প্রতি মুহূর্তে বদলায়)",
        "SQL-এর ৪ সাব-ল্যাঙ্গুয়েজ: **DDL** (`CREATE`/`ALTER`/`DROP`/`TRUNCATE`), **DML** (`SELECT`/`INSERT`/`UPDATE`/`DELETE`)",
        "**DCL** (`GRANT`/`REVOKE` — পারমিশন) ও **TCL** (`COMMIT`/`ROLLBACK`/`SAVEPOINT` — ট্রানজ্যাকশন কন্ট্রোল)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "লেকচার-৪-এ E.F. Codd-এর রিলেশনাল মডেল আর SQL-এর ৪টা সাব-ল্যাঙ্গুয়েজ নিয়ে কুইজ প্রিপারেশন চলছে।"
        },
        {
          speaker: "Shahadat",
          text: "প্রশ্নপত্রে মাঝেমধ্যে বলে *Intension* আর *Extension* কী—বইয়ে তো Schema আর Instance পড়েছি! দুটো কি আলাদা?"
        },
        {
          speaker: "Rashed",
          text: "আর `TRUNCATE` তো সব ডেটা মুছে দেয়—তবুও এটাকে DML না বলে DDL বলা হয় কেন? আর `COMMIT`/`ROLLBACK` কোন ক্যাটাগরিতে পড়ে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, OOP-র Class-Object-এর সাথে মেলাও: **Schema (Intension)** হলো টেবিলের ডিজাইন বা ব্লুপ্রিন্ট (`Student(id, name)`), যা সহজে বদলায় না। আর **Instance (Extension)** হলো এই মুহূর্তে টেবিলে থাকা আসল রো-গুলো (Snapshot), যা প্রতি `INSERT`/`DELETE`-এ বদলায়!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, `TRUNCATE` রো-বাই-রো ডিলিট করে না—সে টেবিলের ডেটা পেজ ডি-অ্যালোকেট করে স্কিমা রিসেট করে, তাই ওটা **DDL** (`CREATE`, `ALTER`, `DROP`, `TRUNCATE`)! `INSERT`/`UPDATE`/`DELETE`/`SELECT` হলো **DML**, পারমিশনের `GRANT`/`REVOKE` হলো **DCL**, আর ট্রানজ্যাকশনের `COMMIT`/`ROLLBACK`/`SAVEPOINT` হলো **TCL**। আর Hierarchical (Tree) ও Network (Graph)-এর জটিল পয়েন্টার বাদ দিয়ে ১৯৭০ সালে **E.F. Codd** আনেন সহজ টেবিল-ভিত্তিক **Relational Model**!"
        },
        {
          speaker: "Mahdi Sir",
          text: "চমৎকার! শর্ট-কোয়েশ্চেনের জন্য মনে রেখো: **Schema = Intension (Blueprint), Instance = Extension (Snapshot); আর `TRUNCATE` হলো DDL, `DELETE` হলো DML!**"
        }
      ],
      recap: [
        "E.F. Codd (1970) টেবিল-ভিত্তিক Relational Model প্রবর্তন করেন (Hierarchical = Tree, Network = Graph)।",
        "Schema (Intension) = ডাটাবেসের স্থায়ী স্ট্রাকচার; Instance (Extension) = নির্দিষ্ট সময়ের ডেটা স্ন্যাপশট।",
        "DDL (`CREATE`/`ALTER`/`DROP`/`TRUNCATE`), DML (`SELECT`/`INSERT`/`UPDATE`/`DELETE`), DCL (`GRANT`/`REVOKE`), TCL (`COMMIT`/`ROLLBACK`/`SAVEPOINT`)।"
      ],
      steps: [
        "**ধাপ 1:** Data Models: Hierarchical (Tree, 1:N), Network (Graph, M:N), **Relational (E.F. Codd, 1970 — Tables)**, Object-Oriented",
        "**ধাপ 2:** **Schema (Intension)** = স্থায়ী কাঠামো/ব্লুপ্রিন্ট (খুব কম বদলায়) vs **Instance (Extension)** = নির্দিষ্ট মুহূর্তের ডেটা স্ন্যাপশট (প্রতি মুহূর্তে বদলায়)",
        "**ধাপ 3:** SQL-এর ৪ সাব-ল্যাঙ্গুয়েজ: **DDL** (`CREATE`/`ALTER`/`DROP`/`TRUNCATE`), **DML** (`SELECT`/`INSERT`/`UPDATE`/`DELETE`)",
        "**মনে রাখার সূত্র 1:** E.F. Codd (1970) টেবিল-ভিত্তিক Relational Model প্রবর্তন করেন (Hierarchical = Tree, Network = Graph)।",
        "**মনে রাখার সূত্র 2:** Schema (Intension) = ডাটাবেসের স্থায়ী স্ট্রাকচার; Instance (Extension) = নির্দিষ্ট সময়ের ডেটা স্ন্যাপশট।"
      ],
      quiz: [
        {
          q: "Relational Model-এ একটি টেবিলের কলাম সংখ্যাকে কী বলে?",
          options: [
            "Cardinality",
            "Degree",
            "Domain",
            "Tuple"
          ],
          answer: 1,
          explain: "কলামের সংখ্যা = Degree, আর রো-এর সংখ্যা = Cardinality।"
        },
        {
          q: "নিচের কোনটি DDL (Data Definition Language) কমান্ড?",
          options: [
            "UPDATE",
            "DELETE",
            "TRUNCATE",
            "SELECT"
          ],
          answer: 2,
          explain: "CREATE, ALTER, DROP এবং TRUNCATE হলো DDL কমান্ড।"
        }
      ]
    },
    {
      id: "dbms_sql_views_sec",
      course: "dbms",
      topicIds: [
        "dbms_15"
      ],
      match: /sql view|materialized view|dac.*mac|rbac|database security/,
      tag: "Views & DB Security",
      subtitle: "Virtual vs Materialized View, Column/Row Hiding এবং DAC vs MAC vs RBAC অ্যাক্সেস কন্ট্রোল",
      hook: "একটা `VIEW` বানালে কি হার্ডডিস্কে আসল টেবিলের ডেটা কপি হয়ে দ্বিগুণ জায়গা নেয়?",
      roadmap: [
        "**Virtual View** (`CREATE VIEW`): হার্ডডিস্কে কোনো ডেটা স্টোর করে না—শুধু `SELECT` কোয়েরিটা সেভ রাখে!",
        "**Materialized View**: কোয়েরির রেজাল্ট ডিস্কে স্টোর করে (রিড ফাস্ট, কিন্তু রিফ্রেশ করতে হয়)",
        "Security via Views: `salary` কলাম বা অন্য ডিপার্টমেন্টের রো লুকিয়ে শুধু দরকারি অংশ দেখানো",
        "Access Control: **DAC** (`GRANT`/`REVOKE`), **MAC** (Security Clearance Levels), **RBAC** (Role-Based: Admin/Student/Teacher)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ডাটাবেস সিকিউরিটি ক্লাসে HR টেবিল থেকে শুধু নাম আর ডিপার্টমেন্ট দেখানোর জন্য `VIEW` ব্যবহার করছেন স্যার।"
        },
        {
          speaker: "Shahadat",
          text: "স্যার, আমরা যদি ১০টা `CREATE VIEW` বানাই, তাহলে কি ১০ লাখ রো ১০ বার কপি হয়ে ডিস্ক ফুল হয়ে যাবে? আর View দিয়ে কি সবসময় `UPDATE` করা যায়?"
        },
        {
          speaker: "Rashed",
          text: "আর সিকিউরিটি মডেলে DAC, MAC আর RBAC—এই তিনটার মধ্যে পার্থক্য কী?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, সাধারণ **Virtual View** কোনো ডেটা কপি করে না—এটা শুধু একটা সেভ করা `SELECT` কোয়েরি! যখনই ভিউটা কোয়েরি করবে, তখনই বেস টেবিল থেকে লাইভ ডেটা আনে। ডেটা ডিস্কে ক্যাশ করে রাখে **Materialized View**। আর যে ভিউতে `GROUP BY`, `DISTINCT`, `JOIN` বা এগ্রিগেট ফাংশন থাকে, সেটা সরাসরি **Updatable নয়**!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, অ্যাক্সেস কন্ট্রোল ৩ রকম: (১) **DAC (Discretionary)**: মালিক নিজে `GRANT`/`REVOKE` দিয়ে কাকে অ্যাক্সেস দেবে ঠিক করে। (২) **MAC (Mandatory)**: মিলিটারির মতো সিস্টেম-নির্ধারিত লেবেল (*Top Secret*, *Confidential*) — ইউজার নিজে পারমিশন দিতে পারে না। (৩) **RBAC (Role-Based)**: ইউজারের বদলে **Role** (`Teacher`, `Student`) অনুযায়ী পারমিশন দেওয়া হয়—বড় অর্গানাইজেশনে এটাই সবচেয়ে জনপ্রিয়!"
        },
        {
          speaker: "Mahdi Sir",
          text: "একদম ঠিক! **Virtual View = Logical Security + Zero Extra Storage**, আর **RBAC = Role-Based Access Control**—পরীক্ষায় উদাহরণসহ লিখবে!"
        }
      ],
      recap: [
        "Virtual View ডিস্কে ডেটা রাখে না (শুধু কোয়েরি ডেফিনিশন); Materialized View রেজাল্ট ডিস্কে স্টোর করে।",
        "`GROUP BY`, `DISTINCT`, `JOIN` বা এগ্রিগেট থাকা ভিউ সাধারণত Updatable নয়।",
        "DAC = মালিকের `GRANT`/`REVOKE`, MAC = সিস্টেম ক্লিয়ারেন্স লেভেল, RBAC = Role অনুযায়ী পারমিশন।"
      ],
      steps: [
        "**ধাপ 1:** **Virtual View** (`CREATE VIEW`): হার্ডডিস্কে কোনো ডেটা স্টোর করে না—শুধু `SELECT` কোয়েরিটা সেভ রাখে!",
        "**ধাপ 2:** **Materialized View**: কোয়েরির রেজাল্ট ডিস্কে স্টোর করে (রিড ফাস্ট, কিন্তু রিফ্রেশ করতে হয়)",
        "**ধাপ 3:** Security via Views: `salary` কলাম বা অন্য ডিপার্টমেন্টের রো লুকিয়ে শুধু দরকারি অংশ দেখানো",
        "**মনে রাখার সূত্র 1:** Virtual View ডিস্কে ডেটা রাখে না (শুধু কোয়েরি ডেফিনিশন); Materialized View রেজাল্ট ডিস্কে স্টোর করে।",
        "**মনে রাখার সূত্র 2:** `GROUP BY`, `DISTINCT`, `JOIN` বা এগ্রিগেট থাকা ভিউ সাধারণত Updatable নয়।"
      ],
      quiz: [
        {
          q: "SQL View ড্রপ (DROP VIEW) করলে আসল বেস টেবিলের ডেটার কী হয়?",
          options: [
            "সব ডেটা মুছে যায়",
            "বেস টেবিল ড্রপ হয়",
            "বেস টেবিলের ডেটা অক্ষত থাকে",
            "কলাম NULL হয়ে যায়"
          ],
          answer: 2,
          explain: "View একটি Virtual Table; এটি ড্রপ করলে মূল বেস টেবিলের কোনো ক্ষতি হয় না।"
        },
        {
          q: "SQL Injection প্রতিরোধের সবচেয়ে কার্যকর উপায় কোনটি?",
          options: [
            "String Concatenation",
            "PreparedStatement / Parameterized Query",
            "HTML Encoding",
            "Disabling Indexes"
          ],
          answer: 1,
          explain: "PreparedStatement ইউজার ইনপুটকে SQL কোড নয় বরং ডেটা হিসেবে ট্রিট করে।"
        }
      ]
    },
    {
      id: "dbms_deadlock_ts",
      course: "dbms",
      topicIds: [
        "dbms_25"
      ],
      match: /deadlock|wait.?for graph|timestamp ordering|thomas write/,
      tag: "Deadlock & Timestamps",
      subtitle: "Wait-for Graph (Cycle = Deadlock), Basic Timestamp Ordering (Deadlock-Free) ও Thomas Write Rule",
      hook: "2PL লকিংয়ে ডেডলক হয়, কিন্তু Timestamp Ordering প্রোটোকলে কখনোই ডেডলক হয় না কেন?",
      roadmap: [
        "**Wait-for Graph**: নোড = ট্রানজ্যাকশন, এজ $T_i \\to T_j$ মানে $T_i$ অপেক্ষা করছে $T_j$-এর লকের জন্য; **Cycle থাকলেই Deadlock!**",
        "Deadlock Prevention: **Wait-Die** (বড়/পুরনো ওয়েট করে, নতুন মরে) vs **Wound-Wait** (পুরনো নতুনকে মারে/প্রিএম্প্ট করে)",
        "**Basic Timestamp Ordering (BTO)**: কোনো লক বা ওয়েটিং নেই → **100% Deadlock-Free**, কিন্তু Starvation/Rollback হতে পারে",
        "**Thomas Write Rule**: পুরনো `W(X)` নতুন `W(X)`-এর পরে এলে রোলব্যাক না করে চুপচাপ **ইগনোর (Obsolete Write)** করে — View Serializable!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "কনকারেন্সি কন্ট্রোলের শেষ লেকচারে $T_1$ আর $T_2$ একে অপরের লকের জন্য আটকে যাওয়ার ডায়াগ্রাম বোর্ডে আঁকা।"
        },
        {
          speaker: "Shahadat",
          text: "Wait-for Graph-এ $T_1 \\to T_2 \\to T_3 \\to T_1$ একটা লুপ তৈরি হয়েছে—এটা কি ডেডলক? আর Timestamp Ordering-এ লক না থাকলে কনফ্লিক্ট আটকায় কীভাবে?"
        },
        {
          speaker: "Rashed",
          text: "আর Thomas Write Rule-এ নাকি পুরনো রাইট রোলব্যাক না করেই স্কিপ করে দেয়—এতে কি Conflict Serializability ঠিক থাকে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, Wait-for Graph-এ **Cycle পাওয়া মানেই নিশ্চিত Deadlock**! আর **Basic Timestamp Ordering (BTO)**-এ প্রতিটি ট্রানজ্যাকশন শুরুতে একটা Timestamp $TS(T_i)$ পায়। কোনো লক নেই—যদি পুরনো ট্রানজ্যাকশন নতুন কারো পড়া বা লেখা ডেটায় হাত দিতে যায়, তবে ওয়েট করার বদলে সাথে সাথে **Abort & Restart** হয়! যেহেতু কেউ কারো জন্য ওয়েট করে না, তাই **ডেডলক অসম্ভব**!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, **Thomas Write Rule** হলো BTO-র স্মার্ট অপ্টিমাইজেশন: যদি $TS(T_i) < W\\text{-}TS(X)$ হয় (অর্থাৎ নতুন কোনো ট্রানজ্যাকশন আগেই $X$ ওভাররাইট করে দিয়েছে), তাহলে পুরনো $T_i$-এর লেখাটা এমনিতেই ওভাররাইট হয়ে যেত! তাই $T_i$-কে রোলব্যাক না করে ওর রাইটটা স্রেফ **ইগনোর** করা হয়। এতে শিডিউলটা Conflict Serializable না-ও হতে পারে, কিন্তু অবশ্যই **View Serializable** হয়!"
        },
        {
          speaker: "Mahdi Sir",
          text: "অসাধারণ! ফাইনালের শর্ট-নোটের জন্য ৩টা লাইন: **Wait-for Graph Cycle = Deadlock; BTO = Wait-Free → Deadlock-Free; Thomas Write Rule = Obsolete Write ইগনোর → View Serializable!**"
        }
      ],
      recap: [
        "Wait-for Graph-এ যেকোনো Cycle থাকলেই Deadlock আছে (সমাধান: Victim নির্বাচন করে Rollback)।",
        "Basic Timestamp Ordering-এ কোনো ওয়েটিং নেই → 100% Deadlock-Free, তবে বারবার Abort হলে Starvation হতে পারে।",
        "Thomas Write Rule পুরনো Obsolete Write ইগনোর করে রোলব্যাক কমায় এবং View Serializability নিশ্চিত করে।"
      ],
      steps: [
        "**ধাপ 1:** **Wait-for Graph**: নোড = ট্রানজ্যাকশন, এজ $T_i \\to T_j$ মানে $T_i$ অপেক্ষা করছে $T_j$-এর লকের জন্য; **Cycle থাকলেই Deadlock!**",
        "**ধাপ 2:** Deadlock Prevention: **Wait-Die** (বড়/পুরনো ওয়েট করে, নতুন মরে) vs **Wound-Wait** (পুরনো নতুনকে মারে/প্রিএম্প্ট করে)",
        "**ধাপ 3:** **Basic Timestamp Ordering (BTO)**: কোনো লক বা ওয়েটিং নেই → **100% Deadlock-Free**, কিন্তু Starvation/Rollback হতে পারে",
        "**মনে রাখার সূত্র 1:** Wait-for Graph-এ যেকোনো Cycle থাকলেই Deadlock আছে (সমাধান: Victim নির্বাচন করে Rollback)।",
        "**মনে রাখার সূত্র 2:** Basic Timestamp Ordering-এ কোনো ওয়েটিং নেই → 100% Deadlock-Free, তবে বারবার Abort হলে Starvation হতে পারে।"
      ],
      quiz: [
        {
          q: "Wait-Die ডেডলক প্রিভেনশন স্কিমে পুরোনো ট্রানজেকশন (ছোট TS) নতুনটির লক চাইলে কী করে?",
          options: [
            "Dies (Abort)",
            "Waits",
            "Wounds Young",
            "Ignores"
          ],
          answer: 1,
          explain: "Wait-Die-তে Old waits for Young; Young dies if it requests Old's lock।"
        },
        {
          q: "Precedence Graph-এ কোনো Cycle না থাকলে Schedule-টি কেমন?",
          options: [
            "Not Serializable",
            "Conflict Serializable",
            "Deadlocked",
            "Non-recoverable"
          ],
          answer: 1,
          explain: "Precedence Graph অ্যাসাইক্লিক (Cycle-free) হলে Schedule-টি Conflict Serializable।"
        }
      ]
    },
    {
      id: "eeelab_diode_logic",
      course: "eeeLab",
      topicIds: [
        "eeeLab_m8"
      ],
      match: /diode.*logic|diode or|diode and|pull.?up|pull.?down/,
      tag: "Diode Logic (OR & AND)",
      subtitle: "Diode OR (Pull-Down GND) vs Diode AND (Pull-Up +5V), `0.7V` ড্রপ ও NOT গেট কেন ডায়োডে হয় না",
      hook: "ব্রেডবোর্ডে দুটো ডায়োড উল্টিয়ে লাগালেই OR গেট থেকে AND গেট হয়ে গেল—কিন্তু রেজিস্টরটা GND থেকে +5V-এ সরাতে হলো কেন?",
      roadmap: [
        "**Diode OR Gate**: দুটো ডায়োডের Cathode একসাথে আউটপুটে, আর আউটপুট থেকে **Pull-Down রেজিস্টর → GND**",
        "**Diode AND Gate**: দুটো ডায়োডের Anode একসাথে আউটপুটে, আর আউটপুট থেকে **Pull-Up রেজিস্টর → +5V**",
        "বাস্তব আউটপুট ভোল্টেজ: সিলিকন ডায়োডের **`0.7V` ফরওয়ার্ড ড্রপ** (OR-এ HIGH ≈ `4.3V`, AND-এ LOW ≈ `0.7V`)",
        "কেন **NOT Gate** শুধু ডায়োড দিয়ে বানানো যায় না? ইনভার্ট করতে অ্যাক্টিভ সুইচ (**BJT ট্রানজিস্টর**) লাগে!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "EEE মিড ল্যাবে 1N4007 ডায়োড আর 1kΩ রেজিস্টর দিয়ে OR ও AND গেট বানিয়ে মাল্টিমিটারে ভোল্টেজ মাপছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, Diode OR গেটে আমি `A = 5V`, `B = 0V` দিলাম—আউটপুট `5V` না এসে `4.3V` আসছে! আর Diode AND গেটে `A = 0V`, `B = 5V` দিলে `0V`-এর বদলে `0.7V` দেখাচ্ছে কেন?"
        },
        {
          speaker: "Rashed",
          text: "আর ডায়োড দিয়ে OR আর AND দুটোই তো বানালাম—তাহলে ডায়োড দিয়ে একটা NOT গেট বানানো যায় না কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, 1N4007 হলো সিলিকন ডায়োড—অন হলেই **`0.7V` ড্রপ** খায়! তাই OR গেটে `5V - 0.7V = 4.3V` (লজিক HIGH), আর AND গেটে যখন একটা ইনপুট `0V`, তখন ওই ডায়োড ফরওয়ার্ড বায়াস হয়ে আউটপুটকে `0V + 0.7V = 0.7V`-এ টেনে নামায় (লজিক LOW)!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, ডায়োড হলো **প্যাসিভ/টু-টার্মিনাল ডিভাইস**—এতে কোনো পাওয়ার গেইন বা সিগন্যাল ইনভার্সন ক্ষমতা নেই (`0V` দিলে `5V` বানাতে পারবে না)। ইনভার্টার বা NOT গেট বানাতে অবশ্যই **BJT ট্রানজিস্টর** (অ্যাক্টিভ ৩-টার্মিনাল সুইচ) লাগবে! আরেকটা কথা: ডায়োড গেট অনেকগুলো ক্যাসকেড করলে প্রতি ধাপে `0.7V` করে কমতে কমতে লজিক লেভেল নষ্ট হয়ে যায়।"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "একদম ঠিক! ভাইভার জন্য মনে রাখবে: **OR = Pull-Down to GND (HIGH ≈ `4.3V`), AND = Pull-Up to +5V (LOW ≈ `0.7V`), আর NOT-এর জন্য ডায়োড নয়, ট্রানজিস্টর লাগে!**"
        }
      ],
      recap: [
        "Diode OR Gate: Anode-এ ইনপুট, Cathode-এ আউটপুট + Pull-Down রেজিস্টর (GND); HIGH ≈ `Vcc - 0.7V`।",
        "Diode AND Gate: Cathode-এ ইনপুট, Anode-এ আউটপুট + Pull-Up রেজিস্টর (`+Vcc`); LOW ≈ `0.7V`।",
        "শুধু ডায়োড দিয়ে NOT গেট সম্ভব নয় (অ্যাক্টিভ ইনভার্টিং ডিভাইস যেমন BJT লাগে) এবং ক্যাসকেডিংয়ে `0.7V` ড্রপ জমতে থাকে।"
      ],
      steps: [
        "**ধাপ 1:** **Diode OR Gate**: দুটো ডায়োডের Cathode একসাথে আউটপুটে, আর আউটপুট থেকে **Pull-Down রেজিস্টর → GND**",
        "**ধাপ 2:** **Diode AND Gate**: দুটো ডায়োডের Anode একসাথে আউটপুটে, আর আউটপুট থেকে **Pull-Up রেজিস্টর → +5V**",
        "**ধাপ 3:** বাস্তব আউটপুট ভোল্টেজ: সিলিকন ডায়োডের **`0.7V` ফরওয়ার্ড ড্রপ** (OR-এ HIGH ≈ `4.3V`, AND-এ LOW ≈ `0.7V`)",
        "**মনে রাখার সূত্র 1:** Diode OR Gate: Anode-এ ইনপুট, Cathode-এ আউটপুট + Pull-Down রেজিস্টর (GND); HIGH ≈ `Vcc - 0.7V`।",
        "**মনে রাখার সূত্র 2:** Diode AND Gate: Cathode-এ ইনপুট, Anode-এ আউটপুট + Pull-Up রেজিস্টর (`+Vcc`); LOW ≈ `0.7V`।"
      ],
      quiz: [
        {
          q: "5V ইনপুটে সিলিকন ডায়োড OR গেটের আউটপুট ~4.3V আসে কেন?",
          options: [
            "রেজিস্টর নষ্ট",
            "সিলিকন ডায়োডের 0.7V ফরওয়ার্ড ড্রপ",
            "ব্যাটারি লো",
            "শর্ট সার্কিট"
          ],
          answer: 1,
          explain: "সিলিকন ডায়োডে প্রায় 0.7V ভোল্টেজ ড্রপ হয় (5 − 0.7 = 4.3V)।"
        },
        {
          q: "ভোল্টেজ রেগুলেটর হিসেবে Zener ডায়োড কীভাবে বায়াস করা হয়?",
          options: [
            "Forward Bias",
            "Reverse Bias",
            "Zero Bias",
            "AC Only"
          ],
          answer: 1,
          explain: "Zener ডায়োড Reverse Breakdown Region-এ ধ্রুব ভোল্টেজ ধরে রাখে।"
        }
      ]
    },
    {
      id: "eeelab_opamp_comp_int",
      course: "eeeLab",
      topicIds: [
        "eeeLab_f10",
        "eeeLab_f11"
      ],
      match: /comparator|summing|integrator|differentiator|saturation/,
      tag: "Comparator & Integrator",
      subtitle: "Open-Loop Comparator (Sine → Square), Summing Adder ও Practical Integrator-এ সমান্তরাল `Rf` কেন?",
      hook: "Op-Amp Integrator সার্কিটে ক্যাপাসিটরের সাথে প্যারালালে একটা বড় রেজিস্টর `Rf` না লাগালে আউটপুট সাথে সাথে স্যাচুরেট হয়ে যায় কেন?",
      roadmap: [
        "**Comparator (Open-Loop, কোনো ফিডব্যাক নেই)**: $V_+ > V_-$ হলে $+V_{sat}$, $V_+ < V_-$ হলে $-V_{sat}$ → Sine থেকে **Square Wave**!",
        "**Inverting Summing Amplifier**: $V_{out} = -R_f \\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2}\\right)$ (সব সমান হলে $-(V_1 + V_2)$)",
        "**Ideal Integrator**: ফিডব্যাকে ক্যাপাসিটর $C$ → Square Wave ইনপুটে **Triangular Wave** আউটপুট দেয়",
        "**Practical Integrator-এ $R_f \\parallel C$**: DC-তে ক্যাপাসিটর Open Circuit → গেইন $\\infty$ হয়ে DC Offset স্যাচুরেশন আটকায় $R_f$!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ফাইনাল ল্যাবে LM741 দিয়ে Integrator বানিয়ে অসিলোস্কোপে স্কয়ার ওয়েভ দিয়েছে শাহাদাত, কিন্তু ট্রায়াঙ্গুলার ওয়েভের বদলে ফ্ল্যাট DC লাইন আসছে!"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, বইয়ের মতো ইনপুটে `R = 10kΩ` আর ফিডব্যাকে `C = 0.01µF` দিলাম—স্ক্রিনে ট্রায়াঙ্গুলার ওয়েভ না এসে আউটপুট `+11V`-এ আটকে (Saturate) হয়ে আছে!"
        },
        {
          speaker: "Rashed",
          text: "আর Comparator সার্কিটে আমরা কোনো ফিডব্যাক রেজিস্টরই দিলাম না—তাতে সাইন ওয়েভ দিয়ে স্কয়ার ওয়েভ কীভাবে বের হলো?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, DC-তে ($f = 0$) ক্যাপাসিটরের রিঅ্যাক্ট্যান্স $X_C = \\frac{1}{2\\pi f C} = \\infty$ (Open Circuit)! ফলে Op-Amp-এর ক্ষুদ্র ইনপুট অফসেট ভোল্টেজটাই ওপেন-লুপ গেইনে গুণ হয়ে সাথে সাথে $+V_{sat}$-এ আটকে যায়! তাই ক্যাপাসিটরের সাথে প্যারালালে একটা বড় **`Rf` (যেমন `100kΩ`, সাধারণত $R_f \\ge 10 R_1$)** লাগালেই DC গেইন লিমিট হয়ে নিখুঁত ট্রায়াঙ্গুলার ওয়েভ আসবে!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, **Comparator** চলেই **Open-Loop**-এ (কোনো নেগেটিভ ফিডব্যাক নেই, গেইন $\\sim 10^5$)! তাই $V_{in}$ যখন $V_{ref}$ (`0V`)-এর সামান্য ওপরে যায়, আউটপুট ঝাঁপ দিয়ে $+V_{sat}$-এ ওঠে, আর সামান্য নিচে নামলেই $-V_{sat}$-এ নামে—ফলে Sine Wave রূপান্তরিত হয় ঝকঝকে **Square Wave**-এ! আর ফিডব্যাকে $R_f$ দিয়ে একাধিক ইনপুট রেজিস্টর যোগ করলেই হয় **Summing Amplifier**!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "খুব সুন্দর! ফাইনাল ল্যাব ভাইভার গোল্ডেন প্রশ্ন: **Practical Integrator-এ $C$-এর প্যারালালে $R_f$ দেওয়া হয় DC অফসেট স্যাচুরেশন আটকাতে!**"
        }
      ],
      recap: [
        "Comparator (Open-Loop): কোনো ফিডব্যাক নেই; $V_+ > V_-$ হলে $+V_{sat}$, নইলে $-V_{sat}$ (Sine → Square Wave)।",
        "Summing Amplifier: $V_{out} = -R_f(V_1/R_1 + V_2/R_2)$।",
        "Practical Integrator: ক্যাপাসিটরের প্যারালালে $R_f$ না দিলে DC-তে ক্যাপাসিটর Open হয়ে আউটপুট স্যাচুরেট হয়ে যায়।"
      ],
      steps: [
        "**ধাপ 1:** **Comparator (Open-Loop, কোনো ফিডব্যাক নেই)**: $V_+ > V_-$ হলে $+V_{sat}$, $V_+ < V_-$ হলে $-V_{sat}$ → Sine থেকে **Square Wave**!",
        "**ধাপ 2:** **Inverting Summing Amplifier**: $V_{out} = -R_f \\left(\\frac{V_1}{R_1} + \\frac{V_2}{R_2}\\right)$ (সব সমান হলে $-(V_1 + V_2)$)",
        "**ধাপ 3:** **Ideal Integrator**: ফিডব্যাকে ক্যাপাসিটর $C$ → Square Wave ইনপুটে **Triangular Wave** আউটপুট দেয়",
        "**মনে রাখার সূত্র 1:** Comparator (Open-Loop): কোনো ফিডব্যাক নেই; $V_+ > V_-$ হলে $+V_{sat}$, নইলে $-V_{sat}$ (Sine → Square Wave)।",
        "**মনে রাখার সূত্র 2:** Summing Amplifier: $V_{out} = -R_f(V_1/R_1 + V_2/R_2)$।"
      ],
      quiz: [
        {
          q: "Op-Amp Integrator-এ স্কয়ার ওয়েভ ইনপুট দিলে আউটপুট কেমন হয়?",
          options: [
            "Sine Wave",
            "Triangular Wave",
            "DC 0V",
            "Pulse"
          ],
          answer: 1,
          explain: "ধ্রুব ভোল্টেজের ইন্টিগ্রেশন র‍্যাম্প দেয়, ফলে স্কয়ার ওয়েভ → ট্রায়াঙ্গুলার ওয়েভ।"
        },
        {
          q: "5V ইনপুটে সিলিকন ডায়োড OR গেটের আউটপুট ~4.3V আসে কেন?",
          options: [
            "রেজিস্টর নষ্ট",
            "সিলিকন ডায়োডের 0.7V ফরওয়ার্ড ড্রপ",
            "ব্যাটারি লো",
            "শর্ট সার্কিট"
          ],
          answer: 1,
          explain: "সিলিকন ডায়োডে প্রায় 0.7V ভোল্টেজ ড্রপ হয় (5 − 0.7 = 4.3V)।"
        }
      ]
    },
    {
      id: "eeelab_555_filter",
      course: "eeeLab",
      topicIds: [
        "eeeLab_f12",
        "eeeLab_f13"
      ],
      match: /active.*filter|low.?pass|high.?pass|555 timer|astable|monostable/,
      tag: "Active Filters & 555 IC",
      subtitle: "Active LPF/HPF (`fc = 1/(2πRC)`, `-3dB` / `0.707`, `-20dB/dec`) ও 555 Timer-এর Pin 4 (Reset) ফাঁদ",
      hook: "555 Timer Astable ব্রেডবোর্ডে একদম ঠিকঠাক বানালাম—তবুও LED জ্বলছে না কেন? আর ফিল্টারে `-3dB` মানে কত শতাংশ ভোল্টেজ?",
      roadmap: [
        "1st-Order Active Filter: Cutoff Frequency **$f_c = \\frac{1}{2\\pi RC}$**, এই ফ্রিকোয়েন্সিতে গেইন নেমে আসে **$0.707$ (`70.7%` বা `-3 dB`)**-এ!",
        "Stop-band Roll-off: 1st-Order ফিল্টারের স্লোপ **`-20 dB/decade`** (Active ফিল্টারে Op-Amp থাকায় গেইন $> 1$ সম্ভব)",
        "555 Timer Astable (ফ্রি-রানিং পালস): $f = \\frac{1.44}{(R_A + 2R_B)C}$ (ডিউটি সাইকেল সবসময় $> 50\\%$)",
        "ব্রেডবোর্ডের ১ নম্বর ভুল: **Pin 4 (Reset)** ফাঁকা রাখলে বা GND করলে IC বন্ধ থাকে — অবশ্যই **`+Vcc` (Pin 8)**-এ শর্ট করো!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "সেমিস্টারের শেষ ল্যাবে Active Low-Pass Filter-এর ফ্রিকোয়েন্সি রেসপন্স প্লট আর 555 Timer LED ব্লিঙ্কার নিয়ে ব্যস্ত সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমার 555 Timer Astable সার্কিটে `RA`, `RB`, `C` সব ঠিক বসিয়েছি, পাওয়ারও `5V` আছে—তবুও Pin 3-এর LED একদম চুপচাপ! Pin 4 আর Pin 5 খালি রেখেছিলাম।"
        },
        {
          speaker: "Rashed",
          text: "আর Active Low-Pass Filter-এর ল্যাব রিপোর্টে Cutoff Frequency $f_c$ গ্রাফ থেকে কীভাবে মার্ক করব—পাসব্যান্ড ভোল্টেজের অর্ধেক (`0.5`), নাকি `0.707`?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, 555 IC-র **Pin 4 হলো Active-LOW Reset**! এটাকে ফ্লোটিং বা GND রাখলে পুরো টাইমার রিসেট হয়ে বন্ধ হয়ে থাকে—এখনই **Pin 4-কে Pin 8 (`+Vcc`)-এর সাথে শর্ট** করো, আর স্থিরতার জন্য Pin 5-এ `0.01µF` ক্যাপাসিটর দিয়ে GND করো, দেখো LED ব্লিঙ্ক শুরু করবে!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, ভুলেও `0.5` মার্ক করো না—`0.5` হলো **পাওয়ারের** অর্ধেক (Half-Power Point), আর ভোল্টেজ যেহেতু পাওয়ারের বর্গমূল, তাই ভোল্টেজ নেমে আসে $\\frac{1}{\\sqrt{2}} \\approx \\mathbf{0.707}$ (**`70.7%` বা `-3 dB`**)-এ! ওই ফ্রিকোয়েন্সিটাই **$f_c = \\frac{1}{2\\pi RC}$**, আর এরপর 1st-order ফিল্টারে গেইন কমে **`-20 dB/decade`** হারে!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "পারফেক্ট! **Pin 4 → `+Vcc`, Cutoff = `0.707 Vmax` (`-3 dB`), আর Roll-off = `-20 dB/dec`**—ল্যাব ফাইনাল ও ভাইভার জন্য একদম রেডি!"
        }
      ],
      recap: [
        "1st-Order Active LPF/HPF: $f_c = \\frac{1}{2\\pi RC}$; Cutoff-এ ভোল্টেজ হয় পাসব্যান্ডের `0.707` (`-3 dB`), রোল-অফ `-20 dB/decade`।",
        "555 Timer Astable: $f = \\frac{1.44}{(R_A + 2R_B)C}$ (Monostable-এ পালস উইডথ $T = 1.1RC$)।",
        "555 IC চালুর আগে **Pin 4 (Reset) অবশ্যই `+Vcc` (Pin 8)-এ** সংযুক্ত থাকতে হবে।"
      ],
      steps: [
        "**ধাপ 1:** 1st-Order Active Filter: Cutoff Frequency **$f_c = \\frac{1}{2\\pi RC}$**, এই ফ্রিকোয়েন্সিতে গেইন নেমে আসে **$0.707$ (`70.7%` বা `-3 dB`)**-এ!",
        "**ধাপ 2:** Stop-band Roll-off: 1st-Order ফিল্টারের স্লোপ **`-20 dB/decade`** (Active ফিল্টারে Op-Amp থাকায় গেইন $> 1$ সম্ভব)",
        "**ধাপ 3:** 555 Timer Astable (ফ্রি-রানিং পালস): $f = \\frac{1.44}{(R_A + 2R_B)C}$ (ডিউটি সাইকেল সবসময় $> 50\\%$)",
        "**মনে রাখার সূত্র 1:** 1st-Order Active LPF/HPF: $f_c = \\frac{1}{2\\pi RC}$; Cutoff-এ ভোল্টেজ হয় পাসব্যান্ডের `0.707` (`-3 dB`), রোল-অফ `-20 dB/decade`।",
        "**মনে রাখার সূত্র 2:** 555 Timer Astable: $f = \\frac{1.44}{(R_A + 2R_B)C}$ (Monostable-এ পালস উইডথ $T = 1.1RC$)।"
      ],
      quiz: [
        {
          q: "কাট-অফ ফ্রিকোয়েন্সিতে (f_c) ফিল্টারের আউটপুট ভোল্টেজ ম্যাক্সিমামের কত শতাংশ হয়?",
          options: [
            "50%",
            "70.7% (−3 dB)",
            "90%",
            "100%"
          ],
          answer: 1,
          explain: "−3 dB পয়েন্টে ভোল্টেজ ম্যাক্সিমামের 1/√2 ≈ 70.7% হয়।"
        },
        {
          q: "LED-এর লম্বা পা কোন টার্মিনাল নির্দেশ করে?",
          options: [
            "Cathode (−)",
            "Anode (+)",
            "Ground",
            "Base"
          ],
          answer: 1,
          explain: "লম্বা পা = Anode (+), ছোট পা ও চ্যাপ্টা প্রান্ত = Cathode (−)।"
        }
      ]
    },
    {
      id: "oop_nio_streams",
      course: "oop",
      topicIds: [
        "oop_22"
      ],
      match: /buffered stream|java nio|try-with-resources|autocloseable/,
      tag: "Buffered I/O & NIO",
      subtitle: "`BufferedReader` vs `FileReader`, `java.nio.file` (`Path`/`Files`) ও `try-with-resources` (`AutoCloseable`)",
      hook: "`FileReader` দিয়ে বড় ফাইল পড়লে এত স্লো হয় কেন, আর `finally`-তে `close()` না লিখেও ফাইল অটো ক্লোজ হয় কীভাবে?",
      roadmap: [
        "Unbuffered (`FileReader`) প্রতি ক্যারেক্টারে OS ডিস্ক কল করে (স্লো), আর **`BufferedReader`** বড় চাংক RAM-এ এনে পড়ে (ফাস্ট!)",
        "**`try-with-resources`** (`try (BufferedReader br = ...)`): ব্লক শেষেই অটো `close()` কল হয় — শর্ত: **`AutoCloseable`** ইমপ্লিমেন্ট থাকতে হবে",
        "রিসোর্স ক্লোজ হওয়ার অর্ডার: যে অর্ডারে খোলা হয়, তার **উল্টো অর্ডারে (LIFO)** ক্লোজ হয়!",
        "আধুনিক **Java NIO (`java.nio.file`)**: `Path.of(...)` ও `Files.readString(path)` / `Files.readAllLines(path)` এক লাইনে ফাইল রিড"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "OOP ফাইনাল প্রিপারেশন ক্লাসে ১০ মেগাবাইটের লগ ফাইল রিড করতে গিয়ে `FileReader`-এর স্পিড আর `close()` ভুলে যাওয়া নিয়ে কথা হচ্ছে।"
        },
        {
          speaker: "Shahadat",
          text: "`FileReader` আর `BufferedReader` তো দুটোই ফাইল পড়ে—আমি সরাসরি `FileReader` দিয়ে `read()` লুপ চালালেই তো কোড ছোট হয়, আলাদা বাফার নেওয়ার দরকার কী?"
        },
        {
          speaker: "Rashed",
          text: "আর `try-with-resources` ব্যবহার করলে `finally` ব্লকে `br.close()` লিখতে হয় না কেন? কোনো কাস্টম ক্লাস কি এর ভেতরে বসানো যায়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `FileReader` প্রতি ১ অক্ষর পড়ার জন্য হার্ডডিস্কে আলাদা সিস্টেম কল পাঠায়—১ লাখ অক্ষরে ১ লাখ বার ডিস্কে ধাক্কা! কিন্তু **`BufferedReader`** এক ধাক্কায় ৮ KB ডেটা RAM বাফারে তুলে এনে `readLine()` দেয়, তাই এটি অনেক গুণ ফাস্ট।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, `try (BufferedReader br = ...)`-এর ভেতর যেকোনো ক্লাস বসানো যায় যদি তা **`AutoCloseable`** ইন্টারফেস ইমপ্লিমেন্ট করে—ব্লক স্বাভাবিকভাবে শেষ হোক বা এক্সেপশন আসুক, JVM নিজেই **উল্টো অর্ডারে (LIFO)** `close()` কল করে রিসোর্স লিক আটকায়। আর আধুনিক **Java NIO (`Path`, `Files`)**-এ `Files.readString(Path.of(\"log.txt\"))` দিয়ে এক লাইনেই পুরো ফাইল পড়া যায়!"
        },
        {
          speaker: "Jalal Sir",
          text: "এক লাইনে মনে রাখো — **বড় ফাইলে সবসময় `BufferedReader` বা Java NIO (`Path`/`Files`), আর রিসোর্স লিক ঠেকাতে `AutoCloseable`-ভিত্তিক `try-with-resources`!**"
        }
      ],
      recap: [
        "`BufferedReader`/`BufferedWriter` মেমোরি বাফার ব্যবহার করে ডিস্ক I/O কল কমায়, তাই আনবাফার্ড স্ট্রিমের চেয়ে অনেক ফাস্ট।",
        "`try-with-resources` যেকোনো `AutoCloseable` রিসোর্স ব্লক শেষে উল্টো অর্ডারে (LIFO) অটো ক্লোজ করে।",
        "Java NIO (`java.nio.file.Path`, `Files`) আধুনিক ও সংক্ষিপ্ত ফাইল অপারেশন দেয়।"
      ],
      steps: [
        "**ধাপ 1:** Unbuffered (`FileReader`) প্রতি ক্যারেক্টারে OS ডিস্ক কল করে (স্লো), আর **`BufferedReader`** বড় চাংক RAM-এ এনে পড়ে (ফাস্ট!)",
        "**ধাপ 2:** **`try-with-resources`** (`try (BufferedReader br = ...)`): ব্লক শেষেই অটো `close()` কল হয় — শর্ত: **`AutoCloseable`** ইমপ্লিমেন্ট থাকতে হবে",
        "**ধাপ 3:** রিসোর্স ক্লোজ হওয়ার অর্ডার: যে অর্ডারে খোলা হয়, তার **উল্টো অর্ডারে (LIFO)** ক্লোজ হয়!",
        "**মনে রাখার সূত্র 1:** `BufferedReader`/`BufferedWriter` মেমোরি বাফার ব্যবহার করে ডিস্ক I/O কল কমায়, তাই আনবাফার্ড স্ট্রিমের চেয়ে অনেক ফাস্ট।",
        "**মনে রাখার সূত্র 2:** `try-with-resources` যেকোনো `AutoCloseable` রিসোর্স ব্লক শেষে উল্টো অর্ডারে (LIFO) অটো ক্লোজ করে।"
      ],
      quiz: [
        {
          q: "try-with-resources কোন ইন্টারফেস ইমপ্লিমেন্ট করা অবজেক্ট অটো-ক্লোজ করে?",
          options: [
            "Serializable",
            "AutoCloseable",
            "Runnable",
            "Comparable"
          ],
          answer: 1,
          explain: "AutoCloseable ইমপ্লিমেন্ট করা রিসোর্স স্বয়ংক্রিয়ভাবে ক্লোজ হয়।"
        },
        {
          q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?",
          options: [
            "Native .exe file",
            "Bytecode (.class file)",
            "Object (.obj file)",
            "Assembly file"
          ],
          answer: 1,
          explain: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।"
        }
      ]
    },
    {
      id: "stat_binomial_poisson",
      course: "stat",
      topicIds: [
        "stat_108"
      ],
      match: /binomial.*poisson|probability distribution|poisson distribution/,
      tag: "Binomial & Poisson",
      subtitle: "কখন Binomial ($n, p$), কখন Poisson ($\\lambda$), আর কখন Normal — পরীক্ষার অঙ্ক চেনার ৩ শর্ত",
      hook: "প্রশ্নে Probability Distribution-এর অঙ্ক দেখলেই বুঝি না—এখানে Binomial সূত্র বসাব নাকি Poisson সূত্র?",
      roadmap: [
        "**Binomial Distribution** (Discrete): নির্দিষ্ট $n$ বার ট্রায়াল, মাত্র ২ আউটকাম (Success/Failure), $P(X=x) = \\binom{n}{x}p^x q^{n-x}$, Mean $= np$, Variance $= npq$",
        "**Poisson Distribution** (Discrete — Rare Events): নির্দিষ্ট সময়/জায়গায় গড় ঘটনা $\\lambda$ দেওয়া থাকলে: $P(X=x) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$",
        "Poisson-এর বিখ্যাত শর্ট-কোয়েশ্চেন বৈশিষ্ট্য: **Mean = Variance = $\\lambda$** (সবসময় সমান!)",
        "**Normal Distribution** (Continuous): উচ্চতা, ওজন, পরীক্ষার মার্কস — বেল কার্ভ ($\\mu, \\sigma$)"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "স্ট্যাটিসটিক্স ক্লাসে কয়েন টস আর কল-সেন্টারে প্রতি ঘণ্টায় ফোন কলের দুটো অঙ্ক বোর্ডে লিখে দিয়েছেন শাম্মী ম্যাম।"
        },
        {
          speaker: "Shahadat",
          text: "দুটো অঙ্কেই তো ঘটনার সংখ্যা $x = 3$-এর প্রোবাবিলিটি চেয়েছে—আমি দুটোতেই Binomial বসিয়ে দিলেই তো হয়!"
        },
        {
          speaker: "Rashed",
          text: "কিন্তু কল-সেন্টারের অঙ্কে তো মোট ট্রায়াল $n$ দেওয়াই নেই, শুধু গড়ে ঘণ্টায় $\\lambda = 4$টা কল আসে বলেছে—এখানে কোন সূত্র বসবে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, এই পার্থক্যটাই আসল! যখন নির্দিষ্ট সংখ্যক ট্রায়াল $n$ (যেমন ১০ বার কয়েন টস) এবং প্রতিবার সাফল্যের সম্ভাবনা $p$ দেওয়া থাকে, তখন **Binomial**: $P(X=x) = \\binom{n}{x}p^x q^{n-x}$, যেখানে Mean $= np$ ও Variance $= npq$ (এখানে সবসময় Mean $>$ Variance)।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, যখন নির্দিষ্ট সময় বা স্পেসে **বিরল ঘটনার গড় হার $\\lambda$** দেওয়া থাকে (অর্থাৎ $n$ খুব বড়, $p$ খুব ছোট, $np = \\lambda$), তখন চোখ বন্ধ করে **Poisson**: $P(X=x) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$! মনে রাখবে, Poisson-এ **Mean = Variance = $\\lambda$**। আর ডেটা কন্টিনিউয়াস (উচ্চতা/মার্কস) হলেই সেটা **Normal Distribution**।"
        },
        {
          speaker: "Shammi Ma'am",
          text: "খুব সুন্দর! পরীক্ষার অঙ্ক চেনার শর্টকাট: **$n$ ও $p$ ফিক্সড → Binomial ($np, npq$); শুধু গড় রেট $\\lambda$ → Poisson (Mean = Var = $\\lambda$); কন্টিনিউয়াস ডেটা → Normal!**"
        }
      ],
      recap: [
        "Binomial (Discrete): নির্দিষ্ট $n$ ট্রায়াল ও $p$ থাকলে; Mean $= np$, Variance $= npq$ (Mean $>$ Variance)।",
        "Poisson (Discrete): নির্দিষ্ট সময়/এলাকায় গড় $\\lambda$ থাকলে ($n$ বড়, $p$ ছোট); $P(X=x) = e^{-\\lambda}\\lambda^x/x!$, Mean = Variance = $\\lambda$।",
        "Normal (Continuous): পরিমাপযোগ্য অবিচ্ছিন্ন ডেটার (উচ্চতা, নম্বর) জন্য বেল-শেপড কার্ভ।"
      ],
      steps: [
        "**ধাপ 1:** **Binomial Distribution** (Discrete): নির্দিষ্ট $n$ বার ট্রায়াল, মাত্র ২ আউটকাম (Success/Failure), $P(X=x) = \\binom{n}{x}p^x q^{n-x}$, Mean $= np$, Variance $= npq$",
        "**ধাপ 2:** **Poisson Distribution** (Discrete — Rare Events): নির্দিষ্ট সময়/জায়গায় গড় ঘটনা $\\lambda$ দেওয়া থাকলে: $P(X=x) = \\frac{e^{-\\lambda}\\lambda^x}{x!}$",
        "**ধাপ 3:** Poisson-এর বিখ্যাত শর্ট-কোয়েশ্চেন বৈশিষ্ট্য: **Mean = Variance = $\\lambda$** (সবসময় সমান!)",
        "**মনে রাখার সূত্র 1:** Binomial (Discrete): নির্দিষ্ট $n$ ট্রায়াল ও $p$ থাকলে; Mean $= np$, Variance $= npq$ (Mean $>$ Variance)।",
        "**মনে রাখার সূত্র 2:** Poisson (Discrete): নির্দিষ্ট সময়/এলাকায় গড় $\\lambda$ থাকলে ($n$ বড়, $p$ ছোট); $P(X=x) = e^{-\\lambda}\\lambda^x/x!$, Mean = Variance = $\\lambda$।"
      ],
      quiz: [
        {
          q: "Lambda Expression Java-র কোন ভার্সনে যুক্ত হয়?",
          options: [
            "Java 5",
            "Java 7",
            "Java 8",
            "Java 11"
          ],
          answer: 2,
          explain: "Java 8-এ Lambda ও Stream API যুক্ত হয়।"
        },
        {
          q: "সঠিক Lambda সিনট্যাক্স কোনটি?",
          options: [
            "(a, b) => a + b",
            "(a, b) -> a + b",
            "(a, b) :: a + b",
            "func(a, b) -> a + b"
          ],
          answer: 1,
          explain: "Java Lambda-তে -> অ্যারো অপারেটর ব্যবহৃত হয়।"
        }
      ]
    },
    {
      id: "ooplab_wrapper_casting",
      course: "oopLab",
      topicIds: [
        "oopLab_m11"
      ],
      match: /autoboxing.*upcasting|upcasting.*downcasting|classcastexception/,
      tag: "Wrapper & Casting Lab",
      subtitle: "Autoboxing/Unboxing (`Integer.valueOf`), Safe Upcasting বনাম `instanceof`-সুরক্ষিত Downcasting",
      hook: "`Animal a = new Dog();` কোনো কাস্ট ছাড়াই চলল, কিন্তু `(Cat) a` লিখতেই রানটাইমে `ClassCastException` খেল কেন?",
      roadmap: [
        "Wrapper & Autoboxing: `int` ↔ `Integer` (`Integer.valueOf(10)` অটো কনভার্ট); `ArrayList<Integer>`-এ প্রিমিটিভ সরাসরি চলে না",
        "**Upcasting (Child → Parent)**: `Animal a = new Dog();` — ১০০% সেফ, ইমপ্লিসিট (কাস্ট লাগে না), রানটাইম পলিমরফিজম দেয়",
        "**Downcasting (Parent → Child)**: `Dog d = (Dog) a;` — এক্সপ্লিসিট কাস্ট লাগে; আসল অবজেক্ট `Dog` না হলে **`ClassCastException`**!",
        "সেফটি গার্ড: ডাউনকাস্টের আগে সবসময় **`if (a instanceof Dog)`** (বা Java 16+ `if (a instanceof Dog d)`) চেক করো!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "OOP ল্যাব-১১-এ `Animal`, `Dog`, `Cat` হায়ারার্কি আর `ArrayList<Integer>` রান করতে গিয়ে রানটাইম এক্সেপশনে আটকে গেছে শাহাদাত।"
        },
        {
          speaker: "Shahadat",
          text: "`Animal a = new Dog();` লেখার পর আমি `Cat c = (Cat) a;` লিখলাম—কম্পাইলার তো কোনো এরর দিল না, কিন্তু রান করতেই `ClassCastException` হয়ে প্রোগ্রাম ক্র্যাশ!"
        },
        {
          speaker: "Rashed",
          text: "আর `Integer x = null; int y = x;` লিখলেও `NullPointerException` আসছে কেন? আর `ArrayList<int>` লেখা যায় না কেন?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `Animal a = new Dog();` হলো **Upcasting**—এটা সবসময় নিরাপদ। কিন্তু `(Cat) a` হলো **Downcasting**: কম্পাইলার শুধু দেখে `Cat` হলো `Animal`-এর চাইল্ড, কিন্তু রানটাইমে JVM দেখে হিপে আসল অবজেক্টটা `Dog`, `Cat` নয়—তাই **`ClassCastException`**! ডাউনকাস্টের আগে সবসময় **`if (a instanceof Cat)`** দিয়ে চেক করবে।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, Java-র কালেকশন (`ArrayList<T>`) শুধু অবজেক্ট নেয় বলে `int`-এর বদলে Wrapper ক্লাস **`Integer`** লাগে। `int` থেকে `Integer` হওয়া হলো **Autoboxing**, আর উল্টোটা **Unboxing** (`x.intValue()`)। তোমার `x` যখন `null`, তখন JVM ভেতরে `null.intValue()` ডাকতে গিয়েই **`NullPointerException`** খাচ্ছে!"
        },
        {
          speaker: "Jalal Sir",
          text: "ল্যাব ভাইভার গোল্ডেন রুল: **Upcasting = অটো ও সেফ; Downcasting = আগে `instanceof` চেক করো (নইলে `ClassCastException`); আর `null` Wrapper আনবক্স করলেই `NullPointerException`!**"
        }
      ],
      recap: [
        "Upcasting (`Parent p = new Child()`) ইমপ্লিসিট ও সবসময় নিরাপদ; Downcasting (`(Child) p`) করার আগে `instanceof` চেক জরুরি।",
        "আসল হিপ অবজেক্ট টাইপ না মিললে Downcasting রানটাইমে `ClassCastException` ছোড়ে।",
        "Autoboxing (`int` → `Integer`) ও Unboxing (`Integer` → `int`); `null` Wrapper আনবক্স করলে `NullPointerException` হয়।"
      ],
      steps: [
        "**ধাপ 1:** Wrapper & Autoboxing: `int` ↔ `Integer` (`Integer.valueOf(10)` অটো কনভার্ট); `ArrayList<Integer>`-এ প্রিমিটিভ সরাসরি চলে না",
        "**ধাপ 2:** **Upcasting (Child → Parent)**: `Animal a = new Dog();` — ১০০% সেফ, ইমপ্লিসিট (কাস্ট লাগে না), রানটাইম পলিমরফিজম দেয়",
        "**ধাপ 3:** **Downcasting (Parent → Child)**: `Dog d = (Dog) a;` — এক্সপ্লিসিট কাস্ট লাগে; আসল অবজেক্ট `Dog` না হলে **`ClassCastException`**!",
        "**মনে রাখার সূত্র 1:** Upcasting (`Parent p = new Child()`) ইমপ্লিসিট ও সবসময় নিরাপদ; Downcasting (`(Child) p`) করার আগে `instanceof` চেক জরুরি।",
        "**মনে রাখার সূত্র 2:** আসল হিপ অবজেক্ট টাইপ না মিললে Downcasting রানটাইমে `ClassCastException` ছোড়ে।"
      ],
      quiz: [
        {
          q: "Downcasting নিরাপদ করতে কোন অপারেটর দিয়ে টাইপ চেক করা হয়?",
          options: [
            "typeof",
            "instanceof",
            "is",
            "cast"
          ],
          answer: 1,
          explain: "instanceof চেক করলে ClassCastException এড়ানো যায়।"
        },
        {
          q: "কোনো মডিফায়ার না দিলে মেম্বারের অ্যাক্সেস স্কোপ কী হয়?",
          options: [
            "public",
            "private",
            "package-private (default)",
            "protected"
          ],
          answer: 2,
          explain: "ডিফল্ট অ্যাক্সেস শুধু একই প্যাকেজের ক্লাসগুলোকে অ্যাক্সেস দেয়।"
        }
      ]
    },
    {
      id: "eee_clamper_doubler",
      course: "eee",
      topicIds: [
        "eee_59"
      ],
      match: /clamper.*doubler|dc restorer|voltage doubler/,
      tag: "Clampers & Doublers",
      subtitle: "Positive/Negative Clamper (DC Restorer — শেপ বদলায় না, শুধু DC শিফট!) ও Voltage Doubler ($2V_m$)",
      hook: "Clipper ওয়েভফর্মের মাথা কেটে ফেলে, কিন্তু Clamper-এ একটা ক্যাপাসিটর যোগ করতেই পুরো ওয়েভফর্মটা না কেটেই ওপরে উঠে গেল কীভাবে?",
      roadmap: [
        "**Clamper (DC Restorer)**: ডায়োড + ক্যাপাসিটর + রেজিস্টর; AC সিগন্যালের **আকৃতি ও $V_{p-p}$ বদলায় না**, শুধু পুরো সিগন্যালকে ওপরে/নিচে শিফট করে!",
        "শর্ত: টাইম কনস্ট্যান্ট **$\\tau = RC \\gg T$** (সাধারণত $5RC \\gg T/2$) হতে হবে যেন ক্যাপাসিটর ডিসচার্জ না হয়ে DC ভোল্টেজ ধরে রাখে",
        "দিক চেনার ট্রিক: ডায়োডের তীর **ওপরে** → **Positive Clamper** ($0$ থেকে $+2V_m$); ডায়োডের তীর **নিচে** → **Negative Clamper** ($0$ থেকে $-2V_m$)",
        "**Half-Wave Voltage Doubler**: একটি Clamper স্টেজ + একটি Peak Rectifier স্টেজ → আউটপুটে **$V_{DC} \\approx 2V_m$**!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "EEE লেকচার-১১-এ বোর্ডে একটা Clamper আর একটা Voltage Doubler সার্কিট পাশাপাশি এঁকে ওয়েভফর্ম শিফট দেখাচ্ছেন রাফা ম্যাম।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, Clamper-এও তো ডায়োড আর রেজিস্টর আছে—তাহলে এটা Clipper-এর মতো সিগন্যালের পজিটিভ বা নেগেটিভ অংশ কেটে দেয় না কেন? আর পিক-টু-পিক ভোল্টেজ কি কমে যায়?"
        },
        {
          speaker: "Rashed",
          text: "আর Voltage Doubler কোনো ট্রান্সফরমার ছাড়াই ইনপুট পিক $V_m$ থেকে কীভাবে দ্বিগুণ $2V_m$ DC বানিয়ে ফেলে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, Clamper-এর জাদুটাই হলো সিরিজের **ক্যাপাসিটর $C$**! ফরওয়ার্ড বায়াসে ক্যাপাসিটর দ্রুত $V_m$ ভোল্টেজে চার্জ হয়ে যায়, আর রিভার্স বায়াসে বড় টাইম কনস্ট্যান্ট **$\\tau = RC \\gg T$**-এর কারণে চার্জ ছাড়তে পারে না। ফলে ক্যাপাসিটর একটা ফিক্সড DC ব্যাটারির মতো ইনপুটের সাথে যোগ হয়ে পুরো সিগন্যালকে ওপরে বা নিচে শিফট করে—**$V_{p-p}$ একদমই বদলায় না!**"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, **Voltage Doubler** আসলে দুটো স্টেজের জুটি: প্রথম স্টেজ (একটি Positive Clamper) ইনপুটকে $0$ থেকে $+2V_m$-এ তুলে দেয়, আর দ্বিতীয় স্টেজের ডায়োড ও ফিল্টার ক্যাপাসিটর ওই $2V_m$ পিকটা ধরে রেখে আউটপুটে প্রায় **$2V_m$ DC** দেয়! ডায়োডের তীর ওপরে মানে Positive Clamper, নিচে মানে Negative Clamper—এই ট্রিকটা মনে রেখো।"
        },
        {
          speaker: "Rafa Ma'am",
          text: "চমৎকার! পরীক্ষার মূল সূত্র: **Clamper = DC Restorer ($V_{p-p}$ অপরিবর্তিত, $\\tau = RC \\gg T$); আর Clamper + Peak Detector = $2V_m$ Voltage Doubler!**"
        }
      ],
      recap: [
        "Clamper (DC Restorer) সিগন্যালের শেপ বা $V_{p-p}$ না কেটেই পুরো ওয়েভফর্মে DC লেভেল শিফট করে।",
        "সঠিক ক্ল্যাম্পিংয়ের জন্য ডিসচার্জ টাইম কনস্ট্যান্ট $\\tau = RC \\gg T$ হতে হবে।",
        "Voltage Doubler একটি Clamper এবং একটি Peak Rectifier ক্যাসকেড করে প্রায় $2V_m$ DC আউটপুট তৈরি করে।"
      ],
      steps: [
        "**ধাপ 1:** **Clamper (DC Restorer)**: ডায়োড + ক্যাপাসিটর + রেজিস্টর; AC সিগন্যালের **আকৃতি ও $V_{p-p}$ বদলায় না**, শুধু পুরো সিগন্যালকে ওপরে/নিচে শিফট করে!",
        "**ধাপ 2:** শর্ত: টাইম কনস্ট্যান্ট **$\\tau = RC \\gg T$** (সাধারণত $5RC \\gg T/2$) হতে হবে যেন ক্যাপাসিটর ডিসচার্জ না হয়ে DC ভোল্টেজ ধরে রাখে",
        "**ধাপ 3:** দিক চেনার ট্রিক: ডায়োডের তীর **ওপরে** → **Positive Clamper** ($0$ থেকে $+2V_m$); ডায়োডের তীর **নিচে** → **Negative Clamper** ($0$ থেকে $-2V_m$)",
        "**মনে রাখার সূত্র 1:** Clamper (DC Restorer) সিগন্যালের শেপ বা $V_{p-p}$ না কেটেই পুরো ওয়েভফর্মে DC লেভেল শিফট করে।",
        "**মনে রাখার সূত্র 2:** সঠিক ক্ল্যাম্পিংয়ের জন্য ডিসচার্জ টাইম কনস্ট্যান্ট $\\tau = RC \\gg T$ হতে হবে।"
      ],
      quiz: [
        {
          q: "Java-তে মেথড আর্গুমেন্ট কীভাবে পাস হয়?",
          options: [
            "Pass-by-Reference",
            "Always Pass-by-Value",
            "Primitives by value, Objects by ref",
            "Pointer passing"
          ],
          answer: 1,
          explain: "Java সবসময় Pass-by-Value (অবজেক্টের ক্ষেত্রে রেফারেন্স ভ্যালু কপি হয়)।"
        },
        {
          q: "ক্লাসে A(int x) কনস্ট্রাক্টর আছে কিন্তু A() নেই। new A() লিখলে কী হবে?",
          options: [
            "x=0 হবে",
            "Compile Error",
            "Runtime Exception",
            "null রিটার্ন হবে"
          ],
          answer: 1,
          explain: "যেকোনো কাস্টম কনস্ট্রাক্টর থাকলে কম্পাইলার ডিফল্ট no-arg কনস্ট্রাক্টর দেয় না।"
        }
      ]
    },
    {
      id: "eeelab_dso_fg_diode",
      course: "eeeLab",
      topicIds: [
        "eeeLab_152"
      ],
      match: /oscilloscope|function generator|dso|v\/div|time\/div/,
      tag: "DSO, FG & Diode Lab",
      subtitle: "DSO গ্রিড হিসাব (`V/div`, `Time/div`, AC vs DC Coupling) ও P-N Diode I-V কার্ভ (`0.7V` Knee)",
      hook: "Function Generator-এ `1 kHz`, `4 Vpp` সেট করলাম—অসিলোস্কোপের স্ক্রিনে ছোট্ট দাগ গুনে কীভাবে প্রমাণ করব যে মানটা ঠিক আছে?",
      roadmap: [
        "**DSO ভোল্টেজ মাপা**: $V_{p-p} = (\\text{লম্বালম্বি ঘর সংখ্যা}) \\times (\\text{Volts/div})$, আর সাইন ওয়েভে $V_{rms} = \\frac{V_p}{\\sqrt{2}}$",
        "**DSO ফ্রিকোয়েন্সি মাপা**: পর্যায়কাল $T = (\\text{আড়াআড়ি ১ পূর্ণ সাইকেলের ঘর}) \\times (\\text{Time/div})$, ফ্রিকোয়েন্সি $f = \\frac{1}{T}$",
        "**AC vs DC Coupling**: **DC** তে পুরো সিগন্যাল (AC + DC offset) দেখায়; **AC** তে DC কম্পোনেন্ট ব্লক করে শুধু AC রিপল দেখায়!",
        "**P-N Diode I-V ল্যাব**: সিলিকন ডায়োডে `0.7V` (Knee Voltage)-এর পর কারেন্ট হঠাৎ বেড়ে যায় — তাই সিরিজে **Current-Limiting রেজিস্টর** বাধ্যতামূলক!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "EEE Lab Exp-1-এ প্রথমবার Digital Storage Oscilloscope (DSO) আর Function Generator চালু করে ব্রেডবোর্ডে 1N4007 ডায়োডের I-V কার্ভ মাপছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমি Function Generator থেকে `2 V` DC অফসেটসহ সাইন ওয়েভ দিলাম, কিন্তু DSO-তে ওয়েভটা `0V` লাইনেই আছে—অফসেটটা গায়েব হলো কোথায়? আর `Vpp` হিসাব করব কীভাবে?"
        },
        {
          speaker: "Rashed",
          text: "আর P-N ডায়োডের I-V এক্সপেরিমেন্টে ডায়োডের সাথে সিরিজে একটা `1kΩ` রেজিস্টর না দিয়ে সরাসরি পাওয়ার সাপ্লাইয়ে `2V` দিলে কী হবে?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, তোমার DSO চ্যানেলটা **AC Coupling**-এ সেট করা! AC Coupling ভেতরের ক্যাপাসিটর দিয়ে DC অংশটা ব্লক করে দেয়—**DC Coupling**-এ নিলেই অফসেট দেখাবে। আর স্ক্রিনে যদি ওয়েভটা লম্বায় ৪ ঘর জুড়ে থাকে এবং স্কেল `1 V/div` হয়, তবে $V_{p-p} = 4 \\times 1 = 4\\text{ V}$; আর ১ সাইকেল ২ ঘর এবং `0.5 ms/div` হলে $T = 1\\text{ ms} \\Rightarrow f = 1\\text{ kHz}$!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, সিলিকন ডায়োডের **`0.7V` Knee Voltage** পার হলেই ডায়নামিক রেজিস্ট্যান্স প্রায় শূন্য হয়ে কারেন্ট এক্সপোনেনশিয়ালি বেড়ে যায়! তাই সিরিজে `1kΩ` কারেন্ট-লিমিটিং রেজিস্টর না দিলে `2V`-এই অতিরিক্ত কারেন্টে ডায়োড পুড়ে যাবে। আর প্রোব `10x`-এ থাকলে DSO মেনুতেও `10x` ম্যাচ করতে ভুলো না!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "একদম ঠিক! ল্যাব-১-এর ৩টি মূল নিয়ম: **`Vpp = ঘরের সংখ্যা × V/div`, DC অফসেট দেখতে DC Coupling, আর ডায়োড I-V-তে সিরিজে কারেন্ট-লিমিটিং রেজিস্টর বাধ্যতামূলক!**"
        }
      ],
      recap: [
        "DSO হিসাব: $V_{p-p} = \\text{Vertical divs} \\times (\\text{V/div})$, $T = \\text{Horizontal divs} \\times (\\text{Time/div})$, $f = 1/T$।",
        "DC Coupling পুরো সিগন্যাল (AC + DC) দেখায়; AC Coupling শুধু AC অংশ দেখায় (DC ব্লক করে)।",
        "P-N ডায়োড I-V পরীক্ষায় `0.7V`-এর পর কারেন্ট হঠাৎ বেড়ে যায় বলে সিরিজে কারেন্ট-লিমিটিং রেজিস্টর দিতে হয়।"
      ],
      steps: [
        "**ধাপ 1:** **DSO ভোল্টেজ মাপা**: $V_{p-p} = (\\text{লম্বালম্বি ঘর সংখ্যা}) \\times (\\text{Volts/div})$, আর সাইন ওয়েভে $V_{rms} = \\frac{V_p}{\\sqrt{2}}$",
        "**ধাপ 2:** **DSO ফ্রিকোয়েন্সি মাপা**: পর্যায়কাল $T = (\\text{আড়াআড়ি ১ পূর্ণ সাইকেলের ঘর}) \\times (\\text{Time/div})$, ফ্রিকোয়েন্সি $f = \\frac{1}{T}$",
        "**ধাপ 3:** **AC vs DC Coupling**: **DC** তে পুরো সিগন্যাল (AC + DC offset) দেখায়; **AC** তে DC কম্পোনেন্ট ব্লক করে শুধু AC রিপল দেখায়!",
        "**মনে রাখার সূত্র 1:** DSO হিসাব: $V_{p-p} = \\text{Vertical divs} \\times (\\text{V/div})$, $T = \\text{Horizontal divs} \\times (\\text{Time/div})$, $f = 1/T$।",
        "**মনে রাখার সূত্র 2:** DC Coupling পুরো সিগন্যাল (AC + DC) দেখায়; AC Coupling শুধু AC অংশ দেখায় (DC ব্লক করে)।"
      ],
      quiz: [
        {
          q: "সার্কিটে কারেন্ট মাপতে অ্যামিটার/মাল্টিমিটার কীভাবে লাগাতে হয়?",
          options: [
            "Parallel-এ",
            "Series-এ",
            "পাওয়ার বন্ধ করে",
            "গ্রাউন্ড ছাড়া"
          ],
          answer: 1,
          explain: "কারেন্ট মাপতে সর্বদা Series-এ এবং ভোল্টেজ মাপতে Parallel-এ লাগাতে হয়।"
        },
        {
          q: "5V ইনপুটে সিলিকন ডায়োড OR গেটের আউটপুট ~4.3V আসে কেন?",
          options: [
            "রেজিস্টর নষ্ট",
            "সিলিকন ডায়োডের 0.7V ফরওয়ার্ড ড্রপ",
            "ব্যাটারি লো",
            "শর্ট সার্কিট"
          ],
          answer: 1,
          explain: "সিলিকন ডায়োডে প্রায় 0.7V ভোল্টেজ ড্রপ হয় (5 − 0.7 = 4.3V)।"
        }
      ]
    },
    {
      id: "eeelab_mosfet_switch",
      course: "eeeLab",
      topicIds: [
        "eeeLab_f8"
      ],
      match: /enhancement mosfet|bs170|irf540|mosfet.*switch|mosfet.*inverter/,
      tag: "MOSFET Switch & Inverter",
      subtitle: "Enhancement N-MOSFET (`BS170`/`IRF540`), $V_{GS}$ বনাম $V_{th}$, Logic Inverter ও Floating Gate ফাঁদ",
      hook: "ব্রেডবোর্ডে MOSFET-এর Gate থেকে ইনপুট তার খুলে ফেললাম—তবুও LED টা জ্বলেই আছে কেন? BJT হলে তো সাথে সাথে নিভে যেত!",
      roadmap: [
        "**Voltage-Controlled Device**: BJT চলে বেস কারেন্ট ($I_B$) দিয়ে, কিন্তু MOSFET চলে গেট ভোল্টেজ ($V_{GS}$) দিয়ে — গেট কারেন্ট **$I_G \\approx 0$**!",
        "**Cutoff (OFF)**: $V_{GS} < V_{th}$ → ড্রেন-সোর্স Open → লোড OFF, Inverter আউটপুট $V_{out} \\approx +V_{DD}$ (**HIGH**)",
        "**Triode/Ohmic (ON)**: $V_{GS} > V_{th}$ → ড্রেন-সোর্স শর্ট ($R_{DS(on)}$ খুব কম) → লোড ON, Inverter আউটপুট $V_{out} \\approx 0\\text{ V}$ (**LOW**)",
        "**Floating Gate Trap**: গেটের ইনসুলেটেড $\\text{SiO}_2$ স্তর চার্জ ধরে রাখে → তাই গেট থেকে GND-এ **Pull-Down রেজিস্টর (`10kΩ`–`100kΩ`)** দিতেই হয়!"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "ল্যাব-২২-এ `BS170`/`IRF540` N-Channel Enhancement MOSFET দিয়ে সুইচ ও NOT গেট (ইনভার্টার) বানিয়ে অবাক হয়ে গেছে শাহাদাত।"
        },
        {
          speaker: "Shahadat",
          text: "ম্যাম, আমি Gate-এ `+5V` দিয়ে LED জ্বালালাম, তারপর Gate-এর তারটা খুলে ফেললাম—কিন্তু LED নিভছে না! এমনকি আঙুল ছোঁয়ালেই জ্বলে-নেভে! MOSFET কি নষ্ট?"
        },
        {
          speaker: "Rashed",
          text: "আর এই MOSFET সার্কিটটা কীভাবে NOT গেট (Logic Inverter) হিসেবে কাজ করে? কোন রিজিয়নে এটাকে সুইচ হিসেবে চালানো হয়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, MOSFET একদম ঠিক আছে! এর Gate-এ ইনসুলেটেড $\\text{SiO}_2$ স্তর থাকায় এটা ক্ষুদ্র ক্যাপাসিটরের মতো চার্জ ধরে রাখে (তাই $I_G \\approx 0$)। তার খুলে রাখলে Gate **Floating** হয়ে আগের `+5V` চার্জ বা হাতের স্ট্যাটিক চার্জ ধরে রাখে! এখনই Gate থেকে GND-এ একটা **`10kΩ` Pull-Down রেজিস্টর** লাগাও—তার খুললেই চার্জ ডিসচার্জ হয়ে LED সাথে সাথে নিভে যাবে।"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, সুইচ ও **Logic Inverter** হিসেবে MOSFET চলে দুই প্রান্তে: (১) ইনপুট LOW ($V_{GS} < V_{th}$) → **Cutoff (OFF)** → ড্রেন রেজিস্টর $R_D$ দিয়ে আউটপুট **$+V_{DD}$ (HIGH)**। (২) ইনপুট HIGH ($V_{GS} > V_{th}$) → **Triode/Ohmic (ON)** → ড্রেন সরাসরি GND-এ টেনে আনে, আউটপুট **$0\\text{ V}$ (LOW)**। ব্যস, `0` দিলে `1`, `1` দিলে `0`!"
        },
        {
          speaker: "Mahjabin Ma'am",
          text: "পারফেক্ট! ভাইভার জন্য মনে রেখো: **MOSFET = Voltage-Controlled ($I_G \\approx 0$), সুইচ চলে Cutoff ও Triode রিজিয়নে, আর Floating Gate আটকাতে Pull-Down রেজিস্টর মাস্ট!**"
        }
      ],
      recap: [
        "Enhancement N-MOSFET ভোল্টেজ-কন্ট্রোল্ড ($I_G \\approx 0$): $V_{GS} < V_{th}$ হলে OFF (Cutoff), $V_{GS} > V_{th}$ হলে ON (Triode)।",
        "Logic Inverter: ইনপুট `0` → MOSFET OFF → আউটপুট `HIGH` (`+VDD`); ইনপুট `1` → MOSFET ON → আউটপুট `LOW` (`0V`)।",
        "গেট ফ্লোটিং রাখলে স্ট্যাটিক চার্জে সুইচ আটকে থাকে—সবসময় গেটে Pull-Down রেজিস্টর (`10kΩ`–`100kΩ`) দাও।"
      ],
      steps: [
        "**ধাপ 1:** **Voltage-Controlled Device**: BJT চলে বেস কারেন্ট ($I_B$) দিয়ে, কিন্তু MOSFET চলে গেট ভোল্টেজ ($V_{GS}$) দিয়ে — গেট কারেন্ট **$I_G \\approx 0$**!",
        "**ধাপ 2:** **Cutoff (OFF)**: $V_{GS} < V_{th}$ → ড্রেন-সোর্স Open → লোড OFF, Inverter আউটপুট $V_{out} \\approx +V_{DD}$ (**HIGH**)",
        "**ধাপ 3:** **Triode/Ohmic (ON)**: $V_{GS} > V_{th}$ → ড্রেন-সোর্স শর্ট ($R_{DS(on)}$ খুব কম) → লোড ON, Inverter আউটপুট $V_{out} \\approx 0\\text{ V}$ (**LOW**)",
        "**মনে রাখার সূত্র 1:** Enhancement N-MOSFET ভোল্টেজ-কন্ট্রোল্ড ($I_G \\approx 0$): $V_{GS} < V_{th}$ হলে OFF (Cutoff), $V_{GS} > V_{th}$ হলে ON (Triode)।",
        "**মনে রাখার সূত্র 2:** Logic Inverter: ইনপুট `0` → MOSFET OFF → আউটপুট `HIGH` (`+VDD`); ইনপুট `1` → MOSFET ON → আউটপুট `LOW` (`0V`)।"
      ],
      quiz: [
        {
          q: "MOSFET-এর আদর্শ Gate কারেন্ট (I_G) কত?",
          options: [
            "10 mA",
            "1 mA",
            "0 A (শূন্য)",
            "100 mA"
          ],
          answer: 2,
          explain: "SiO2 ইনসুলেশনের কারণে MOSFET-এর Gate কারেন্ট প্রায় শূন্য।"
        },
        {
          q: "BJT সুইচ ON (Saturation) অবস্থায় V_CE(sat) প্রায় কত থাকে?",
          options: [
            "12V",
            "5V",
            "0.2V",
            "0.7V"
          ],
          answer: 2,
          explain: "স্যাচুরেশন মোডে V_CE(sat) প্রায় 0.2V হয়।"
        }
      ]
    },
    {
      id: "cad_adder_subtractor",
      course: "cad",
      topicIds: [
        "cad_42"
      ],
      match: /adder-subtractor|binary incrementer|2's complement.*adder/,
      tag: "Adder-Subtractor & ALU",
      subtitle: "XOR গেট + মোড বিট `M` দিয়ে একই সার্কিটে যোগ-বিয়োগ, Signed Overflow ($C_n \\oplus C_{n-1}$) ও Incrementer",
      hook: "একই 4-bit Full Adder সার্কিটে মাত্র চারটা XOR গেট আর একটা কন্ট্রোল বিট `M` যোগ করলেই সেটা যোগ আর বিয়োগ দুটোই করে কীভাবে?",
      roadmap: [
        "**Controlled Inverter (XOR Trick)**: $B_i \\oplus 0 = B_i$ (অপরিবর্তিত), আর $B_i \\oplus 1 = B_i'$ (1's Complement ইনভার্ট!)",
        "**Mode `M = 0` (Addition)**: $C_0 = 0$, XOR দেয় $B$ → আউটপুট $= A + B$",
        "**Mode `M = 1` (Subtraction)**: $C_0 = 1$, XOR দেয় $B'$ → আউটপুট $= A + B' + 1 = A + (-B)$ (**2's Complement Subtraction**!)",
        "**Signed Overflow ($V$)**: $V = C_n \\oplus C_{n-1}$ (শেষ ক্যারি-আউট ও শেষ ক্যারি-ইন আলাদা হলেই ওভারফ্লো!); **Incrementer** বানাতে লাগে ৪টা Half Adder"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "CAD লেকচার-৯-এ Morris Mano-র 4-bit Binary Adder-Subtractor ডায়াগ্রাম দেখে `M` লাইনটা $C_0$-এ কেন গেল তা নিয়ে ভাবছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "স্যার, বিয়োগ করার জন্য আমরা তো XOR গেট দিয়ে `B`-কে উল্টিয়ে 1's Complement বানালাম—কিন্তু 2's Complement করতে যে `+1` লাগে, তার জন্য কি আলাদা আরেকটা Adder বসাতে হবে?"
        },
        {
          speaker: "Rashed",
          text: "আর Signed সংখ্যা যোগ-বিয়োগে **Overflow** হয়েছে কি না সেটা কি শুধু শেষ ক্যারি $C_4 = 1$ দেখলেই বোঝা যায়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, আলাদা Adder লাগবে না! লক্ষ্য করো, মোড সিগন্যাল **`M`** একসাথে সব XOR গেটে আর প্রথম Full Adder-এর ইনপুট ক্যারি **$C_0$**-এ ঢুকেছে! তাই `M = 0` হলে $A + B + 0$, আর `M = 1` হলে XOR দেয় $B'$ এবং $C_0$ দেয় `+1`—অর্থাৎ এক ক্লিকেই **$A + B' + 1$ (2's Complement বিয়োগ)**!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, সাবধান! Unsigned সংখ্যায় শেষ ক্যারি $C_4 = 1$ মানেই Overflow, কিন্তু **Signed 2's Complement**-এ নয়! Signed Overflow ডিটেক্ট করতে শেষ স্টেজের ক্যারি-ইন ($C_3$) ও ক্যারি-আউট ($C_4$) XOR করতে হয়: **$V = C_4 \\oplus C_3$** (`1` হলেই Overflow)। আর শুধু `+1` করার **4-bit Binary Incrementer**-এ Full Adder লাগে না—৪টা **Half Adder** দিয়েই হয়ে যায়!"
        },
        {
          speaker: "Bipul Sir",
          text: "একদম খাঁটি! পরীক্ষার জন্য ৩ লাইন: **`M=0` → $A+B$, `M=1` → $A+B'+1$; Signed Overflow $V = C_n \\oplus C_{n-1}$; আর Incrementer = Half Adders!**"
        }
      ],
      recap: [
        "4-bit Adder-Subtractor: XOR গেট ও $C_0$-এ কন্ট্রোল বিট `M` দিলে `M=0` যোগ ($A+B$) এবং `M=1` 2's Complement বিয়োগ ($A+B'+1$) করে।",
        "Signed 2's Complement Overflow সূত্র: $V = C_n \\oplus C_{n-1}$ (শুধু $C_n$ দেখে বলা যাবে না)।",
        "4-bit Binary Incrementer (সংখ্যা $+1$ করতে) ৪টি Half Adder ক্যাসকেড করে বানানো হয়।"
      ],
      steps: [
        "**ধাপ 1:** **Controlled Inverter (XOR Trick)**: $B_i \\oplus 0 = B_i$ (অপরিবর্তিত), আর $B_i \\oplus 1 = B_i'$ (1's Complement ইনভার্ট!)",
        "**ধাপ 2:** **Mode `M = 0` (Addition)**: $C_0 = 0$, XOR দেয় $B$ → আউটপুট $= A + B$",
        "**ধাপ 3:** **Mode `M = 1` (Subtraction)**: $C_0 = 1$, XOR দেয় $B'$ → আউটপুট $= A + B' + 1 = A + (-B)$ (**2's Complement Subtraction**!)",
        "**মনে রাখার সূত্র 1:** 4-bit Adder-Subtractor: XOR গেট ও $C_0$-এ কন্ট্রোল বিট `M` দিলে `M=0` যোগ ($A+B$) এবং `M=1` 2's Complement বিয়োগ ($A+B'+1$) করে।",
        "**মনে রাখার সূত্র 2:** Signed 2's Complement Overflow সূত্র: $V = C_n \\oplus C_{n-1}$ (শুধু $C_n$ দেখে বলা যাবে না)।"
      ],
      quiz: [
        {
          q: "javac কম্পাইলার .java ফাইল কম্পাইল করে কী তৈরি করে?",
          options: [
            "Native .exe file",
            "Bytecode (.class file)",
            "Object (.obj file)",
            "Assembly file"
          ],
          answer: 1,
          explain: "javac সোর্স কোডকে প্ল্যাটফর্ম-ইন্ডিপেন্ডেন্ট Bytecode (.class)-এ রূপান্তর করে।"
        },
        {
          q: "একই প্রসেসের থ্রেডগুলো কোন মেমোরি শেয়ার করে?",
          options: [
            "Stack",
            "Heap",
            "PC Register",
            "কোনোটাই নয়"
          ],
          answer: 1,
          explain: "থ্রেডগুলো Heap শেয়ার করে কিন্তু প্রতিটি থ্রেডের নিজস্ব Stack থাকে।"
        }
      ]
    },
    {
      id: "ooplab_swing_layouts",
      course: "oopLab",
      topicIds: [
        "oopLab_f9"
      ],
      match: /jframe.*jpanel|layout manager|borderlayout|flowlayout|gridlayout/,
      tag: "Swing GUI & Layouts",
      subtitle: "`JFrame` vs `JPanel`, Default Layouts (`BorderLayout`/`FlowLayout`/`GridLayout`), EDT ও `EXIT_ON_CLOSE`",
      hook: "`JFrame`-এ দুটো `JButton` অ্যাড করলাম—কিন্তু স্ক্রিনে শুধু ২য় বাটনটাই পুরো উইন্ডো জুড়ে দেখাচ্ছে, ১ম বাটনটা গেল কোথায়?",
      roadmap: [
        "**`JFrame`-এর Default Layout = `BorderLayout`**: পজিশন না বললে সব কম্পোনেন্ট `CENTER`-এ বসে আগেরটাকে ঢেকে দেয়!",
        "**`JPanel`-এর Default Layout = `FlowLayout`** (পাশাপাশি সাজায়), আর টেবিল/ক্যালকুলেটরের জন্য **`GridLayout(rows, cols)`**",
        "সঠিক উইন্ডো ক্লোজ: **`frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)`** না দিলে উইন্ডো কাটলেও ব্যাকগ্রাউন্ডে JVM চলতেই থাকে!",
        "থ্রেড-সেফ GUI স্টার্ট: সবসময় **`SwingUtilities.invokeLater(...)`** (Event Dispatch Thread — EDT)-এ ফ্রেম বানাও"
      ],
      dialogue: [
        {
          speaker: "Narrator",
          text: "OOP ল্যাব-২৩-এ প্রথম Java Swing ক্যালকুলেটর উইন্ডো বানাতে গিয়ে বাটন গায়েব হওয়া আর প্রোগ্রাম না থামার সমস্যায় পড়েছে সবাই।"
        },
        {
          speaker: "Shahadat",
          text: "স্যার, আমি `frame.add(btn1); frame.add(btn2);` লিখলাম—রান করলে শুধু `btn2` পুরো স্ক্রিন জুড়ে আসছে! `btn1` কোথায় হারাল? আর ক্রস (X) চেপে উইন্ডো কাটলেও IDE-র লাল Stop বাটন জ্বলেই আছে!"
        },
        {
          speaker: "Rashed",
          text: "তাহলে `JFrame` আর `JPanel`-এর ডিফল্ট লেআউট কোনটা? আর ফ্রেম তৈরির সময় `SwingUtilities.invokeLater()` কেন ব্যবহার করতে বলা হয়?",
          role: "question"
        },
        {
          speaker: "Abdullah",
          text: "Shahadat, `JFrame`-এর ডিফল্ট লেআউট হলো **`BorderLayout`**—পজিশন না বললে `add()` সবকিছু `BorderLayout.CENTER`-এ বসায়, ফলে `btn2` গিয়ে `btn1`-কে ঢেকে দিয়েছে! তাই `BorderLayout.NORTH`/`SOUTH` বলে দাও, অথবা বাটনগুলো একটা **`JPanel`**-এ রাখো (যার ডিফল্ট **`FlowLayout`**)। আর উইন্ডো কাটলে প্রোগ্রাম বন্ধ করতে **`frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)`** দিতেই হবে!"
        },
        {
          speaker: "Hussain",
          text: "আর Rashed, ক্যালকুলেটরের বাটন সাজাতে সেরা হলো **`GridLayout(4, 4)`**। আর Swing কম্পোনেন্টগুলো থ্রেড-সেফ নয়—তাই সব GUI আপডেট একটা স্পেশাল থ্রেড **Event Dispatch Thread (EDT)**-এ চালাতে **`SwingUtilities.invokeLater(() -> new MyFrame())`** ব্যবহার করা হয়। আরেকটা টিপ: `setVisible(true)` সব কম্পোনেন্ট `add()` করার পর একদম শেষে কল করবে!"
        },
        {
          speaker: "Jalal Sir",
          text: "একদম পারফেক্ট! Swing ল্যাবের ৪ শর্ত: **`JFrame` = `BorderLayout`, `JPanel` = `FlowLayout`, `EXIT_ON_CLOSE` ভুলো না, আর `SwingUtilities.invokeLater`-এ EDT দিয়ে চালু করো!**"
        }
      ],
      recap: [
        "`JFrame`-এর ডিফল্ট লেআউট `BorderLayout` (পজিশন না দিলে `CENTER`-এ ওভাররাইট হয়); `JPanel`-এর ডিফল্ট `FlowLayout`।",
        "`frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)` না দিলে উইন্ডো বন্ধ হলেও JVM ব্যাকগ্রাউন্ডে চলতে থাকে।",
        "Swing GUI সবসময় `SwingUtilities.invokeLater(...)` (EDT) দিয়ে শুরু করো এবং `setVisible(true)` শেষে কল করো।"
      ],
      steps: [
        "**ধাপ 1:** **`JFrame`-এর Default Layout = `BorderLayout`**: পজিশন না বললে সব কম্পোনেন্ট `CENTER`-এ বসে আগেরটাকে ঢেকে দেয়!",
        "**ধাপ 2:** **`JPanel`-এর Default Layout = `FlowLayout`** (পাশাপাশি সাজায়), আর টেবিল/ক্যালকুলেটরের জন্য **`GridLayout(rows, cols)`**",
        "**ধাপ 3:** সঠিক উইন্ডো ক্লোজ: **`frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)`** না দিলে উইন্ডো কাটলেও ব্যাকগ্রাউন্ডে JVM চলতেই থাকে!",
        "**মনে রাখার সূত্র 1:** `JFrame`-এর ডিফল্ট লেআউট `BorderLayout` (পজিশন না দিলে `CENTER`-এ ওভাররাইট হয়); `JPanel`-এর ডিফল্ট `FlowLayout`।",
        "**মনে রাখার সূত্র 2:** `frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)` না দিলে উইন্ডো বন্ধ হলেও JVM ব্যাকগ্রাউন্ডে চলতে থাকে।"
      ],
      quiz: [
        {
          q: "JFrame-এর ডিফল্ট Layout Manager কোনটি?",
          options: [
            "FlowLayout",
            "GridLayout",
            "BorderLayout",
            "BoxLayout"
          ],
          answer: 2,
          explain: "JFrame-এর কন্টেন্ট পেইনের ডিফল্ট লেআউট হলো BorderLayout।"
        },
        {
          q: "Java-তে অ্যারের দৈর্ঘ্য জানার সঠিক সিনট্যাক্স কোনটি?",
          options: [
            "arr.length()",
            "arr.size()",
            "arr.length",
            "len(arr)"
          ],
          answer: 2,
          explain: "অ্যারের ক্ষেত্রে .length একটি ফিল্ড; String-এ .length() মেথড।"
        }
      ]
    }
  ];
  window.BLOG_STORIES.push(...EXTRA_STORIES);
})();
