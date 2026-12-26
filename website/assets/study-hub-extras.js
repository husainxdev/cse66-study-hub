/* CSE-66 Semester 5 Study Hub — Runtime YouTube Lecture Additions & Credit.
   Curated by Failtush. All URLs verified via YouTube search (Bangla-first). */
(function () {
  "use strict";
  window.STUDY_HUB_CREDIT = "Failtush";
  if (typeof DATA === "undefined" || !Array.isArray(DATA.topics)) return;

  const EXTRA_VIDEOS = {
    oopAssoc: [
      {
        id: "GReXrr5D4nI",
        title: "Association Part 01 | Advanced Java Programming Tutorial in Bangla",
        ch: "Mithun Kumar riju",
        dur: "14:48",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=GReXrr5D4nI",
        note: "Association & object relationships in Java explained in Bangla."
      },
      {
        id: "fm5iYFyTekY",
        title: "Composition, Association, Aggregation in Java : Java Tutorial",
        ch: "UnfltrdX Ankit",
        dur: "23:27",
        lang: "Hindi/EN",
        url: "https://www.youtube.com/watch?v=fm5iYFyTekY",
        note: "Side-by-side comparison of Association, Aggregation, and Composition."
      }
    ],
    oopLabCore: [
      {
        id: "bSrm9RXwBaI",
        title: "Java OOPs in One Shot | Object Oriented Programming | Java Language",
        ch: "Apna College",
        dur: "1:06:26",
        lang: "Hindi/EN",
        url: "https://www.youtube.com/watch?v=bSrm9RXwBaI",
        note: "Complete hands-on Java OOP coding walkthrough for lab practice."
      },
      {
        id: "GReXrr5D4nI",
        title: "Association Part 01 | Advanced Java Programming Tutorial in Bangla",
        ch: "Mithun Kumar riju",
        dur: "14:48",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=GReXrr5D4nI",
        note: "Practical Java class relationship coding in Bangla."
      }
    ],
    eeeLabInstruments: [
      {
        id: "jL3DGqt8k7s",
        title: "Lab Instruments Bangla Tutorial (Trainerboard, Breadboard, Multimeter, Oscilloscope)",
        ch: "Rifat 123",
        dur: "10:32",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=jL3DGqt8k7s",
        note: "Complete EEE lab instrument familiarization in Bangla."
      },
      {
        id: "7VtAndpsoLg",
        title: "Familiarization with Oscilloscope & Signal Generator in Bangla",
        ch: "Protidin Chakrir Khobor",
        dur: "26:05",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=7VtAndpsoLg",
        note: "Detailed Bangla walkthrough of Oscilloscope & Function Generator."
      }
    ],
    eeeLabBreadboard: [
      {
        id: "OEtuSLFoIeY",
        title: "How to use Breadboard (Bangla Tutorial)",
        ch: "Mridul Hasan",
        dur: "4:32",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=OEtuSLFoIeY",
        note: "Quick practical breadboard connection tutorial in Bangla."
      },
      {
        id: "McFwXjuz3Kk",
        title: "Breadboard Internal Connection Explained (Bangla)",
        ch: "Technical BD",
        dur: "8:44",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=McFwXjuz3Kk",
        note: "How breadboard power rails and terminal strips connect internally."
      }
    ],
    cadControl: [
      {
        id: "S_OVW3p5Ebs",
        title: "Hardwired Control Organization vs Microprogrammed Control Organization | COA (Bangla)",
        ch: "COMPUTER SCIENCE WITH BHASKAR SIR",
        dur: "7:07",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=S_OVW3p5Ebs",
        note: "Clear exam-focused comparison in Bangla."
      },
      {
        id: "Qomo2htS_kI",
        title: "Microprogrammed Control Unit | Computer Architecture | Bangla Lecture",
        ch: "Sticky Notes",
        dur: "8:13",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=Qomo2htS_kI",
        note: "Control memory and microinstruction sequencing in Bangla."
      }
    ],
    statMarkov: [
      {
        id: "DeW-XuEAsLU",
        title: "Markov Chain | Bangla | Mathematical Analysis | CSE",
        ch: "Compilation Error by Ikram",
        dur: "10:15",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=DeW-XuEAsLU",
        note: "Transition probability matrix and Markov states in Bangla."
      },
      {
        id: "i3AkTO9HLXo",
        title: "Markov Chains Clearly Explained! Part - 1",
        ch: "Normalized Nerd",
        dur: "9:24",
        lang: "English",
        url: "https://www.youtube.com/watch?v=i3AkTO9HLXo",
        note: "Intuitive visual explanation of Markov Chains."
      }
    ],
    sdIndicators: [
      {
        id: "09pBESzzrb8",
        title: "GDP, GNP, PPP, Gini Coefficient & HDI Explained in Bangla",
        ch: "Sutro Publication",
        dur: "57:45",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=09pBESzzrb8",
        note: "Covers GDP measurement, Real GDP, PPP, Gini Coefficient, and HDI."
      },
      {
        id: "pOvvcRrdot4",
        title: "Economic Development & Indicators | HDI, Gini, Lorenz Curve, Green GDP (Bangla)",
        ch: "Kuheli Maji",
        dur: "43:17",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=pOvvcRrdot4",
        note: "Economic growth vs development, HDI, Lorenz curve, and Green GDP."
      }
    ],
    sdPoverty: [
      {
        id: "F8tuBITy1Es",
        title: "Poverty and Inequality | Economy in Bengali",
        ch: "ND CAMPUS",
        dur: "30:33",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=F8tuBITy1Es",
        note: "Absolute vs relative poverty, inequality indices, and measurement."
      },
      {
        id: "IGxqv9Dx9O0",
        title: "Inclusive Growth, SDG & Green GDP in Bengali",
        ch: "EGIE CHOLO",
        dur: "10:46",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=IGxqv9Dx9O0",
        note: "Concise Bangla overview of Inclusive Growth, SDGs, and Green GDP."
      }
    ]
  };

  function addUnique(topic, list) {
    if (!Array.isArray(topic.videos)) topic.videos = [];
    const seen = new Set(topic.videos.map((v) => v.id));
    for (const v of list) {
      if (!seen.has(v.id)) {
        topic.videos.push(v);
        seen.add(v.id);
      }
    }
  }

  for (const t of DATA.topics) {
    const text = ((t.shortTitle || "") + " " + (t.title || "") + " " + (t.folder || "")).toLowerCase();

    if (t.course === "oop") {
      if (/associat|aggregat|composit/.test(text)) addUnique(t, EXTRA_VIDEOS.oopAssoc);
    } else if (t.course === "oopLab") {
      if (/associat|aggregat|composit/.test(text)) addUnique(t, EXTRA_VIDEOS.oopAssoc);
      addUnique(t, EXTRA_VIDEOS.oopLabCore);
    } else if (t.course === "eeeLab") {
      if (/breadboard|resistor|circuit|diode|rectifier|clipper|clamper|bjt|transistor|op-amp|opamp/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.eeeLabBreadboard);
      }
      addUnique(t, EXTRA_VIDEOS.eeeLabInstruments);
    } else if (t.course === "cad") {
      if (/microprogram|hardwired|control unit|control memory/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.cadControl);
      }
    } else if (t.course === "stat") {
      if (/markov|stochastic/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.statMarkov);
      }
    } else if (t.course === "sd") {
      if (/gdp|hdi|gini|lorenz|indicator|growth/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.sdIndicators);
      }
      if (/poverty|inequal|sdg|green|inclusive/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.sdPoverty);
      }
    }
  }

  // Register newly added EEE Chapter Notes PDF at top of EEE resources
  if (DATA.resources) {
    if (!Array.isArray(DATA.resources.eee)) DATA.resources.eee = [];
    const eeeNoteHref = "../03%20-%20EEE%20(EEE-2121)/FAILTUSH_Chapter_Notes.pdf";
    const exists = DATA.resources.eee.some(
      (r) => r && (r.href === eeeNoteHref || r.name === "FAILTUSH_Chapter_Notes.pdf")
    );
    if (!exists) {
      DATA.resources.eee.unshift({
        name: "FAILTUSH_Chapter_Notes.pdf",
        kind: "PDF",
        folder: "03 - EEE (EEE-2121) • Curated by Failtush",
        phase: "",
        href: eeeNoteHref
      });
    }
  }

  // ==================== v195: High-Yield Practice MCQs for DBMS, DBMS Lab, OOP Lab, EEE Lab ====================
  if (Array.isArray(DATA.questions)) {
    const existingQIds = new Set(DATA.questions.map((q) => q.id));
    const EXTRA_MCQS = [
      // --- DBMS Theory (CSE-3113) — 16 High-Yield MCQs ---
      { id: "q_dbms_x1", course: "dbms", phase: "Mid", topic: "L-02 Three-Schema & Data Independence", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "Logical Data Independence বলতে কোন দুই লেভেলের মধ্যকার স্বাধীনতাকে বোঝায়?", opts: ["External ও Conceptual Schema", "Conceptual ও Internal Schema", "Internal ও Hardware Disk", "View ও User Application"], ans: 0, exp: "Conceptual Schema বদলালেও External View (অ্যাপ্লিকেশন) বদলাতে না হওয়াই Logical Data Independence।" },
      { id: "q_dbms_x2", course: "dbms", phase: "Mid", topic: "L-06 ER Model: Entities & Attributes", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "ER ডায়াগ্রামে Weak Entity ও তার Identifying Relationship কীভাবে আঁকা হয়?", opts: ["Single Rectangle ও Single Diamond", "Double Rectangle ও Double Diamond", "Dashed Oval ও Double Line", "Double Oval ও Single Diamond"], ans: 1, exp: "Weak Entity = Double Rectangle, Identifying Relationship = Double Diamond, এবং Participation সবসময় Total (Double Line)।" },
      { id: "q_dbms_x3", course: "dbms", phase: "Mid", topic: "L-09 Keys in DBMS (Super to Foreign)", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "Entity Integrity ও Referential Integrity অনুযায়ী কোন বিবৃতিটি সঠিক?", opts: ["Primary Key NULL হতে পারে, Foreign Key পারে না", "Primary Key কখনো NULL হতে পারে না, কিন্তু Foreign Key NULL হতে পারে", "উভয়ই কখনো NULL হতে পারে না", "একটি টেবিলে একাধিক Primary Key থাকতে পারে"], ans: 1, exp: "Entity Integrity: PK != NULL; Referential Integrity: FK হয় NULL হবে, নয়তো প্যারেন্ট টেবিলের একটি ভ্যালিড PK-এর সাথে মিলবে।" },
      { id: "q_dbms_x4", course: "dbms", phase: "Mid", topic: "L-10 ER-to-Relational Mapping", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "ER-to-Relational ম্যাপিংয়ে 1:N রিলেশনশিপের Foreign Key কোন টেবিলে বসে?", opts: ["1-সাইডের টেবিলে", "N-সাইডের টেবিলে", "সর্বদা নতুন Junction টেবিলে", "দুটো টেবিলেই"], ans: 1, exp: "1:N সম্পর্কে FK সবসময় N-সাইডের টেবিলে যায়; M:N সম্পর্কে নতুন Junction টেবিল বানাতে হয়।" },
      { id: "q_dbms_x5", course: "dbms", phase: "Mid", topic: "L-11 Relational Algebra I", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "Relational Algebra-র কোন অপারেটর নির্দিষ্ট শর্ত অনুযায়ী Row ফিল্টার করে?", opts: ["Projection (π)", "Selection (σ)", "Rename (ρ)", "Division (÷)"], ans: 1, exp: "Selection (σ) হরাইজন্টাল Row ফিল্টার করে; Projection (π) ভার্টিক্যাল Column সিলেক্ট করে।" },
      { id: "q_dbms_x6", course: "dbms", phase: "Mid", topic: "L-13 RA Division, Rename & Aggregates", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "'যেসব স্টুডেন্ট CSE-র সবগুলো কোর্স নিয়েছে' — এটি Relational Algebra-য় কোন অপারেটর দিয়ে লেখা হয়?", opts: ["Natural Join (⋈)", "Cartesian Product (×)", "Division (÷)", "Set Difference (−)"], ans: 2, exp: "Universal Quantification ('for all / সবগুলো') এর জন্য Division (÷) অপারেটর ব্যবহৃত হয়।" },
      { id: "q_dbms_x7", course: "dbms", phase: "Final", topic: "L-16 Functional Dependencies & Axioms", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "Armstrong's 3 Basic Axioms (Sound & Complete) কোনগুলো?", opts: ["Reflexivity, Augmentation, Transitivity", "Union, Decomposition, Pseudotransitivity", "Closure, Cover, Equivalence", "Atomicity, Consistency, Isolation"], ans: 0, exp: "Reflexivity, Augmentation ও Transitivity হলো Armstrong-এর ৩টি মৌলিক স্বতঃসিদ্ধ।" },
      { id: "q_dbms_x8", course: "dbms", phase: "Final", topic: "L-17 Normalization I (1NF, 2NF, 3NF)", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "একটি 1NF রিলেশনে কোনো Composite Candidate Key না থাকলে (প্রতিটি CK ১টি মাত্র অ্যাট্রিবিউট হলে) তা স্বয়ংক্রিয়ভাবে কোন Normal Form-এ থাকে?", opts: ["শুধু 1NF", "2NF", "3NF", "BCNF"], ans: 1, exp: "Partial Dependency শুধু Composite Key-এর প্রপার সাবসেটের ওপর হয়; সিঙ্গেল-অ্যাট্রিবিউট CK হলে Partial Dependency সম্ভব নয়, তাই টেবিল অটোমেটিক 2NF।" },
      { id: "q_dbms_x9", course: "dbms", phase: "Final", topic: "L-18 BCNF, Lossless & Dep. Preservation", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "3NF ও BCNF-এর মধ্যকার মূল পার্থক্য কোনটি?", opts: ["BCNF-এ প্রতিটি নন-ট্রিভিয়াল X → Y-তে X অবশ্যই Super Key, Prime Y-এর ছাড় নেই", "3NF সবসময় BCNF-এর চেয়ে কঠোর", "BCNF সবসময় Dependency Preservation গ্যারান্টি দেয়", "3NF-এ Transitive Dependency অনুমোদিত"], ans: 0, exp: "3NF-এ Y Prime Attribute হলে ছাড় আছে; BCNF-এ কোনো ছাড় নেই—X-কে অবশ্যই Super Key হতে হয়।" },
      { id: "q_dbms_x10", course: "dbms", phase: "Final", topic: "L-18 BCNF, Lossless & Dep. Preservation", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "R-কে R1 ও R2-তে ভাঙলে Decomposition-টি Lossless-Join হবে কখন?", opts: ["R1 ∩ R2 = ∅ হলে", "(R1 ∩ R2) → R1 অথবা (R1 ∩ R2) → R2 হলে", "R1 ও R2-এর কলাম সংখ্যা সমান হলে", "যেকোনো ২ ভাগে ভাঙলেই"], ans: 1, exp: "কমন অ্যাট্রিবিউট (R1 ∩ R2) অন্তত R1 অথবা R2-এর Super Key হতে হবে, নইলে Spurious Tuples তৈরি হয়।" },
      { id: "q_dbms_x11", course: "dbms", phase: "Final", topic: "L-20 B-Tree, B+ Tree & Hashing", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "আধুনিক RDBMS-এ B-Tree-র বদলে B+ Tree বেশি জনপ্রিয় কেন?", opts: ["B+ Tree-তে ডেটা শুধু Leaf-এ থাকায় Fan-out বেশি ও Leaf Linked List-এ Range Query দ্রুত", "B+ Tree-তে কোনো ব্যালেন্সিং লাগে না", "B+ Tree শুধু Hash সার্চ করে", "B+ Tree-র উচ্চতা B-Tree-র চেয়ে বেশি"], ans: 0, exp: "Internal node-এ শুধু Key থাকায় উচ্চ Fan-out (কম Disk I/O) এবং Leaf Linked List-এ Range Query অত্যন্ত দ্রুত হয়।" },
      { id: "q_dbms_x12", course: "dbms", phase: "Final", topic: "L-21 Query Processing & Optimization", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "Heuristic Query Optimization-এর প্রধান নিয়ম কোনটি?", opts: ["আগে Cartesian Product, পরে Selection", "Selection (σ) ও Projection (π) যতটা সম্ভব Join-এর আগে চালানো", "সবসময় Index বাদ দিয়ে Full Table Scan করা", "ORDER BY সবার আগে চালানো"], ans: 1, exp: "Selection ও Projection নিচে (আগে) নামালে Join-এর আগেই ইন্টারমিডিয়েট ডেটা বহুগুণ কমে যায়।" },
      { id: "q_dbms_x13", course: "dbms", phase: "Final", topic: "L-22 Transactions & ACID Properties", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "ACID-এর কোন প্রপার্টি নিশ্চিত করে যে COMMIT হওয়া ডেটা সিস্টেম ক্র্যাশের পরও হারাবে না?", opts: ["Atomicity", "Consistency", "Isolation", "Durability"], ans: 3, exp: "Durability নিশ্চিত করে যে একবার COMMIT হয়ে গেলে পাওয়ার ফেইল বা ক্র্যাশেও পরিবর্তন স্থায়ী থাকে।" },
      { id: "q_dbms_x14", course: "dbms", phase: "Final", topic: "L-23 Schedules & Serializability", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "Precedence Graph-এ কোনো Cycle না থাকলে (DAG হলে) Schedule-টি কী হবে?", opts: ["Deadlocked", "Conflict Serializable", "Lossy", "Non-Recoverable"], ans: 1, exp: "Precedence Graph Acyclic (কোনো Cycle নেই) হওয়া Conflict Serializability-র প্রয়োজনীয় ও পর্যাপ্ত শর্ত।" },
      { id: "q_dbms_x15", course: "dbms", phase: "Final", topic: "L-24 Concurrency Control & 2PL", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "Strict 2PL কোন সমস্যাটি দূর করে যা Basic 2PL করতে পারে না?", opts: ["Cascading Rollback", "Deadlock", "Starvation", "Disk Failure"], ans: 0, exp: "Strict 2PL সব Exclusive (X) Lock COMMIT/ABORT পর্যন্ত ধরে রাখায় Dirty Read ও Cascading Rollback বন্ধ হয়।" },
      { id: "q_dbms_x16", course: "dbms", phase: "Final", topic: "L-26 Database Recovery & Checkpoints", kind: "MCQ", marks: 1, label: "Exam Favorite", q: "সিস্টেম ক্র্যাশের পর লগে <T1, start> আছে কিন্তু <T1, commit> নেই—T1-এর জন্য কী করতে হবে?", opts: ["REDO", "UNDO", "কিছুই না", "TRUNCATE"], ans: 1, exp: "অসম্পূর্ণ (uncommitted) ট্রানজ্যাকশন UNDO করে রোলব্যাক করতে হয়; কমিট-হওয়া ট্রানজ্যাকশন REDO করতে হয়।" },

      // --- DBMS Lab (CSE-3114) — 16 High-Yield SQL Lab MCQs ---
      { id: "q_dbmslab_x1", course: "dbmsLab", phase: "Mid", topic: "Lab-02 DDL: CREATE, ALTER & DROP", kind: "MCQ", marks: 1, label: "Lab Exam", q: "DELETE, TRUNCATE ও DROP-এর মধ্যে কোনটি ট্রানজ্যাকশনে সাধারণত ROLLBACK করা যায়?", opts: ["শুধু DELETE", "শুধু TRUNCATE", "শুধু DROP", "তিনটিই"], ans: 0, exp: "DELETE হলো DML (WHERE ও ROLLBACK সাপোর্ট করে); TRUNCATE ও DROP হলো DDL (Auto-Commit)।" },
      { id: "q_dbmslab_x2", course: "dbmsLab", phase: "Mid", topic: "Lab-02 DDL: CREATE, ALTER & DROP", kind: "MCQ", marks: 1, label: "Lab Exam", q: "বিদ্যমান একটি টেবিলে নতুন একটি কলাম যোগ করতে কোন SQL কমান্ড লাগে?", opts: ["UPDATE TABLE", "MODIFY TABLE", "ALTER TABLE ... ADD", "INSERT COLUMN"], ans: 2, exp: "টেবিলের স্কিমা/কলাম পরিবর্তনে DDL কমান্ড ALTER TABLE ... ADD ব্যবহৃত হয়।" },
      { id: "q_dbmslab_x3", course: "dbmsLab", phase: "Mid", topic: "Lab-06 WHERE, LIKE, IN & NULL", kind: "MCQ", marks: 1, label: "Lab Exam", q: "কোনো কলামের মান NULL কি না যাচাই করার সঠিক SQL শর্ত কোনটি?", opts: ["WHERE email = NULL", "WHERE email == NULL", "WHERE email IS NULL", "WHERE email LIKE NULL"], ans: 2, exp: "SQL-এ NULL = NULL এর মান UNKNOWN; তাই সবসময় IS NULL বা IS NOT NULL ব্যবহার করতে হয়।" },
      { id: "q_dbmslab_x4", course: "dbmsLab", phase: "Mid", topic: "Lab-06 WHERE, LIKE, IN & NULL", kind: "MCQ", marks: 1, label: "Lab Exam", q: "LIKE '_a%' প্যাটার্নটি কোন স্ট্রিংগুলোর সাথে ম্যাচ করবে?", opts: ["যাদের প্রথম অক্ষর a", "যাদের দ্বিতীয় অক্ষর a", "যাদের শেষ অক্ষর a", "যাদের দৈর্ঘ্য ঠিক ২ অক্ষর"], ans: 1, exp: "'_' ঠিক ১টি অক্ষর এবং '%' ০ বা ততোধিক অক্ষর বোঝায়—তাই '_a%' মানে ২য় অক্ষর 'a'।" },
      { id: "q_dbmslab_x5", course: "dbmsLab", phase: "Mid", topic: "Lab-08 Aggregate Functions Lab", kind: "MCQ", marks: 1, label: "Lab Exam", q: "একটি টেবিলে ১০টি রো আছে, যার মধ্যে ৩টি রো-এর phone কলাম NULL। COUNT(*) এবং COUNT(phone) কী রিটার্ন করবে?", opts: ["10 এবং 10", "7 এবং 7", "10 এবং 7", "7 এবং 10"], ans: 2, exp: "COUNT(*) সব রো গোনে (NULL সহ = 10); COUNT(col) শুধু Non-NULL ভ্যালু গোনে (= 7)।" },
      { id: "q_dbmslab_x6", course: "dbmsLab", phase: "Mid", topic: "Lab-09 GROUP BY & HAVING Lab", kind: "MCQ", marks: 1, label: "Lab Exam", q: "SQL কুয়েরি এক্সিকিউশনের সঠিক লজিক্যাল অর্ডার কোনটি?", opts: ["SELECT → FROM → WHERE → GROUP BY", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY", "FROM → SELECT → WHERE → HAVING", "WHERE → FROM → GROUP BY → SELECT"], ans: 1, exp: "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY — এজন্যই WHERE-এ Aggregate দেওয়া যায় না।" },
      { id: "q_dbmslab_x7", course: "dbmsLab", phase: "Mid", topic: "Lab-09 GROUP BY & HAVING Lab", kind: "MCQ", marks: 1, label: "Lab Exam", q: "যেসব ডিপার্টমেন্টের গড় বেতন ৫০০০০-এর বেশি তাদের দেখতে কোন ক্লজ লাগবে?", opts: ["WHERE AVG(salary) > 50000", "HAVING AVG(salary) > 50000", "ORDER BY AVG(salary) > 50000", "GROUP BY AVG(salary) > 50000"], ans: 1, exp: "Aggregate ফাংশনের ওপর গ্রুপ ফিল্টার করতে সবসময় HAVING ব্যবহার করতে হয়।" },
      { id: "q_dbmslab_x8", course: "dbmsLab", phase: "Mid", topic: "Lab-10 SQL Set Operations Lab", kind: "MCQ", marks: 1, label: "Lab Exam", q: "UNION এবং UNION ALL-এর মধ্যে কোনটি দ্রুততর এবং কেন?", opts: ["UNION, কারণ এটি ডুপ্লিকেট বাদ দেয়", "UNION ALL, কারণ এটি ডুপ্লিকেট সর্ট ও রিমুভ করে না", "দুটোর গতি সমান", "UNION ALL শুধু ১ কলামে কাজ করে"], ans: 1, exp: "UNION ডুপ্লিকেট বাদ দিতে অতিরিক্ত সর্ট/হ্যাশ করে; UNION ALL সরাসরি সব রো জুড়ে দেয় বলে দ্রুত।" },
      { id: "q_dbmslab_x9", course: "dbmsLab", phase: "Final", topic: "Lab-16 OUTER & SELF Joins Lab", kind: "MCQ", marks: 1, label: "Lab Exam", q: "যেসব স্টুডেন্ট এখনো কোনো কোর্স নেয়নি তাদের বের করার ক্লাসিক Join প্যাটার্ন কোনটি?", opts: ["INNER JOIN ... WHERE id IS NULL", "LEFT JOIN enrollments ON ... WHERE enrollments.student_id IS NULL", "CROSS JOIN ... LIMIT 1", "RIGHT JOIN ... WHERE student.id IS NOT NULL"], ans: 1, exp: "LEFT JOIN বামের সবাইকে রাখে এবং অমিল রেকর্ডের ডানে NULL বসায়—তাই right_pk IS NULL দিয়ে অমিল রো বের হয়।" },
      { id: "q_dbmslab_x10", course: "dbmsLab", phase: "Final", topic: "Lab-16 OUTER & SELF Joins Lab", kind: "MCQ", marks: 1, label: "Lab Exam", q: "একই employees টেবিল থেকে প্রতিটি কর্মী ও তার ম্যানেজারের নাম পাশাপাশি দেখাতে কোন Join লাগে?", opts: ["CROSS JOIN", "SELF JOIN (দুটো Alias দিয়ে)", "NATURAL JOIN", "FULL JOIN"], ans: 1, exp: "একই টেবিলের দুটি রো-এর মধ্যে সম্পর্ক দেখাতে দুটি Alias (যেমন e ও m) দিয়ে SELF JOIN করতে হয়।" },
      { id: "q_dbmslab_x11", course: "dbmsLab", phase: "Final", topic: "Lab-18 Correlated Subqueries & EXISTS", kind: "MCQ", marks: 1, label: "Lab Exam", q: "WHERE dept_id NOT IN (10, 20, NULL) চালালে কী রেজাল্ট আসবে?", opts: ["10 ও 20 বাদে সব রো", "শুধু NULL রো", "০টি রো (ফাঁকা রেজাল্ট)", "সিনট্যাক্স এরর"], ans: 2, exp: "NOT IN লিস্টে NULL থাকলে x != NULL সবসময় UNKNOWN হয়, ফলে পুরো AND শর্ত ফেল হয়ে ০টি রো আসে—তাই NOT EXISTS নিরাপদ।" },
      { id: "q_dbmslab_x12", course: "dbmsLab", phase: "Final", topic: "Lab-20 Updatable Views & Check Option", kind: "MCQ", marks: 1, label: "Lab Exam", q: "View তৈরি করার সময় WITH CHECK OPTION দিলে কী হয়?", opts: ["View-এর ডেটা ডিস্কে কপি হয়ে যায়", "View-এর WHERE শর্ত ভঙ্গ করে এমন INSERT/UPDATE আটকে দেয়", "View-কে Read-Only করে দেয়", "স্বয়ংক্রিয়ভাবে Index তৈরি হয়"], ans: 1, exp: "WITH CHECK OPTION নিশ্চিত করে যে View-এর মাধ্যমে করা সব INSERT/UPDATE যেন View-এর WHERE শর্ত মেনে চলে।" },
      { id: "q_dbmslab_x13", course: "dbmsLab", phase: "Final", topic: "Lab-21 Indexes & EXPLAIN Query Plan", kind: "MCQ", marks: 1, label: "Lab Exam", q: "EXPLAIN SELECT ... আউটপুটে type: ALL দেখানোর মানে কী?", opts: ["Primary Key Index ব্যবহৃত হয়েছে", "Full Table Scan হচ্ছে (কোনো Index ব্যবহার হয়নি)", "সব কলাম সিলেক্ট হয়েছে", "কুয়েরি ক্যাশ থেকে এসেছে"], ans: 1, exp: "type: ALL মানে পুরো টেবিলের প্রতিটি রো স্ক্যান হচ্ছে—বড় টেবিলে এটি ধীর এবং Index যোগ করার সংকেত।" },
      { id: "q_dbmslab_x14", course: "dbmsLab", phase: "Final", topic: "Lab-23 Transactions: COMMIT/ROLLBACK", kind: "MCQ", marks: 1, label: "Lab Exam", q: "একটি ট্রানজ্যাকশনের ভেতর নির্দিষ্ট পয়েন্ট পর্যন্ত আংশিক রোলব্যাক করতে কোন কমান্ড লাগে?", opts: ["CHECKPOINT ও UNDO", "SAVEPOINT sp1; এবং ROLLBACK TO sp1;", "PARTIAL ROLLBACK", "COMMIT TO sp1"], ans: 1, exp: "SAVEPOINT দিয়ে মাঝপথে চিহ্ন রাখা যায় এবং ROLLBACK TO দিয়ে শুধু তার পরের কাজ বাতিল করা যায়।" },
      { id: "q_dbmslab_x15", course: "dbmsLab", phase: "Final", topic: "Lab-25 Triggers (Audit & Validation)", kind: "MCQ", marks: 1, label: "Lab Exam", q: "BEFORE INSERT ট্রিগারে নিচের কোনটি অ্যাক্সেস করা যায়?", opts: ["শুধু OLD.col", "শুধু NEW.col", "OLD ও NEW দুটোই", "কোনোটাই না"], ans: 1, exp: "INSERT-এ শুধু NEW, DELETE-এ শুধু OLD, এবং UPDATE-এ OLD ও NEW উভয়ই পাওয়া যায়।" },
      { id: "q_dbmslab_x16", course: "dbmsLab", phase: "Final", topic: "Lab-26 DCL Security: GRANT & REVOKE", kind: "MCQ", marks: 1, label: "Lab Exam", q: "Principle of Least Privilege অনুযায়ী একজন Read-Only রিপোর্ট ইউজারকে কোন পারমিশন দেওয়া উচিত?", opts: ["GRANT ALL PRIVILEGES", "GRANT SELECT", "GRANT SELECT, DROP", "GRANT SUPER"], ans: 1, exp: "কাজ চালানোর জন্য ন্যূনতম প্রয়োজনীয় পারমিশন (এখানে শুধু GRANT SELECT) দেওয়াই Least Privilege।" },

      // --- OOP Lab (CSE-3112) — 16 High-Yield Java Lab MCQs ---
      { id: "q_ooplab_x1", course: "oopLab", phase: "Mid", topic: "Exp-1 Java Setup, I-O & Classes", kind: "MCQ", marks: 1, label: "Lab Viva", q: "sc.nextInt()-এর ঠিক পরে sc.nextLine() কল করলে ইনপুট স্কিপ হয়ে যায় কেন?", opts: ["nextInt() বাফারে trailing '\\n' (Enter) রেখে দেয়", "Scanner শুধু সংখ্যা নিতে পারে", "nextLine() ডিপ্রেসিয়েটেড", "JVM বাগ"], ans: 0, exp: "nextInt() শুধু সংখ্যা পড়ে, Enter ('\\n') বাফারে থেকে যায়—তাই মাঝখানে একটি অতিরিক্ত sc.nextLine() দিতে হয়।" },
      { id: "q_ooplab_x2", course: "oopLab", phase: "Mid", topic: "Exp-2 Constructors & Encapsulation", kind: "MCQ", marks: 1, label: "Lab Viva", q: "একটি ক্লাসে নিজে Student(String name) কনস্ট্রাক্টর লেখার পর new Student() কল করলে কী হবে?", opts: ["ডিফল্ট কনস্ট্রাক্টর চলবে", "Compile-time Error (No-arg constructor আর অটো-তৈরি হয় না)", "Runtime NullPointerException", "name = null হয়ে চলবে"], ans: 1, exp: "কোনো কাস্টম কনস্ট্রাক্টর লিখলেই Java আর ডিফল্ট নো-আর্গ কনস্ট্রাক্টর দেয় না।" },
      { id: "q_ooplab_x3", course: "oopLab", phase: "Mid", topic: "Exp-3 Static, Final & Overloading", kind: "MCQ", marks: 1, label: "Lab Viva", q: "static মেথডের ভেতর সরাসরি this বা নন-স্ট্যাটিক ভেরিয়েবল ব্যবহার করলে কী হয়?", opts: ["ডিফল্ট মান 0 পায়", "Compile-time Error: non-static cannot be referenced from a static context", "সঠিকভাবে চলে", "NullPointerException"], ans: 1, exp: "static মেথড কোনো অবজেক্ট ইনস্ট্যান্স ছাড়াই চলে, তাই this রেফারেন্স থাকে না।" },
      { id: "q_ooplab_x4", course: "oopLab", phase: "Mid", topic: "Exp-5 Abstract Class & Interface", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Interface-এ void draw(); লেখা থাকলে ইমপ্লিমেন্টিং ক্লাসে মেথডটির Access Modifier কী হতে হবে?", opts: ["default (কিছু না লিখলেও চলে)", "protected", "public", "private"], ans: 2, exp: "Interface-এর অ্যাবস্ট্র্যাক্ট মেথড সর্বদা public abstract; তাই ওভাররাইডে অবশ্যই public দিতে হয়।" },
      { id: "q_ooplab_x5", course: "oopLab", phase: "Mid", topic: "Lab-07 String & StringBuilder Lab", kind: "MCQ", marks: 1, label: "Lab Viva", q: "১ লাখ বার লুপে স্ট্রিং কনক্যাটেনেট করতে String += এর বদলে StringBuilder ব্যবহার করা হয় কেন?", opts: ["String Immutable হওয়ায় লুপে O(n²) কপি হয়, StringBuilder Mutable হওয়ায় O(n)", "String-এ '+' কাজ করে না", "StringBuilder শুধু সংখ্যা নেয়", "String থ্রেড-সেফ নয়"], ans: 0, exp: "Immutable String প্রতিটি '+'-এ নতুন অবজেক্ট বানায়; StringBuilder একই বাফারে O(n) সময়ে append করে।" },
      { id: "q_ooplab_x6", course: "oopLab", phase: "Mid", topic: "Lab-11 Wrapper Classes & Type Casting", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Integer a = 127, b = 127; Integer c = 128, d = 128; — (a == b) ও (c == d) এর আউটপুট কী?", opts: ["true, true", "false, false", "true, false", "false, true"], ans: 2, exp: "Integer Cache রেঞ্জ -128 থেকে 127; তাই 127 একই অবজেক্ট রেফারেন্স (true), কিন্তু 128 নতুন অবজেক্ট (false)।" },
      { id: "q_ooplab_x7", course: "oopLab", phase: "Mid", topic: "Lab-12 Object Class & equals/toString", kind: "MCQ", marks: 1, label: "Lab Viva", q: "নিজের ক্লাসে equals(Object o) ওভাররাইড করলে সাথে আর কোন মেথডটি ওভাররাইড করা বাধ্যতামূলক?", opts: ["finalize()", "hashCode()", "clone()", "wait()"], ans: 1, exp: "a.equals(b) সত্য হলে a.hashCode() == b.hashCode() হতেই হবে, নইলে HashSet/HashMap ঠিকমতো কাজ করে না।" },
      { id: "q_ooplab_x8", course: "oopLab", phase: "Mid", topic: "Lab-06 Control Flow, Arrays & Matrix", kind: "MCQ", marks: 1, label: "Lab Viva", q: "দুটি ম্যাট্রিক্স A[m][n] ও B[p][q] গুণ করার পূর্বশর্ত এবং ফলাফল ম্যাট্রিক্সের সাইজ কী?", opts: ["m == p, সাইজ n × q", "n == p, সাইজ m × q", "m == q, সাইজ n × p", "সব ডাইমেনশন সমান হতে হবে"], ans: 1, exp: "A-এর কলাম (n) == B-এর রো (p) হতে হবে, এবং ফলাফল C-এর সাইজ হবে m × q।" },
      { id: "q_ooplab_x9", course: "oopLab", phase: "Final", topic: "Exp-6 Exception Handling", kind: "MCQ", marks: 1, label: "Lab Viva", q: "একাধিক catch ব্লকে catch (Exception e) সবার ওপরে এবং নিচে catch (ArithmeticException e) লিখলে কী হবে?", opts: ["সব ঠিকমতো চলবে", "Compile-time Error (Unreachable catch block)", "Runtime Error", "নিচের ব্লক আগে চলবে"], ans: 1, exp: "সবসময় Subclass Exception আগে এবং Superclass Exception সবার শেষে লিখতে হয়।" },
      { id: "q_ooplab_x10", course: "oopLab", phase: "Final", topic: "Lab-19 File I/O & Serialization", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Java Serialization-এর সময় একটি password ফিল্ড ফাইলে সেভ হওয়া আটকাতে কোন কীওয়ার্ড লাগে?", opts: ["volatile", "transient", "final", "abstract"], ans: 1, exp: "transient ফিল্ড Serialization-এর সময় উপেক্ষা করা হয় (ডিসিরিয়ালাইজ করলে ডিফল্ট মান/null আসে)।" },
      { id: "q_ooplab_x11", course: "oopLab", phase: "Final", topic: "Lab-18 Collections: Set, Map & Comparator", kind: "MCQ", marks: 1, label: "Lab Viva", q: "একই Student লিস্টকে কখনো CGPA আর কখনো Name অনুযায়ী সর্ট করতে কোনটি ব্যবহার করবে?", opts: ["শুধু Comparable", "Comparator", "Serializable", "Cloneable"], ans: 1, exp: "Comparable ক্লাসে ১টি ন্যাচারাল অর্ডার দেয়; একাধিক কাস্টম সর্টের জন্য Comparator ব্যবহৃত হয়।" },
      { id: "q_ooplab_x12", course: "oopLab", phase: "Final", topic: "Lab-20 Thread Synchronization & Lock", kind: "MCQ", marks: 1, label: "Lab Viva", q: "নতুন থ্রেড চালু করার সঠিক মেথড কোনটি এবং কেন?", opts: ["t.run() — কারণ এটি নতুন স্ট্যাক বানায়", "t.start() — কারণ এটি নতুন থ্রেড তৈরি করে JVM-এর মাধ্যমে run() কল করে", "t.execute()", "t.join()"], ans: 1, exp: "t.run() সরাসরি কল করলে মেইন থ্রেডেই চলে; t.start() নতুন কল স্ট্যাক ও থ্রেড তৈরি করে।" },
      { id: "q_ooplab_x13", course: "oopLab", phase: "Final", topic: "Lab-21 Lambda & Functional Interfaces", kind: "MCQ", marks: 1, label: "Lab Viva", q: "@FunctionalInterface-এর শর্ত কোনটি?", opts: ["কোনো মেথড থাকতে পারবে না", "ঠিক ১টি Abstract Method থাকবে (default/static থাকতে পারে)", "সব মেথড static হতে হবে", "অন্তত ২টি Abstract Method থাকবে"], ans: 1, exp: "Functional Interface-এ ঠিক একটি Abstract Method থাকে; যত খুশি default বা static মেথড থাকতে পারে।" },
      { id: "q_ooplab_x14", course: "oopLab", phase: "Final", topic: "Lab-22 Java Stream API Lab", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Java Stream-এ filter() ও map() কল করার পর কোনো Terminal Operation না দিলে কী হয়?", opts: ["মূল লিস্ট বদলে যায়", "পাইপলাইন এক্সিকিউটই হয় না (Lazy Evaluation)", "Compile Error", "OutOfMemoryError"], ans: 1, exp: "Stream-এর Intermediate অপারেশন Lazy—collect(), forEach(), count() বা reduce() না দিলে চলে না।" },
      { id: "q_ooplab_x15", course: "oopLab", phase: "Final", topic: "Lab-23 Java Swing GUI Basics", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Swing UI কম্পোনেন্ট কোন থ্রেডে তৈরি ও আপডেট করা নিরাপদ?", opts: ["Main Thread", "Garbage Collector Thread", "Event Dispatch Thread (SwingUtilities.invokeLater)", "Daemon Thread"], ans: 2, exp: "Swing থ্রেড-সেফ নয়; সব UI অপারেশন Event Dispatch Thread (EDT)-এ চালাতে হয়।" },
      { id: "q_ooplab_x16", course: "oopLab", phase: "Final", topic: "Lab-25 JDBC CRUD Project Lab", kind: "MCQ", marks: 1, label: "Lab Viva", q: "JDBC-তে Statement-এর বদলে PreparedStatement ব্যবহারের সবচেয়ে বড় সুবিধা কী?", opts: ["SQL Injection প্রতিরোধ করে ও প্রি-কম্পাইলড থাকে", "ডাটাবেস কানেকশন লাগে না", "শুধু SELECT-এ কাজ করে", "স্বয়ংক্রিয়ভাবে টেবিল বানায়"], ans: 0, exp: "PreparedStatement-এ '?' প্লেসহোল্ডার ইনপুটকে ডেটা হিসেবে বাইন্ড করে, ফলে SQL Injection বন্ধ হয়।" },

      // --- EEE Lab (EEE-2122) — 16 High-Yield Electronics Lab MCQs ---
      { id: "q_eeelab_x1", course: "eeeLab", phase: "Mid", topic: "Lab-05 Breadboard & Resistor Color Code", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Brown-Black-Red-Gold ৪-ব্যান্ড রেজিস্টরের মান কত?", opts: ["100 Ω ± 5%", "1 kΩ ± 5%", "10 kΩ ± 5%", "120 Ω ± 10%"], ans: 1, exp: "Brown(1), Black(0), Red(×10² = 100), Gold(±5%) → 10 × 100 = 1000 Ω = 1 kΩ ± 5%।" },
      { id: "q_eeelab_x2", course: "eeeLab", phase: "Mid", topic: "Lab-06 Ohm's Law, KVL & KCL Lab", kind: "MCQ", marks: 1, label: "Lab Viva", q: "সার্কিটে কারেন্ট মাপতে Ammeter এবং ভোল্টেজ মাপতে Voltmeter কীভাবে সংযোগ করতে হয়?", opts: ["উভয়ই Parallel-এ", "উভয়ই Series-এ", "Ammeter Series-এ, Voltmeter Parallel-এ", "Ammeter Parallel-এ, Voltmeter Series-এ"], ans: 2, exp: "Ammeter-এর রোধ অতি কম তাই Series-এ; Voltmeter-এর রোধ অতি বেশি তাই Parallel-এ লাগাতে হয়।" },
      { id: "q_eeelab_x3", course: "eeeLab", phase: "Mid", topic: "Lab-05 Breadboard & Resistor Color Code", kind: "MCQ", marks: 1, label: "Lab Viva", q: "ব্রেডবোর্ডের মাঝের অংশে একই ৫-হোল কলামের ভেতর রেজিস্টরের দুটো পা বসালে কী হবে?", opts: ["রেজিস্ট্যান্স দ্বিগুণ হবে", "রেজিস্টরটি শর্ট (বাইপাস) হয়ে যাবে", "কোনো সমস্যা নেই", "ওপেন সার্কিট হবে"], ans: 1, exp: "মাঝের ৫-হোল লাইনের সব পিন ভেতরে শর্ট করা—তাই কম্পোনেন্টের দুই পা আলাদা কলামে বসাতে হয়।" },
      { id: "q_eeelab_x4", course: "eeeLab", phase: "Mid", topic: "Exp-2 Half & Full-Wave Rectifier", kind: "MCQ", marks: 1, label: "Lab Viva", q: "10V পিক সাইন ইনপুটে সিলিকন Bridge Rectifier-এর আউটপুট পিক ভোল্টেজ কত হবে?", opts: ["10.0 V", "9.3 V", "8.6 V", "5.0 V"], ans: 2, exp: "Bridge Rectifier-এ প্রতিটি হাফ-সাইকেলে ২টি সিলিকন ডায়োড সিরিজে কন্ডাক্ট করে: 10 − 2(0.7) = 8.6 V।" },
      { id: "q_eeelab_x5", course: "eeeLab", phase: "Mid", topic: "Lab-10 Ripple Factor & Efficiency Lab", kind: "MCQ", marks: 1, label: "Lab Viva", q: "ক্যাপাসিটর ফিল্টারের ছোট AC Ripple ভোল্টেজ জুম করে মাপতে Oscilloscope কোন Coupling মোডে রাখতে হয়?", opts: ["GND Coupling", "AC Coupling", "DC Coupling", "XY Mode"], ans: 1, exp: "AC Coupling বড় DC অফসেট ব্লক করে শুধু ছোট AC Ripple ওয়েভকে বড় করে দেখতে দেয়।" },
      { id: "q_eeelab_x6", course: "eeeLab", phase: "Mid", topic: "Exp-3 Clippers & Clampers", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Clamper সার্কিটের DC ভোল্টেজ শিফট দেখতে Oscilloscope অবশ্যই কোন মোডে রাখতে হবে?", opts: ["AC Coupling", "DC Coupling", "GND Mode", "Auto Trigger Off"], ans: 1, exp: "AC Coupling DC শিফট মুছে দেয়—তাই Clamper-এর আউটপুট দেখতে সবসময় DC Coupling লাগে।" },
      { id: "q_eeelab_x7", course: "eeeLab", phase: "Mid", topic: "Lab-11 LED & Special Diodes Lab", kind: "MCQ", marks: 1, label: "Lab Viva", q: "5V সাপ্লাই থেকে একটি লাল LED (V_F = 2V, I_F = 15mA) নিরাপদে জ্বালাতে সিরিজে কত ওহম রেজিস্টর লাগবে?", opts: ["10 Ω", "200 Ω (বা 220 Ω)", "10 kΩ", "কোনো রেজিস্টর লাগবে না"], ans: 1, exp: "R = (V_S − V_F) / I_F = (5 − 2) / 0.015 = 200 Ω (স্ট্যান্ডার্ড 220 Ω)।" },
      { id: "q_eeelab_x8", course: "eeeLab", phase: "Mid", topic: "Exp-4 Zener Voltage Regulator", kind: "MCQ", marks: 1, label: "Lab Viva", q: "ভোল্টেজ রেগুলেটর হিসেবে কাজ করতে Zener ডায়োডকে কোন বায়াসে সংযোগ করতে হয়?", opts: ["Forward Bias", "Reverse Bias (সাথে সিরিজ Rs)", "কোনো বায়াস ছাড়াই", "শুধু AC সাপ্লাইয়ে"], ans: 1, exp: "Zener ডায়োড Reverse Bias ব্রেকডাউন রিজিয়নে স্থির V_Z ভোল্টেজ ধরে রাখে।" },
      { id: "q_eeelab_x9", course: "eeeLab", phase: "Final", topic: "Lab-18 BJT as a Switch & LED Driver", kind: "MCQ", marks: 1, label: "Lab Viva", q: "BJT সুইচ সম্পূর্ণ ON (Saturation) অবস্থায় থাকলে V_CE-এর মান প্রায় কত হয়?", opts: ["V_CC-এর সমান", "প্রায় 0.2 V", "0.7 V", "V_CC / 2"], ans: 1, exp: "Saturation-এ BJT বন্ধ সুইচের মতো আচরণ করে এবং V_CE(sat) ≈ 0.2 V হয়।" },
      { id: "q_eeelab_x10", course: "eeeLab", phase: "Final", topic: "Lab-19 Fixed vs Voltage Divider Bias", kind: "MCQ", marks: 1, label: "Lab Viva", q: "কোন BJT বায়াসিং সার্কিটে ট্রানজিস্টর বদলালেও (β পরিবর্তন হলেও) Q-Point সবচেয়ে স্থিতিশীল থাকে?", opts: ["Fixed Bias", "Voltage-Divider Bias", "Zero Bias", "Open-Base Bias"], ans: 1, exp: "Voltage-Divider Bias-এ Emitter Resistor R_E নেগেটিভ ফিডব্যাক দিয়ে Q-Point-কে β-নিরপেক্ষ করে।" },
      { id: "q_eeelab_x11", course: "eeeLab", phase: "Final", topic: "Lab-20 CE Amplifier Gain & Bandwidth", kind: "MCQ", marks: 1, label: "Lab Viva", q: "CE অ্যামপ্লিফায়ারের ইনপুট ও আউটপুট ওয়েভের মধ্যে ফেজ পার্থক্য কত ডিগ্রি?", opts: ["0°", "90°", "180°", "360°"], ans: 2, exp: "CE অ্যামপ্লিফায়ার সিগন্যালকে উল্টে দেয় (Inverting)—তাই 180° Phase Shift হয়।" },
      { id: "q_eeelab_x12", course: "eeeLab", phase: "Final", topic: "Lab-21 Emitter Follower (CC) Buffer", kind: "MCQ", marks: 1, label: "Lab Viva", q: "Emitter Follower (Common Collector) সার্কিটের প্রধান ব্যবহার কী?", opts: ["উচ্চ ভোল্টেজ গেইন পাওয়া", "Impedance Matching / Buffer (উচ্চ Zin, নিম্ন Zout, Av ≈ 1)", "180° ফেজ শিফট করা", "AC-কে DC করা"], ans: 1, exp: "CC-এর Av ≈ 1 হলেও উচ্চ ইনপুট ও নিম্ন আউটপুট ইম্পিড্যান্সের কারণে এটি সেরা বাফার।" },
      { id: "q_eeelab_x13", course: "eeeLab", phase: "Final", topic: "Lab-22 MOSFET Switch & Inverter Lab", kind: "MCQ", marks: 1, label: "Lab Viva", q: "MOSFET সুইচ সার্কিটে গেট থেকে গ্রাউন্ডে 10 kΩ Pull-Down রেজিস্টর না দিলে কী সমস্যা হয়?", opts: ["MOSFET কখনোই ON হবে না", "ইনপুট সরালেও গেট চার্জ ধরে রেখে MOSFET ON হয়ে থাকবে (Floating Gate)", "সাপ্লাই শর্ট হবে", "গেট কারেন্ট 1A হয়ে যাবে"], ans: 1, exp: "MOSFET গেট ক্যাপাসিটরের মতো চার্জ ধরে রাখে; Pull-Down রেজিস্টর ইনপুট সরালে দ্রুত ডিসচার্জ করে OFF করে।" },
      { id: "q_eeelab_x14", course: "eeeLab", phase: "Final", topic: "Exp-7 Op-Amp (741) Applications", kind: "MCQ", marks: 1, label: "Lab Viva", q: "IC-741 Op-Amp-এ পজিটিভ ও নেগেটিভ ডুয়াল পাওয়ার সাপ্লাই কোন দুটি পিনে দিতে হয়?", opts: ["Pin 2 (+Vcc) ও Pin 3 (-Vee)", "Pin 7 (+Vcc) ও Pin 4 (-Vee)", "Pin 1 (+Vcc) ও Pin 8 (-Vee)", "Pin 6 (+Vcc) ও Pin 5 (-Vee)"], ans: 1, exp: "IC-741: Pin 7 = +Vcc (+12V), Pin 4 = -Vee (-12V), Pin 2 = (-), Pin 3 = (+), Pin 6 = Output।" },
      { id: "q_eeelab_x15", course: "eeeLab", phase: "Final", topic: "Lab-23 Op-Amp Inverting & Non-Inverting", kind: "MCQ", marks: 1, label: "Lab Viva", q: "R_f = 10 kΩ এবং R_1 = 2 kΩ হলে Non-Inverting Op-Amp-এর ভোল্টেজ গেইন কত?", opts: ["-5", "+5", "+6", "-6"], ans: 2, exp: "Non-Inverting গেইন A_v = 1 + (R_f / R_1) = 1 + (10 / 2) = +6।" },
      { id: "q_eeelab_x16", course: "eeeLab", phase: "Final", topic: "Lab-27 555 Timer & Mini Circuit Project", kind: "MCQ", marks: 1, label: "Lab Viva", q: "555 Timer Astable Multivibrator-এর আউটপুট ফ্রিকোয়েন্সির সূত্র কোনটি?", opts: ["f = 1 / (2πRC)", "f = 1.44 / ((R1 + 2R2) C)", "f = (R1 + R2) C", "f = 0.693 RC"], ans: 1, exp: "555 Astable মোডে f = 1.44 / ((R1 + 2R2) × C)।" }
    ];
    for (const q of EXTRA_MCQS) {
      if (!existingQIds.has(q.id)) {
        DATA.questions.push(q);
        existingQIds.add(q.id);
      }
    }
  }

  // ==================== v195: High-Yield Flashcards for OOP Lab, EEE Lab, DBMS Lab & DBMS ====================
  if (Array.isArray(window.FLASHCARDS_DATA)) {
    const existingFcIds = new Set(window.FLASHCARDS_DATA.map((f) => f.id));
    const EXTRA_FC = [
      // OOP Lab (CSE-3112) +6
      { id: "ooplab_x1", course: "CSE-3112", phase: "Mid", imp: true, tag: "Lab Trap", q: "Scanner-এ nextInt()-এর পর nextLine() স্কিপ হলে সমাধান কী?", a: "nextInt() বাফারে '\\n' রেখে যায়। তাই মাঝখানে একটি বাড়তি sc.nextLine(); লিখে বাফার ক্লিয়ার করো, অথবা সবসময় Integer.parseInt(sc.nextLine()) ব্যবহার করো।" },
      { id: "ooplab_x2", course: "CSE-3112", phase: "Mid", imp: true, tag: "Memory", q: "Integer Cache (-128..127) কী এবং কেন Wrapper-এ == ব্যবহার করা উচিত নয়?", a: "JVM -128 থেকে 127 পর্যন্ত Integer ক্যাশ করে, তাই 100==100 true কিন্তু 200==200 false হয়। Wrapper অবজেক্ট তুলনায় সবসময় .equals() দাও।" },
      { id: "ooplab_x3", course: "CSE-3112", phase: "Mid", imp: true, tag: "Object Class", q: "equals() ওভাররাইড করলে hashCode() কেন ওভাররাইড করতে হয়?", a: "কন্ট্র্যাক্ট: a.equals(b) সত্য হলে a.hashCode() == b.hashCode() হতেই হবে। নইলে HashSet ও HashMap-এ ডুপ্লিকেট বা লুকআপ বাগ হয়।" },
      { id: "ooplab_x4", course: "CSE-3112", phase: "Final", imp: true, tag: "File I/O", q: "try-with-resources ও transient কীওয়ার্ড কী কাজ করে?", a: "try (BufferedReader br = ...) ব্লক শেষে অটোমেটিক flush/close করে। আর Serialization-এ transient ফিল্ড (যেমন password) ফাইলে সেভ হয় না।" },
      { id: "ooplab_x5", course: "CSE-3112", phase: "Final", imp: true, tag: "Threads", q: "t.start() vs t.run() এবং join()-এর কাজ কী?", a: "t.start() নতুন থ্রেড তৈরি করে; t.run() মেইন থ্রেডেই সাধারণ মেথডের মতো চলে। t.join() মেইন থ্রেডকে চাইল্ড থ্রেড শেষ না হওয়া পর্যন্ত অপেক্ষা করায়।" },
      { id: "ooplab_x6", course: "CSE-3112", phase: "Final", imp: true, tag: "JDBC & Swing", q: "JDBC-তে PreparedStatement এবং Swing-এ EDT কেন বাধ্যতামূলক?", a: "PreparedStatement '?' প্লেসহোল্ডার দিয়ে SQL Injection আটকায়। Swing UI থ্রেড-সেফ নয় বলে সব UI কাজ SwingUtilities.invokeLater() (EDT)-এ চালাতে হয়।" },

      // EEE Lab (EEE-2122) +6
      { id: "eeelab_x1", course: "EEE-2122", phase: "Mid", imp: true, tag: "Lab Safety", q: "Ammeter সিরিজে আর Voltmeter প্যারালালে লাগানো হয় কেন?", a: "Ammeter-এর অভ্যন্তরীণ রোধ অতি কম (প্যারালালে লাগালে শর্ট হয়ে ফিউজ উড়ে); Voltmeter-এর রোধ অতি বেশি (প্যারালালে ভোল্টেজ মাপে)।" },
      { id: "eeelab_x2", course: "EEE-2122", phase: "Mid", imp: true, tag: "Oscilloscope", q: "DSO-তে কখন AC Coupling আর কখন DC Coupling ব্যবহার করবে?", a: "ক্যাপাসিটর ফিল্টারের ছোট AC Ripple জুম করে মাপতে AC Coupling; আর Clamper-এর DC লেভেল শিফট দেখতে অবশ্যই DC Coupling।" },
      { id: "eeelab_x3", course: "EEE-2122", phase: "Mid", imp: true, tag: "Diode Lab", q: "Bridge Rectifier-এ ভোল্টেজ ড্রপ 1.4V হয় কেন এবং LED-তে সিরিজ রেজিস্টর কেন লাগে?", a: "Bridge-এ প্রতি হাফ-সাইকেলে ২টি Si ডায়োড সিরিজে কন্ডাক্ট করে (2×0.7V=1.4V)। LED-র কারেন্ট ১৫–২০mA-এ সীমিত রাখতে R=(Vs−Vf)/If লাগে।" },
      { id: "eeelab_x4", course: "EEE-2122", phase: "Final", imp: true, tag: "BJT Lab", q: "BJT Switch ON (Saturation) ও OFF (Cut-off) অবস্থায় V_CE কত হয়?", a: "ON (Saturation): I_B > I_C(sat)/β, V_CE ≈ 0.2V। OFF (Cut-off): I_B = 0, I_C = 0, V_CE ≈ V_CC।" },
      { id: "eeelab_x5", course: "EEE-2122", phase: "Final", imp: true, tag: "MOSFET Lab", q: "MOSFET সুইচে গেট Pull-Down রেজিস্টর (10 kΩ) কেন দিতে হয়?", a: "MOSFET গেট ক্যাপাসিটরের মতো চার্জ ধরে রাখে; ইনপুট সরালে Pull-Down রেজিস্টর চার্জ ডিসচার্জ করে Floating Gate সমস্যা দূর করে।" },
      { id: "eeelab_x6", course: "EEE-2122", phase: "Final", imp: true, tag: "Op-Amp 741", q: "IC-741-এর পিনআউট এবং Dual Supply (±12V) কেন দরকার?", a: "Pin 2 (-), Pin 3 (+), Pin 4 (-Vee), Pin 6 (Out), Pin 7 (+Vcc)। AC ওয়েভের নেগেটিভ হাফ-সাইকেল ক্লিপ হওয়া ঠেকাতে Pin 4-এ -12V লাগে।" },

      // DBMS Lab (CSE-3114) +6
      { id: "dbmslab_x1", course: "CSE-3114", phase: "Mid", imp: true, tag: "DDL vs DML", q: "DELETE, TRUNCATE ও DROP-এর মূল পার্থক্য কী?", a: "DELETE (DML): WHERE দিয়ে নির্দিষ্ট রো মোছে, ROLLBACK সম্ভব। TRUNCATE (DDL): সব রো মোছে, স্ট্রাকচার থাকে। DROP (DDL): পুরো টেবিলই মুছে দেয়।" },
      { id: "dbmslab_x2", course: "CSE-3114", phase: "Mid", imp: true, tag: "SQL Logic", q: "WHERE বনাম HAVING এবং COUNT(*) বনাম COUNT(col) পার্থক্য কী?", a: "WHERE চলে GROUP BY-এর আগে (রো ফিল্টার); HAVING চলে GROUP BY-এর পরে (Aggregate ফিল্টার)। COUNT(*) সব রো গোনে, COUNT(col) NULL বাদ দেয়।" },
      { id: "dbmslab_x3", course: "CSE-3114", phase: "Final", imp: true, tag: "Joins", q: "LEFT JOIN + IS NULL দিয়ে কী বের করা হয়?", a: "বাম টেবিলের সেইসব রেকর্ড যাদের ডান টেবিলে কোনো ম্যাচ নেই (যেমন: যেসব স্টুডেন্ট এখনো কোনো কোর্স নেয়নি)।" },
      { id: "dbmslab_x4", course: "CSE-3114", phase: "Final", imp: true, tag: "Subquery Trap", q: "NOT IN লিস্টে NULL থাকলে কী ঘটে? বিকল্প কী?", a: "NOT IN (1, 2, NULL) সবসময় ০টি রো রিটার্ন করে (কারণ x != NULL হলো UNKNOWN)। তাই সবসময় NULL-সেফ NOT EXISTS ব্যবহার করো।" },
      { id: "dbmslab_x5", course: "CSE-3114", phase: "Final", imp: true, tag: "Views & Index", q: "View-তে WITH CHECK OPTION এবং EXPLAIN-এ type: ALL বলতে কী বোঝায়?", a: "WITH CHECK OPTION View-এর WHERE শর্ত ভাঙা INSERT/UPDATE আটকায়। EXPLAIN-এ type: ALL মানে Index ছাড়া Full Table Scan হচ্ছে।" },
      { id: "dbmslab_x6", course: "CSE-3114", phase: "Final", imp: true, tag: "Triggers", q: "SQL Trigger-এ OLD এবং NEW কখন পাওয়া যায়?", a: "INSERT ট্রিগারে শুধু NEW, DELETE ট্রিগারে শুধু OLD, এবং UPDATE ট্রিগারে OLD ও NEW উভয়ই পাওয়া যায়।" },

      // DBMS Theory (CSE-3113) +6
      { id: "dbms_x1", course: "CSE-3113", phase: "Mid", imp: true, tag: "Keys", q: "Super Key, Candidate Key, Primary Key ও Alternate Key-এর সম্পর্ক কী?", a: "Candidate Key হলো Minimal Super Key। একাধিক CK থেকে ১টি Primary Key বেছে নেওয়া হয়; বাকি CK-গুলো হলো Alternate Key।" },
      { id: "dbms_x2", course: "CSE-3113", phase: "Final", imp: true, tag: "Normalization", q: "2NF, 3NF ও BCNF এক লাইনে কীভাবে আলাদা করবে?", a: "2NF: No Partial Dep। 3NF: প্রতি X→Y-তে X Super Key অথবা Y Prime। BCNF: প্রতি X→Y-তে X অবশ্যই Super Key (কোনো ছাড় নেই)।" },
      { id: "dbms_x3", course: "CSE-3113", phase: "Final", imp: true, tag: "Indexing", q: "B-Tree-র চেয়ে B+ Tree ডাটাবেসে সেরা কেন?", a: "B+ Tree-তে ডেটা শুধু Leaf-এ থাকায় Internal Node-এ বেশি Key ধরে (কম Disk I/O), আর Leaf Linked List থাকায় Range Query সুপার-ফাস্ট।" },
      { id: "dbms_x4", course: "CSE-3113", phase: "Final", imp: true, tag: "Transactions", q: "Conflict Serializability যাচাইয়ের শর্ত কী?", a: "ভিন্ন ট্রানজ্যাকশন + একই ডেটা + অন্তত ১টি Write নিয়ে Precedence Graph আঁকো; গ্রাফে কোনো Cycle না থাকলে (DAG) Conflict Serializable।" },
      { id: "dbms_x5", course: "CSE-3113", phase: "Final", imp: true, tag: "2PL & Deadlock", q: "Wait-Die এবং Wound-Wait Deadlock Prevention-এর পার্থক্য কী?", a: "Wait-Die (Non-preemptive): Old waits, Young dies। Wound-Wait (Preemptive): Old wounds (kills) Young, Young waits।" },
      { id: "dbms_x6", course: "CSE-3113", phase: "Final", imp: true, tag: "Recovery", q: "Write-Ahead Logging (WAL)-এ ক্র্যাশের পর কোনটা UNDO আর কোনটা REDO?", a: "লগে <Ti, commit> থাকলে REDO; আর শুধু <Ti, start> থাকলে (কমিট হয়নি) UNDO করে রোলব্যাক করতে হয়।" }
    ];
    for (const fc of EXTRA_FC) {
      if (!existingFcIds.has(fc.id)) {
        window.FLASHCARDS_DATA.push(fc);
        existingFcIds.add(fc.id);
      }
    }
  }
})();
