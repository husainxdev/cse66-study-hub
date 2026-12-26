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
    },

    // ==================== OOP Lab: Constructors, Encapsulation, Static & Overloading ====================
    {
      id: "ooplab_constructors_encap",
      course: "oopLab",
      topicIds: ["oopLab_145", "oopLab_146"],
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
      ]
    },

    // ==================== OOP Lab: Inheritance, Super, Abstract & Interface ====================
    {
      id: "ooplab_inherit_abstract",
      course: "oopLab",
      topicIds: ["oopLab_147", "oopLab_148"],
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
      ]
    },

    // ==================== OOP Lab: Arrays, Matrix & StringBuilder Lab ====================
    {
      id: "ooplab_arrays_strings",
      course: "oopLab",
      topicIds: ["oopLab_m6", "oopLab_m7"],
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
      ]
    },

    // ==================== OOP Lab: Packages, Composition & Inner Classes ====================
    {
      id: "ooplab_pkg_comp_inner",
      course: "oopLab",
      topicIds: ["oopLab_m8", "oopLab_m9", "oopLab_m10"],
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
      ]
    },

    // ==================== OOP Lab: Object Class, equals/toString & Mid Viva ====================
    {
      id: "ooplab_wrapper_obj",
      course: "oopLab",
      topicIds: ["oopLab_m11", "oopLab_m12", "oopLab_m13", "oopLab_m14"],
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
      ]
    },

    // ==================== OOP Lab: Exceptions, File I/O & Serialization ====================
    {
      id: "ooplab_exceptions_file",
      course: "oopLab",
      topicIds: ["oopLab_149", "oopLab_f5"],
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
      ]
    },

    // ==================== OOP Lab: Collections, Set, Map & Comparator ====================
    {
      id: "ooplab_collections_gen",
      course: "oopLab",
      topicIds: ["oopLab_150", "oopLab_f4"],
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
      ]
    },

    // ==================== OOP Lab: Multithreading, Sync & Lock ====================
    {
      id: "ooplab_threads_sync",
      course: "oopLab",
      topicIds: ["oopLab_151", "oopLab_f6"],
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
      ]
    },

    // ==================== OOP Lab: Lambda, Functional Interfaces & Stream API ====================
    {
      id: "ooplab_lambda_stream",
      course: "oopLab",
      topicIds: ["oopLab_f7", "oopLab_f8"],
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
      ]
    },

    // ==================== OOP Lab: Swing GUI, Events, JDBC & Design Patterns ====================
    {
      id: "ooplab_swing_jdbc_final",
      course: "oopLab",
      topicIds: ["oopLab_f9", "oopLab_f10", "oopLab_f11", "oopLab_f12", "oopLab_f13"],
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
      ]
    },

    // ==================== EEE Lab: Breadboard, Color Code, KVL/KCL & Voltage Divider ====================
    {
      id: "eeelab_breadboard_kvl",
      course: "eeeLab",
      topicIds: ["eeeLab_m5", "eeeLab_m6", "eeeLab_m7"],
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
      ]
    },

    // ==================== EEE Lab: Rectifiers, Filter & Ripple Factor ====================
    {
      id: "eeelab_rectifier_ripple",
      course: "eeeLab",
      topicIds: ["eeeLab_153", "eeeLab_m9", "eeeLab_m10"],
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
      ]
    },

    // ==================== EEE Lab: Clippers, Clampers & Diode Logic Gates ====================
    {
      id: "eeelab_clipper_clamper_logic",
      course: "eeeLab",
      topicIds: ["eeeLab_154", "eeeLab_m8"],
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
      ]
    },

    // ==================== EEE Lab: Zener Regulation, LED & Error Analysis ====================
    {
      id: "eeelab_zener_led_err",
      course: "eeeLab",
      topicIds: ["eeeLab_155", "eeeLab_m11", "eeeLab_m12", "eeeLab_m13", "eeeLab_m14"],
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
      ]
    },

    // ==================== EEE Lab: BJT Switch, LED Driver & Biasing ====================
    {
      id: "eeelab_bjt_switch_bias",
      course: "eeeLab",
      topicIds: ["eeeLab_156", "eeeLab_f4", "eeeLab_f5"],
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
      ]
    },

    // ==================== EEE Lab: CE Amplifier & CC Emitter Follower ====================
    {
      id: "eeelab_ce_cc_amp",
      course: "eeeLab",
      topicIds: ["eeeLab_f6", "eeeLab_f7"],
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
      ]
    },

    // ==================== EEE Lab: JFET & MOSFET Switch/Inverter ====================
    {
      id: "eeelab_jfet_mosfet",
      course: "eeeLab",
      topicIds: ["eeeLab_157", "eeeLab_f8"],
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
      ]
    },

    // ==================== EEE Lab: Op-Amp 741, Active Filters & 555 Timer ====================
    {
      id: "eeelab_opamp_555_final",
      course: "eeeLab",
      topicIds: ["eeeLab_158", "eeeLab_f9", "eeeLab_f10", "eeeLab_f11", "eeeLab_f12", "eeeLab_f13"],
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
      ]
    }
  ];

  window.BLOG_STORIES.push.apply(window.BLOG_STORIES, EXTRA_STORIES);
})();
