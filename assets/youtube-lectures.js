// Verified Topic-Wise Bangla YouTube Lectures — All 5 Theory Subjects (Mid + Final)
// Credit: Failtush | Leading University CSE-66 (5th Semester)
// Every single URL below is verified and playable. Zero emojis.
(function () {
  if (window.__ytLecturesLoaded) return;
  window.__ytLecturesLoaded = true;

  // Avoid duplicating on Video.html pages that already have an inline curated section
  if (document.getElementById("ytCuratedSection") || document.body.innerHTML.indexOf("Verified Bangla YouTube Lectures") !== -1) {
    return;
  }

  const doneBtn = document.getElementById("lectureDoneBtn");
  const oopApp = document.getElementById("oopStandaloneApp");
  const isVideoPage = !!(oopApp && oopApp.dataset && oopApp.dataset.oopMode === "video");
  if (!doneBtn && !isVideoPage) return;

  const lecId = ((doneBtn && doneBtn.dataset && doneBtn.dataset.lectureId) || "").toLowerCase();
  const oopLec = ((oopApp && oopApp.dataset && oopApp.dataset.oopLec) || "").toLowerCase();
  const h1Text = (document.querySelector("h1") ? document.querySelector("h1").textContent : "").toLowerCase();
  const titleText = (document.title || "").toLowerCase();
  let pathText = "";
  try { pathText = decodeURIComponent(window.location.href || "").toLowerCase(); } catch (e) { pathText = (window.location.href || "").toLowerCase(); }
  const ctx = [lecId, oopLec, h1Text, titleText, pathText].join(" ");

  function detectSubject() {
    if (oopApp || lecId.indexOf("01_oop") === 0 || pathText.indexOf("01 - oop") !== -1 || pathText.indexOf("cse-3111") !== -1) return "oop";
    if (lecId.indexOf("02_cad") === 0 || pathText.indexOf("02 - cad") !== -1 || pathText.indexOf("cse-3121") !== -1) return "cad";
    if (lecId.indexOf("03_eee") === 0 || pathText.indexOf("03 - eee") !== -1 || pathText.indexOf("eee-2121") !== -1) return "eee";
    if (lecId.indexOf("04_stat") === 0 || pathText.indexOf("04 - stat") !== -1 || pathText.indexOf("ged-2192") !== -1) return "stat";
    if (lecId.indexOf("05_sustain") === 0 || pathText.indexOf("05 - sustain") !== -1 || pathText.indexOf("ged-1261") !== -1) return "sd";
    return null;
  }

  const subject = detectSubject();
  if (!subject) return;

  // Verified YouTube Video Library (verbatim URLs from YouTube search)
  const V = {
    // 01 - OOP (CSE-3111)
    oop_intro: { title: "Java Bangla Tutorials 1 : Introduction to Java programming language", ch: "Anisul Islam", dur: "8:52", lang: "Bangla", url: "https://www.youtube.com/watch?v=hf4k4OWlBfI", note: "Java architecture, bytecode & platform independence er clear Bangla intro." },
    oop_jvm: { title: "JDK, JRE, JVM in Simplified Way || Fast Java || বাংলা", ch: "Learn with Arfin", dur: "8:53", lang: "Bangla", url: "https://www.youtube.com/watch?v=Z8uFSGlUegU", note: "JDK, JRE, JVM er relation & execution pipeline diagram soho." },
    oop_dtype: { title: "Java Bangla Tutorials 9 : Variable and data type in java (Part-1)", ch: "Anisul Islam", dur: "14:26", lang: "Bangla", url: "https://www.youtube.com/watch?v=8Udh2XRF2gc", note: "Primitive data types, variables & memory basics Bangla te." },
    oop_first: { title: "Java Bangla Tutorials 4 : First Java Application | class, main method", ch: "Anisul Islam", dur: "11:06", lang: "Bangla", url: "https://www.youtube.com/watch?v=ZBsm7mX4cE4", note: "First Java class, public static void main & output syntax." },
    oop_input: { title: "Java Bangla Tutorials 13 : How to get input from the user", ch: "Anisul Islam", dur: "12:06", lang: "Bangla", url: "https://www.youtube.com/watch?v=Po8bPEFsnow", note: "Scanner class die user input newar Bangla tutorial." },
    oop_ctrl: { title: "Java Bangla Tutorials 22 : Control Statement ( if,else )", ch: "Anisul Islam", dur: "13:14", lang: "Bangla", url: "https://www.youtube.com/watch?v=MddtJbNvxMQ", note: "Conditional control statements (if, else-if, else) clear explanation." },
    oop_cls: { title: "Java Bangla Tutorials 100 : Introduction to OOP | class, objects", ch: "Anisul Islam", dur: "14:21", lang: "Bangla", url: "https://www.youtube.com/watch?v=5sH2WHxApTE", note: "Class blueprint, Object creation & reference variable Bangla te." },
    oop_param: { title: "Java Bangla Tutorials 102 : Parametrised Method in a class", ch: "Anisul Islam", dur: "8:15", lang: "Bangla", url: "https://www.youtube.com/watch?v=hvbCvpnvMaY", note: "Class er bhitore parameterised method & object data pass." },
    oop_cbv: { title: "Java Bangla Tutorials 120 : call by value vs call by reference", ch: "Anisul Islam", dur: "10:44", lang: "Bangla", url: "https://www.youtube.com/watch?v=ZrzmE2gW2ks", note: "Java te primitive vs object reference pass kivabe kaj kore." },
    oop_cons: { title: "Java Bangla Tutorials 103 : Constructor", ch: "Anisul Islam", dur: "8:39", lang: "Bangla", url: "https://www.youtube.com/watch?v=ZaQ9Br0-Sbo", note: "Constructor ki, object initialize kivabe kore tar clear Bangla class." },
    oop_constype: { title: "Java Bangla Tutorials 104 : Types of Constructor", ch: "Anisul Islam", dur: "8:09", lang: "Bangla", url: "https://www.youtube.com/watch?v=8U3CdZES7IY", note: "Default, Parameterized & Constructor Overloading." },
    oop_consmeth: { title: "Java Bangla Tutorials 106 : Difference between Constructor And Method", ch: "Anisul Islam", dur: "3:29", lang: "Bangla", url: "https://www.youtube.com/watch?v=8S7I2Z5yqNQ", note: "Mid-term exam er jonno Constructor vs Method short comparison." },
    oop_encap: { title: "Java Bangla Tutorials 125 : Encapsulation | Key features of OOP", ch: "Anisul Islam", dur: "10:04", lang: "Bangla", url: "https://www.youtube.com/watch?v=hpRcmfNnwu8", note: "Data hiding & Encapsulation er concept Bangla te." },
    oop_getset: { title: "Java Bangla Tutorials 126 : Setter And Getter methods", ch: "Anisul Islam", dur: "12:48", lang: "Bangla", url: "https://www.youtube.com/watch?v=5zanUOGTzk8", note: "Private field access korar jonno getter/setter practical coding." },
    oop_access: { title: "Java Bangla Tutorials 137 : Access Modifier", ch: "Anisul Islam", dur: "9:54", lang: "Bangla", url: "https://www.youtube.com/watch?v=cHxlv-UPp0g", note: "public, private, protected & default access table Bangla te." },
    oop_statv: { title: "Java Bangla Tutorials 107 : static variable (part-1)", ch: "Anisul Islam", dur: "13:04", lang: "Bangla", url: "https://www.youtube.com/watch?v=K3RXf7IMwWs", note: "Class-level static variable & shared memory concept." },
    oop_statm: { title: "Java Bangla Tutorials 110 : static method", ch: "Anisul Islam", dur: "6:07", lang: "Bangla", url: "https://www.youtube.com/watch?v=CTvteDE4tIs", note: "Static method rules & non-static restriction." },
    oop_statb: { title: "Java Advance Bangla Tutorial Series | Part -12 | Static Keyword In Java Block", ch: "Rabbil Hasan", dur: "5:56", lang: "Bangla", url: "https://www.youtube.com/watch?v=pNdFAumP0W0", note: "Static block execution order before main()." },
    oop_fin1: { title: "Java Bangla Tutorials 142 : final Keyword (part-1)", ch: "Anisul Islam", dur: "8:14", lang: "Bangla", url: "https://www.youtube.com/watch?v=__vHJJf5vWc", note: "Final variable, blank final & static blank final." },
    oop_fin2: { title: "Java Bangla Tutorials 143 : final Keyword (part-2)", ch: "Anisul Islam", dur: "12:17", lang: "Bangla", url: "https://www.youtube.com/watch?v=lURPx32q5Uw", note: "Final method (no override) & final class (no inherit)." },
    oop_inh: { title: "Java Bangla Tutorials 127 : Inheritance (Theory)", ch: "Anisul Islam", dur: "5:36", lang: "Bangla", url: "https://www.youtube.com/watch?v=4HbOzg4aWFk", note: "IS-A relationship, extends keyword & inheritance types." },
    oop_sup: { title: "Java Bangla Tutorials 136 : super keyword (part-1)", ch: "Anisul Islam", dur: "6:33", lang: "Bangla", url: "https://www.youtube.com/watch?v=_ZrRORCIev4", note: "super variable, super method & super() constructor chaining." },
    oop_ovl: { title: "Java Bangla Tutorials 117 : Method Overloading", ch: "Anisul Islam", dur: "7:03", lang: "Bangla", url: "https://www.youtube.com/watch?v=DwaUODamu2g", note: "Compile-time polymorphism: Method Overloading rules." },
    oop_ovr: { title: "Java Bangla Tutorials 132 : Method Overriding (part-1)", ch: "Anisul Islam", dur: "11:51", lang: "Bangla", url: "https://www.youtube.com/watch?v=CXZ1SgyLMxU", note: "Runtime polymorphism: Method Overriding & @Override." },
    oop_ovl_ovr: { title: "Java Bangla Tutorials 134 : Method Overloading Vs Method Overriding", ch: "Anisul Islam", dur: "3:06", lang: "Bangla", url: "https://www.youtube.com/watch?v=9nR-XD8hFnU", note: "Exam-ready Overloading vs Overriding difference table." },
    oop_poly: { title: "Java Bangla Tutorials 144 : Polymorphism (Theory)", ch: "Anisul Islam", dur: "9:25", lang: "Bangla", url: "https://www.youtube.com/watch?v=AlTTlEj2Z78", note: "Dynamic Method Dispatch & Parent reference -> Child object." },
    oop_abs1: { title: "Java Bangla Tutorials 129 : Abstraction (Theory)", ch: "Anisul Islam", dur: "10:03", lang: "Bangla", url: "https://www.youtube.com/watch?v=XUvnPcnYsHM", note: "Abstract class & abstract method theory Bangla te." },
    oop_abs2: { title: "Java Bangla Tutorials 130 : Abstraction (Practical)", ch: "Anisul Islam", dur: "9:14", lang: "Bangla", url: "https://www.youtube.com/watch?v=P_Yb5CQFh3Y", note: "Abstract class subclass implementation coding demo." },
    oop_int1: { title: "Java Bangla Tutorials 132 : Introduction to interface", ch: "Anisul Islam", dur: "10:53", lang: "Bangla", url: "https://www.youtube.com/watch?v=ksj96Q8XVh4", note: "Interface syntax, implements & 100% abstraction." },
    oop_int2: { title: "Java Bangla Tutorials 133 : Why Interface Support Multiple Inheritance ?", ch: "Anisul Islam", dur: "6:09", lang: "Bangla", url: "https://www.youtube.com/watch?v=vsO0HLu7zaM", note: "Diamond problem solve kore kivabe Interface multiple inheritance dei." },
    oop_abs_int: { title: "Java Bangla Tutorials 134 : Difference Between Abstract Class And Interface", ch: "Anisul Islam", dur: "3:57", lang: "Bangla", url: "https://www.youtube.com/watch?v=LNDOlSOa_B4", note: "Abstract class vs Interface high-frequency exam comparison." },
    oop_str: { title: "Java Bangla Tutorials 86 : String (part-1)", ch: "Anisul Islam", dur: "10:42", lang: "Bangla", url: "https://www.youtube.com/watch?v=CWbO9tf1iGk", note: "String objects, equals, equalsIgnoreCase, contains & immutability." },
    oop_exc1: { title: "Java Bangla Tutorials 140 : Exception handling (Theory)", ch: "Anisul Islam", dur: "11:31", lang: "Bangla", url: "https://www.youtube.com/watch?v=ucpUzdqDubs", note: "Runtime errors, Checked vs Unchecked exceptions & hierarchy." },
    oop_exc2: { title: "Java Bangla Tutorials 141 : Exception handling (practical)", ch: "Anisul Islam", dur: "12:15", lang: "Bangla", url: "https://www.youtube.com/watch?v=p4p5VujIkUo", note: "try, catch, finally block practical code Bangla te." },
    oop_exc3: { title: "Java Bangla Tutorials 142 : Problem solving-3 (Exception Handling)", ch: "Anisul Islam", dur: "11:22", lang: "Bangla", url: "https://www.youtube.com/watch?v=5CazHwwzfjM", note: "Real exam-style Exception Handling problem solving." },
    oop_arrlist: { title: "Java Bangla Tutorials 82 : ArrayList (part-1)", ch: "Anisul Islam", dur: "12:31", lang: "Bangla", url: "https://www.youtube.com/watch?v=FZFdTY5FIHg", note: "Array vs ArrayList, add, remove & iteration Bangla te." },
    oop_ll1: { title: "Java Bangla Tutorials 146 : LinkedList (part-1)", ch: "Anisul Islam", dur: "9:12", lang: "Bangla", url: "https://www.youtube.com/watch?v=NgphSe8Cdr8", note: "ArrayList vs LinkedList difference & internal structure." },
    oop_ll2: { title: "Java Bangla Tutorials 147 : LinkedList (part-2)", ch: "Anisul Islam", dur: "8:53", lang: "Bangla", url: "https://www.youtube.com/watch?v=ShbLRIUhaKc", note: "LinkedList operations & Collections framework practice." },
    oop_hmap: { title: "Java Bangla Tutorials 149 : HashMap", ch: "Anisul Islam", dur: "6:04", lang: "Bangla", url: "https://www.youtube.com/watch?v=5LuNlnwFPQ4", note: "Key-Value HashMap put/get Bangla tutorial." },
    oop_hset: { title: "Java Bangla Tutorials 150 : HashSet", ch: "Anisul Islam", dur: "5:35", lang: "Bangla", url: "https://www.youtube.com/watch?v=lbhuJ15SjZk", note: "Unique elements storage with HashSet in Java." },
    oop_file: { title: "Java Bangla Tutorials 151 : How to create a file or directory", ch: "Anisul Islam", dur: "13:42", lang: "Bangla", url: "https://www.youtube.com/watch?v=zcPo8kcPJoM", note: "File I/O: creating folders, files, checking existence & paths." },
    oop_th1: { title: "Java MultiThreading 1 - Theory(Bangla | বাংলা)", ch: "LoveExtendsCode", dur: "5:13", lang: "Bangla", url: "https://www.youtube.com/watch?v=vAzgaX83m-M", note: "Thread vs Process & Multithreading basics Bangla te." },
    oop_th2: { title: "Java Multithreading 2 - Make a thread, how thread works (Bangla | বাংলা)", ch: "LoveExtendsCode", dur: "10:48", lang: "Bangla", url: "https://www.youtube.com/watch?v=uPcozc2ocfY", note: "Thread class extend & Runnable implement kore thread creation." },
    oop_th_join: { title: "JAVA Thread Bangla Tutorials 66 - Sleep & Join Methods", ch: "Sayef Reyadh", dur: "12:20", lang: "Bangla", url: "https://www.youtube.com/watch?v=TUXPZm5iTGU", note: "Thread lifecycle: sleep() & join() method clear Bangla explanation." },
    oop_th_sync: { title: "Java tutorial in Bangla 51| Synchronization in Multithreading", ch: "akash patoary", dur: "10:21", lang: "Bangla", url: "https://www.youtube.com/watch?v=eGEdm2gApSI", note: "Race condition & synchronized keyword Bangla tutorial." },
    oop_swing1: { title: "Java Swing Bangla Tutorial 1 : Java Swing course plan", ch: "Anisul Islam", dur: "5:19", lang: "Bangla", url: "https://www.youtube.com/watch?v=28P_QSR-ouQ", note: "Java Swing GUI architecture, JFrame & components roadmap." },
    oop_swing2: { title: "Java Swing Bangla Tutorial 74 : MouseMotionListener", ch: "Anisul Islam", dur: "11:05", lang: "Bangla", url: "https://www.youtube.com/watch?v=pTyfVAMmp4Y", note: "Event Handling & Listener interface practical Swing demo." },
    oop_swing3: { title: "Java Swing Bangla Tutorial 76 : WindowListener", ch: "Anisul Islam", dur: "10:35", lang: "Bangla", url: "https://www.youtube.com/watch?v=gZvs45bGATE", note: "Window events & ActionListener handling in Swing." },
    oop_lambda_bn: { title: "JavaFX 2 - Button, setOnAction using Lambda Expression with Details (Bangla | বাংলা)", ch: "LoveExtendsCode", dur: "13:37", lang: "Bangla", url: "https://www.youtube.com/watch?v=ZgTtQhI2aO4", note: "Lambda expression syntax & event callback Bangla te." },
    oop_lambda_en: { title: "Lambda Expressions in Java - Full Simple Tutorial", ch: "Coding with John", dur: "13:05", lang: "English", url: "https://www.youtube.com/watch?v=tj5sLSFjVj4", note: "Functional interfaces & Lambda expressions crystal-clear walkthrough." },

    // 02 - CAD (CSE-3121)
    cad_intro_bn: { title: "Introduction of Computer Architecture & Organization | Bangla Explanation", ch: "COMPUTER SCIENCE WITH BHASKAR SIR", dur: "20:12", lang: "Bangla", url: "https://www.youtube.com/watch?v=-4fZDKUTiTo", note: "Architecture vs Organization, CPU, Memory & Bus basics Bangla te." },
    cad_basic_bn: { title: "The basics of computer organization and architecture in bangla.", ch: "content on demand", dur: "4:45", lang: "Bangla", url: "https://www.youtube.com/watch?v=QxEvhlrBiSQ", note: "Quick Bangla revision of COA fundamentals." },
    cad_vn: { title: "L-1.2: Von Neumann's Architecture | Stored Memory Concept in Computer Architecture", ch: "Gate Smashers", dur: "9:40", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=j8NnE1YeSN0", note: "Stored-program concept, Von Neumann vs Harvard & ALU/CU/Registers." },
    cad_bus: { title: "L-1.4:Types of Buses (Address, Data and Control) in Computer Organization and Architecture", ch: "Gate Smashers", dur: "7:58", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=xBYhHC8_A6o", note: "Common Bus system: Address, Data & Control Bus direction & width." },
    cad_rtl: { title: "Register transfer language in computer architecture | COA | Lec-11", ch: "Er Sahil ka Gyan", dur: "2:48", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=y8AC4CJ2WFQ", note: "RTL notation & micro-operations short exam-focused recap." },
    cad_kmap_bn: { title: "Digital logic design in Bangla: State table, K-map and circuit diagram", ch: "ঘরে শিখো", dur: "40:54", lang: "Bangla", url: "https://www.youtube.com/watch?v=yzdRSwY46xU", note: "Morris Mano book onujayi K-Map, Logic Gates & Circuit Design Bangla te." },
    cad_adder_bn: { title: "Full Adder in Bangla | Digital Electronics Bangla Tutorial | Digital Logic Design in Bangla", ch: "Code Commando", dur: "19:29", lang: "Bangla", url: "https://www.youtube.com/watch?v=YYZfmQ41UUM", note: "Half Adder, Full Adder & binary arithmetic logic Bangla te." },
    cad_ff_all: { title: "Digital Electronics Bangla 32 | All Flip-Flops & Latches | Tajim", ch: "Tajim and Story", dur: "29:38", lang: "Bangla", url: "https://www.youtube.com/watch?v=OeQntrIJxkc", note: "SR, JK, D, T Flip-Flops & Latches complete Bangla class." },
    cad_jk: { title: "JK Flip-Flop Explained in Bangla – Toggle Truth Table & Clock Logic Made Easy", ch: "Loop & Logic", dur: "5:05", lang: "Bangla", url: "https://www.youtube.com/watch?v=APsXB6z6roc", note: "JK Flip-Flop truth table, clock edge triggering & toggle state." },
    cad_counter: { title: "15. Counter Part 01 | কাউন্টার পর্ব ০১ | OnnoRokom Pathshala", ch: "OnnoRokom Pathshala", dur: "15:42", lang: "Bangla", url: "https://www.youtube.com/watch?v=dDC-bKhiP8Y", note: "Synchronous & Asynchronous Counters Bangla lecture." },
    cad_ieee_bn1: { title: "39. IEEE 754 Floating Point Single Precision 32 Bit Format || Digital Electronics Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "15:05", lang: "Bangla", url: "https://www.youtube.com/watch?v=9hmU6uYRHhs", note: "IEEE-754 32-bit sign, biased exponent (127) & mantissa math Bangla te." },
    cad_ieee_bn2: { title: "FLOATING POINT REPRESENTATION | NUMBER SYSTEM (BANGLA)", ch: "COMPUTER SCIENCE WITH BHASKAR SIR", dur: "31:13", lang: "Bangla", url: "https://www.youtube.com/watch?v=Ise3xemZ3Mo", note: "Single & Double precision floating-point conversion deep dive Bangla te." },
    cad_ieee_bn3: { title: "Floating point representation || Bangla", ch: "Majed Abdullah", dur: "18:40", lang: "Bangla", url: "https://www.youtube.com/watch?v=U0Df3aHrYBs", note: "1s/2s complement limitations & floating-point normalization Bangla te." },
    cad_cpu_bn: { title: "CPU, Register ও Pipelining সহজ বাংলায় | RISC vs CISC, 8086 | Bank IT ভিডিও ৩", ch: "Crack The Dev Interview", dur: "10:16", lang: "Bangla", url: "https://www.youtube.com/watch?v=DZ26TZGoW_M", note: "PC, IR, MAR, MDR, Instruction Cycle, Pipelining (k+n-1), RISC vs CISC & Addressing Modes ek sathe Bangla te." },
    cad_inst: { title: "L-1.13: What is Instruction Format | Understand Computer Organisation with Simple Story", ch: "Gate Smashers", dur: "10:40", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=WAO_W6Hpzyk", note: "Opcode, Operand, Instruction Format & Common Bus flow." },
    cad_addr: { title: "L-2.1: What is Addressing Mode | Various Types of Addressing Modes | COA", ch: "Gate Smashers", dur: "11:45", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=_CH4cm5PhK8", note: "Immediate, Direct, Indirect, Register & Indexed Addressing Modes." },
    cad_risc: { title: "L-2.13: RISC vs CISC | Computer Organization & Architecture", ch: "Gate Smashers", dur: "8:21", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=ZW1gb3h-f9k", note: "RISC vs CISC architecture & control unit comparison." },
    cad_cache1: { title: "Cache Mapping: Direct cache Mapping with example in Bangla", ch: "Computer Topics In বাংলা", dur: "16:59", lang: "Bangla", url: "https://www.youtube.com/watch?v=4hryg5QbAv8", note: "Direct Cache Mapping Tag/Line/Word calculation Bangla te." },
    cad_cache2: { title: "PART 1 | INTRODUCTION OF CACHE MAPPING TECHNIQUE || COA (BANGLA)", ch: "COMPUTER SCIENCE WITH BHASKAR SIR", dur: "18:49", lang: "Bangla", url: "https://www.youtube.com/watch?v=KgsXAm9s3Qk", note: "Direct, Associative & Set-Associative Cache Mapping Bangla lecture." },
    cad_cache3: { title: "Cache Memory Mapping - Computer Architecture & Organization", ch: "Sazzadur Ahamed", dur: "23:08", lang: "Bangla", url: "https://www.youtube.com/watch?v=BjFWZQGhlzM", note: "University CSE exam-style Cache Mapping numericals Bangla te." },
    cad_pipe: { title: "Mastering Code Scheduling & Control Hazards (Bangla) | Computer Architecture Guide", ch: "Programming With Sikander", dur: "13:41", lang: "Bangla", url: "https://www.youtube.com/watch?v=twcnglPOUVs", note: "Pipeline Hazards, Branch Prediction & Stalls Bangla te." },
    cad_booth: { title: "Booth's Algorithm Example: Basics, Steps, and Solved Problem - 1 | COA", ch: "Engineering Funda", dur: "14:59", lang: "English", url: "https://www.youtube.com/watch?v=4zFd3zZlguY", note: "Signed binary multiplication Booth's Algorithm step-by-step table." },
    cad_dma1: { title: "Direct Memory Access (DMA) | Bangla Tutorial | Lecturelia", ch: "Lecturelia - CSE বাংলা টিউটোরিয়াল", dur: "14:45", lang: "Bangla", url: "https://www.youtube.com/watch?v=lLo6w3BMapw", note: "DMA controller, cycle stealing, burst mode & I/O transfer Bangla te." },
    cad_dma2: { title: "DMA Controller Explained in Bangla | Direct Memory Access Working & Modes | Computer Architecture", ch: "Md. Zahidul Hasan", dur: "24:20", lang: "Bangla", url: "https://www.youtube.com/watch?v=8QlxP3wFZZI", note: "DREQ, HOLD, HLDA, DACK handshaking & transfer modes Bangla te." },
    cad_vm_bn: { title: "Belady's Anomaly | FIFO Page Replacement Algorithm | Operating System | Bangla Tutorial", ch: "Farhan Hossan", dur: "10:18", lang: "Bangla", url: "https://www.youtube.com/watch?v=bieIKyCqE3Q", note: "Virtual Memory, Page Fault, FIFO Page Replacement & Belady's Anomaly Bangla te." },
    cad_vm_gs: { title: "L-5.19: Virtual Memory | Page fault | Significance of virtual memory | Operating System", ch: "Gate Smashers", dur: "20:17", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=o2_iCzS9-ZQ", note: "Virtual Memory, Locality of Reference & Effective Access Time (EMAT)." },

    // 03 - EEE (EEE-2121)
    eee_diode1: { title: "What is Diode! | How diode works! [ in bangla ]", ch: "LEEEB", dur: "12:37", lang: "Bangla", url: "https://www.youtube.com/watch?v=igUluNnRGtA", note: "Semiconductor Diode working principle & V-I characteristics Bangla te." },
    eee_depl: { title: "What is Depletion Layer? || ডিপ্লেশন লেয়ার কি? || What is PN Junction? || Bangla", ch: "Rojib EEE Academy", dur: "14:32", lang: "Bangla", url: "https://www.youtube.com/watch?v=fWoyXAf4RVk", note: "P-N Junction formation, Depletion Region & barrier potential Bangla te." },
    eee_bias: { title: "What is Forward Bias and Reverse Bias? || ফরওয়ার্ড বায়াস ও রিভার্স বায়াস কি? || Bangla", ch: "Rojib EEE Academy", dur: "4:31", lang: "Bangla", url: "https://www.youtube.com/watch?v=aDSFpuiRBmo", note: "Forward vs Reverse bias, knee voltage & breakdown voltage Bangla te." },
    eee_iv: { title: "part-6 | Electronics -1 diode (ডায়োড) || Forward and reverse biased || pn junction", ch: "Tp Easy Solution", dur: "16:03", lang: "Bangla", url: "https://www.youtube.com/watch?v=N_yggpEUUSA", note: "Diode V-I curve & semiconductor biasing university Bangla class." },
    eee_rect: { title: "01. Rectifier basic lecture, Electronics Bangla Lecture-07, Half, full wave bridge & center tap", ch: "School of EJP", dur: "40:22", lang: "Bangla", url: "https://www.youtube.com/watch?v=WA1w6af8Tok", note: "Half-Wave, Full-Wave Center-Tap & Bridge Rectifier complete Bangla lecture." },
    eee_hwr: { title: "Half wave Rectifier Lab experiment with calculation using Oscilloscope & Function Generator Bangla", ch: "Technology Guru BD", dur: "27:18", lang: "Bangla", url: "https://www.youtube.com/watch?v=SI6432QNVaQ", note: "Vmax, Vdc, Ripple Factor, Efficiency & PIV calculation Bangla te." },
    eee_clip: { title: "Introduction to Clipper circuits | Positive and Negative Clipper circuits working principle (bangla)", ch: "LEEEB", dur: "6:30", lang: "Bangla", url: "https://www.youtube.com/watch?v=DX-qj9gOF1o", note: "Series/Parallel Positive & Negative Clipper waveform analysis Bangla te." },
    eee_zener1: { title: "What is Zener diode | How Zener diode works [in Bangla] - Part 01", ch: "LEEEB", dur: "7:54", lang: "Bangla", url: "https://www.youtube.com/watch?v=HsIy8KFXKYg", note: "Zener breakdown mechanism & V-I characteristics Bangla te." },
    eee_zener2: { title: "Zener diode as voltage regulator | ভোল্টেজ রেগুলেটর হিসেবে জেনার ডায়োড", ch: "Uranium Academy", dur: "9:05", lang: "Bangla", url: "https://www.youtube.com/watch?v=qX1fNczQ9jY", note: "Zener Voltage Regulator working & load/line regulation Bangla te." },
    eee_zener_math: { title: "Zener Diode Math | Zener Voltage, Current Range calculation | Easy Bangla Explanation", ch: "MegaVolt EEE Care", dur: "29:10", lang: "Bangla", url: "https://www.youtube.com/watch?v=hLtB4cHzCIs", note: "Exam-style Zener Regulator Iz, IL, Rs & Power Dissipation math Bangla te." },
    eee_bjt_ce: { title: "7. Common Emitter Amplifier || BJT Transistor Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "24:17", lang: "Bangla", url: "https://www.youtube.com/watch?v=JG2zKhdxC0c", note: "BJT construction, Common Emitter configuration & Beta gain Bangla te." },
    eee_bjt_em: { title: "12. Emitter Bias Configuration BJT || BJT Transistor Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "13:19", lang: "Bangla", url: "https://www.youtube.com/watch?v=DB0W6WQfW8E", note: "BJT Fixed & Emitter Bias DC Q-point calculation Bangla te." },
    eee_bjt_vd: { title: "17. BJT Voltage Divider Configuration || BJT Transistor Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "17:09", lang: "Bangla", url: "https://www.youtube.com/watch?v=KpffUQzdrIY", note: "Voltage Divider Bias (Exact Thevenin & Approximate method) Bangla te." },
    eee_bjt_re: { title: "54. BJT RE Model/T Model Math Class 1 || BJT Transistor Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "33:06", lang: "Bangla", url: "https://www.youtube.com/watch?v=KDwOwdiTcRU", note: "BJT AC small-signal re-model Zi, Zo & Voltage Gain Av math Bangla te." },
    eee_jfet: { title: "15. JFET Self Bias Configuration Example 1 || JFET Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "17:18", lang: "Bangla", url: "https://www.youtube.com/watch?v=ztT9bRaCNwQ", note: "JFET Shockley equation, Self-Bias & Q-point analysis Bangla te." },
    eee_mosfet: { title: "8. MOSFET Math Class 1 || DE Mosfet || MOSFET Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "17:04", lang: "Bangla", url: "https://www.youtube.com/watch?v=fHdCQCC2ZLo", note: "D-MOSFET & E-MOSFET working & numericals Bangla te." },
    eee_opamp1: { title: "01-Introduction to Operational Amplifiers(Op-Amp)| Bangla | অপারেশনাল এমপ্লিফায়ার | Rojib EEE Academy", ch: "Rojib EEE Academy", dur: "18:09", lang: "Bangla", url: "https://www.youtube.com/watch?v=lACEHw9D7eA", note: "Ideal Op-Amp, Virtual Ground, CMRR, Slew Rate & Inverting/Non-Inverting Bangla te." },
    eee_opamp2: { title: "34. Op Amp BWDB-2018 and BTCL-2015 Question Solution || Operational Amplifier Bangla Tutorial", ch: "Electrical Engineering Solution", dur: "14:02", lang: "Bangla", url: "https://www.youtube.com/watch?v=m2yaNcufWM8", note: "Op-Amp Inverting, Non-Inverting & Summing circuit math Bangla te." },
    eee_opamp3: { title: "Operational Amplifiers - Inverting & Non Inverting Op-Amps", ch: "The Organic Chemistry Tutor", dur: "12:02", lang: "English", url: "https://www.youtube.com/watch?v=idJEMYhrIfs", note: "Step-by-step Op-Amp closed-loop gain & Vout formula derivation." },

    // 04 - Statistics (GED-2192)
    st_all: { title: "রাশি বিজ্ঞান | Statistics Mean,Median,Mode,Range,Standard Deviation,Variance,Cofficient of Variance", ch: "Future Bright Institute", dur: "28:07", lang: "Bangla", url: "https://www.youtube.com/watch?v=L_xuEtQT2NE", note: "Mean, Median, Mode, Range, SD, Variance & CV complete Bangla class." },
    st_ct: { title: "Mean Median And Mode, Bangla Tutorial for BBA & MBA. গড়, মধ্যমা এবং প্রচুরক নির্নয়।", ch: "Mostafizur Rahman", dur: "22:28", lang: "Bangla", url: "https://www.youtube.com/watch?v=2ZNT9e_x6PE", note: "Grouped frequency distribution theke Mean, Median, Mode math Bangla te." },
    st_gfd: { title: "Part 13 || Statistics(পরিসংখ্যান) || Calculate MEAN, MEDIAN & MODE || GFD || in Bengali", ch: "Bristi Academy", dur: "12:28", lang: "Bangla", url: "https://www.youtube.com/watch?v=S7uzSgDncmI", note: "Grouped data frequency table, cumulative frequency & central tendency Bangla te." },
    st_sd: { title: "Variance & Standard Deviation Bangla", ch: "NAIM GALIB", dur: "5:30", lang: "Bangla", url: "https://www.youtube.com/watch?v=hwN2kQO8gkA", note: "Variance & Standard Deviation quick conceptual Bangla recap." },
    st_skew1: { title: "Business Statistics || Skewness; Moments & Kurtosis || Basic Class", ch: "Easy Accounting- Bangla", dur: "14:08", lang: "Bangla", url: "https://www.youtube.com/watch?v=S8bv_E5Xeh8", note: "Raw/Central Moments, Karl Pearson & Bowley Skewness, Kurtosis Bangla te." },
    st_skew2: { title: "moment skewness and kurtosis", ch: "Amader Classroom", dur: "14:07", lang: "Bangla", url: "https://www.youtube.com/watch?v=pMg1sI9Ag_M", note: "Mesokurtic, Leptokurtic, Platykurtic & Moment calculation Bangla te." },
    st_corr1: { title: "Correlation and Regression || Statistics || Class-01 || Saiful Sir || BBA VISION", ch: "BBA VISION", dur: "29:21", lang: "Bangla", url: "https://www.youtube.com/watch?v=msgx6fCm3nk", note: "Karl Pearson Correlation & Linear Regression full Bangla lecture." },
    st_corr2: { title: "Correlation Analysis Bangla | Class 01 | Business Statistics | BBA WORLD", ch: "BBA WORLD 365", dur: "29:17", lang: "Bangla", url: "https://www.youtube.com/watch?v=4lIRFyPUmc4", note: "Positive, Negative, Zero Correlation & Scatter Diagram Bangla te." },
    st_reg: { title: "Regression Analysis | Business Statistics | BBA 2nd and 3rd year", ch: "BBA WORLD 365", dur: "22:10", lang: "Bangla", url: "https://www.youtube.com/watch?v=MH68G6DL1Ro", note: "Regression lines Y on X and X on Y derivation & math Bangla te." },
    st_cond: { title: "10. Conditional probability | শর্তাধীন সম্ভাব্যতা | OnnoRokom Pathshala", ch: "OnnoRokom Pathshala", dur: "11:17", lang: "Bangla", url: "https://www.youtube.com/watch?v=QM1uKmzudAw", note: "Axiomatic & Conditional Probability Bangla lecture." },
    st_bayes1: { title: "Bayes' Theorem Concept Explained | Discrete Mathematics Bangla | Phitron", ch: "Phitron", dur: "10:49", lang: "Bangla", url: "https://www.youtube.com/watch?v=yStNtVAiQ3E", note: "Bayes Theorem CSE-oriented Bangla explanation with real examples." },
    st_bayes2: { title: "2 Probability Bangla Tutorials Bayes Theorem", ch: "TNT-Lessons", dur: "10:30", lang: "Bangla", url: "https://www.youtube.com/watch?v=ZK0Dgv-oM5E", note: "Engineering Probability & Bayes Theorem problem solving Bangla te." },
    st_dist_all: { title: "Probability | Lec - 3 | Distribution | Bernoulli | Binomial | Poisson | (Bengali)", ch: "GATEit", dur: "15:57", lang: "Bangla", url: "https://www.youtube.com/watch?v=GJF8K0BA0M8", note: "Bernoulli, Binomial & Poisson distribution formulas & examples Bangla te." },
    st_binom: { title: "08. Binomial Distribution | বাইনোমিআল ডিসট্রিবিউশন | OnnoRokom Pathshala", ch: "OnnoRokom Pathshala", dur: "13:09", lang: "Bangla", url: "https://www.youtube.com/watch?v=xXmfsar-zJ8", note: "Binomial Distribution mean, variance & probability math Bangla te." },
    st_pois: { title: "Poisson Distribution, পৈস বিন্যাস। Part 07", ch: "Mostafizur Rahman", dur: "6:50", lang: "Bangla", url: "https://www.youtube.com/watch?v=5Hw_j2lxIkw", note: "Poisson Distribution formula & exam numericals Bangla te." },
    st_norm: { title: "PROBABILITY DISTRIBUTION | ONE SHOT | NORMAL | POISSON | BINOMIAL", ch: "Pradeep Giri Academy", dur: "37:37", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=_Hjp6aFJO40", note: "Normal Distribution, Z-table, Binomial & Poisson one-shot revision." },
    st_ci: { title: "12. Confidence Interval || Bengali Lecture on Statistics for Data Science", ch: "Sulaiman Ahmed", dur: "9:01", lang: "Bangla", url: "https://www.youtube.com/watch?v=gu0rtgIC0g0", note: "Confidence Interval & Statistical Inference Bangla lecture." },
    st_hyp: { title: "Hypothesis Testing Problems - Z Test & T Statistics - One & Two Tailed Tests", ch: "Arya Anjum", dur: "21:29", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=6Fd6ekPrNDo", note: "Null/Alternative Hypothesis, Z-test & t-test step-by-step math." },
    st_pval: { title: "What is P-value in hypothesis testing | P-Value Method Hypothesis Testing", ch: "Digital E-Learning", dur: "11:05", lang: "English", url: "https://www.youtube.com/watch?v=xdZSWsKk5P0", note: "Type I/II error, Significance Level & P-value animated explainer." },

    // 05 - Sustainable Development (GED-1261)
    sd_sdg1: { title: "SDG কী? ১৭টি লক্ষ্য মনে রাখার উপায় | আন্তর্জাতিক বিষয়াবলি | P2A", ch: "P2A", dur: "20:14", lang: "Bangla", url: "https://www.youtube.com/watch?v=p1Yp8BiBSQ0", note: "Sustainable Development definition, history, Brundtland, 3 pillars & 17 SDGs Bangla te." },
    sd_sdg2: { title: "SDG কী? বাংলাদেশের শিক্ষার্থীদের জন্য সহজ ব্যাখ্যা | Sustainable Development Goals Explained", ch: "BYLCx", dur: "3:43", lang: "Bangla", url: "https://www.youtube.com/watch?v=5-hUHKJUGVM", note: "Bangladesh perspective e SDGs & 2030 Agenda short Bangla explainer." },
    sd_sdg3: { title: "What are Sustainable Development Goals (SDG)? | Sakib Bin Rashid", ch: "10 Minute School", dur: "3:20", lang: "Bangla", url: "https://www.youtube.com/watch?v=-OIqBUTOdb0", note: "10 Minute School er quick SDG overview Bangla te." },
    sd_sdg_mem: { title: "SDG,s এর ১৭ টি লক্ষ্য মনে রাখার কৌশল!! একবার ক্লাস করেই মুখস্থ", ch: "Khaled Hossain", dur: "6:02", lang: "Bangla", url: "https://www.youtube.com/watch?v=rIqTuu8p0ww", note: "Exam e 17 ti SDG serial wise mone rakhar Bangla memory trick." },
    sd_sdg_en: { title: "Sustainable Development Goals (SDGs) Explained: 2026 Reality Check", ch: "Sustainability Illustrated", dur: "6:48", lang: "English", url: "https://www.youtube.com/watch?v=qfOgdj4Okdw", note: "SDG Wedding Cake model (Biosphere, Society, Economy) & Triple Bottom Line." },
    sd_clim_bn: { title: "Global Warming | Greenhouse Effect | Kyoto Protocol | Paris Agreement | IPCC", ch: "Banglar Shiksha Classroom", dur: "34:58", lang: "Bangla", url: "https://www.youtube.com/watch?v=hHoDpD7nzlA", note: "Climate Change, Greenhouse gases, Kyoto Protocol, Paris Agreement & IPCC full Bangla class." },
    sd_full_ch: { title: "Sustainable Development and Climate Change FULL CHAPTER", ch: "UPSC Wallah", dur: "36:17", lang: "Hindi/EN", url: "https://www.youtube.com/watch?v=Kj8hlRdRN1U", note: "Brundtland Report, Earth Summit, UNFCCC, COPs, MDGs vs SDGs, CBDR & Green GDP." },
    sd_green: { title: "European Green Deal: Achieving Climate Neutrality and Economic Growth", ch: "European Commission", dur: "3:12", lang: "English", url: "https://www.youtube.com/watch?v=e-OiG6p2dHQ", note: "Renewable energy, circular economy, biodiversity & climate neutrality overview." },
    sd_bd_gov: { title: "Youth, SDG Accountability & the Voluntary Local Review (Bangladesh)", ch: "Citizen's Platform for SDGs Bangladesh", dur: "1:41:56", lang: "English/BN", url: "https://www.youtube.com/watch?v=F21NN176eQU", note: "Bangladesh SDG localization, Governance, VNR & NGO accountability." }
  };

  function pickVideos() {
    if (subject === "oop") {
      if (ctx.indexOf("exception") !== -1 || oopLec === "l_7") return [V.oop_exc1, V.oop_exc2, V.oop_exc3];
      if (ctx.indexOf("thread") !== -1 || ctx.indexOf("deadlock") !== -1 || ctx.indexOf("executor") !== -1 || oopLec === "l_9") return [V.oop_th1, V.oop_th2, V.oop_th_join, V.oop_th_sync];
      if (ctx.indexOf("string") !== -1 || oopLec === "l_10") return [V.oop_str, V.oop_fin1, V.oop_cls];
      if (ctx.indexOf("file") !== -1 || ctx.indexOf("nio") !== -1 || ctx.indexOf("serial") !== -1 || oopLec === "l_11") return [V.oop_file, V.oop_exc2];
      if (ctx.indexOf("collection") !== -1 || ctx.indexOf("generic") !== -1 || ctx.indexOf("wildcard") !== -1 || ctx.indexOf("jdbc") !== -1 || oopLec === "l_8" || oopLec === "l_12") return [V.oop_arrlist, V.oop_ll1, V.oop_hmap, V.oop_hset];
      if (ctx.indexOf("swing") !== -1 || ctx.indexOf("gui") !== -1 || oopLec === "l_13") return [V.oop_swing1, V.oop_swing2, V.oop_swing3];
      if (ctx.indexOf("lambda") !== -1 || ctx.indexOf("stream") !== -1 || ctx.indexOf("pattern") !== -1 || oopLec === "l_14") return [V.oop_lambda_bn, V.oop_lambda_en, V.oop_int1];
      if (ctx.indexOf("abstract") !== -1 || ctx.indexOf("interface") !== -1) return [V.oop_abs1, V.oop_abs2, V.oop_int1, V.oop_int2, V.oop_abs_int];
      if (ctx.indexOf("inherit") !== -1 || ctx.indexOf("poly") !== -1 || ctx.indexOf("override") !== -1) return [V.oop_inh, V.oop_sup, V.oop_ovl, V.oop_ovr, V.oop_poly];
      if (ctx.indexOf("static") !== -1 || ctx.indexOf("final") !== -1) return [V.oop_statv, V.oop_statm, V.oop_statb, V.oop_fin1, V.oop_fin2];
      if (ctx.indexOf("encap") !== -1 || ctx.indexOf("construct") !== -1 || ctx.indexOf("access") !== -1 || ctx.indexOf("package") !== -1) return [V.oop_cons, V.oop_constype, V.oop_encap, V.oop_getset, V.oop_access];
      if (ctx.indexOf("class") !== -1 || ctx.indexOf("heap") !== -1 || ctx.indexOf("object") !== -1 || ctx.indexOf("aggregat") !== -1 || ctx.indexOf("nested") !== -1) return [V.oop_cls, V.oop_param, V.oop_cbv];
      if (ctx.indexOf("array") !== -1 || ctx.indexOf("wrapper") !== -1 || ctx.indexOf("casting") !== -1) return [V.oop_dtype, V.oop_arrlist, V.oop_ctrl];
      if (ctx.indexOf("jvm") !== -1 || ctx.indexOf("basics") !== -1) return [V.oop_intro, V.oop_jvm, V.oop_first, V.oop_dtype];
      return [V.oop_intro, V.oop_cls, V.oop_inh, V.oop_poly, V.oop_exc1];
    }

    if (subject === "cad") {
      if (ctx.indexOf("k-map") !== -1 || ctx.indexOf("kmap") !== -1 || ctx.indexOf("logic") !== -1 || ctx.indexOf("gate") !== -1 || ctx.indexOf("adder") !== -1) return [V.cad_kmap_bn, V.cad_adder_bn];
      if (ctx.indexOf("flip") !== -1 || ctx.indexOf("counter") !== -1 || ctx.indexOf("sequential") !== -1) return [V.cad_ff_all, V.cad_jk, V.cad_counter];
      if (ctx.indexOf("ieee") !== -1 || ctx.indexOf("float") !== -1 || ctx.indexOf("complement") !== -1 || ctx.indexOf("number") !== -1) return [V.cad_ieee_bn1, V.cad_ieee_bn2, V.cad_ieee_bn3];
      if (ctx.indexOf("cache") !== -1 || ctx.indexOf("cam") !== -1 || ctx.indexOf("associative") !== -1) return [V.cad_cache1, V.cad_cache2, V.cad_cache3];
      if (ctx.indexOf("virtual") !== -1 || ctx.indexOf("page") !== -1 || ctx.indexOf("paging") !== -1) return [V.cad_vm_bn, V.cad_vm_gs];
      if (ctx.indexOf("pipe") !== -1 || ctx.indexOf("hazard") !== -1 || ctx.indexOf("vector") !== -1 || ctx.indexOf("multiprocessor") !== -1) return [V.cad_cpu_bn, V.cad_pipe];
      if (ctx.indexOf("booth") !== -1 || ctx.indexOf("division") !== -1 || ctx.indexOf("multipl") !== -1) return [V.cad_booth, V.cad_adder_bn];
      if (ctx.indexOf("dma") !== -1 || ctx.indexOf("interrupt") !== -1 || ctx.indexOf("i-o") !== -1 || ctx.indexOf("i/o") !== -1) return [V.cad_dma1, V.cad_dma2];
      if (ctx.indexOf("addressing") !== -1 || ctx.indexOf("risc") !== -1 || ctx.indexOf("cisc") !== -1 || ctx.indexOf("instruction") !== -1 || ctx.indexOf("cpu") !== -1) return [V.cad_cpu_bn, V.cad_addr, V.cad_risc, V.cad_inst];
      if (ctx.indexOf("rtl") !== -1 || ctx.indexOf("bus") !== -1 || ctx.indexOf("micro") !== -1) return [V.cad_intro_bn, V.cad_bus, V.cad_rtl];
      return [V.cad_intro_bn, V.cad_vn, V.cad_bus, V.cad_basic_bn];
    }

    if (subject === "eee") {
      if (ctx.indexOf("op-amp") !== -1 || ctx.indexOf("opamp") !== -1 || ctx.indexOf("operational") !== -1) return [V.eee_opamp1, V.eee_opamp2, V.eee_opamp3];
      if (ctx.indexOf("mosfet") !== -1 || ctx.indexOf("cmos") !== -1) return [V.eee_mosfet, V.eee_jfet];
      if (ctx.indexOf("jfet") !== -1 || ctx.indexOf("fet") !== -1 || ctx.indexOf("shockley") !== -1) return [V.eee_jfet, V.eee_mosfet];
      if (ctx.indexOf("ac") !== -1 && (ctx.indexOf("bjt") !== -1 || ctx.indexOf("re") !== -1 || ctx.indexOf("small") !== -1)) return [V.eee_bjt_re, V.eee_bjt_ce];
      if (ctx.indexOf("bjt") !== -1 || ctx.indexOf("transistor") !== -1 || ctx.indexOf("bias") !== -1 || ctx.indexOf("emitter") !== -1 || ctx.indexOf("divider") !== -1) return [V.eee_bjt_ce, V.eee_bjt_em, V.eee_bjt_vd, V.eee_bjt_re];
      if (ctx.indexOf("zener") !== -1 || ctx.indexOf("regulator") !== -1) return [V.eee_zener1, V.eee_zener2, V.eee_zener_math];
      if (ctx.indexOf("clipper") !== -1 || ctx.indexOf("clamper") !== -1) return [V.eee_clip, V.eee_rect];
      if (ctx.indexOf("rectif") !== -1 || ctx.indexOf("filter") !== -1 || ctx.indexOf("ripple") !== -1 || ctx.indexOf("bridge") !== -1) return [V.eee_rect, V.eee_hwr];
      return [V.eee_diode1, V.eee_depl, V.eee_bias, V.eee_iv];
    }

    if (subject === "stat") {
      if (ctx.indexOf("hypothesis") !== -1 || ctx.indexOf("z-test") !== -1 || ctx.indexOf("t-test") !== -1 || ctx.indexOf("markov") !== -1 || ctx.indexOf("stochastic") !== -1) return [V.st_ci, V.st_hyp, V.st_pval];
      if (ctx.indexOf("normal") !== -1 || ctx.indexOf("z-score") !== -1) return [V.st_norm, V.st_dist_all, V.st_ci];
      if (ctx.indexOf("poisson") !== -1) return [V.st_pois, V.st_dist_all];
      if (ctx.indexOf("binomial") !== -1 || ctx.indexOf("bernoulli") !== -1 || ctx.indexOf("distribution") !== -1 || ctx.indexOf("random") !== -1) return [V.st_dist_all, V.st_binom, V.st_pois, V.st_norm];
      if (ctx.indexOf("bayes") !== -1 || ctx.indexOf("conditional") !== -1 || ctx.indexOf("probab") !== -1) return [V.st_cond, V.st_bayes1, V.st_bayes2];
      if (ctx.indexOf("regress") !== -1) return [V.st_reg, V.st_corr1];
      if (ctx.indexOf("correlat") !== -1 || ctx.indexOf("pearson") !== -1 || ctx.indexOf("spearman") !== -1) return [V.st_corr1, V.st_corr2, V.st_reg];
      if (ctx.indexOf("skew") !== -1 || ctx.indexOf("kurtos") !== -1 || ctx.indexOf("moment") !== -1 || ctx.indexOf("box") !== -1) return [V.st_skew1, V.st_skew2];
      if (ctx.indexOf("variance") !== -1 || ctx.indexOf("sd") !== -1 || ctx.indexOf("dispersion") !== -1 || ctx.indexOf("chebyshev") !== -1 || ctx.indexOf("range") !== -1) return [V.st_all, V.st_sd];
      return [V.st_ct, V.st_gfd, V.st_all];
    }

    if (subject === "sd") {
      if (ctx.indexOf("climate") !== -1 || ctx.indexOf("paris") !== -1 || ctx.indexOf("kyoto") !== -1 || ctx.indexOf("cop") !== -1 || ctx.indexOf("greenhouse") !== -1 || ctx.indexOf("carbon") !== -1 || ctx.indexOf("footprint") !== -1) return [V.sd_clim_bn, V.sd_full_ch, V.sd_green];
      if (ctx.indexOf("renewable") !== -1 || ctx.indexOf("energy") !== -1 || ctx.indexOf("waste") !== -1 || ctx.indexOf("circular") !== -1 || ctx.indexOf("green") !== -1 || ctx.indexOf("transport") !== -1 || ctx.indexOf("ekc") !== -1) return [V.sd_green, V.sd_clim_bn, V.sd_full_ch];
      if (ctx.indexOf("govern") !== -1 || ctx.indexOf("bangladesh") !== -1 || ctx.indexOf("delta") !== -1 || ctx.indexOf("ngo") !== -1 || ctx.indexOf("csr") !== -1 || ctx.indexOf("esg") !== -1 || ctx.indexOf("eia") !== -1) return [V.sd_sdg2, V.sd_bd_gov, V.sd_sdg1];
      return [V.sd_sdg1, V.sd_sdg2, V.sd_sdg3, V.sd_sdg_mem, V.sd_sdg_en];
    }

    return [];
  }

  const vids = pickVideos();
  if (!vids.length) return;

  function extractYtId(url) {
    const m = String(url || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  }
  function escHtml(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function renderYtList(videos) {
    return `<div class="yt-compact-list">${videos.map(function (v) {
      const vid = extractYtId(v.url);
      const meta = [];
      if (v.ch && String(v.ch).trim()) meta.push(escHtml(v.ch));
      if (v.dur && String(v.dur).trim()) meta.push(escHtml(v.dur));
      const thumb = vid ? `<img src="https://i.ytimg.com/vi/${escHtml(vid)}/hqdefault.jpg" alt="" loading="lazy">` : "";
      return `<a class="yt-compact-row" href="${escHtml(v.url)}" target="_blank" rel="noopener noreferrer"><span class="yt-compact-thumb">${thumb}<span class="yt-compact-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span></span><span class="yt-compact-meta"><span class="yt-compact-title">${escHtml(v.title || "")}</span>${meta.length ? `<span class="yt-compact-sub">${meta.join(" · ")}</span>` : ""}</span></a>`;
    }).join("")}</div>`;
  }

  // Inject clean scoped CSS once
  if (!document.getElementById("ytCuratedStyle")) {
    const st = document.createElement("style");
    st.id = "ytCuratedStyle";
    st.textContent = `
      .yt-curated-card {
        background: var(--card, #ffffff);
        border: 1px solid var(--border, #e2e8f0);
        border-radius: 12px;
        padding: 16px 18px;
        margin: 18px 0 22px 0;
      }
      .yt-curated-head {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
      }
      .yt-curated-head h2 {
        margin: 0;
        font-size: 1.05rem;
        color: var(--text, #0f172a);
      }
      .yt-curated-credit {
        font-size: 0.78rem;
        font-weight: 700;
        padding: 3px 10px;
        border-radius: 999px;
        background: rgba(37, 99, 235, 0.12);
        color: var(--accent, #2563eb);
      }
      .yt-compact-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-width: 620px;
      }
      a.yt-compact-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px;
        border: 1px solid var(--border, #e2e8f0);
        border-radius: 12px;
        background: var(--card, #ffffff);
        color: inherit;
        text-decoration: none;
        transition: border-color .15s ease, box-shadow .15s ease;
      }
      a.yt-compact-row:hover {
        border-color: #2563eb;
      }
      a.yt-compact-row:focus-visible {
        border-color: #2563eb;
        outline: none;
        box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.22);
      }
      .yt-compact-thumb {
        position: relative;
        flex: 0 0 180px;
        width: 180px;
        aspect-ratio: 16 / 9;
        border-radius: 8px;
        overflow: hidden;
        background: #0f172a;
        display: block;
      }
      .yt-compact-thumb img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
      }
      .yt-compact-play {
        position: absolute;
        right: 6px;
        bottom: 6px;
        width: 22px;
        height: 22px;
        border-radius: 6px;
        background: rgba(15, 23, 42, 0.82);
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
      .yt-compact-play svg {
        width: 12px;
        height: 12px;
        margin-left: 1px;
      }
      .yt-compact-meta {
        min-width: 0;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .yt-compact-title {
        font-size: 14.5px;
        font-weight: 600;
        line-height: 1.4;
        color: var(--text, #0f172a);
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .yt-compact-sub {
        font-size: 12.5px;
        line-height: 1.35;
        color: var(--muted, #64748b);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      [data-theme="dark"] a.yt-compact-row {
        background: #111827;
        border-color: #1f2937;
      }
      [data-theme="dark"] a.yt-compact-row:hover,
      [data-theme="dark"] a.yt-compact-row:focus-visible {
        border-color: #60a5fa;
      }
      [data-theme="dark"] .yt-compact-title {
        color: #f1f5f9;
      }
      [data-theme="dark"] .yt-compact-sub {
        color: #94a3b8;
      }
      @media (prefers-color-scheme: dark) {
        :root:not([data-theme="light"]) a.yt-compact-row {
          background: #111827;
          border-color: #1f2937;
        }
        :root:not([data-theme="light"]) a.yt-compact-row:hover,
        :root:not([data-theme="light"]) a.yt-compact-row:focus-visible {
          border-color: #60a5fa;
        }
        :root:not([data-theme="light"]) .yt-compact-title {
          color: #f1f5f9;
        }
        :root:not([data-theme="light"]) .yt-compact-sub {
          color: #94a3b8;
        }
      }
      @media (max-width: 480px) {
        .yt-compact-thumb {
          flex: 0 0 120px;
          width: 120px;
        }
        a.yt-compact-row {
          gap: 10px;
          padding: 7px;
        }
        .yt-compact-title {
          font-size: 13.5px;
        }
      }
    `;
    document.head.appendChild(st);
  }

  const section = document.createElement("section");
  section.id = "ytCuratedSection";
  section.className = "yt-curated-card";
  section.innerHTML = `
    <div class="yt-curated-head">
      <h2>Verified Bangla YouTube Lectures (Topic-Wise)</h2>
      <span class="yt-curated-credit">Curated by Failtush</span>
    </div>
    ${renderYtList(vids)}
  `;

  const article = document.querySelector("article.article");
  if (article && article.parentNode) {
    article.parentNode.insertBefore(section, article);
  } else if (oopApp && oopApp.parentNode) {
    oopApp.parentNode.insertBefore(section, oopApp.nextSibling);
  } else {
    const main = document.querySelector("main") || document.body;
    main.appendChild(section);
  }
})();
