/* CSE-66 Study Hub — Dedicated Per-Topic Blog Stories (Batch 1: OOP L-7/L-8, DBMS Theory, DBMS Lab) */
(function () {
  if (!window.BLOG_STORIES) window.BLOG_STORIES = [];
  const EXTRA_STORIES = [
    // ==================== OOP: L-7 Wrapper Classes & Type Casting ====================
    {
      id: "oop_wrapper_casting",
      course: "oop",
      topicIds: ["oop_12"],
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
      ]
    },

    // ==================== OOP: L-8 Arrays, Varargs & Matrix ====================
    {
      id: "oop_arrays_varargs",
      course: "oop",
      topicIds: ["oop_13"],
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
      ]
    },

    // ==================== DBMS Theory: ER Model & Mapping ====================
    {
      id: "dbms_er_model",
      course: "dbms",
      topicIds: ["dbms_6", "dbms_7", "dbms_10"],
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
      ]
    },

    // ==================== DBMS Theory: Keys & Integrity Constraints ====================
    {
      id: "dbms_keys_constraints",
      course: "dbms",
      topicIds: ["dbms_8", "dbms_9"],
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
      ]
    },

    // ==================== DBMS Theory: Relational Algebra ====================
    {
      id: "dbms_rel_algebra",
      course: "dbms",
      topicIds: ["dbms_11", "dbms_12", "dbms_13"],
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
      ]
    },

    // ==================== DBMS Theory: Functional Dependencies & 1NF/2NF/3NF ====================
    {
      id: "dbms_fd_norm_123",
      course: "dbms",
      topicIds: ["dbms_16", "dbms_17"],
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
      ]
    },

    // ==================== DBMS Theory: BCNF, Lossless & Dependency Preservation ====================
    {
      id: "dbms_bcnf_decomp",
      course: "dbms",
      topicIds: ["dbms_18"],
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
      ]
    },

    // ==================== DBMS Theory: Storage, Indexing, B-Tree & B+ Tree ====================
    {
      id: "dbms_indexing_btree",
      course: "dbms",
      topicIds: ["dbms_19", "dbms_20"],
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
      ]
    },

    // ==================== DBMS Theory: Query Processing & Optimization ====================
    {
      id: "dbms_query_opt",
      course: "dbms",
      topicIds: ["dbms_21"],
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
      ]
    },

    // ==================== DBMS Theory: Transactions, ACID & Serializability ====================
    {
      id: "dbms_acid_serial",
      course: "dbms",
      topicIds: ["dbms_22", "dbms_23"],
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
      ]
    },

    // ==================== DBMS Theory: Concurrency Control, 2PL & Deadlock ====================
    {
      id: "dbms_2pl_deadlock",
      course: "dbms",
      topicIds: ["dbms_24", "dbms_25"],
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
      ]
    },

    // ==================== DBMS Theory: Recovery, Checkpoints, Security & NoSQL ====================
    {
      id: "dbms_recovery_nosql",
      course: "dbms",
      topicIds: ["dbms_26", "dbms_27"],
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
      ]
    },

    // ==================== DBMS Lab: DDL, Constraints & DML ====================
    {
      id: "dbmslab_ddl_dml",
      course: "dbmsLab",
      topicIds: ["dbmsLab_2", "dbmsLab_3", "dbmsLab_4"],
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
      ]
    },

    // ==================== DBMS Lab: SELECT, WHERE, LIKE, NULL & Functions ====================
    {
      id: "dbmslab_select_where",
      course: "dbmsLab",
      topicIds: ["dbmsLab_5", "dbmsLab_6", "dbmsLab_7"],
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
      ]
    },

    // ==================== DBMS Lab: Aggregates, GROUP BY, HAVING & Set Ops ====================
    {
      id: "dbmslab_agg_groupby",
      course: "dbmsLab",
      topicIds: ["dbmsLab_8", "dbmsLab_9", "dbmsLab_10"],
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
      ]
    },

    // ==================== DBMS Lab: SQL Joins (INNER, OUTER, SELF) ====================
    {
      id: "dbmslab_joins",
      course: "dbmsLab",
      topicIds: ["dbmsLab_15", "dbmsLab_16"],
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
      ]
    },

    // ==================== DBMS Lab: Subqueries, Correlated & EXISTS ====================
    {
      id: "dbmslab_subqueries",
      course: "dbmsLab",
      topicIds: ["dbmsLab_17", "dbmsLab_18"],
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
      ]
    },

    // ==================== DBMS Lab: SQL Views & EXPLAIN Index Plan ====================
    {
      id: "dbmslab_views_idx",
      course: "dbmsLab",
      topicIds: ["dbmsLab_19", "dbmsLab_20", "dbmsLab_21"],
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
      ]
    },

    // ==================== DBMS Lab: Transactions, Stored Procedures & Triggers ====================
    {
      id: "dbmslab_tx_proc_trig",
      course: "dbmsLab",
      topicIds: ["dbmsLab_23", "dbmsLab_24", "dbmsLab_25"],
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
      ]
    },

    // ==================== DBMS Lab: Normalization Lab, DCL & Final Viva ====================
    {
      id: "dbmslab_dcl_project",
      course: "dbmsLab",
      topicIds: ["dbmsLab_22", "dbmsLab_26", "dbmsLab_27", "dbmsLab_28"],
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
      ]
    }
  ];

  window.BLOG_STORIES.push.apply(window.BLOG_STORIES, EXTRA_STORIES);
})();
