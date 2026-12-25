window.FLASHCARDS_DATA = [
  {
    "id": "oop_1",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "JVM, JRE এবং JDK-এর মূল পার্থক্য কী?",
    "a": "JDK = JRE + Compiler/Tools (ডেভেলপমেন্টের জন্য); JRE = JVM + Core Libraries (প্রোগ্রাম রান করার জন্য); JVM বাইটকোড (.class) মেশিন কোডে চালিয়ে দেয়।"
  },
  {
    "id": "oop_2",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": true,
    "tag": "Memory",
    "q": "Java-তে Stack এবং Heap মেমোরিতে কী কী স্টোর হয়?",
    "a": "Stack-এ মেথড কল ফ্রেম, লোকাল প্রিমিটিভ ভ্যারিয়েবল ও অবজেক্ট রেফারেন্স থাকে। Heap-এ new দিয়ে তৈরি সব আসল Object ও তাদের instance variable থাকে।"
  },
  {
    "id": "oop_3",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Method Overloading এবং Method Overriding-এর পার্থক্য কী?",
    "a": "Overloading: একই ক্লাসে একই নাম কিন্তু ভিন্ন প্যারামিটার (Compile-time Polymorphism)। Overriding: সাবক্লাসে হুবহু একই সিগনেচার দিয়ে প্যারেন্ট মেথড রি-ডিফাইন (Runtime Polymorphism)।"
  },
  {
    "id": "oop_4",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Abstract Class বনাম Interface — ৩টি মূল পার্থক্য লেখো।",
    "a": "1) Abstract class-এ constructor ও instance state থাকে, Interface-এ থাকে না। 2) এক ক্লাস শুধু ১টি Abstract class extends করে, কিন্তু একাধিক Interface implements করতে পারে। 3) Interface-এর ফিল্ড ডিফল্ট public static final।"
  },
  {
    "id": "oop_8",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": true,
    "tag": "Output Trace",
    "q": "Java-তে String তুলনায় '==' এবং '.equals()'-এর পার্থক্য কী? String Pool কীভাবে কাজ করে?",
    "a": "'==' রেফারেন্স (মেমোরি অ্যাড্রেস) তুলনা করে, আর '.equals()' আসল টেক্সট/কনটেন্ট তুলনা করে। লিটারাল String (\"LU\") String Constant Pool-এ শেয়ার হয়, কিন্তু new String(\"LU\") প্রতিবার Heap-এ নতুন অবজেক্ট বানায়।"
  },
  {
    "id": "oop_9",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": true,
    "tag": "Concept",
    "q": "final, finally এবং finalize()-এর মধ্যে পার্থক্য কী?",
    "a": "final: ভ্যারিয়েবল কনস্ট্যান্ট করে, মেথড override ও ক্লাস inherit করা আটকায়। finally: try-catch-এর পর সবসময় চলে (রিসোর্স ক্লোজ করতে)। finalize(): Garbage Collector অবজেক্ট ডিলিট করার আগে কল করে (Java 9+ থেকে deprecated)।"
  },
  {
    "id": "oop_10",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": false,
    "tag": "Concept",
    "q": "static মেথডের ভেতর থেকে non-static ভ্যারিয়েবল সরাসরি অ্যাক্সেস করা যায় না কেন?",
    "a": "static মেথড ক্লাস লোড হওয়ার সাথেই তৈরি হয়, তখন কোনো অবজেক্ট (this রেফারেন্স) তৈরি থাকে না। non-static ভ্যারিয়েবল অবজেক্টের সাথে যুক্ত, তাই অবজেক্ট তৈরি করে তবেই অ্যাক্সেস করতে হয়।"
  },
  {
    "id": "oop_11",
    "course": "CSE-3111",
    "phase": "Mid",
    "imp": true,
    "tag": "Concept",
    "q": "Encapsulation-এর মূল নিয়ম কী এবং এটি কীভাবে ইমপ্লিমেন্ট করা হয়?",
    "a": "ডেটা (fields) এবং কোড (methods) এক ইউনিটে বেঁধে ডেটা সুরক্ষিত রাখা। ইমপ্লিমেন্টেশন: instance variable গুলোকে private ঘোষণা করে public getter ও setter মেথড দিয়ে ভ্যালিডেশনসহ অ্যাক্সেস দেওয়া।"
  },
  {
    "id": "oop_5",
    "course": "CSE-3111",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Checked এবং Unchecked Exception-এর পার্থক্য কী?",
    "a": "Checked Exception (IOException, SQLException) কম্পাইল টাইমে হ্যান্ডল করা বাধ্যতামূলক (try-catch বা throws)। Unchecked Exception (NullPointerException, ArithmeticException) রানটাইমে ঘটে।"
  },
  {
    "id": "oop_6",
    "course": "CSE-3111",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "JDBC দিয়ে ডাটাবেস কানেক্ট করার ৫টি ধাপ কী কী?",
    "a": "1) Load/Register Driver -> 2) DriverManager.getConnection() -> 3) Create Statement/PreparedStatement -> 4) executeQuery()/executeUpdate() -> 5) Close ResultSet, Statement & Connection।"
  },
  {
    "id": "oop_7",
    "course": "CSE-3111",
    "phase": "Final",
    "imp": true,
    "tag": "Multithreading",
    "q": "Thread ক্লাস extends করার চেয়ে Runnable implements করা কেন ভালো?",
    "a": "Java-তে Multiple Inheritance নেই — Runnable ইমপ্লিমেন্ট করলে ক্লাসটি অন্য কোনো প্যারেন্ট ক্লাসকেও extends করতে পারে এবং টাস্ক ও থ্রেড লজিক আলাদা থাকে।"
  },
  {
    "id": "oop_12",
    "course": "CSE-3111",
    "phase": "Final",
    "imp": true,
    "tag": "Collections",
    "q": "ArrayList বনাম LinkedList এবং HashMap বনাম HashSet — মূল পার্থক্য কী?",
    "a": "ArrayList ইনডেক্সে O(1) দ্রুত রিড দেয়; LinkedList শুরু/মাঝে ইনসার্ট-ডিলিটে দ্রুত। HashMap key-value জোড়া রাখে (unique key); HashSet শুধু unique element রাখে (ভেতরে HashMap ব্যবহার করে)।"
  },
  {
    "id": "oop_13",
    "course": "CSE-3111",
    "phase": "Final",
    "imp": false,
    "tag": "Exam Favorite",
    "q": "throw এবং throws কীওয়ার্ডের পার্থক্য কী?",
    "a": "throw মেথডের ভেতরে ইচ্ছাকৃতভাবে একটি Exception অবজেক্ট ছুড়ে দিতে ব্যবহৃত হয় (যেমন: throw new ArithmeticException())। throws মেথড সিগনেচারে বসে জানায় যে এই মেথডটি কী কী Checked Exception ছুঁড়তে পারে।"
  },
  {
    "id": "cad_1",
    "course": "CSE-3121",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Von Neumann Architecture এবং Harvard Architecture-এর মূল পার্থক্য কী?",
    "a": "Von Neumann-এ Data ও Instruction একই মেমোরি ও বাস শেয়ার করে (Von Neumann Bottleneck)। Harvard-এ Data ও Instruction-এর জন্য আলাদা মেমোরি ও বাস থাকে।"
  },
  {
    "id": "cad_2",
    "course": "CSE-3121",
    "phase": "Mid",
    "imp": true,
    "tag": "Morris Mano",
    "q": "Morris Mano Basic Computer-এর Common Bus-এ ৮টি রেজিস্টার সিলেক্ট করতে কয়টি সিলেক্ট লাইন লাগে?",
    "a": "3টি সিলেক্ট লাইন (S2, S1, S0), কারণ 2^3 = 8। এগুলো 4x1 বা 8x1 MUX কন্ট্রোল করে।"
  },
  {
    "id": "cad_3",
    "course": "CSE-3121",
    "phase": "Mid",
    "imp": true,
    "tag": "RTL",
    "q": "RTL (Register Transfer Language)-এ T2: R2 <- R1 এর মানে কী?",
    "a": "কন্ট্রোল ফাংশন T2 = 1 হলে, পরবর্তী ক্লক পালসে R1 রেজিস্টারের কনটেন্ট R2 রেজিস্টারে কপি হবে (R1-এর মান অপরিবর্তিত থাকবে)।"
  },
  {
    "id": "cad_7",
    "course": "CSE-3121",
    "phase": "Mid",
    "imp": true,
    "tag": "Formula",
    "q": "CPU Execution Time ও Amdahl's Law-এর সূত্র কী?",
    "a": "CPU Time = Instruction Count x CPI x Clock Cycle Time = (IC x CPI) / Clock Rate। Amdahl's Law: Speedup = 1 / [ (1 - f) + (f / s) ], যেখানে f = উন্নত অংশের ভগ্নাংশ, s = ওই অংশের speedup।"
  },
  {
    "id": "cad_8",
    "course": "CSE-3121",
    "phase": "Mid",
    "imp": true,
    "tag": "Arithmetic",
    "q": "2's Complement যোগে Signed Overflow কখন ঘটে?",
    "a": "যখন দুটি একই চিহ্নের সংখ্যা যোগ করে বিপরীত চিহ্নের ফল আসে। হার্ডওয়্যার চেক: Overflow V = C_in(MSB) XOR C_out(MSB) = 1।"
  },
  {
    "id": "cad_9",
    "course": "CSE-3121",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Booth's Multiplication Algorithm-এ (Q_0, Q_-1) বিট জোড়ার ৪টি রুল কী?",
    "a": "00 বা 11 -> কোনো যোগ-বিয়োগ নয়, শুধু Arithmetic Shift Right (ASR)। 10 -> AC = AC - M তারপর ASR। 01 -> AC = AC + M তারপর ASR।"
  },
  {
    "id": "cad_10",
    "course": "CSE-3121",
    "phase": "Mid",
    "imp": false,
    "tag": "Morris Mano",
    "q": "Basic Computer-এর Instruction Cycle-এর ৪টি প্রধান ধাপ কী কী?",
    "a": "1) Fetch (PC -> AR, M[AR] -> IR, PC++) -> 2) Decode (IR[12-14] ডিকোড) -> 3) Indirect হলে Effective Address পড়া (M[AR] -> AR) -> 4) Execute (নির্দিষ্ট অপারেশন সম্পন্ন)।"
  },
  {
    "id": "cad_4",
    "course": "CSE-3121",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Direct Addressing এবং Indirect Addressing-এর পার্থক্য কী?",
    "a": "Direct (I=0): ইন্সট্রাকশনের অ্যাড্রেস ফিল্ডেই সরাসরি Effective Address থাকে (১ বার মেমোরি অ্যাক্সেস)। Indirect (I=1): অ্যাড্রেস ফিল্ডে থাকা লোকেশনে গিয়ে Effective Address পাওয়া যায় (২ বার মেমোরি অ্যাক্সেস)।"
  },
  {
    "id": "cad_5",
    "course": "CSE-3121",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Cache Memory-র ৩টি Mapping Technique কী কী?",
    "a": "1) Direct Mapping (দ্রুত ও সস্তা, কিন্তু conflict miss বেশি), 2) Associative Mapping (যেকোনো ব্লক যেকোনো লাইনে, কিন্তু হার্ডওয়্যার ব্যয়বহুল), 3) Set-Associative Mapping (দুটোর ব্যালেন্স)।"
  },
  {
    "id": "cad_6",
    "course": "CSE-3121",
    "phase": "Final",
    "imp": true,
    "tag": "Formula",
    "q": "k-stage Pipeline-এ nটি টাস্কের Speedup সূত্র কী?",
    "a": "S = (n * k) / (k + n - 1)। যখন n অনেক বড় হয় (n -> infinity), তখন সর্বোচ্চ আদর্শ Speedup S_max = k।"
  },
  {
    "id": "cad_11",
    "course": "CSE-3121",
    "phase": "Final",
    "imp": true,
    "tag": "Comparison",
    "q": "Hardwired Control Unit বনাম Microprogrammed Control Unit — মূল পার্থক্য কী?",
    "a": "Hardwired: লজিক গেট/ডিকোডার দিয়ে তৈরি, খুব দ্রুত (RISC-এ ব্যবহৃত), কিন্তু পরিবর্তন করা কঠিন। Microprogrammed: Control Memory (ROM)-এ মাইক্রোইন্সট্রাকশন থাকে, পরিবর্তন সহজ (CISC), তবে তুলনামূলক ধীর।"
  },
  {
    "id": "cad_12",
    "course": "CSE-3121",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Pipelining-এর ৩ ধরনের Hazard কী কী এবং সমাধান কী?",
    "a": "1) Structural Hazard (রিসোর্স কনফ্লিক্ট -> আলাদা I/D cache), 2) Data Hazard (RAW/WAR/WAW -> Operand Forwarding বা Stall), 3) Control Hazard (Branch -> Branch Prediction / Delayed Branch)।"
  },
  {
    "id": "cad_13",
    "course": "CSE-3121",
    "phase": "Final",
    "imp": true,
    "tag": "Formula",
    "q": "Average Memory Access Time (AMAT) এবং DMA-এর মূল সুবিধা কী?",
    "a": "AMAT = Hit Time + (Miss Rate x Miss Penalty)। DMA (Direct Memory Access)-এ I/O ডিভাইস CPU-কে ব্যস্ত না রেখে সরাসরি RAM-এর সাথে দ্রুত বড় ব্লক ডেটা ট্রান্সফার করে।"
  },
  {
    "id": "eee_1",
    "course": "EEE-2121",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Silicon এবং Germanium ডায়োডের Knee Voltage (Barrier Potential) কত?",
    "a": "Silicon (Si) = 0.7 V, Germanium (Ge) = 0.3 V, এবং GaAs = 1.2 V।"
  },
  {
    "id": "eee_2",
    "course": "EEE-2121",
    "phase": "Mid",
    "imp": true,
    "tag": "Formula",
    "q": "Half-Wave এবং Full-Wave Bridge Rectifier-এর V_dc এবং PIV সূত্র কী?",
    "a": "Half-Wave: V_dc = 0.318 V_m, PIV = V_m। Full-Wave Bridge: V_dc = 0.636 (V_m - 2*0.7), PIV = V_m (Center-tapped হলে PIV = 2 V_m)।"
  },
  {
    "id": "eee_3",
    "course": "EEE-2121",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Clipper এবং Clamper সার্কিটের মূল পার্থক্য কী?",
    "a": "Clipper ওয়েভফর্মের নির্দিষ্ট অংশ কেটে ফেলে (শেপ বদলায়)। Clamper (C + Diode + R) ওয়েভফর্মের শেপ না বদলে পুরো DC লেভেল ওপরে বা নিচে শিফট করে (শর্ত: 5RC >> T/2)।"
  },
  {
    "id": "eee_4",
    "course": "EEE-2121",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Zener Diode Voltage Regulator কখন ON হয়?",
    "a": "Zener ওপেন ধরে লোডের ভোল্টেজ V_L = (R_L / (R_s + R_L)) * V_i বের করতে হয়। যদি V_L >= V_Z হয়, তবে Zener ON এবং আউটপুট স্থির V_Z।"
  },
  {
    "id": "eee_8",
    "course": "EEE-2121",
    "phase": "Mid",
    "imp": true,
    "tag": "Concept",
    "q": "P-Type এবং N-Type Semiconductor-এ Majority ও Minority Carrier কী কী?",
    "a": "N-Type (Pentavalent/Donor যেমন P, As): Majority = Electrons, Minority = Holes। P-Type (Trivalent/Acceptor যেমন B, Ga): Majority = Holes, Minority = Electrons।"
  },
  {
    "id": "eee_9",
    "course": "EEE-2121",
    "phase": "Mid",
    "imp": true,
    "tag": "Comparison",
    "q": "Bridge Rectifier কেন Center-Tapped Full-Wave Rectifier-এর চেয়ে বেশি জনপ্রিয়?",
    "a": "1) Center-tapped ট্রান্সফরমার লাগে না (কম খরচ ও ছোট সাইজ)। 2) PIV অর্ধেক (V_m বনাম 2V_m), তাই কম রেটিংয়ের ডায়োডে চলে। তবে অসুবিধা হলো ২টি ডায়োডে 1.4V ড্রপ হয়।"
  },
  {
    "id": "eee_5",
    "course": "EEE-2121",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "BJT Active Region-এ কাজ করার শর্ত ও r_e মডেলের সূত্র কী?",
    "a": "BE junction Forward Bias (V_BE = 0.7V) ও CB junction Reverse Bias। AC ডাইনামিক রেজিস্ট্যান্স r_e = 26 mV / I_E।"
  },
  {
    "id": "eee_10",
    "course": "EEE-2121",
    "phase": "Final",
    "imp": true,
    "tag": "Formula",
    "q": "BJT-তে alpha, beta এবং I_E, I_C, I_B-এর মূল সম্পর্কগুলো কী?",
    "a": "I_E = I_B + I_C, I_C = beta * I_B, I_E = (beta + 1) * I_B। আর alpha = beta / (beta + 1) এবং beta = alpha / (1 - alpha)।"
  },
  {
    "id": "eee_11",
    "course": "EEE-2121",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Voltage-Divider Bias-এ Approximate Analysis কখন ব্যবহার করা যায়?",
    "a": "যখন beta * R_E >= 10 * R_2 শর্তটি পূরণ হয়। তখন সরাসরি V_B = V_CC * R_2 / (R_1 + R_2) ধরা যায়; নাহলে Exact Thevenin (R_th, E_th) মেথড লাগবে।"
  },
  {
    "id": "eee_12",
    "course": "EEE-2121",
    "phase": "Final",
    "imp": false,
    "tag": "Concept",
    "q": "BJT-এর Cutoff, Active এবং Saturation Region-এর কাজ কী?",
    "a": "Cutoff (দুটোই Reverse): Open Switch (OFF)। Saturation (দুটোই Forward, V_CE ~ 0.2V): Closed Switch (ON)। Active (BE Forward, CB Reverse): Linear Amplifier।"
  },
  {
    "id": "eee_6",
    "course": "EEE-2121",
    "phase": "Final",
    "imp": true,
    "tag": "Formula",
    "q": "JFET-এর Shockley's Equation কী?",
    "a": "I_D = I_DSS * (1 - V_GS / V_P)^2। এখানে I_DSS হলো সর্বোচ্চ ড্রেইন কারেন্ট (V_GS = 0) এবং V_P হলো Pinch-off voltage।"
  },
  {
    "id": "eee_13",
    "course": "EEE-2121",
    "phase": "Final",
    "imp": true,
    "tag": "Comparison",
    "q": "BJT এবং FET (JFET/MOSFET)-এর ৩টি মূল পার্থক্য কী?",
    "a": "1) BJT Current-controlled, FET Voltage-controlled। 2) BJT Bipolar (electron+hole), FET Unipolar। 3) FET-এর Input Impedance অনেক বেশি (Mega-Ohm), নয়েজ কম ও থার্মাল স্ট্যাবিলিটি ভালো।"
  },
  {
    "id": "eee_7",
    "course": "EEE-2121",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Op-Amp Inverting, Non-Inverting এবং Voltage Follower-এর Gain কত?",
    "a": "Inverting: A_v = -R_f / R_i (180 deg phase shift)। Non-Inverting: A_v = 1 + (R_f / R_i) (in-phase)। Voltage Follower (Buffer): A_v = 1 (Virtual Short: V+ = V-, I+ = I- = 0)।"
  },
  {
    "id": "stat_1",
    "course": "MAT-3151",
    "phase": "Mid",
    "imp": true,
    "tag": "Formula",
    "q": "Mean, Median ও Mode-এর Empirical সম্পর্ক কী?",
    "a": "Mode = 3 * Median - 2 * Mean (অথবা Mean - Mode = 3(Mean - Median))।"
  },
  {
    "id": "stat_2",
    "course": "MAT-3151",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Coefficient of Variation (CV)-এর সূত্র ও ব্যবহার কী?",
    "a": "CV = (SD / Mean) * 100%। দুটি ভিন্ন ডেটাসেটের মধ্যে কোনটি বেশি কনসিস্টেন্ট (কম CV = বেশি কনসিস্টেন্ট) তা তুলনা করতে ব্যবহৃত হয়।"
  },
  {
    "id": "stat_7",
    "course": "MAT-3151",
    "phase": "Mid",
    "imp": true,
    "tag": "Concept",
    "q": "AM, GM এবং HM-এর মধ্যে গাণিতিক সম্পর্ক কী? সমান কখন হয়?",
    "a": "সব ধনাত্মক সংখ্যার জন্য সবসময় AM >= GM >= HM এবং দুটি সংখ্যার ক্ষেত্রে GM^2 = AM * HM। সব অবজারভেশন সমান হলে AM = GM = HM হয়।"
  },
  {
    "id": "stat_8",
    "course": "MAT-3151",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Sample Variance-এ (n) এর বদলে (n - 1) দিয়ে ভাগ করা হয় কেন?",
    "a": "একে Bessel's Correction বলে। স্যাম্পল মিন ব্যবহার করায় ১টি Degree of Freedom কমে যায়; (n - 1) দিয়ে ভাগ করলে Sample Variance পপুলেশন ভ্যারিয়্যান্সের Unbiased Estimator হয়।"
  },
  {
    "id": "stat_9",
    "course": "MAT-3151",
    "phase": "Mid",
    "imp": false,
    "tag": "Concept",
    "q": "Skewness এবং Kurtosis কী নির্দেশ করে?",
    "a": "Skewness ডিস্ট্রিবিউশনের অসামঞ্জস্যতা (Positive skew: ডান লেজ লম্বা, Mean > Median > Mode; Negative skew: বাম লেজ লম্বা)। Kurtosis পিকের তীক্ষ্ণতা/লেজের ভারীত্ব (Leptokurtic > 3, Mesokurtic = 3, Platykurtic < 3)।"
  },
  {
    "id": "stat_3",
    "course": "MAT-3151",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Correlation Coefficient (r)-এর রেঞ্জ ও Regression Slope-এর সম্পর্ক কী?",
    "a": "r এর মান সবসময় -1 <= r <= +1। এবং r = +- sqrt(b_yx * b_xy), যেখানে r, b_yx ও b_xy তিনটির চিহ্ন (+ বা -) সবসময় একই হয়।"
  },
  {
    "id": "stat_4",
    "course": "MAT-3151",
    "phase": "Final",
    "imp": true,
    "tag": "Formula",
    "q": "Bayes' Theorem-এর সূত্র কী?",
    "a": "P(A_i | B) = [ P(A_i) * P(B | A_i) ] / Sum[ P(A_j) * P(B | A_j) ]।"
  },
  {
    "id": "stat_10",
    "course": "MAT-3151",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Mutually Exclusive এবং Independent Events-এর মূল পার্থক্য কী?",
    "a": "Mutually Exclusive: একসাথে ঘটতে পারে না, P(A and B) = 0। Independent: একটির ঘটা অন্যটিকে প্রভাবিত করে না, P(A and B) = P(A) * P(B)। (অ-শূন্য প্রোবাবিলিটির দুটি ইভেন্ট একসাথে দুটো হতে পারে না)।"
  },
  {
    "id": "stat_5",
    "course": "MAT-3151",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Binomial এবং Poisson Distribution-এর Mean ও Variance কত?",
    "a": "Binomial: Mean = np, Variance = npq (সবসময় Mean > Variance)। Poisson: Mean = lambda, Variance = lambda (Mean = Variance)।"
  },
  {
    "id": "stat_11",
    "course": "MAT-3151",
    "phase": "Final",
    "imp": true,
    "tag": "Formula",
    "q": "Normal Distribution-এর 68-95-99.7 Empirical Rule এবং Z-Score সূত্র কী?",
    "a": "Z = (X - mu) / sigma। মিনের +/-1 sigma-এর মধ্যে 68.27%, +/-2 sigma-এর মধ্যে 95.45% এবং +/-3 sigma-এর মধ্যে 99.73% ডেটা থাকে।"
  },
  {
    "id": "stat_12",
    "course": "MAT-3151",
    "phase": "Final",
    "imp": false,
    "tag": "Concept",
    "q": "Hypothesis Testing-এ Type I Error (alpha) এবং Type II Error (beta) কী?",
    "a": "Type I Error (False Positive): সত্য Null Hypothesis (H0) রিজেক্ট করা (প্রোবাবিলিটি = alpha)। Type II Error (False Negative): মিথ্যা H0 রিজেক্ট করতে ব্যর্থ হওয়া (প্রোবাবিলিটি = beta)।"
  },
  {
    "id": "stat_6",
    "course": "MAT-3151",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Markov Chain-এর Transition Matrix P ও Steady-State শর্ত কী?",
    "a": "1) প্রতিটি এলিমেন্ট P_ij >= 0 এবং প্রতিটি রো-এর যোগফল 1। n-step প্রোবাবিলিটি = P^n। Steady-State ভেক্টর pi বের করার শর্ত: pi * P = pi এবং Sum(pi_i) = 1।"
  },
  {
    "id": "eeelab_1",
    "course": "EEE-2122",
    "phase": "Mid",
    "imp": true,
    "tag": "Viva Favorite",
    "q": "Rectifier বা Clamper ল্যাবে অসিলোস্কোপে কেন DC Coupling রাখতে হয়?",
    "a": "AC Coupling সিগন্যালের DC কম্পোনেন্ট ব্লক করে দেয়; ফলে Clamper-এর DC শিফট বা Rectifier-এর আসল 0V রেফারেন্স দেখা যায় না। তাই DC Coupling বাধ্যতামূলক।"
  },
  {
    "id": "eeelab_2",
    "course": "EEE-2122",
    "phase": "Mid",
    "imp": true,
    "tag": "Viva Favorite",
    "q": "Bridge Rectifier-এ আউটপুট পিক ইনপুট পিকের চেয়ে ~1.4 V কম আসে কেন?",
    "a": "প্রতিটি হাফ-সাইকেলে ২টি Silicon ডায়োড সিরিজে কন্ডাক্ট করে, তাই 2 x 0.7 V = 1.4 V ভোল্টেজ ড্রপ হয়।"
  },
  {
    "id": "eeelab_4",
    "course": "EEE-2122",
    "phase": "Mid",
    "imp": true,
    "tag": "Lab Skill",
    "q": "সার্কিটে Ammeter সিরিজে এবং Voltmeter প্যারালালে কানেক্ট করা হয় কেন?",
    "a": "Ammeter-এর ইন্টারনাল রেজিস্ট্যান্স খুব কম (আদর্শভাবে 0), তাই সিরিজে বসলে কারেন্ট বদলায় না। Voltmeter-এর রেজিস্ট্যান্স খুব বেশি (আদর্শভাবে অসীম), তাই প্যারালালে বসলে কারেন্ট টেনে নেয় না।"
  },
  {
    "id": "eeelab_5",
    "course": "EEE-2122",
    "phase": "Mid",
    "imp": false,
    "tag": "Formula",
    "q": "Oscilloscope থেকে V_pp, V_m, V_rms এবং Frequency (f) কীভাবে হিসাব করবে?",
    "a": "V_pp = (Vertical divs) x (Volts/Div); V_m = V_pp / 2; V_rms = V_m / sqrt(2)। আর T = (Horizontal divs per cycle) x (Time/Div), এবং f = 1 / T।"
  },
  {
    "id": "eeelab_3",
    "course": "EEE-2122",
    "phase": "Final",
    "imp": true,
    "tag": "Viva Favorite",
    "q": "LM741 Op-Amp IC-এর মূল ৫টি পিন নম্বর বলো।",
    "a": "Pin 2 = Inverting (-), Pin 3 = Non-Inverting (+), Pin 4 = -Vcc, Pin 6 = Output, Pin 7 = +Vcc।"
  },
  {
    "id": "eeelab_6",
    "course": "EEE-2122",
    "phase": "Final",
    "imp": true,
    "tag": "Lab Skill",
    "q": "মাল্টিমিটারের Diode Mode দিয়ে NPN ট্রানজিস্টরের Base কীভাবে চিনবে?",
    "a": "রেড প্রোব (+) এক পিনে ধরে বাকি দুই পিনে ব্ল্যাক প্রোব (-) ছোঁয়ালে যদি দুটোতেই ~0.6V-0.7V রিডিং আসে, তবে রেড প্রোব ধরা পিনটিই Base (এবং একটু বেশি ড্রপ দেখানো পিনটি Emitter, কমটি Collector)।"
  },
  {
    "id": "ooplab_1",
    "course": "CSE-3112",
    "phase": "Mid",
    "imp": true,
    "tag": "Viva Favorite",
    "q": "Java-তে super() এবং this()-এর ব্যবহার কী?",
    "a": "this() একই ক্লাসের অন্য কনস্ট্রাক্টর কল করে; super() প্যারেন্ট ক্লাসের কনস্ট্রাক্টর কল করে (দুটোই কনস্ট্রাক্টরের প্রথম লাইনে লিখতে হয়)।"
  },
  {
    "id": "ooplab_3",
    "course": "CSE-3112",
    "phase": "Mid",
    "imp": true,
    "tag": "Lab Trap",
    "q": "Scanner-এ nextInt()-এর পর nextLine() দিলে ইনপুট স্কিপ হয় কেন? সমাধান কী?",
    "a": "nextInt() শুধু সংখ্যাটি পড়ে কিন্তু Enter-এর '\\n' বাফারে রেখে দেয়; পরের nextLine() সেই ফাঁকা '\\n' পড়ে নেয়। সমাধান: মাঝখানে একটি অতিরিক্ত sc.nextLine() দেওয়া অথবা Integer.parseInt(sc.nextLine()) ব্যবহার করা।"
  },
  {
    "id": "ooplab_4",
    "course": "CSE-3112",
    "phase": "Mid",
    "imp": false,
    "tag": "Lab Skill",
    "q": "ক্লাসে toString() মেথড override করার সুবিধা কী?",
    "a": "System.out.println(obj) কল করলে ডিফল্ট ClassName@hexHash না দেখিয়ে অবজেক্টের অর্থবহ তথ্য (যেমন নাম, আইডি, সিজিপিএ) সুন্দরভাবে প্রিন্ট হয়।"
  },
  {
    "id": "ooplab_2",
    "course": "CSE-3112",
    "phase": "Final",
    "imp": true,
    "tag": "Viva Favorite",
    "q": "try-catch-finally ব্লকে finally কখন এক্সিকিউট হয়?",
    "a": "Exception থ্রো হোক বা না হোক — প্রায় সব ক্ষেত্রেই finally চলে; তাই Scanner, File বা DB Connection ক্লোজ করার জন্য এটি ব্যবহৃত হয়।"
  },
  {
    "id": "ooplab_5",
    "course": "CSE-3112",
    "phase": "Final",
    "imp": true,
    "tag": "JDBC Viva",
    "q": "JDBC-তে Statement-এর চেয়ে PreparedStatement ব্যবহার করা কেন নিরাপদ?",
    "a": "PreparedStatement-এ প্যারামিটার (?) আলাদাভাবে বাইন্ড হয়, ফলে SQL Injection অ্যাটাক প্রতিরোধ হয় এবং প্রি-কম্পাইলড থাকায় একই কুয়েরি বারবার চালাতে দ্রুত কাজ করে।"
  },
  {
    "id": "ooplab_6",
    "course": "CSE-3112",
    "phase": "Final",
    "imp": false,
    "tag": "GUI / File",
    "q": "Java File I/O-তে BufferedReader এবং try-with-resources কেন ব্যবহার করা হয়?",
    "a": "BufferedReader চাঙ্ক আকারে ডেটা পড়ে বলে FileReader-এর চেয়ে অনেক দ্রুত এবং readLine() দেয়। try(BufferedReader br = ...){} ব্যবহার করলে ব্লক শেষে রিসোর্স অটোমেটিক close() হয়ে যায়।"
  },
  {
    "id": "dbms_fc1",
    "course": "CSE-3113",
    "phase": "Mid",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "Three-Schema Architecture-এর ৩টি লেভেল কী কী এবং Logical vs Physical Data Independence কী?",
    "a": "External (User View), Conceptual (Logical Schema) ও Internal (Physical Storage)। Physical Independence: স্টোরেজ বদলালেও Conceptual বদলায় না। Logical Independence: Conceptual বদলালেও External View বদলায় না।"
  },
  {
    "id": "dbms_fc2",
    "course": "CSE-3113",
    "phase": "Mid",
    "imp": true,
    "tag": "Keys",
    "q": "Super Key, Candidate Key, Primary Key এবং Foreign Key-এর পার্থক্য কী?",
    "a": "Super Key রো ইউনিকলি চেনে; Minimal Super Key হলো Candidate Key; নির্বাচিত ১টি হলো Primary Key (কখনো NULL নয়); অন্য টেবিলের PK-কে রেফার করে Foreign Key।"
  },
  {
    "id": "dbms_fc3",
    "course": "CSE-3113",
    "phase": "Mid",
    "imp": true,
    "tag": "Integrity",
    "q": "Entity Integrity এবং Referential Integrity Constraint কী বলে?",
    "a": "Entity Integrity: Primary Key-এর কোনো অংশ NULL হতে পারে না। Referential Integrity: Foreign Key-এর মান অবশ্যই রেফারেন্সড টেবিলের Primary Key-এর সাথে মিলতে হবে অথবা NULL হবে।"
  },
  {
    "id": "dbms_fc4",
    "course": "CSE-3113",
    "phase": "Mid",
    "imp": false,
    "tag": "ER Model",
    "q": "Weak Entity কী এবং এর Primary Key কীভাবে তৈরি হয়?",
    "a": "যার নিজস্ব Primary Key নেই এবং Owner Entity ছাড়া অস্তিত্ব নেই (Double Rectangle)। এর PK = Owner Entity-এর PK + Weak Entity-এর Partial Key (Discriminator)।"
  },
  {
    "id": "dbms_fc5",
    "course": "CSE-3113",
    "phase": "Mid",
    "imp": true,
    "tag": "ER Mapping",
    "q": "ER ডায়াগ্রামের 1:N এবং M:N রিলেশনশিপ কীভাবে রিলেশনাল টেবিলে ম্যাপ করা হয়?",
    "a": "1:N-এ \"1\" সাইডের PK-কে \"N\" সাইডের টেবিলে Foreign Key হিসেবে বসানো হয়। M:N-এ নতুন Junction/Bridge টেবিল তৈরি হয় যার Composite PK হলো দুই টেবিলের PK।"
  },
  {
    "id": "dbms_fc6",
    "course": "CSE-3113",
    "phase": "Mid",
    "imp": true,
    "tag": "Relational Algebra",
    "q": "Relational Algebra-তে Selection (σ), Projection (π) এবং Natural Join (⋈)-এর কাজ কী?",
    "a": "σ (Selection) শর্ত অনুযায়ী Row ফিল্টার করে; π (Projection) নির্দিষ্ট Column বাছে ও ডুপ্লিকেট বাদ দেয়; ⋈ (Natural Join) সমনামের কলামে ম্যাচ করে এবং ডুপ্লিকেট কলাম একবার রাখে।"
  },
  {
    "id": "dbms_fc7",
    "course": "CSE-3113",
    "phase": "Mid",
    "imp": false,
    "tag": "Relational Algebra",
    "q": "Relational Algebra-তে Division (÷) অপারেটর কখন ব্যবহার হয়?",
    "a": "\"Find students who took ALL courses\" বা \"For every\" ধরনের কুয়েরিতে Division (R ÷ S) ব্যবহৃত হয়, যেখানে S-এর সব অ্যাট্রিবিউট R-এর প্রপার সাবসেট।"
  },
  {
    "id": "dbms_fc8",
    "course": "CSE-3113",
    "phase": "Final",
    "imp": true,
    "tag": "Exam Favorite",
    "q": "SQL View কী? View ড্রপ করলে কি আসল টেবিলের ডেটা মুছে যায়?",
    "a": "View হলো একটি Virtual Table যা সেভ করা SELECT কুয়েরি থেকে রানটাইমে ডেটা দেখায়। DROP VIEW করলে আসল বেস টেবিলের ডেটা অক্ষত থাকে।"
  },
  {
    "id": "dbms_fc9",
    "course": "CSE-3113",
    "phase": "Final",
    "imp": true,
    "tag": "Normalization",
    "q": "1NF, 2NF, 3NF এবং BCNF-এর মূল শর্তগুলো ১ লাইনে বলো।",
    "a": "1NF: Atomic ভ্যালু। 2NF: Partial Dependency নেই। 3NF: Transitive Dependency নেই। BCNF: প্রতিটি Non-trivial FD (X → Y)-এর বাম পাশ (X) অবশ্যই Super Key।"
  },
  {
    "id": "dbms_fc10",
    "course": "CSE-3113",
    "phase": "Final",
    "imp": true,
    "tag": "Normalization",
    "q": "Decomposition Lossless Join হওয়ার শর্ত কী?",
    "a": "R-কে R1 ও R2-এ ভাগ করলে কমন অ্যাট্রিবিউট (R1 ∩ R2) অবশ্যই R1 অথবা R2-এর Super Key হতে হবে, নইলে Spurious Tuples তৈরি হয়।"
  },
  {
    "id": "dbms_fc11",
    "course": "CSE-3113",
    "phase": "Final",
    "imp": true,
    "tag": "Indexing",
    "q": "ডেটাবেস ইনডেক্সিংয়ে B+ Tree কেন B-Tree ও Hash Index-এর চেয়ে সেরা?",
    "a": "B+ Tree-তে সব ডেটা পয়েন্টার শুধু Leaf Node-এ থাকে এবং Leaf-গুলো সর্টেড Linked List-এ যুক্ত থাকে, তাই High Fan-out ও Range Query (BETWEEN) সুপার ফাস্ট হয়।"
  },
  {
    "id": "dbms_fc12",
    "course": "CSE-3113",
    "phase": "Final",
    "imp": true,
    "tag": "Transactions",
    "q": "Transaction-এর ACID প্রপার্টিগুলো কী কী?",
    "a": "Atomicity (All or nothing), Consistency (বৈধ স্টেট বজায় রাখা), Isolation (এক ট্রানজেকশন অন্যটিকে প্রভাবিত না করা), Durability (Commit-এর পর ডেটা স্থায়ী)।"
  },
  {
    "id": "dbms_fc13",
    "course": "CSE-3113",
    "phase": "Final",
    "imp": true,
    "tag": "Concurrency",
    "q": "Conflict Serializability কীভাবে চেক করা হয় এবং Basic 2PL বনাম Strict 2PL-এর পার্থক্য কী?",
    "a": "R-W, W-R, W-W কনফ্লিক্ট দিয়ে Precedence Graph এঁকে Cycle না থাকলে Conflict Serializable। Basic 2PL-এ Cascading Rollback হতে পারে; Strict 2PL-এ X-lock Commit পর্যন্ত ধরে রাখায় তা হয় না।"
  },
  {
    "id": "dbms_fc14",
    "course": "CSE-3113",
    "phase": "Final",
    "imp": true,
    "tag": "Recovery",
    "q": "Deferred Update বনাম Immediate Update লগ রিকভারির মূল পার্থক্য কী?",
    "a": "Deferred Update-এ Commit-এর আগে ডিস্কে লেখা হয় না তাই শুধু REDO লাগে (No-UNDO)। Immediate Update-এ আগে লেখা হতে পারে তাই Uncommitted → UNDO ও Committed → REDO লাগে।"
  },
  {
    "id": "dbmsLab_fc1",
    "course": "CSE-3114",
    "phase": "Mid",
    "imp": true,
    "tag": "Viva Favorite",
    "q": "SQL-এ DELETE, TRUNCATE এবং DROP-এর পার্থক্য কী?",
    "a": "DELETE (DML): WHERE দিয়ে নির্দিষ্ট রো মোছে, Rollback সম্ভব। TRUNCATE (DDL): পুরো টেবিলের সব রো ফাঁকা করে, স্ট্রাকচার রাখে। DROP (DDL): স্ট্রাকচারসহ পুরো টেবিল মুছে দেয়।"
  },
  {
    "id": "dbmsLab_fc2",
    "course": "CSE-3114",
    "phase": "Mid",
    "imp": true,
    "tag": "Viva Favorite",
    "q": "WHERE এবং HAVING ক্লজের মূল পার্থক্য কী?",
    "a": "WHERE GROUP BY করার আগেই Row ফিল্টার করে (Aggregate ফাংশন নেয় না)। HAVING GROUP BY করার পর Group ফিল্টার করে (COUNT/AVG/SUM নেয়)।"
  },
  {
    "id": "dbmsLab_fc3",
    "course": "CSE-3114",
    "phase": "Mid",
    "imp": true,
    "tag": "SQL Trap",
    "q": "COUNT(*) বনাম COUNT(column) এবং = NULL বনাম IS NULL পার্থক্য কী?",
    "a": "COUNT(*) NULL সহ সব রো গোনে, COUNT(col) NULL বাদ দেয়। NULL চেক করতে কখনো = NULL কাজ করে না—সবসময় IS NULL বা IS NOT NULL লিখতে হয়।"
  },
  {
    "id": "dbmsLab_fc4",
    "course": "CSE-3114",
    "phase": "Mid",
    "imp": false,
    "tag": "SQL Basics",
    "q": "SQL কুয়েরি এক্সিকিউশনের সঠিক ক্রম (Order of Execution) কী?",
    "a": "FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT।"
  },
  {
    "id": "dbmsLab_fc5",
    "course": "CSE-3114",
    "phase": "Final",
    "imp": true,
    "tag": "Joins",
    "q": "INNER JOIN, LEFT JOIN এবং SELF JOIN-এর পার্থক্য কী?",
    "a": "INNER JOIN শুধু দুই টেবিলে ম্যাচ করা রো দেয়; LEFT JOIN বাম টেবিলের সব রো রাখে (আনম্যাচড হলে NULL); SELF JOIN একই টেবিলকে দুটি অ্যালিয়াস দিয়ে নিজের সাথে যুক্ত করে।"
  },
  {
    "id": "dbmsLab_fc6",
    "course": "CSE-3114",
    "phase": "Final",
    "imp": true,
    "tag": "Subqueries",
    "q": "সাবকুয়েরিতে NULL থাকার ঝুঁকি থাকলে NOT IN নাকি NOT EXISTS ব্যবহার করা উচিত?",
    "a": "সবসময় NOT EXISTS! কারণ NOT IN-এর সাবকুয়েরি লিস্টে একটিও NULL থাকলে পুরো রেজাল্ট খালি (Empty) হয়ে যায়।"
  },
  {
    "id": "dbmsLab_fc7",
    "course": "CSE-3114",
    "phase": "Final",
    "imp": true,
    "tag": "Views",
    "q": "SQL View-তে WITH CHECK OPTION কেন ব্যবহার করা হয়?",
    "a": "View-এর WHERE শর্ত ভঙ্গ করে এমন কোনো INSERT বা UPDATE যাতে View দিয়ে করা না যায়, তা আটকাতে WITH CHECK OPTION ব্যবহার করা হয়।"
  },
  {
    "id": "dbmsLab_fc8",
    "course": "CSE-3114",
    "phase": "Final",
    "imp": false,
    "tag": "Triggers & TCL",
    "q": "SQL Trigger-এ OLD ও NEW কীওয়ার্ড এবং Transaction-এ SAVEPOINT-এর কাজ কী?",
    "a": "Trigger-এ INSERT-এ NEW.col, DELETE-এ OLD.col এবং UPDATE-এ দুটোই পাওয়া যায়। SAVEPOINT ট্রানজেকশনের মাঝখানে চেকপয়েন্ট রাখে যাতে ROLLBACK TO sp1 দিয়ে আংশিক রোলব্যাক করা যায়।"
  }
];
