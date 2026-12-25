/* Failtush5 — Exam-Ready Blog Pack (Visual Diagrams, Easy English Exam Q&A & Active Recall Answer Keys)
   Covers all 45 Study Blog stories across OOP, OOP Lab, CAD, EEE, EEE Lab, Statistics, DBMS & DBMS Lab. */
(function(){
  const PACK = {
    // ======================== 1–12: JAVA OOP (CSE-3111) ========================
    oop_jvm: {
      diagram: {
        title: "Java WORA Flow ও JDK / JRE / JVM সম্পর্ক",
        ascii:
`             Student.java
                   ↓
            javac (Compiler)
                   ↓
       Student.class (Bytecode)
          ↙        ↓        ↘
    Windows JVM  Linux JVM  macOS JVM
          ↓        ↓        ↓
        Output   Output   Output

┌────────────── JDK ──────────────┐
│ Compiler, Debugger, Other Tools │
│  ┌────────── JRE ────────────┐  │
│  │ Standard Libraries        │  │
│  │  ┌──────── JVM ────────┐  │  │
│  │  │ Executes Bytecode   │  │  │
│  │  └─────────────────────┘  │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘`
      },
      examAnswers: [
        {
          q: "What is JVM?",
          marks: "2 marks",
          a: "JVM stands for Java Virtual Machine. It is an abstract execution engine that loads, verifies, and executes Java bytecode (.class files) on a specific operating system and hardware platform."
        },
        {
          q: "Why is Java called platform-independent?",
          marks: "5 marks",
          a: "Java source code (.java) is compiled by javac into an intermediate platform-independent bytecode (.class) rather than OS-specific machine code. This same bytecode can run on Windows, Linux, or macOS without recompiling, as long as a compatible JVM is installed on that OS. This principle is called Write Once, Run Anywhere (WORA). Note that bytecode is platform-independent, while the JVM implementation itself is platform-dependent."
        },
        {
          q: "Differentiate between JDK, JRE, and JVM.",
          marks: "5 marks",
          a: "JDK (Java Development Kit) is the full toolkit for writing, compiling, and running Java programs (contains JRE + javac, debugger, javadoc). JRE (Java Runtime Environment) provides the runtime environment to run Java programs (contains JVM + standard class libraries; note that since JDK 11, Oracle no longer ships a separate JRE folder). JVM (Java Virtual Machine) is the core execution engine inside the runtime that executes bytecode using a ClassLoader, Bytecode Verifier, and Interpreter/JIT compiler."
        }
      ],
      recall: [
        { q: "Bytecode আর JVM-এর মধ্যে কোনটির implementation OS অনুযায়ী আলাদা?", a: "JVM implementation OS অনুযায়ী আলাদা (platform-dependent), আর Bytecode সব OS-এ একই (platform-independent)।" },
        { q: "javac Student.java চালালে কোন ফাইল তৈরি হয়?", a: "Student.class (Bytecode ফাইল)।" },
        { q: "JRE ও JDK-এর প্রধান পার্থক্য কী?", a: "JDK-তে JRE-এর পাশাপাশি javac, debugger-এর মতো development tools থাকে।" },
        { q: "java Student.class লিখলে কী সমস্যা হয়?", a: "ভুল কমান্ড; ClassNotFoundException আসে। সঠিক কমান্ড: java Student।" },
        { q: "JVM-এর ভেতরে JIT Compiler কী কাজ করে?", a: "বারবার চলা (hot) bytecode-কে রানটাইমে সরাসরি native machine code-এ কনভার্ট করে গতি বাড়ায়।" }
      ]
    },

    oop_class_heap: {
      diagram: {
        title: "Stack বনাম Heap মেমোরি ও Object Reference",
        ascii:
`   STACK (Method Frame)            HEAP (Objects)
┌──────────────────────┐      ┌─────────────────────────┐
│ s1 ──────────────────┼─────→│ Student Object #1       │
│                      │      │  name = "Hussain"       │
│ s2 ──────────────────┼──┐   │  cgpa = 3.85            │
└──────────────────────┘  │   └─────────────────────────┘
                          └──→ (same object if s2 = s1)`
      },
      examAnswers: [
        {
          q: "Differentiate between Class and Object in Java.",
          marks: "3 marks",
          a: "A class is a logical blueprint or template that defines attributes (fields) and behaviors (methods), and it does not occupy heap memory for instance data. An object is a real runtime instance of a class created with the new keyword; it occupies memory in the Heap and holds actual state values."
        },
        {
          q: "Explain Stack vs Heap memory and how Java passes arguments.",
          marks: "5 marks",
          a: "Local primitive variables and object reference variables are stored in Stack memory (one frame per method call). Actual objects and their instance variables are allocated in Heap memory. Java is strictly Pass-by-Value: for primitives, a copy of the value is passed; for objects, a copy of the reference (memory address) is passed. Therefore, modifying an object's fields inside a method affects the original object, but reassigning the parameter reference does not change the caller's reference."
        }
      ],
      recall: [
        { q: "Java কি Pass-by-Reference সাপোর্ট করে?", a: "না, Java সবসময় Pass-by-Value (অবজেক্টের ক্ষেত্রে reference-এর কপি পাস হয়)।" },
        { q: "Local variable আর Instance variable কোথায় স্টোর হয়?", a: "Local variable Stack-এ এবং Object/Instance variable Heap-এ স্টোর হয়।" },
        { q: "s2 = s1 লিখে s2.name বদলালে s1.name কি বদলাবে?", a: "হ্যাঁ, কারণ s1 ও s2 দুটোই Heap-এর একই অবজেক্টকে পয়েন্ট করছে।" },
        { q: "কোনো অবজেক্টের সব reference null হয়ে গেলে কী হয়?", a: "অবজেক্টটি unreachable হয়ে Garbage Collector-এর জন্য eligible হয়।" }
      ]
    },

    oop_encap: {
      diagram: {
        title: "Encapsulation Shield ও Constructor Chaining",
        ascii:
`External Code ──X──→ [ private balance ]  (Direct access blocked)
External Code ─────→ [ public deposit() ] ──→ validation ──→ balance

Constructor Chaining:
new Student() ──→ this("Unknown", 0) ──→ Student(String, int)`
      },
      examAnswers: [
        {
          q: "What is Encapsulation and why is it used?",
          marks: "4 marks",
          a: "Encapsulation is the OOP mechanism of wrapping data (fields) and the methods that operate on that data into a single unit (class) while restricting direct outside access. In Java, fields are declared private and accessed via public getter and setter methods. This allows data validation, protects internal state from invalid values, and makes code easier to maintain."
        },
        {
          q: "What is Constructor Overloading and Constructor Chaining?",
          marks: "5 marks",
          a: "Constructor Overloading means defining multiple constructors in the same class with different parameter lists so objects can be initialized in different ways. Constructor Chaining is calling one constructor from another using this(...) within the same class or super(...) in a parent class. The this(...) or super(...) call must always be the very first statement in the constructor."
        }
      ],
      recall: [
        { q: "Constructor-এর কি কোনো return type থাকে?", a: "না, void-ও লেখা যাবে না; নাম হুবহু ক্লাসের নামের সমান হতে হবে।" },
        { q: "নিজে একটি parameterized constructor লিখলে default constructor কি অটোমেটিক তৈরি হবে?", a: "না, তখন no-arg constructor চাইলে নিজে লিখতে হবে।" },
        { q: "একই constructor-এ this() এবং super() দুটোই কি একসাথে লেখা যায়?", a: "না, কারণ দুটোকেই প্রথম লাইনে থাকতে হয়।" },
        { q: "private ফিল্ড কেন setter দিয়ে আপডেট করা ভালো?", a: "setter-এর ভেতরে validation (যেমন নেগেটিভ টাকা বা বয়স আটকে দেওয়া) করা যায়।" }
      ]
    },

    oop_static_final: {
      diagram: {
        title: "static (Class-Level) বনাম Instance Memory",
        ascii:
`  Method Area (Shared by ALL)       Heap (Per Object)
┌─────────────────────────────┐   ┌───────────────────┐
│ Student.uni = "LU" (static) │   │ s1: name="Rashed" │
│ Student.count = 2  (static) │   ├───────────────────┤
└─────────────────────────────┘   │ s2: name="Hussain"│
                                  └───────────────────┘`
      },
      examAnswers: [
        {
          q: "Explain the uses of the static keyword in Java.",
          marks: "5 marks",
          a: "The static keyword indicates that a member belongs to the class itself rather than individual objects. A static variable is shared across all instances (e.g., university name or object counter). A static method can be called via ClassName.method() without creating an object, and it cannot directly access non-static members or use this/super. A static block runs once when the class is loaded into memory."
        },
        {
          q: "Explain the three uses of the final keyword.",
          marks: "4 marks",
          a: "1) A final variable becomes a constant and cannot be reassigned after initialization. 2) A final method cannot be overridden by subclasses. 3) A final class cannot be inherited/extended (for example, java.lang.String is final)."
        }
      ],
      recall: [
        { q: "static method-এর ভেতর থেকে কি this বা non-static ফিল্ড ব্যবহার করা যায়?", a: "না, কারণ static method কোনো অবজেক্ট ছাড়াই কল হতে পারে।" },
        { q: "static block কখন রান হয়?", a: "ক্লাসটি মেমোরিতে প্রথমবার লোড হওয়ার সময়, main() বা constructor-এর আগেই (একবারই)।" },
        { q: "final class-কে কি inherit করা যায়?", a: "না, compile-time error দেবে।" },
        { q: "final reference variable-এর অবজেক্টের ভেতরের ডেটা কি বদলানো যায়?", a: "হ্যাঁ, reference নতুন অবজেক্টে রি-অ্যাসাইন করা যাবে না, তবে অবজেক্টের mutable state বদলানো যায়।" }
      ]
    },

    oop_inherit_poly: {
      diagram: {
        title: "Dynamic Method Dispatch (Runtime Polymorphism)",
        ascii:
`   Parent ref (Compile-time check)       Heap Object (Runtime call)
┌──────────────────────────────────┐   ┌────────────────────────────┐
│ Animal a = new Dog();            │──→│ Dog object                 │
│ a.sound();  ──→ calls Dog.sound()│   │  @Override sound() -> Bark │
└──────────────────────────────────┘   └────────────────────────────┘`
      },
      examAnswers: [
        {
          q: "Differentiate between Method Overloading and Method Overriding.",
          marks: "5 marks",
          a: "Method Overloading occurs within the same class when methods share the same name but have different parameter lists; it is resolved at compile time (compile-time polymorphism). Method Overriding occurs between a superclass and subclass when the subclass redefines an inherited method with the exact same signature; it is resolved at runtime via Dynamic Method Dispatch (runtime polymorphism)."
        },
        {
          q: "What is Dynamic Method Dispatch in Java?",
          marks: "4 marks",
          a: "Dynamic Method Dispatch is the mechanism by which a call to an overridden method is resolved at runtime rather than compile time. When a superclass reference points to a subclass object (e.g., Animal a = new Dog();), calling a.sound() executes the Dog class's overridden version based on the actual object type in the Heap."
        }
      ],
      recall: [
        { q: "Java-তে কি ক্লাস দিয়ে Multiple Inheritance করা যায়?", a: "না (Diamond Problem এড়াতে); তবে একাধিক interface implement করা যায়।" },
        { q: "Static method কি override করা যায়?", a: "না, static method override হয় না—ওটাকে Method Hiding বলে।" },
        { q: "শুধু return type বদলালে কি Method Overloading হবে?", a: "না, parameter list (সংখ্যা, টাইপ বা অর্ডার) আলাদা হতে হবে।" },
        { q: "super keyword কী কাজে লাগে?", a: "Parent class-এর constructor, overridden method বা hidden field অ্যাক্সেস করতে।" }
      ]
    },

    oop_abstract_interface: {
      diagram: {
        title: "Abstract Class বনাম Interface হায়ারার্কি",
        ascii:
`  abstract class Shape          interface Drawable
  ├─ double color (field)       ├─ void draw(); (abstract)
  ├─ Shape() (constructor)      └─ default void info() {...}
  └─ abstract double area();            ▲
            ▲                           │ implements
            │ extends                   │
        class Circle ───────────────────┘`
      },
      examAnswers: [
        {
          q: "Differentiate between Abstract Class and Interface in Java.",
          marks: "5 marks",
          a: "An abstract class can have both abstract and concrete methods, instance variables, and constructors, and a class can extend only one abstract class (IS-A relationship). An interface defines a contract of behaviors (implicitly public static final constants and abstract methods, plus Java 8+ default/static methods), has no constructors, and a class can implement multiple interfaces (CAN-DO capability)."
        },
        {
          q: "Can we instantiate an abstract class? Why does it have a constructor?",
          marks: "3 marks",
          a: "No, an abstract class cannot be instantiated directly with new. However, it can have a constructor so that subclasses can call super(...) to initialize the common fields inherited from the abstract class."
        }
      ],
      recall: [
        { q: "Interface-এর ভেরিয়েবল ডিফল্টভাবে কী হয়?", a: "public static final (ধ্রুবক)।" },
        { q: "একটা abstract class-এ কি শূন্যটি abstract method থাকতে পারে?", a: "হ্যাঁ, শুধু direct object তৈরি বন্ধ করতেও abstract class লেখা যায়।" },
        { q: "Java 8 থেকে Interface-এ বডি-সহ মেথড লেখার উপায় কী?", a: "default অথবা static মেথড ব্যবহার করে।" },
        { q: "কখন Abstract Class আর কখন Interface বেছে নেবে?", a: "কমন স্টেট/কোড শেয়ার করতে Abstract Class, আর একাধিক স্বাধীন কন্ট্রাক্ট/ক্যাপাবিলিটি দিতে Interface।" }
      ]
    },

    oop_wrapper_array_string: {
      diagram: {
        title: "String Pool বনাম Heap এবং StringBuilder",
        ascii:
`String a = "LU";  ─┐
                   ├──→ [ "LU" ]  (String Pool - shared)
String b = "LU";  ─┘

String c = new String("LU"); ──→ [ "LU" ] (Heap - new object)

a == b       -> true  (same ref)
a == c       -> false (different ref)
a.equals(c)  -> true  (same content)`
      },
      examAnswers: [
        {
          q: "Why is String immutable in Java? How does == differ from .equals()?",
          marks: "5 marks",
          a: "String is immutable so that multiple references can safely share literals in the String Constant Pool without unexpected side effects, and for security (e.g., database URLs, class names) and reliable hashCode caching. The == operator compares object references (memory addresses), whereas .equals() compares the actual character sequence (content)."
        },
        {
          q: "Compare String, StringBuilder, and StringBuffer.",
          marks: "4 marks",
          a: "String is immutable (every modification creates a new object). StringBuilder is mutable and fast, ideal for frequent string edits inside loops in a single thread. StringBuffer is also mutable but synchronized (thread-safe), making it slightly slower than StringBuilder."
        }
      ],
      recall: [
        { q: "s.concat(\" CSE\") লিখলে মূল s কেন বদলায় না?", a: "String immutable; নতুন স্ট্রিং রিটার্ন করে, তাই s = s.concat(\" CSE\") অ্যাসাইন করতে হয়।" },
        { q: "Autoboxing আর Unboxing কী?", a: "Primitive (int) থেকে অটোমেটিক Wrapper (Integer) হওয়া হলো Autoboxing, আর উল্টোটা Unboxing।" },
        { q: "লুপের ভেতরে ১০০০ বার স্ট্রিং জোড়া দিতে কোন ক্লাস সেরা?", a: "StringBuilder (কারণ String প্রতিবার নতুন অবজেক্ট বানিয়ে মেমোরি নষ্ট করে)।" },
        { q: "Integer a = 127, b = 127 হলে a == b true কিন্তু 128 হলে false কেন?", a: "Java -128 থেকে 127 পর্যন্ত Integer cache করে, এর বাইরে নতুন অবজেক্ট তৈরি হয়।" }
      ]
    },

    oop_packages_assoc_obj: {
      diagram: {
        title: "Association: Aggregation (◇) বনাম Composition (◆)",
        ascii:
`Aggregation (Weak HAS-A):
[Department] ◇──────── [Teacher]   (Dept deleted -> Teacher still exists)

Composition (Strong HAS-A):
[House]      ◆──────── [Room]      (House deleted -> Room destroyed)`
      },
      examAnswers: [
        {
          q: "Explain the four access modifiers in Java.",
          marks: "5 marks",
          a: "1) private: accessible only within the same class. 2) default (package-private, no keyword): accessible within the same package only. 3) protected: accessible within the same package AND in subclasses in other packages. 4) public: accessible from anywhere in the project."
        },
        {
          q: "Differentiate between Aggregation and Composition with examples.",
          marks: "4 marks",
          a: "Both represent a HAS-A relationship. Aggregation is a weak association where the child object can exist independently of the parent (e.g., a Teacher can still exist if a Department closes). Composition is a strong ownership where the child's lifecycle depends on the parent (e.g., Rooms cannot exist without a House)."
        }
      ],
      recall: [
        { q: "কোন access modifier না লিখলে ডিফল্ট অ্যাক্সেস কী হয়?", a: "Package-private (শুধু একই package-এর ভেতর অ্যাক্সেসযোগ্য)।" },
        { q: "Object ক্লাসের সবচেয়ে বেশি ইউজ করা ৩টি মেথড কী কী?", a: "toString(), equals(), hashCode()।" },
        { q: "Aggregation আর Composition-এর মূল পার্থক্য কী?", a: "Lifecycle dependency: Composition-এ parent নষ্ট হলে child-ও নষ্ট হয়, Aggregation-এ হয় না।" },
        { q: "protected মেম্বার কি অন্য package-এর non-subclass থেকে অ্যাক্সেস করা যায়?", a: "না, অন্য package-এ শুধু subclass থেকেই অ্যাক্সেস করা যায়।" }
      ]
    },

    oop_exceptions: {
      diagram: {
        title: "Java Exception Hierarchy ও try-catch-finally ফ্লো",
        ascii:
`              Throwable
             ↙         ↘
          Error      Exception
                    ↙         ↘
            Checked          RuntimeException (Unchecked)
        (IOException,     (NullPointerException,
         SQLException)     ArithmeticException)

try { risky } -> catch (Specific) -> catch (General) -> finally { cleanup }`
      },
      examAnswers: [
        {
          q: "Differentiate between Checked and Unchecked Exceptions.",
          marks: "4 marks",
          a: "Checked exceptions (e.g., IOException, SQLException) are checked by the compiler at compile time and must be handled with try-catch or declared using throws. Unchecked exceptions (subclasses of RuntimeException such as ArithmeticException or NullPointerException) occur at runtime due to logic bugs and are not forced by the compiler to be caught."
        },
        {
          q: "Differentiate between throw and throws, and explain the finally block.",
          marks: "5 marks",
          a: "throw is used inside a method body to explicitly throw a single exception object (e.g., throw new IllegalArgumentException()). throws is used in a method signature to declare that the method may pass one or more checked exceptions to its caller. The finally block always executes after try/catch (even if an exception is thrown or returned) and is used to close resources like files or database connections."
        }
      ],
      recall: [
        { q: "catch (Exception e) কি catch (ArithmeticException e)-এর আগে লেখা যাবে?", a: "না, compile-time error (unreachable catch block) হবে; সবসময় specific আগে, general পরে।" },
        { q: "finally ব্লক কোন বিরল ক্ষেত্রে রান হয় না?", a: "JVM ক্র্যাশ করলে বা System.exit(0) কল করলে।" },
        { q: "Custom checked exception বানাতে কোন ক্লাস extend করতে হয়?", a: "Exception ক্লাস (আর unchecked হলে RuntimeException)।" },
        { q: "try-with-resources-এর সুবিধা কী?", a: "AutoCloseable রিসোর্স (যেমন Scanner, FileReader) শেষে অটোমেটিক ক্লোজ হয়ে যায়।" }
      ]
    },

    oop_generics_collections: {
      diagram: {
        title: "Java Collections Framework (List, Set, Map)",
        ascii:
`         Collection                       Map (Key -> Value)
        ↙          ↘                          │
      List          Set                   HashMap / TreeMap
  (Ordered,      (No duplicates)
   duplicates)    ├─ HashSet (Fast, O(1))
  ├─ ArrayList    └─ TreeSet (Sorted)
  └─ LinkedList`
      },
      examAnswers: [
        {
          q: "Compare ArrayList, HashSet, and HashMap.",
          marks: "5 marks",
          a: "ArrayList is an ordered, index-based resizable list that allows duplicate elements (fast random access O(1)). HashSet stores unique elements with no guaranteed order and prevents duplicates using hashing (average O(1) lookup). HashMap stores key-value pairs where keys are unique (values can duplicate) and provides fast O(1) lookup by key."
        },
        {
          q: "What are Java Generics and why are they useful?",
          marks: "4 marks",
          a: "Generics allow classes, interfaces, and methods to operate on parameterized types (e.g., ArrayList<String>, Box<T>). They provide compile-time type safety (catching wrong types early), eliminate manual type casting, and enable reusable code across different object types."
        }
      ],
      recall: [
        { q: "ArrayList<int> লেখা যাবে কি?", a: "না, Generics শুধু reference/Wrapper টাইপ নেয় (ArrayList<Integer>)।" },
        { q: "ডুপ্লিকেট রোল নম্বর বাদ দিয়ে শুধু ইউনিক রোল রাখতে কোনটা ব্যবহার করবে?", a: "HashSet (আর সর্টেড চাইলে TreeSet)।" },
        { q: "Student ID দিয়ে নাম দ্রুত খুঁজতে কোন Collection সেরা?", a: "HashMap<String, String>।" },
        { q: "Comparable আর Comparator-এর পার্থক্য কী?", a: "Comparable ক্লাসের ভেতরে natural ordering দেয় (compareTo), Comparator বাইরে থেকে কাস্টম অর্ডারিং দেয় (compare)।" }
      ]
    },

    oop_threads: {
      diagram: {
        title: "Thread Lifecycle ও synchronized Lock",
        ascii:
`NEW ──start()──→ RUNNABLE ──scheduler──→ RUNNING ──done──→ TERMINATED
                     ▲                      │
                     └──notify()/timeout────┴──wait()/sleep()──→ WAITING/TIMED_WAITING`
      },
      examAnswers: [
        {
          q: "Why should we call start() instead of run() to begin a thread?",
          marks: "3 marks",
          a: "Calling start() asks the JVM to create a new call stack and schedule a separate thread, which then invokes run() concurrently. Calling run() directly does not create a new thread; it just executes run() as an ordinary method on the current (main) thread."
        },
        {
          q: "What is a Race Condition and how does synchronized prevent it?",
          marks: "5 marks",
          a: "A Race Condition occurs when two or more threads access and modify shared mutable data concurrently, making the final result depend on unpredictable thread scheduling (e.g., two threads incrementing count++ at the same time). The synchronized keyword acquires an intrinsic object monitor lock so that only one thread can execute the critical section at a time, ensuring atomicity and visibility."
        }
      ],
      recall: [
        { q: "Thread তৈরি করার ২টি উপায় কী কী?", a: "Thread ক্লাস extend করা অথবা Runnable interface implement করা (Runnable বেশি ফ্লেক্সিবল)।" },
        { q: "একই থ্রেডে দুবার start() কল করলে কী হবে?", a: "IllegalThreadStateException আসবে।" },
        { q: "sleep() আর wait()-এর মূল পার্থক্য কী?", a: "sleep() lock ছাড়ে না, কিন্তু wait() object-এর monitor lock ছেড়ে দিয়ে notify()-এর জন্য অপেক্ষা করে।" },
        { q: "Deadlock কখন ঘটে?", a: "যখন দুটি থ্রেড একে অপরের ধরে রাখা লক ছাড়ার জন্য চিরকাল অপেক্ষা করতে থাকে।" }
      ]
    },

    oop_file_gui_lambda: {
      diagram: {
        title: "Java I/O Streams, Swing Event & Lambda Flow",
        ascii:
`File I/O:  File -> FileReader -> BufferedReader -> readLine() -> close()
Swing GUI: User Click -> JButton -> ActionListener -> Lambda (e -> {...})`
      },
      examAnswers: [
        {
          q: "What is a Functional Interface and a Lambda Expression in Java?",
          marks: "4 marks",
          a: "A Functional Interface is an interface with exactly one abstract method (e.g., Runnable, ActionListener, Comparator). A Lambda Expression is a concise anonymous function syntax, such as (a, b) -> a + b, used to implement a functional interface cleanly without writing a verbose anonymous inner class."
        },
        {
          q: "Differentiate between Byte Streams and Character Streams in Java File I/O.",
          marks: "4 marks",
          a: "Byte Streams (InputStream / OutputStream) handle raw 8-bit binary data such as images, audio, and PDFs. Character Streams (Reader / Writer, e.g., BufferedReader and FileWriter) handle 16-bit Unicode text data and properly manage character encoding."
        }
      ],
      recall: [
        { q: "টেক্সট ফাইল লাইন বাই লাইন পড়তে কোন ক্লাস সবচেয়ে সুবিধাজনক?", a: "BufferedReader (readLine() মেথড)।" },
        { q: "Lambda Expression ব্যবহার করার পূর্বশর্ত কী?", a: "টার্গেট ইন্টারফেসটি Functional Interface (মাত্র ১টি abstract method) হতে হবে।" },
        { q: "Swing-এ বাটন ক্লিক হ্যান্ডেল করতে কোন লিসেনার লাগে?", a: "ActionListener (actionPerformed মেথড)।" },
        { q: "ফাইল লেখার পর close() না করলে কী সমস্যা হতে পারে?", a: "বাফারের ডেটা ফ্লাশ না হয়ে ডেটা হারাতে পারে এবং OS ফাইল হ্যান্ডেল লিক হতে পারে।" }
      ]
    },

    // ======================== 13–14: OOP LAB (CSE-3112) ========================
    ooplab_mid: {
      diagram: {
        title: "Scanner Newline Buffer ফাঁদ ও সমাধান",
        ascii:
`Input: 21[Enter]Hussain[Enter]

sc.nextInt()  -> reads 21, LEAVES "\\n" in buffer!
sc.nextLine() -> consumes leftover "\\n" (reads empty ""!)
Fix: call one extra sc.nextLine() right after nextInt()/nextDouble().`
      },
      examAnswers: [
        {
          q: "Why does Scanner.nextLine() get skipped after nextInt(), and how do you fix it?",
          marks: "3 marks",
          a: "`nextInt()` reads only the integer token and leaves the trailing newline (`\\n`) in the input buffer. When `nextLine()` is called next, it immediately reads that leftover newline and returns an empty string. Fix: call one extra `sc.nextLine()` to clear the buffer before reading the actual string line."
        },
        {
          q: "Write a clean pattern for an OOP Lab class with encapsulation and toString().",
          marks: "5 marks",
          a: "Declare fields as private, initialize them through a parameterized constructor (using this.field = field), provide public getter/setter methods with validation, and override public String toString() so System.out.println(obj) prints readable formatted output instead of a hash code."
        }
      ],
      recall: [
        { q: "next() আর nextLine()-এর পার্থক্য কী?", a: "next() শুধু একটি শব্দ (স্পেস পর্যন্ত) পড়ে, আর nextLine() পুরো লাইন পড়ে।" },
        { q: "toString() override না করে System.out.println(obj) করলে কী প্রিন্ট হয়?", a: "ClassName@hexHashCode (যেমন Student@1b6d3586)।" },
        { q: "Array of Objects বানানোর পর প্রতিটা ইনডেক্সে কী করতে হয়?", a: "আলাদাভাবে new Student(...) দিয়ে অবজেক্ট তৈরি করতে হয়, না হলে NullPointerException আসে।" },
        { q: "ল্যাবে float লিটারাল লেখার সময় শেষে কী দিতে হয়?", a: "f বা F (যেমন 3.85f), নইলে Java ওটাকে double ধরে compile error দেয়।" }
      ]
    },

    ooplab_final: {
      diagram: {
        title: "JDBC 5-Step Connection Pipeline (OOP Final Lab)",
        ascii:
`1. Load Driver -> 2. DriverManager.getConnection(url, user, pass)
       ↓
3. PreparedStatement / Statement -> 4. executeQuery() / executeUpdate()
       ↓
5. Loop ResultSet (rs.next()) -> Close Resources`
      },
      examAnswers: [
        {
          q: "Write the 5 steps to connect a Java application to a database using JDBC.",
          marks: "5 marks",
          a: "1) Load/register the JDBC driver. 2) Open a Connection using DriverManager.getConnection(url, user, pass). 3) Create a Statement or PreparedStatement object. 4) Execute the SQL query with executeQuery() (for SELECT) or executeUpdate() (for INSERT/UPDATE/DELETE) and process the ResultSet. 5) Close ResultSet, Statement, and Connection (ideally via try-with-resources)."
        },
        {
          q: "Why is PreparedStatement preferred over Statement in JDBC?",
          marks: "3 marks",
          a: "PreparedStatement precompiles SQL queries with ? placeholders, which prevents SQL Injection attacks, handles quotes/data types automatically, and improves performance when executing the same query multiple times."
        }
      ],
      recall: [
        { q: "SELECT আর INSERT-এর জন্য JDBC-তে কোন দুইটা মেথড ব্যবহার হয়?", a: "SELECT-এর জন্য executeQuery(), আর INSERT/UPDATE/DELETE-এর জন্য executeUpdate()।" },
        { q: "FileWriter(\"log.txt\", true)-এ true প্যারামিটারের কাজ কী?", a: "Append mode চালু করে, যাতে আগের ডেটা মুছে না গিয়ে শেষে নতুন ডেটা যোগ হয়।" },
        { q: "ResultSet থেকে প্রথম রো পড়তে লুপের আগে কী কল করতে হয়?", a: "rs.next() (প্রথমবার কল করলে কার্সর ১ম রো-তে যায়)।" },
        { q: "JDBC-তে SQL Injection ঠেকানোর সেরা উপায় কী?", a: "String concatenation বাদ দিয়ে PreparedStatement ব্যবহার করা।" }
      ]
    },

    // ======================== 15–25: CAD (CSE-3121) ========================
    cad_von_neumann: {
      diagram: {
        title: "Von Neumann Architecture ও Bottleneck",
        ascii:
`┌─────────── CPU ───────────┐     Single Shared Bus      ┌─────────────────┐
│ Control Unit + ALU + Regs │◄══════════════════════════►│  Main Memory    │
└───────────────────────────┘  (Instructions + Data      │ (Code + Data    │
                                contend for same bus!)   │  stored here)   │
                                                         └─────────────────┘`
      },
      examAnswers: [
        {
          q: "What is the Von Neumann Bottleneck?",
          marks: "3 marks",
          a: "In Von Neumann architecture, both program instructions and data share the same memory and a single system bus. Because the CPU cannot fetch an instruction and read/write data simultaneously, bus throughput limits CPU speed—this performance limitation is called the Von Neumann Bottleneck."
        },
        {
          q: "Differentiate between Von Neumann and Harvard Architecture.",
          marks: "5 marks",
          a: "1) Memory: Von Neumann uses a single shared memory for both instructions and data, whereas Harvard uses two physically separate memories. 2) Bus: Von Neumann shares one bus (causing the Von Neumann Bottleneck), while Harvard has separate buses allowing parallel instruction fetch and data access. 3) Cost & Use: Von Neumann is simpler and cheaper (used in general-purpose PCs), while Harvard is faster for real-time tasks (used in microcontrollers and DSPs)."
        }
      ],
      recall: [
        { q: "Stored-Program Concept বলতে কী বোঝায়?", a: "প্রোগ্রামের Instruction এবং Data দুটোই একই Main Memory-তে সংরক্ষিত থাকে।" },
        { q: "Harvard Architecture কীভাবে Von Neumann Bottleneck কমায়?", a: "Instruction ও Data-র জন্য আলাদা মেমোরি ও আলাদা বাস ব্যবহার করে।" },
        { q: "আধুনিক PC-তে Von Neumann Bottleneck কমাতে কী ব্যবহার করা হয়?", a: "Cache Memory (বিশেষ করে Split L1i ও L1d Cache) এবং Pipelining।" }
      ]
    },

    cad_kmap: {
      diagram: {
        title: "3-Variable K-Map (Gray Code & Wrap-Around Quad)",
        ascii:
`         BC:  00    01    11    10
       ┌─────┬─────┬─────┬─────┐
  A=0  │ [1] │  0  │  0  │ [1] │  ◄── Wrap-Around Quad (m0, m2, m4, m6)
  A=1  │ [1] │  0  │  0  │ [1] │      Simplified Output: F = C'
       └─────┴─────┴─────┴─────┘`
      },
      examAnswers: [
        {
          q: "State the key rules for grouping 1s in a Karnaugh Map (K-Map).",
          marks: "5 marks",
          a: "1) Group only 1s (and Don't Care X cells if they help form a larger group). 2) Every group size must be a power of 2 (1, 2, 4, 8, 16)—diagonal groups are not allowed. 3) Groups must be rectangular and as large as possible to eliminate maximum variables. 4) Groups can wrap around top/bottom and left/right edges (including all four corners) and may overlap. 5) Use the minimum number of groups to cover all 1s."
        },
        {
          q: "Why does a K-Map use Gray Code (00, 01, 11, 10) instead of normal binary order?",
          marks: "3 marks",
          a: "In Gray Code, any two adjacent cells differ by only one bit. This guarantees that grouping adjacent 1s eliminates exactly one variable per power of 2 (using A + A' = 1). In normal binary order (01 to 10), two bits change at once, so adjacent cells would not be logically adjacent."
        }
      ],
      recall: [
        { q: "K-Map-এ কি ৩টা বা ৬টা 1 নিয়ে গ্রুপ করা যায়?", a: "না, গ্রুপের সাইজ সবসময় ২-এর ঘাত (1, 2, 4, 8, 16) হতে হবে।" },
        { q: "K-Map-এ Don't Care (X) কখন গ্রুপে নেবে?", a: "শুধু তখনই যখন X নিলে গ্রুপের সাইজ বড় হয়; শুধু X নিয়ে আলাদা গ্রুপ করা যাবে না।" },
        { q: "4-variable K-Map-এ ৪টা সেলের গ্রুপ করলে কয়টি ভেরিয়েবল বাদ পড়ে?", a: "২টি ভেরিয়েবল বাদ পড়ে (2^2 = 4)।" }
      ]
    },

    cad_ff_numbers: {
      diagram: {
        title: "IEEE-754 Single Precision (32-bit) ফরম্যাট",
        ascii:
`┌──────┬─────────────────┬──────────────────────────────────┐
│ Sign │  Exponent (8b)  │        Mantissa / Fraction       │
│ 1 bit│  Bias = +127    │             23 bits              │
└──────┴─────────────────┴──────────────────────────────────┘
Value = (-1)^S × (1.Mantissa)_2 × 2^(Exponent - 127)`
      },
      examAnswers: [
        {
          q: "Explain the four operating modes of a JK Flip-Flop.",
          marks: "4 marks",
          a: "On the active clock edge: J=0, K=0 holds the previous state (No Change); J=0, K=1 resets Q to 0; J=1, K=0 sets Q to 1; and J=1, K=1 toggles Q to Q' (eliminating the invalid state of an SR flip-flop)."
        },
        {
          q: "How is a negative integer represented in 2's Complement, and why is it preferred?",
          marks: "5 marks",
          a: "To find the 2's complement of a binary number, invert all bits (1's complement) and add 1 to the LSB. It is preferred in computers because it has only one representation for zero (0000...0) and allows subtraction (A - B) to be performed using the same hardware adder circuit as A + (-B)."
        }
      ],
      recall: [
        { q: "SR Flip-Flop-এর কোন ইনপুটটি Invalid, যেটা JK Flip-Flop-এ Toggle হয়ে যায়?", a: "S=1, R=1 (JK-তে J=1, K=1 হলে Q টগল করে)।" },
        { q: "IEEE-754 32-bit Single Precision-এ Exponent Bias কত?", a: "127 (আর 64-bit Double Precision-এ 1023)।" },
        { q: "4-bit Signed 2's Complement-এ সংখ্যার রেঞ্জ কত?", a: "-8 থেকে +7 পর্যন্ত (-2^(n-1) থেকে +2^(n-1)-1)।" },
        { q: "2's Complement যোগে Overflow কখন ঘটে?", a: "দুইটা একই চিহ্নের সংখ্যা যোগ করে বিপরীত চিহ্নের ফল এলে (বা C_in ≠ C_out at MSB)।" }
      ]
    },

    cad_rtl_bus_alu: {
      diagram: {
        title: "Common Bus System (MUX-based Register Transfer)",
        ascii:
` [AR]  [PC]  [DR]  [AC]
   │     │     │     │
   ▼     ▼     ▼     ▼
┌───────────────────────┐   S2 S1 S0 (3 Select Lines -> up to 8 sources)
│   16-bit MUX Bus      │◄── Control Unit
└──────────┬────────────┘
           ▼  Common Bus
   Loads into target register whose LD = 1`
      },
      examAnswers: [
        {
          q: "What is Register Transfer Language (RTL)? Give an example.",
          marks: "3 marks",
          a: "Register Transfer Language (RTL) is a symbolic notation used to describe micro-operations and data transfers between CPU registers. For example, P: R2 ← R1 means that if control condition P = 1, the contents of register R1 are copied into register R2 on the next clock pulse."
        },
        {
          q: "How does a Common Bus System using multiplexers work?",
          marks: "5 marks",
          a: "Instead of wiring direct paths between every pair of registers, all registers connect to a shared set of lines called a Common Bus. Multiplexers select which single source register places its data onto the bus using select lines (k select bits for 2^k registers). The destination register receives the data when its Load (LD) control input is enabled."
        }
      ],
      recall: [
        { q: "৮টি ১৬-বিট রেজিস্টারের Common Bus বানাতে কত সাইজের কয়টি MUX লাগবে?", a: "১৬টি 8×1 MUX (প্রতি বিটের জন্য ১টি করে)।" },
        { q: "RTL-এ `T1: DR ← M[AR]` কী বোঝায়?", a: "টাইমিং সিগন্যাল T1=1 হলে AR যে মেমোরি অ্যাড্রেস ধরে আছে, তার ডেটা DR রেজিস্টারে লোড হবে।" },
        { q: "Tri-state buffer-এর তিনটি অবস্থা কী কী?", a: "Logic 0, Logic 1 এবং High-Impedance (Z / disconnected)।" },
        { q: "একই ক্লক সাইকেলে কি একাধিক রেজিস্টার Common Bus-এ ডেটা পাঠাতে পারে?", a: "না, এক সময়ে শুধু ১টি সোর্স বাসে ডেটা দেয় (তবে একাধিক রেজিস্টার একসাথে লোড করতে পারে)।" }
      ]
    },

    cad_basic_computer: {
      diagram: {
        title: "Mano Basic Computer Instruction Cycle (T0–T3)",
        ascii:
`T0: AR ← PC               (Fetch address)
T1: IR ← M[AR], PC ← PC+1 (Fetch instruction & advance PC)
T2: Decode IR(12-14), AR ← IR(0-11), I ← IR(15)
T3: If D7=0 & I=1 -> AR ← M[AR] (Indirect address)
    Else          -> Execute Register/I/O or Memory-Ref Instruction`
      },
      examAnswers: [
        {
          q: "Explain the Fetch and Decode phases of Mano's Basic Computer using RTL.",
          marks: "5 marks",
          a: "In T0: AR ← PC places the instruction address into the Address Register. In T1: IR ← M[AR], PC ← PC + 1 fetches the 16-bit instruction from memory into the Instruction Register and increments PC for the next instruction. In T2: bits 12–14 of IR are decoded by a 3×8 decoder (D0–D7), bits 0–11 go to AR, and bit 15 goes to flip-flop I (direct vs indirect addressing)."
        },
        {
          q: "What are the roles of PC, AR, IR, DR, and AC registers?",
          marks: "4 marks",
          a: "PC (Program Counter, 12-bit) holds the address of the next instruction. AR (Address Register, 12-bit) holds the memory address currently accessed. IR (Instruction Register, 16-bit) holds the fetched instruction. DR (Data Register, 16-bit) holds operands read from memory. AC (Accumulator, 16-bit) is the main processor register for arithmetic/logic operations."
        }
      ],
      recall: [
        { q: "Mano Basic Computer-এ মেমোরি সাইজ 4096 × 16 হলে AR এবং PC কত বিটের?", a: "১২ বিটের (কারণ 2^12 = 4096)।" },
        { q: "D7 = 1 এবং I = 0 হলে সেটি কোন ধরনের Instruction?", a: "Register-Reference Instruction (আর D7 = 1, I = 1 হলে I/O Instruction)।" },
        { q: "PC কেন T1-এই ইনক্রিমেন্ট করা হয়?", a: "যাতে বর্তমান ইন্সট্রাকশন এক্সিকিউট শেষ হলেই পরের ইন্সট্রাকশনের অ্যাড্রেস রেডি থাকে।" },
        { q: "Direct আর Indirect addressing কোন বিট দিয়ে চেনা যায়?", a: "IR-এর ১৫ নম্বর বিট (I = 0 হলে Direct, I = 1 হলে Indirect)।" }
      ]
    },

    cad_control_unit: {
      diagram: {
        title: "Hardwired বনাম Microprogrammed Control Unit",
        ascii:
`Hardwired (Fast):
  IR + Flags + Clock ──→ [Combinational Logic Gates] ──→ Control Signals

Microprogrammed (Flexible):
  IR ──→ [Mapping] ──→ CAR ──→ [Control Memory ROM] ──→ CBR ──→ Signals`
      },
      examAnswers: [
        {
          q: "Differentiate between Hardwired and Microprogrammed Control Units.",
          marks: "5 marks",
          a: "A Hardwired Control Unit generates control signals using fixed combinational logic gates, decoders, and flip-flops; it is very fast (preferred in RISC CPUs) but difficult and costly to modify. A Microprogrammed Control Unit stores control words (microinstructions) inside a special Control Memory (ROM); it is easier to design, debug, and update (common in CISC CPUs), though slightly slower due to control memory lookup."
        },
        {
          q: "What are CAR and CBR in a Microprogrammed Control Unit?",
          marks: "3 marks",
          a: "CAR (Control Address Register) holds the address of the next microinstruction to be fetched from Control Memory. CBR (Control Buffer Register) holds the microinstruction read from Control Memory so its bits can drive control signals."
        }
      ],
      recall: [
        { q: "RISC আর CISC-এ সাধারণত কোন ধরনের Control Unit বেশি ব্যবহার হয়?", a: "RISC-এ Hardwired (গতির জন্য) আর CISC-এ Microprogrammed (জটিল ইন্সট্রাকশন সহজ করতে)।" },
        { q: "Horizontal আর Vertical microinstruction-এর মূল পার্থক্য কী?", a: "Horizontal চওড়া (অল্প এনকোডিং, বেশি parallelism), Vertical চিকন (বেশি এনকোডিং, কম মেমোরি কিন্তু ডিকোডার লাগে)।" },
        { q: "Microprogram কোথায় স্টোর করা থাকে?", a: "CPU-এর ভেতরের বিশেষ Control Memory (ROM)-এ।" },
        { q: "ইন্সট্রাকশন সেটে নতুন কমান্ড যোগ করা কোন কন্ট্রোল ইউনিটে সহজ?", a: "Microprogrammed Control Unit-এ (শুধু Control Memory আপডেট করলেই হয়)।" }
      ]
    },

    cad_cpu_addressing_risc: {
      diagram: {
        title: "Effective Address (EA) — মূল Addressing Modes",
        ascii:
`Immediate:       Operand = Address field itself (0 memory ref)
Direct:          EA = A                         (1 memory ref)
Indirect:        EA = M[A]                      (2 memory refs)
Register:        Operand = R                    (0 memory ref)
Indexed:         EA = A + Index Register (XR)`
      },
      examAnswers: [
        {
          q: "Explain any four Addressing Modes with Effective Address formulas.",
          marks: "5 marks",
          a: "1) Immediate Mode: the operand value is directly inside the instruction (no memory fetch). 2) Direct Mode: the address field gives the exact Effective Address, EA = A. 3) Indirect Mode: the address field points to a memory location containing the EA, EA = M[A]. 4) Indexed Mode: EA = A + Index Register, ideal for iterating through arrays."
        },
        {
          q: "Differentiate between RISC and CISC architectures.",
          marks: "5 marks",
          a: "RISC (Reduced Instruction Set Computer) uses a small set of simple, fixed-length instructions, Load/Store memory access, many general-purpose registers, hardwired control, and executes most instructions in 1 clock cycle (ideal for pipelining). CISC (Complex Instruction Set Computer) uses many variable-length complex instructions, allows direct memory-to-memory operations, has fewer registers, and relies heavily on microprogrammed control."
        }
      ],
      recall: [
        { q: "কোন Addressing Mode-এ কোনো মেমোরি রেফারেন্স লাগে না?", a: "Immediate Mode এবং Register Mode।" },
        { q: "Array ট্রাভার্স করতে কোন Addressing Mode সবচেয়ে উপযোগী?", a: "Indexed Addressing Mode (EA = Base + Index)।" },
        { q: "RISC-এ কোন ধরনের ইন্সট্রাকশন শুধু মেমোরি অ্যাক্সেস করতে পারে?", a: "শুধু Load ও Store ইন্সট্রাকশন (Load/Store Architecture)।" },
        { q: "PC-Relative Addressing-এর Effective Address ফর্মুলা কী?", a: "EA = PC + Address Field (branching ও position-independent কোডের জন্য)।" }
      ]
    },

    cad_booth: {
      diagram: {
        title: "Booth's Algorithm Decision Table (Q0, Q-1)",
        ascii:
`   Q0  Q-1 │ Action before Arithmetic Shift Right (ASHR)
  ─────────┼──────────────────────────────────────────────
    1   0  │ AC ← AC - M   (Start of a run of 1s)
    0   1  │ AC ← AC + M   (End of a run of 1s)
    0   0  │ No arithmetic (Just ASHR AC, Q, Q-1)
    1   1  │ No arithmetic (Just ASHR AC, Q, Q-1)`
      },
      examAnswers: [
        {
          q: "What is Booth's Algorithm and what is its main advantage?",
          marks: "4 marks",
          a: "Booth's Algorithm is a hardware algorithm for multiplying two signed binary numbers in 2's complement representation. Its main advantage is that it handles positive and negative numbers uniformly without converting signs first, and it speeds up multiplication by skipping long consecutive strings of 1s or 0s."
        },
        {
          q: "Explain the step-by-step rules of Booth's Multiplication Algorithm.",
          marks: "5 marks",
          a: "Initialize AC = 0, Q = multiplier, M = multiplicand, Q-1 = 0, and Count = n (number of bits). In each iteration, inspect the pair (Q0, Q-1): if 10, compute AC ← AC - M; if 01, compute AC ← AC + M; if 00 or 11, perform no addition/subtraction. Next, perform an Arithmetic Shift Right (ASHR) on (AC, Q, Q-1) preserving the sign bit of AC, and decrement Count until Count = 0. The final 2n-bit product is in (AC, Q)."
        }
      ],
      recall: [
        { q: "Booth's Algorithm-এ শুরুতে AC এবং Q-1 এর মান কত থাকে?", a: "দুটোই 0 (AC = 0, Q-1 = 0)।" },
        { q: "Q0 = 1 এবং Q-1 = 0 হলে কী অপারেশন করতে হয়?", a: "AC ← AC - M (অর্থাৎ AC + (-M) 2's complement যোগ), তারপর ASHR।" },
        { q: "Arithmetic Shift Right (ASHR)-এ MSB বিট কীভাবে বদলায়?", a: "MSB (sign bit) অপরিবর্তিত থাকে (কপি হয়), লজিক্যাল শিফটের মতো 0 ঢোকে না।" },
        { q: "4-bit সংখ্যার জন্য Booth's Algorithm কয়টি স্টেপ চলে?", a: "ঠিক ৪টি স্টেপ (n-bit সংখ্যার জন্য n ধাপ)।" }
      ]
    },

    cad_cache_vm: {
      diagram: {
        title: "Memory Hierarchy ও AMAT ফর্মুলা",
        ascii:
`        [ Registers ]        (Fastest, Smallest, Costliest)
      [ L1 / L2 Cache ]      (SRAM)
    [ Main Memory (RAM) ]    (DRAM)
  [ SSD / Disk (Virtual) ]   (Slowest, Largest)

AMAT = Hit Time + (Miss Rate × Miss Penalty)`
      },
      examAnswers: [
        {
          q: "Explain the three Cache Mapping techniques.",
          marks: "5 marks",
          a: "1) Direct Mapping: each main memory block maps to exactly one fixed cache line (Line = Block mod N); simple and fast, but suffers from conflict misses. 2) Fully Associative Mapping: a memory block can be placed in any cache line; lowest conflict misses, but requires expensive parallel tag comparators. 3) Set-Associative Mapping: compromises between both by grouping cache lines into sets (k-way), where a block maps to one set and can occupy any of the k lines in that set."
        },
        {
          q: "What is Locality of Reference and Virtual Memory?",
          marks: "4 marks",
          a: "Locality of Reference states that programs tend to reuse recently accessed data (Temporal Locality) and nearby memory addresses (Spatial Locality), which makes caching effective. Virtual Memory allows a program larger than physical RAM to run by dividing memory into pages, keeping active pages in RAM and swapping inactive pages to disk using a Page Table and TLB."
        }
      ],
      recall: [
        { q: "Cache হিট টাইম 2ns, Miss Rate 10% এবং Miss Penalty 50ns হলে AMAT কত?", a: "2 + (0.10 × 50) = 7 ns।" },
        { q: "Temporal আর Spatial Locality-এর ১ লাইনের উদাহরণ কী?", a: "লুপ কাউন্টার বারবার ব্যবহার = Temporal; অ্যারের পরপর ইনডেক্স পড়া = Spatial।" },
        { q: "Write-Through আর Write-Back Cache-এর পার্থক্য কী?", a: "Write-Through সাথে সাথে RAM-এও লেখে; Write-Back শুধু Cache-এ লিখে Dirty Bit=1 করে এবং পরে RAM আপডেট করে।" },
        { q: "TLB-এর পূর্ণরূপ ও কাজ কী?", a: "Translation Lookaside Buffer — এটি Page Table-এর একটি দ্রুত ক্যাশ যা Virtual-to-Physical অনুবাদ দ্রুত করে।" }
      ]
    },

    cad_pipeline: {
      diagram: {
        title: "5-Stage Classic RISC Pipeline",
        ascii:
`Clock:   1     2     3     4     5     6     7
Inst 1: [IF]  [ID]  [EX]  [MEM] [WB]
Inst 2:       [IF]  [ID]  [EX]  [MEM] [WB]
Inst 3:             [IF]  [ID]  [EX]  [MEM] [WB]

Ideal Speedup (k stages, n instructions) = (n × k) / (k + n - 1) → k`
      },
      examAnswers: [
        {
          q: "What is Instruction Pipelining and what are its 5 classic stages?",
          marks: "4 marks",
          a: "Pipelining overlaps the execution of multiple instructions like an assembly line to increase instruction throughput. The 5 classic stages are: 1) IF (Instruction Fetch), 2) ID (Instruction Decode & Register Read), 3) EX (Execute / ALU), 4) MEM (Memory Access), and 5) WB (Write Back to Register)."
        },
        {
          q: "Explain the three types of Pipeline Hazards and how to reduce them.",
          marks: "5 marks",
          a: "1) Structural Hazard: two instructions need the same hardware resource simultaneously (solved by separate instruction/data caches or duplicating hardware). 2) Data Hazard: an instruction depends on the result of a previous instruction not yet written back (reduced via Operand Forwarding/Bypassing or inserting pipeline stalls/bubbles). 3) Control Hazard: branch instructions change the PC before the branch target is known (reduced via Branch Prediction or Delayed Branching)."
        }
      ],
      recall: [
        { q: "Pipelining কি একটি সিঙ্গেল ইন্সট্রাকশনের latency কমায় নাকি throughput বাড়ায়?", a: "Throughput বাড়ায় (একক ইন্সট্রাকশনের latency বরং সামান্য বাড়তে বা সমান থাকতে পারে)।" },
        { q: "RAW (Read After Write) কোন ধরনের Hazard?", a: "Data Hazard (True data dependency)।" },
        { q: "Data Hazard কমাতে Hardware-এ সবচেয়ে কার্যকর টেকনিক কী?", a: "Operand Forwarding (Bypassing)।" },
        { q: "5-stage পাইপলাইনে ১০০টি ইন্সট্রাকশন (hazard ছাড়া) চলতে মোট কয়টি ক্লক সাইকেল লাগে?", a: "k + n - 1 = 5 + 100 - 1 = 104 ক্লক সাইকেল।" }
      ]
    },

    cad_io_dma: {
      diagram: {
        title: "DMA (Direct Memory Access) ডেটা ট্রান্সফার",
        ascii:
`1. CPU configures DMA (Start Addr, Count, R/W) & does other work
2. DMA sends BR (Bus Request) ──→ CPU replies BG (Bus Grant)
3. [I/O Device] ◄══════ DMA Controller ══════► [Main Memory]
4. Transfer done ──→ DMA sends Interrupt to CPU`
      },
      examAnswers: [
        {
          q: "Compare Programmed I/O (Polling), Interrupt-Driven I/O, and DMA.",
          marks: "5 marks",
          a: "In Programmed I/O (Polling), the CPU repeatedly checks the device status flag in a busy-wait loop, wasting CPU cycles. In Interrupt-Driven I/O, the CPU executes other tasks and responds only when the device raises an interrupt signal, though the CPU still transfers each word. In DMA (Direct Memory Access), a dedicated DMA controller transfers large data blocks directly between I/O and RAM without CPU intervention, interrupting the CPU only once when the block finishes."
        },
        {
          q: "What is Cycle Stealing in DMA?",
          marks: "3 marks",
          a: "Cycle Stealing is a DMA transfer mode where the DMA controller takes control of the system bus for just one memory cycle at a time to transfer one word, then immediately returns bus control to the CPU so CPU execution is barely delayed."
        }
      ],
      recall: [
        { q: "বড় ফাইল (যেমন হার্ড ডিস্ক থেকে RAM) কপি করতে কোন I/O পদ্ধতি সেরা?", a: "DMA (Direct Memory Access)।" },
        { q: "DMA কন্ট্রোলারের ভেতরে মূল ৩টি রেজিস্টার কী কী?", a: "Address Register, Word Count Register এবং Control/Status Register।" },
        { q: "Polling-এর সবচেয়ে বড় অসুবিধা কী?", a: "CPU busy-wait লুপে আটকে থেকে প্রচুর প্রসেসিং টাইম নষ্ট করে।" },
        { q: "BR এবং BG সিগন্যালের পূর্ণরূপ কী?", a: "Bus Request এবং Bus Grant।" }
      ]
    },

    // ======================== 25–34: EEE (EEE-2121 & EEE-2122) ========================
    eee_diode: {
      diagram: {
        title: "P-N Junction Diode — Forward বনাম Reverse Bias",
        ascii:
`Forward Bias (ON if V > 0.7V Si):   (+) ──▶|── (-)   Depletion layer NARROWS
Reverse Bias (OFF, leakage only):   (-) ──▶|── (+)   Depletion layer WIDENS`
      },
      examAnswers: [
        {
          q: "What is a Depletion Region and Barrier Potential in a P-N junction?",
          marks: "4 marks",
          a: "When P-type and N-type semiconductors are joined, free electrons diffuse from N to P and recombine with holes, leaving behind immobile positive and negative ions near the junction. This region devoid of free charge carriers is the Depletion Region. The electric field across it creates a Barrier Potential (approx. 0.7V for Silicon and 0.3V for Germanium) that opposes further diffusion."
        },
        {
          q: "Explain the behavior of a P-N junction diode under Forward and Reverse Bias.",
          marks: "5 marks",
          a: "In Forward Bias (P connected to positive, N to negative), the external voltage opposes the barrier potential, narrowing the depletion region; once voltage exceeds 0.7V (Si), large forward current flows. In Reverse Bias (P to negative, N to positive), majority carriers are pulled away from the junction, widening the depletion region; virtually zero current flows (only a tiny reverse saturation current) until breakdown voltage is reached."
        }
      ],
      recall: [
        { q: "Silicon এবং Germanium ডায়োডের Knee/Barrier ভোল্টেজ কত?", a: "Silicon-এর 0.7V এবং Germanium-এর 0.3V।" },
        { q: "Reverse Bias-এ Depletion Layer সরু হয় নাকি চওড়া হয়?", a: "চওড়া (widen) হয়।" },
        { q: "P-type আর N-type সেমিকন্ডাক্টরে Majority Carrier কোনটি?", a: "P-type-এ Holes (Trivalent doping), আর N-type-এ Free Electrons (Pentavalent doping)।" },
        { q: "Practical Diode মডেল অনুযায়ী Forward Biased Silicon ডায়োডকে কী দিয়ে রিপ্লেস করা হয়?", a: "একটি 0.7V ব্যাটারি সোর্স দিয়ে।" }
      ]
    },

    eee_rectifier_filter: {
      diagram: {
        title: "Full-Wave Bridge Rectifier + Capacitor Filter",
        ascii:
`AC Input (~) ──→ [ 4-Diode Bridge ] ──→ Pulsating DC ──→ [ C Filter ] ──→ Smooth DC
  50 Hz             (2 diodes ON          100 Hz           Ripple V_r = I_dc / (f_r · C)
                     per half-cycle)`
      },
      examAnswers: [
        {
          q: "Compare Half-Wave, Center-Tapped Full-Wave, and Bridge Rectifiers.",
          marks: "5 marks",
          a: "A Half-Wave Rectifier uses 1 diode, conducts only during one half-cycle (V_dc = V_m/π, efficiency 40.6%, PIV = V_m, output frequency = f). A Center-Tapped Full-Wave Rectifier uses 2 diodes and a center-tapped transformer (V_dc = 2V_m/π, efficiency 81.2%, PIV = 2V_m, output frequency = 2f). A Bridge Rectifier uses 4 diodes without needing a center-tapped transformer, achieves 81.2% efficiency, PIV = V_m, and drops 2 × 0.7V = 1.4V across two conducting diodes."
        },
        {
          q: "How does a Capacitor Filter reduce ripple in a rectifier output?",
          marks: "4 marks",
          a: "A shunt capacitor connected across the load charges rapidly to the peak voltage during the rising part of each pulse and discharges slowly through the load resistor when the input drops. This fills the valleys between pulses, raising average DC voltage and reducing ripple voltage (V_r ≈ I_dc / (f_r · C))."
        }
      ],
      recall: [
        { q: "50 Hz AC ইনপুট দিলে Full-Wave Bridge Rectifier-এর আউটপুট রিপল ফ্রিকোয়েন্সি কত?", a: "100 Hz (2 × f_in)।" },
        { q: "Bridge Rectifier-এ প্রতি হাফ-সাইকেলে কয়টি ডায়োড একসাথে চালু থাকে?", a: "২টি ডায়োড (তাই প্র্যাকটিক্যাল ভোল্টেজ ড্রপ 2 × 0.7V = 1.4V)।" },
        { q: "Center-Tapped আর Bridge Rectifier-এর PIV কত?", a: "Center-Tapped-এ 2V_m, আর Bridge-এ মাত্র V_m।" },
        { q: "ক্যাপাসিটর ফিল্টারের মান (C) বাড়ালে Ripple ভোল্টেজ বাড়ে না কমে?", a: "কমে (V_r ∝ 1/C)।" }
      ]
    },

    eee_clipper_clamper: {
      diagram: {
        title: "Clipper (কাটে) বনাম Clamper (শিফট করে)",
        ascii:
`Clipper (Shape CUT):
  Input (+10V to -10V) ──→ [Diode + R] ──→ Output (+0.7V to -10V)

Clamper (DC SHIFTED, Vpp same!):
  Input (+10V to -10V) ──→ [C + Diode] ──→ Output (0V to -20V)`
      },
      examAnswers: [
        {
          q: "Differentiate between a Clipper and a Clamper circuit.",
          marks: "4 marks",
          a: "A Clipper (limiter) removes or cuts off a portion of an AC waveform above or below a reference voltage level using a diode and resistor, changing the waveform shape. A Clamper (DC restorer) shifts the entire waveform vertically up or down to a new DC level using a capacitor, diode, and resistor, without changing its peak-to-peak amplitude or shape."
        },
        {
          q: "Explain the quick analysis steps for a Clamper circuit.",
          marks: "5 marks",
          a: "1) Identify the half-cycle that forward-biases the diode. 2) Calculate the voltage stored across the capacitor (V_C) during that half-cycle using KVL. 3) Keep V_C constant during the reverse-biased half-cycle (assuming RC >> T) and find the shifted output voltage using KVL. 4) Verify that the output peak-to-peak swing equals the input peak-to-peak swing."
        }
      ],
      recall: [
        { q: "Clamper সার্কিটে কোন কম্পোনেন্টটি অবশ্যই থাকতে হবে যা Clipper-এ থাকে না?", a: "Capacitor (DC লেভেল ধরে রাখার জন্য)।" },
        { q: "Clamper সার্কিট কি ওয়েভের Peak-to-Peak ভ্যালু বদলায়?", a: "না, V_pp সবসময় ইনপুটের সমান থাকে!" },
        { q: "ডায়োড নিচের দিকে মুখ করে থাকলে (anode up, cathode down) Clamper কোন দিকে শিফট করে?", a: "Negative Clamper (নিচের দিকে শিফট করে)।" },
        { q: "Clamper-এ সময়ের ধ্রুবক (τ = RC) কেন ইনপুট পিরিয়ড T-এর চেয়ে অনেক বড় ধরা হয়?", a: "যাতে রিভার্স হাফ-সাইকেলে ক্যাপাসিটর ডিসচার্জ না হয়ে ভোল্টেজ ধরে রাখতে পারে।" }
      ]
    },

    eee_zener: {
      diagram: {
        title: "Zener Diode Voltage Regulator সার্কিট",
        ascii:
`       R_s (Series)
V_in ───[▓▓▓]───┬───────┬─── V_out = V_Z (Constant!)
                │       │
               (Z)    [R_L]   I_s = I_Z + I_L
                │       │     P_Z = V_Z × I_Z
GND  ───────────┴───────┴───`
      },
      examAnswers: [
        {
          q: "How does a Zener Diode work as a Voltage Regulator?",
          marks: "5 marks",
          a: "A Zener diode is designed to operate safely in the reverse breakdown region where its terminal voltage stays nearly constant at V_Z despite changes in current. Connected in parallel with the load R_L through a series resistor R_s, if input voltage rises or load current drops, the Zener absorbs the extra current (I_Z increases) so V_out remains fixed at V_Z. To stay in regulation, the open-circuit Thévenin voltage V_th = V_in·R_L/(R_s+R_L) must be ≥ V_Z."
        },
        {
          q: "Differentiate between Zener Breakdown and Avalanche Breakdown.",
          marks: "3 marks",
          a: "Zener breakdown occurs in heavily doped junctions at low reverse voltages (< 5V) due to strong electric field pulling electrons out of covalent bonds. Avalanche breakdown occurs in lightly doped junctions at higher voltages (> 6V) due to collision ionization by high-speed carriers."
        }
      ],
      recall: [
        { q: "Voltage Regulator হিসেবে Zener ডায়োডকে কোন বায়াসে লাগানো হয়?", a: "Reverse Bias-এ।" },
        { q: "অঙ্কে Zener ON নাকি OFF কীভাবে চেক করবে?", a: "Zener খুলে দিয়ে V_th = V_in × R_L / (R_s + R_L) বের করো; V_th ≥ V_Z হলে ON, নইলে OFF।" },
        { q: "সর্বোচ্চ Zener কারেন্ট I_ZM কীভাবে বের করে?", a: "I_ZM = P_ZM / V_Z।" },
        { q: "লোড রেজিস্ট্যান্স R_L খোলা থাকলে (I_L = 0) Zener কারেন্ট কত হয়?", a: "সব কারেন্ট Zener দিয়ে যায়, অর্থাৎ I_Z = I_s = (V_in - V_Z) / R_s (সর্বোচ্চ পাওয়ার স্ট্রেস)।" }
      ]
    },

    eee_bjt_dc: {
      diagram: {
        title: "BJT Voltage Divider Bias ও Operating Regions",
        ascii:
`           +V_CC
          ┌──┴──┐
         [R1]  [Rc]
          ├──┤  ├── V_C      Active Region: BE Forward, CB Reverse (Amplifier)
         [R2]  BJT (Q)       Cutoff:        Both Reverse (OFF Switch)
          │   [Re]           Saturation:    Both Forward (ON Switch)
          └──┬──┘
            GND`
      },
      examAnswers: [
        {
          q: "Explain the three operating regions of a BJT.",
          marks: "4 marks",
          a: "1) Active Region: Base-Emitter junction is forward-biased and Collector-Base is reverse-biased; used for linear amplification (I_C = β·I_B). 2) Cutoff Region: both junctions are reverse-biased; I_C ≈ 0, acts as an open (OFF) switch. 3) Saturation Region: both junctions are forward-biased; V_CE ≈ 0.2V, acts as a closed (ON) switch."
        },
        {
          q: "Why is Voltage Divider Bias the most stable BJT biasing method?",
          marks: "5 marks",
          a: "In Voltage Divider Bias, resistors R1 and R2 establish a stable base voltage V_B, and emitter resistor R_E provides negative feedback. When β R_E ≥ 10 R2, the Q-point (I_CQ, V_CEQ) becomes nearly independent of β variations caused by temperature changes or transistor replacement."
        }
      ],
      recall: [
        { q: "BJT-এর মূল কারেন্ট সমীকরণ দুটি কী কী?", a: "I_E = I_B + I_C এবং Active region-এ I_C = β × I_B।" },
        { q: "Voltage Divider Bias-এ Approximate Method ব্যবহারের শর্ত কী?", a: "β × R_E ≥ 10 × R2।" },
        { q: "Amplifier হিসেবে কাজ করতে BJT-কে কোন রিজিয়নে বায়াস করতে হয়?", a: "Active Region-এ (সাধারণত DC Load Line-এর মাঝামাঝি Q-point)।" },
        { q: "NPN ট্রানজিস্টর Active region-এ থাকলে V_BE কত ধরা হয়?", a: "প্রায় 0.7V (Silicon)।" }
      ]
    },

    eee_bjt_ac: {
      diagram: {
        title: "BJT Small-Signal r_e Model (Common Emitter)",
        ascii:
`v_in ──┬──[β·r_e]──┬── GND       r_e = 26mV / I_E
       │           │
     [R_B]     (β·i_b) ──┬──[R_C]── v_out
                         │
                        GND       A_v = -R_C / r_e  (180° phase shift)`
      },
      examAnswers: [
        {
          q: "Write the steps for AC small-signal analysis of a BJT amplifier using the r_e model.",
          marks: "5 marks",
          a: "1) Perform DC analysis first to find emitter current I_E, then calculate dynamic emitter resistance r_e = 26 mV / I_E. 2) Convert to the AC equivalent circuit by shorting all coupling/bypass capacitors and setting DC voltage sources (V_CC) to ground. 3) Replace the BJT with its r_e model (input β·r_e, output current source β·i_b). 4) Compute Z_i, Z_o, and voltage gain A_v."
        },
        {
          q: "What is the role of Coupling and Bypass Capacitors in a BJT amplifier?",
          marks: "4 marks",
          a: "Coupling capacitors block DC (preserving the DC Q-point) while passing AC signals between stages. A Bypass capacitor across R_E shorts R_E to ground for AC signals, dramatically increasing voltage gain from -R_C/(r_e+R_E) to -R_C/r_e."
        }
      ],
      recall: [
        { q: "r_e বের করার ফর্মুলা কী?", a: "r_e = 26 mV / I_E (I_E হলো DC emitter current)।" },
        { q: "Common Emitter অ্যামপ্লিফায়ারের গেইনে মাইনাস (-) চিহ্ন কেন থাকে?", a: "ইনপুট আর আউটপুটের মধ্যে 180° ফেজ শিফট বোঝাতে।" },
        { q: "AC অ্যানালাইসিসে DC সোর্স V_CC এবং ক্যাপাসিটরকে কী ধরা হয়?", a: "V_CC-কে Ground (short) এবং ক্যাপাসিটরকে Short Circuit ধরা হয়।" },
        { q: "R_E-এর প্যারালালে Bypass Capacitor খুলে ফেললে গেইন বাড়ে না কমে?", a: "কমে যায় (তবে গেইন স্ট্যাবিলিটি ও ইনপুট ইম্পিড্যান্স বাড়ে)।" }
      ]
    },

    eee_fet: {
      diagram: {
        title: "BJT বনাম FET (Voltage-Controlled Device)",
        ascii:
`BJT: I_B (Current) ──controls──→ I_C      [Low Z_in, Bipolar]
FET: V_GS (Voltage)──controls──→ I_D      [Very High Z_in, Unipolar]

JFET Shockley Eq:  I_D = I_DSS × (1 - V_GS / V_P)²`
      },
      examAnswers: [
        {
          q: "Differentiate between BJT and FET.",
          marks: "5 marks",
          a: "A BJT is a current-controlled bipolar device (uses both electrons and holes) with lower input impedance and higher voltage gain. A FET (JFET/MOSFET) is a voltage-controlled unipolar device (majority carriers only) with extremely high input impedance (I_G ≈ 0), lower noise, better thermal stability, and smaller chip area (ideal for VLSI/CMOS)."
        },
        {
          q: "State Shockley's Equation for JFET and explain its parameters.",
          marks: "4 marks",
          a: "Shockley's Equation is I_D = I_DSS (1 - V_GS / V_P)^2, where I_D is drain current, I_DSS is maximum drain current when V_GS = 0, V_GS is gate-to-source voltage, and V_P is pinch-off voltage (where I_D drops to zero). Because of the squared term, a JFET has a non-linear transfer curve."
        }
      ],
      recall: [
        { q: "FET-এর Gate কারেন্ট I_G প্রায় শূন্য কেন হয়?", a: "JFET-এ Gate reverse-biased থাকে আর MOSFET-এ SiO2 ইনসুলেটিং লেয়ার থাকে।" },
        { q: "V_GS = 0 হলে JFET-এর Drain Current কত?", a: "I_D = I_DSS (সর্বোচ্চ কারেন্ট)।" },
        { q: "V_GS = V_P হলে JFET-এর Drain Current কত?", a: "I_D = 0 (Pinch-off / Cutoff)।" },
        { q: "Enhancement MOSFET চালু হতে V_GS-কে কোন ভোল্টেজের চেয়ে বড় হতে হয়?", a: "Threshold Voltage (V_TH বা V_GS(th))।" }
      ]
    },

    eee_opamp: {
      diagram: {
        title: "Ideal Op-Amp Golden Rules ও মূল গেইন ফর্মুলা",
        ascii:
`Golden Rules (Negative Feedback):
  1) I+ = I- = 0  (Infinite input impedance)
  2) V+ = V-      (Virtual Short)

Inverting Amp:      A_v = -R_f / R_1
Non-Inverting Amp:  A_v = 1 + (R_f / R_1)
Voltage Follower:   A_v = 1`
      },
      examAnswers: [
        {
          q: "State the ideal characteristics and two Golden Rules of an Op-Amp.",
          marks: "4 marks",
          a: "An ideal Op-Amp has infinite open-loop gain, infinite input impedance, zero output impedance, infinite bandwidth, and infinite CMRR. With negative feedback, the two Golden Rules apply: 1) Zero current enters either input terminal (I+ = I- = 0). 2) The two input terminals stay at the same voltage (V+ = V-, called Virtual Short)."
        },
        {
          q: "Derive the voltage gain of an Inverting Op-Amp amplifier.",
          marks: "5 marks",
          a: "In an Inverting Amplifier, the non-inverting (+) terminal is grounded, so by Virtual Ground V- = V+ = 0V. Since no current enters the inverting (-) input, KCL at the inverting node gives (V_in - 0)/R_1 + (V_out - 0)/R_f = 0. Rearranging yields V_out / V_in = -R_f / R_1, where the negative sign indicates a 180° phase inversion."
        }
      ],
      recall: [
        { q: "Virtual Ground কনসেপ্ট কখন প্রযোজ্য হয়?", a: "Negative Feedback থাকলে এবং non-inverting (+) টার্মিনাল গ্রাউন্ড করা থাকলে (V- = 0V)।" },
        { q: "Non-Inverting Amplifier-এর গেইন কি কখনো ১-এর কম হতে পারে?", a: "না, কারণ A_v = 1 + R_f / R_1 ≥ 1।" },
        { q: "Voltage Follower (Buffer)-এর কাজ কী?", a: "ভোল্টেজ গেইন ১ রেখে হাই-ইম্পিড্যান্স সোর্স আর লো-ইম্পিড্যান্স লোডের মাঝে আইসোলেশন দেওয়া।" },
        { q: "Op-Amp-এ Summing Amplifier কীভাবে কাজ করে?", a: "একাধিক ইনপুট রেজিস্টর দিয়ে inverting node-এ যোগ করে ওয়েটেড সাম আউটপুট দেয়।" }
      ]
    },

    eeelab_mid: {
      diagram: {
        title: "Breadboard ইন্টারনাল সংযোগ ও Diode Polarity",
        ascii:
`Power Rails (Top/Bottom):  [+ • • • • • • • • •]  Connected HORIZONTALLY
Main Terminal Strips:      [a b c d e]  [f g h i j]  Each 5-hole column connected VERTICALLY
                                      ▲ Center gap (for ICs)
Diode:   Anode (+) ──▶|── Cathode (-) [Silver band = Cathode]`
      },
      examAnswers: [
        {
          q: "How do you identify the Cathode of a physical diode and measure current safely?",
          marks: "3 marks",
          a: "The Cathode (-) terminal is marked by a silver/colored band near one end of the diode body. To measure current with a multimeter, always connect the ammeter in series with the circuit (never in parallel across a voltage source) and always include a current-limiting resistor in series with a diode/LED."
        },
        {
          q: "How do you read Peak Voltage and Frequency from an Oscilloscope?",
          marks: "4 marks",
          a: "Multiply the vertical divisions from center to peak by the VOLTS/DIV knob setting to get V_peak (or total peak-to-peak divisions × VOLTS/DIV for V_pp). Multiply the horizontal divisions of one full cycle by TIME/DIV to get period T, then compute frequency f = 1 / T."
        }
      ],
      recall: [
        { q: "ডায়োডের গায়ের সিলভার রিং কোন টার্মিনাল নির্দেশ করে?", a: "Cathode (নেগেটিভ প্রান্ত)।" },
        { q: "Multimeter দিয়ে Voltage আর Current মাপার সংযোগ কেমন হয়?", a: "Voltage প্যারালালে, আর Current সবসময় সিরিজে।" },
        { q: "Breadboard-এর মাঝের ৫-হোলের সারিগুলো কোনদিকে শর্ট করা থাকে?", a: "লম্বালম্বিভাবে (vertically), মাঝের গ্যাপের এপার-ওপার আলাদা থাকে।" },
        { q: "Oscilloscope-এ ১টি পূর্ণ সাইকেল ৪ ঘর আর TIME/DIV = 5 ms হলে ফ্রিকোয়েন্সি কত?", a: "T = 4 × 5 ms = 20 ms = 0.02 s, তাই f = 1/0.02 = 50 Hz।" }
      ]
    },

    eeelab_final: {
      diagram: {
        title: "IC 741 Op-Amp 8-Pin ডায়াগ্রাম (Notch উপরে)",
        ascii:
`          ┌───U───┐
Offset 1 ─┤1     8├─ NC
Inv(-) 2 ─┤2 741 7├─ +Vcc (+12V)
Non(+) 3 ─┤3     6├─ Output (V_out)
-Vee   4 ─┤4     5├─ Offset 2
          └───────┘`
      },
      examAnswers: [
        {
          q: "List the key pins of the IC 741 Op-Amp needed for lab circuits.",
          marks: "4 marks",
          a: "Pin 2 = Inverting Input (-), Pin 3 = Non-Inverting Input (+), Pin 4 = Negative Supply (-V_EE, e.g., -12V), Pin 6 = Output (V_out), Pin 7 = Positive Supply (+V_CC, e.g., +12V). Pins 1, 5 are offset null and Pin 8 is No Connection."
        },
        {
          q: "What causes Output Clipping in an IC 741 Op-Amp lab experiment?",
          marks: "3 marks",
          a: "An Op-Amp output cannot exceed its DC supply rails (+V_CC and -V_EE, typically ±1V to ±2V less due to saturation). If input × gain tries to exceed the supply rail, the top and bottom peaks of the output sine wave get flattened (clipped)."
        }
      ],
      recall: [
        { q: "IC 741-এ Output পিন কোনটি?", a: "Pin 6।" },
        { q: "IC 741-এ +Vcc এবং -Vee কোন কোন পিনে দিতে হয়?", a: "+Vcc পিন ৭-এ এবং -Vee পিন ৪-এ।" },
        { q: "IC 741-এর Pin 2 ও Pin 3 কোন ইনপুট?", a: "Pin 2 হলো Inverting (-) এবং Pin 3 হলো Non-Inverting (+)।" },
        { q: "কমন BJT (যেমন 2N2222 বা BC547) ল্যাবে লাগানোর আগে পিনআউট কীভাবে নিশ্চিত করবে?", a: "ডেটাশিট দেখে অথবা মাল্টিমিটারের Diode Test মোডে Base-Emitter/Base-Collector জাংশন চেক করে।" }
      ]
    },

    // ======================== 35–42: STATISTICS (MAT-3151) ========================
    stat_central: {
      diagram: {
        title: "AM ≥ GM ≥ HM সম্পর্ক ও Empirical Relation",
        ascii:
`For positive data:     AM  ≥  GM  ≥  HM   (Equal only if all values are identical)

Moderately Skewed:     Mode ≈ 3·Median - 2·Mean`
      },
      examAnswers: [
        {
          q: "When should you prefer Median over Mean as a measure of central tendency?",
          marks: "4 marks",
          a: "The Mean uses every observation and is best for symmetric numerical data, but it is heavily pulled by extreme outliers. The Median is the middle positional value and is resistant to outliers, making it much better for skewed distributions (like income or house prices) and open-ended frequency classes."
        },
        {
          q: "State the relationship between AM, GM, and HM, and where GM/HM are used.",
          marks: "4 marks",
          a: "For any set of positive numbers, AM ≥ GM ≥ HM (equality holds only when all values are equal). Geometric Mean (GM) is used for averaging growth rates, percentages, and ratios, while Harmonic Mean (HM) is used for averaging rates like speed over equal distances."
        }
      ],
      recall: [
        { q: "ডেটায় বড় Outlier থাকলে Mean না Median বেশি নির্ভরযোগ্য?", a: "Median (কারণ Outlier Mean-কে টেনে নষ্ট করে দেয়)।" },
        { q: "গড় গতিবেগ (সমান দূরত্বের জন্য) বের করতে কোন গড় ব্যবহার হয়?", a: "Harmonic Mean (HM = 2ab / (a+b))।" },
        { q: "ডেটায় কোনো মান 0 হলে GM এবং HM কী হয়?", a: "GM = 0 হয়ে যায়, আর HM অসম্ভব (undefined) (undefined) হয়ে যায়।" },
        { q: "Mean = 50 এবং Median = 52 হলে Empirical ফর্মুলায় Mode কত?", a: "Mode = 3(52) - 2(50) = 156 - 100 = 56।" }
      ]
    },

    stat_dispersion: {
      diagram: {
        title: "Absolute বনাম Relative Dispersion (CV)",
        ascii:
`Variance (s²) = Σ(x - x̄)² / (n - 1)   [Sample]  |  / N  [Population]
Std Dev  (s)  = √(s²)
CV (%)        = (s / x̄) × 100%         ──→ Lower CV = More Consistent!`
      },
      examAnswers: [
        {
          q: "Why do we divide by (n - 1) instead of n in Sample Variance?",
          marks: "3 marks",
          a: "Dividing by (n - 1) (Bessel's correction, representing degrees of freedom) corrects the tendency of a sample to underestimate the true population variance, making the sample variance s² an unbiased estimator of σ²."
        },
        {
          q: "What is Coefficient of Variation (CV) and why is it useful?",
          marks: "4 marks",
          a: "Coefficient of Variation is a unit-free relative measure of dispersion defined as CV = (σ / μ) × 100%. Because it has no units, it allows fair comparison of variability between datasets with different units or very different means (e.g., comparing consistency of two batsmen or two courses); a lower CV indicates higher consistency."
        }
      ],
      recall: [
        { q: "দুইজন ব্যাটারের মধ্যে কার CV কম হলে সে বেশি ধারাবাহিক (consistent)?", a: "যার CV কম, সে বেশি ধারাবাহিক।" },
        { q: "সব ডেটার সাথে +10 যোগ করলে Standard Deviation কি বদলাবে?", a: "না, যোগ-বিয়োগে (origin change) SD বদলায় না; তবে গুণ-ভাগে (scale change) বদলায়।" },
        { q: "Variance আর Standard Deviation-এর এককের পার্থক্য কী?", a: "Variance-এর একক বর্গ (যেমন cm²), আর SD-এর একক মূল ডেটার সমান (cm)।" },
        { q: "Interquartile Range (IQR) ফর্মুলা কী?", a: "IQR = Q3 - Q1 (মধ্যম ৫০% ডেটার বিস্তৃতি)।" }
      ]
    },

    stat_moments_skew: {
      diagram: {
        title: "Skewness (লেজের দিক) ও Kurtosis (চূড়ার তীক্ষ্ণতা)",
        ascii:
`Right-Skewed (+): Mean > Median > Mode   [Long right tail]
Symmetric   (0):  Mean = Median = Mode   [Bell curve]
Left-Skewed (-):  Mean < Median < Mode   [Long left tail]

Kurtosis (β2 = μ4 / μ2²):  >3 Leptokurtic | =3 Mesokurtic | <3 Platykurtic`
      },
      examAnswers: [
        {
          q: "Explain Skewness and its three types.",
          marks: "4 marks",
          a: "Skewness measures the asymmetry of a distribution around its mean. 1) Symmetric (Skewness = 0): both tails are mirror images (Mean = Median = Mode). 2) Positively/Right-Skewed (> 0): long tail stretches to the right (Mean > Median > Mode). 3) Negatively/Left-Skewed (< 0): long tail stretches to the left (Mean < Median < Mode)."
        },
        {
          q: "What is Kurtosis? Define Mesokurtic, Leptokurtic, and Platykurtic.",
          marks: "4 marks",
          a: "Kurtosis (β2 = μ4 / μ2²) measures the tailedness and peakedness of a distribution relative to a Normal curve. Mesokurtic (β2 = 3, excess = 0) matches the normal distribution; Leptokurtic (β2 > 3) has a sharper peak and heavier tails; Platykurtic (β2 < 3) has a flatter peak and lighter tails."
        }
      ],
      recall: [
        { q: "প্রথম কেন্দ্রীয় মোমেন্ট (μ1)-এর মান সবসময় কত হয়?", a: "সবসময় 0।" },
        { q: "দ্বিতীয় কেন্দ্রীয় মোমেন্ট (μ2) আসলে কী?", a: "Variance (σ²)।" },
        { q: "Mean > Median > Mode হলে ডিস্ট্রিবিউশনটি কোন দিকে Skewed?", a: "Positively / Right-Skewed।" },
        { q: "Normal Distribution-এর β2 (Kurtosis) মান কত?", a: "β2 = 3 (Excess Kurtosis = β2 - 3 = 0)।" }
      ]
    },

    stat_corr_reg: {
      diagram: {
        title: "Correlation (r) রেঞ্জ ও Linear Regression",
        ascii:
`  -1.0 ◄─────────── 0 ───────────► +1.0
Perfect Neg     No Linear       Perfect Pos

Regression Line:  ŷ = a + b·x      where  b = Cov(X,Y) / Var(X),  a = ȳ - b·x̄
Coefficient of Determination:  R² = r²`
      },
      examAnswers: [
        {
          q: "Differentiate between Correlation and Regression.",
          marks: "5 marks",
          a: "Correlation (r, between -1 and +1) measures the strength and direction of the linear relationship between two variables symmetrically (r_xy = r_yx) without distinguishing cause and effect. Regression fits a predictive equation (ŷ = a + b·x) to estimate a dependent variable Y from an independent variable X, so it is directional (Y on X differs from X on Y)."
        },
        {
          q: "State two key properties of regression coefficients b_yx and b_xy.",
          marks: "3 marks",
          a: "1) The correlation coefficient is the geometric mean of the two regression coefficients: r = ±√(b_yx · b_xy), carrying the same sign as both slopes. 2) Both regression lines always intersect at the mean point (x̄, ȳ)."
        }
      ],
      recall: [
        { q: "Correlation (r)-এর মান কি 1.25 হতে পারে?", a: "কখনোই না; সবসময় -1 ≤ r ≤ +1।" },
        { q: "r = 0.8 হলে R² কত এবং এর মানে কী?", a: "R² = 0.64, অর্থাৎ Y-এর ৬৪% পরিবর্তন X দিয়ে ব্যাখ্যা করা যায়।" },
        { q: "Correlation বেশি মানেই কি Causation (কারণ-ফল)?", a: "না! দুটি ভেরিয়েবল একসাথে বাড়লেও একটা আরেকটার কারণ নাও হতে পারে।" },
        { q: "Y on X এবং X on Y রিগ্রেশন লাইন দুটি কোন বিন্দুতে ছেদ করে?", a: "গড় বিন্দু (x̄, ȳ)-তে।" }
      ]
    },

    stat_prob_bayes: {
      diagram: {
        title: "Conditional Probability ও Bayes' Theorem",
        ascii:
`P(A | B) = P(A ∩ B) / P(B)

                   P(B | A) · P(A)
Bayes:  P(A | B) = ─────────────────────────────────────────
                   P(B | A)·P(A) + P(B | A')·P(A')`
      },
      examAnswers: [
        {
          q: "Differentiate between Mutually Exclusive and Independent events.",
          marks: "4 marks",
          a: "Two events are Mutually Exclusive if they cannot occur at the same time, meaning P(A ∩ B) = 0. Two events are Independent if the occurrence of one does not affect the probability of the other, meaning P(A ∩ B) = P(A)·P(B). Note that two non-zero probability mutually exclusive events are never independent."
        },
        {
          q: "State Bayes' Theorem and explain when it is used.",
          marks: "5 marks",
          a: "Bayes' Theorem computes the posterior probability P(A_i | B) of a cause A_i given observed evidence B: P(A_i | B) = [P(B | A_i) · P(A_i)] / Σ[P(B | A_j) · P(A_j)]. It is used whenever we need to reverse conditional probabilities, such as medical test accuracy, spam filtering, or identifying which factory machine produced a defective item."
        }
      ],
      recall: [
        { q: "P(A | B) আর P(B | A) কি সমান?", a: "সাধারণত না; উল্টোটা বের করতে Bayes' Theorem লাগে।" },
        { q: "A ও B স্বাধীন (Independent) হলে P(A | B) কত?", a: "P(A)।" },
        { q: "Total Probability Theorem-এর কাজ কী?", a: "বিভিন্ন পার্টিশনের মাধ্যমে ডিনোমিনেটর P(B) বের করা।" },
        { q: "দুটি ঘটনা Mutually Exclusive হলে P(A ∪ B) কত?", a: "P(A) + P(B) (কারণ P(A ∩ B) = 0)।" }
      ]
    },

    stat_dist: {
      diagram: {
        title: "Discrete বনাম Continuous ডিস্ট্রিবিউশন বাছাই",
        ascii:
`Fixed n trials, prob p  ──→  Binomial(n, p)      Mean = np,   Var = np(1-p)
Count per time/area (λ) ──→  Poisson(λ)          Mean = λ,    Var = λ
Wait time between events──→  Exponential(λ)      Mean = 1/λ,  Var = 1/λ²`
      },
      examAnswers: [
        {
          q: "Compare Binomial and Poisson distributions with conditions.",
          marks: "5 marks",
          a: "The Binomial distribution models the number of successes in a fixed number n of independent trials, each with constant success probability p (Mean = np, Variance = npq). The Poisson distribution models the count of rare events occurring in a fixed time or space interval at average rate λ (Mean = λ, Variance = λ). When n is large and p is very small, Binomial is well approximated by Poisson with λ = np."
        },
        {
          q: "What is the Memoryless Property of the Exponential distribution?",
          marks: "3 marks",
          a: "The Exponential distribution models waiting time between Poisson events and satisfies P(T > s + t | T > s) = P(T > t). This means the remaining waiting time does not depend on how long you have already waited."
        }
      ],
      recall: [
        { q: "কোন ডিস্ট্রিবিউশনে Mean এবং Variance সমান হয়?", a: "Poisson Distribution (Mean = Variance = λ)।" },
        { q: "প্রতি ঘণ্টায় গড়ে ৩টি ইমেইল আসে — পরের ১ ঘণ্টায় ৫টি আসার সম্ভাবনা কোন ডিস্ট্রিবিউশন?", a: "Poisson Distribution (λ = 3)।" },
        { q: "একটা কয়েন ১০ বার টস করে ৬ বার Head পাওয়ার সম্ভাবনা কোন ডিস্ট্রিবিউশন?", a: "Binomial Distribution (n = 10, p = 0.5)।" },
        { q: "Exponential ডিস্ট্রিবিউশনে λ = 2 হলে গড় অপেক্ষার সময় কত?", a: "Mean = 1 / λ = 0.5 একক সময়।" }
      ]
    },

    stat_normal_hyp: {
      diagram: {
        title: "Hypothesis Testing Decision Matrix (Type I vs Type II)",
        ascii:
`                  │  H0 is TRUE        │  H0 is FALSE
──────────────────┼────────────────────┼───────────────────
Reject H0         │ Type I Error (α)   │ Correct (Power)
Fail to Reject H0 │ Correct (1 - α)    │ Type II Error (β)

Decision Rule:  p-value < α  ──→  Reject H0`
      },
      examAnswers: [
        {
          q: "What is the Empirical Rule (68-95-99.7) and Z-score in Normal Distribution?",
          marks: "4 marks",
          a: "In a Normal distribution, approximately 68% of data lies within ±1σ, 95% within ±2σ, and 99.7% within ±3σ of the mean μ. The Z-score, Z = (X - μ) / σ, standardizes any normal value into the Standard Normal Distribution N(0, 1) so probabilities can be read from the Z-table."
        },
        {
          q: "Explain Null Hypothesis (H0), p-value, Type I, and Type II errors.",
          marks: "5 marks",
          a: "H0 (Null Hypothesis) represents the default status quo or 'no effect' claim, while H1 (Alternative) represents the research claim. The p-value is the probability of observing results at least as extreme as the sample assuming H0 is true; if p < α (typically 0.05), we reject H0. Type I Error (α) is rejecting a true H0 (false positive), while Type II Error (β) is failing to reject a false H0 (false negative)."
        }
      ],
      recall: [
        { q: "p-value = 0.02 এবং α = 0.05 হলে সিদ্ধান্ত কী হবে?", a: "p < α, তাই Null Hypothesis (H0) Reject করবো।" },
        { q: "সত্য H0-কে ভুল করে Reject করা কোন ধরনের Error?", a: "Type I Error (সম্ভাবনা = α)।" },
        { q: "Z-test আর t-test কখন আলাদা করে ব্যবহার হয়?", a: "Population σ জানা থাকলে (বা n ≥ 30) Z-test; σ অজানা এবং n < 30 হলে t-test।" },
        { q: "Standard Normal Distribution-এর Mean ও SD কত?", a: "Mean = 0 এবং Standard Deviation = 1।" }
      ]
    },

    stat_markov: {
      diagram: {
        title: "Markov Chain Transition Matrix ও Steady-State",
        ascii:
`P(X_{n+1} = j | X_n = i, X_{n-1}...) = P(X_{n+1} = j | X_n = i)  [Markov Property]

Each row of Transition Matrix P sums to 1.0!
n-step transition:  P^(n) = P^n
Steady-State π:     π · P = π   AND   Σ π_i = 1`
      },
      examAnswers: [
        {
          q: "Define the Markov Property and a Stochastic Transition Matrix.",
          marks: "4 marks",
          a: "The Markov Property states that the probability of transitioning to the next state depends only on the current state and not on the sequence of past states (memorylessness). A Transition Matrix P organizes all one-step transition probabilities P_ij, where every entry is non-negative (P_ij ≥ 0) and every row sums to exactly 1."
        },
        {
          q: "How do you compute the Steady-State distribution of a Markov Chain?",
          marks: "5 marks",
          a: "The steady-state (stationary) probability vector π = [π1, π2, ...] represents the long-run proportion of time spent in each state. It is found by solving the linear system π·P = π together with the normalization constraint π1 + π2 + ... + πk = 1."
        }
      ],
      recall: [
        { q: "Transition Matrix-এর প্রতিটি সারি (row)-এর যোগফল কত হতে হবে?", a: "ঠিক 1 (কলামের যোগফল 1 হওয়া জরুরি নয়)।" },
        { q: "২ ধাপ পরের ট্রানজিশন প্রবাবিলিটি কীভাবে বের করে?", a: "P² = P × P (ম্যাট্রিক্স গুণ করে)।" },
        { q: "Absorbing State কাকে বলে?", a: "যে স্টেটে একবার ঢুকলে আর বের হওয়া যায় না (P_ii = 1)।" },
        { q: "Steady-State বের করার ২টি সমীকরণ কী কী?", a: "πP = π এবং Σπ_i = 1।" }
      ]
    },

    // ======================== 43–45: DBMS (CSE-3113 & CSE-3114) ========================
    dbms_mid_core: {
      diagram: {
        title: "Keys Hierarchy ও Relational Algebra পাইপলাইন",
        ascii:
`Super Key ⊃ Candidate Key ──(chosen)──→ Primary Key (Unique + NOT NULL)
                                              ▲
                                        Foreign Key (Referential Integrity)

Relational Algebra:  π_{name} ( σ_{cgpa > 3.5} (Student) )
                     ▲ Project cols    ▲ Select rows`
      },
      examAnswers: [
        {
          q: "Differentiate between Super Key, Candidate Key, Primary Key, and Foreign Key.",
          marks: "5 marks",
          a: "A Super Key is any set of attributes that uniquely identifies a tuple. A Candidate Key is a minimal Super Key with no redundant attributes. A Primary Key is the single Candidate Key chosen by the designer to uniquely identify rows (cannot be NULL). A Foreign Key is an attribute in one table referencing the Primary Key of another table to enforce Referential Integrity."
        },
        {
          q: "Explain the basic Relational Algebra operations: σ, π, ⋈, and ×.",
          marks: "4 marks",
          a: "Selection (σ) filters rows matching a condition. Projection (π) extracts specific columns and removes duplicates. Cartesian Product (×) pairs every row of table R with every row of table S. Natural Join (⋈) combines rows from two tables where their common attributes have equal values."
        }
      ],
      recall: [
        { q: "Relational Algebra-এ রো ফিল্টার করতে কোন সিম্বল আর কলাম বাছাই করতে কোন সিম্বল লাগে?", a: "রো ফিল্টার করতে Selection (σ) এবং কলাম বাছাই করতে Projection (π)।" },
        { q: "Primary Key-তে কি NULL মান থাকতে পারে?", a: "না (Entity Integrity Constraint)।" },
        { q: "Candidate Key আর Super Key-এর মূল পার্থক্য কী?", a: "Candidate Key হলো minimal Super Key (অতিরিক্ত অপ্রয়োজনীয় অ্যাট্রিবিউট থাকে না)।" },
        { q: "Weak Entity কাকে বলে?", a: "যার নিজের কোনো পূর্ণ Primary Key নেই এবং অন্য Owner Entity-র ওপর নির্ভরশীল (ডাবল রেক্ট্যাঙ্গেল দিয়ে আঁকা হয়)।" }
      ]
    },

    dbms_final_core: {
      diagram: {
        title: "Normalization সিঁড়ি (1NF → BCNF) ও ACID প্রোপার্টি",
        ascii:
`1NF (Atomic values)
 ↓ remove Partial Dependency
2NF (No partial dep on composite key)
 ↓ remove Transitive Dependency
3NF (No non-key -> non-key dep)
 ↓ every determinant is a Super Key
BCNF (Strictest 3NF)

ACID: Atomicity | Consistency | Isolation | Durability`
      },
      examAnswers: [
        {
          q: "Explain 1NF, 2NF, 3NF, and BCNF with the anomaly each removes.",
          marks: "5 marks",
          a: "1NF requires atomic (single) values in every cell and no repeating groups. 2NF is in 1NF and removes Partial Dependencies (where a non-key attribute depends on only part of a composite primary key). 3NF is in 2NF and removes Transitive Dependencies (non-key → non-key). BCNF is a stronger form of 3NF requiring that for every non-trivial functional dependency X → Y, X must be a Super Key."
        },
        {
          q: "Explain the ACID properties of a database transaction.",
          marks: "4 marks",
          a: "Atomicity: a transaction executes all-or-nothing (rollback on failure). Consistency: a transaction moves the database from one valid state to another preserving all constraints. Isolation: concurrent transactions do not interfere with each other's intermediate states. Durability: once committed, changes permanently survive crashes via logs."
        }
      ],
      recall: [
        { q: "2NF কোন ধরনের ডিপেন্ডেন্সি দূর করে?", a: "Partial Dependency (Composite key-এর আংশিক ওপর নির্ভরতা)।" },
        { q: "3NF কোন ধরনের ডিপেন্ডেন্সি দূর করে?", a: "Transitive Dependency (Non-key → Non-key)।" },
        { q: "Strict 2PL (Two-Phase Locking)-এর দুইটি ধাপ কী কী?", a: "Growing Phase (শুধু লক নেয়) এবং Shrinking Phase (লক ছাড়ে, নতুন লক নেয় না)।" },
        { q: "পাওয়ার চলে গেলেও committed ডেটা নষ্ট না হওয়া ACID-এর কোন প্রোপার্টি?", a: "Durability।" }
      ]
    },

    dbms_lab_core: {
      diagram: {
        title: "SQL Query Execution Order (লেখার অর্ডার বনাম রান অর্ডার)",
        ascii:
`Write Order:  SELECT  -> FROM  -> JOIN -> WHERE -> GROUP BY -> HAVING -> ORDER BY
Run Order:    1.FROM/JOIN -> 2.WHERE -> 3.GROUP BY -> 4.HAVING -> 5.SELECT -> 6.ORDER BY`
      },
      examAnswers: [
        {
          q: "Differentiate between WHERE and HAVING clauses in SQL.",
          marks: "4 marks",
          a: "WHERE filters individual rows BEFORE grouping takes place and cannot use aggregate functions like COUNT() or AVG(). HAVING filters grouped results AFTER GROUP BY is executed and is specifically used with aggregate conditions (e.g., HAVING AVG(cgpa) > 3.5)."
        },
        {
          q: "Differentiate between DELETE, TRUNCATE, and DROP in SQL.",
          marks: "4 marks",
          a: "DELETE (DML) removes specific rows using a WHERE clause, logs each row deletion, and can be rolled back. TRUNCATE (DDL) quickly removes all rows from a table while keeping the table structure intact. DROP (DDL) permanently deletes both the data and the entire table schema from the database."
        }
      ],
      recall: [
        { q: "WHERE ছাড়া `DELETE FROM Student;` চালালে কী হবে?", a: "টেবিলের সব রো মুছে যাবে!" },
        { q: "SQL-এ `WHERE cgpa = NULL` কাজ করে না কেন?", a: "NULL কোনো ভ্যালু নয়; সঠিক সিনট্যাক্স হলো `WHERE cgpa IS NULL`।" },
        { q: "INNER JOIN আর LEFT JOIN-এর পার্থক্য কী?", a: "INNER JOIN শুধু ম্যাচ হওয়া রো দেয়; LEFT JOIN বাম টেবিলের সব রো রাখে (ম্যাচ না হলে ডানে NULL)।" },
        { q: "SQL View কী এবং কেন ব্যবহার হয়?", a: "View হলো একটি সেভড SELECT কুয়েরির ভার্চুয়াল টেবিল—জটিল কুয়েরি সহজ করতে ও সিকিউরিটি (নির্দিষ্ট কলাম দেখাতে) কাজে লাগে।" }
      ]
    }
  };

  if (Array.isArray(window.BLOG_STORIES)) {
    window.BLOG_STORIES.forEach(function (story) {
      var extra = PACK[story.id];
      if (!extra) return;
      if (extra.diagram) story.diagram = extra.diagram;
      if (extra.examAnswers) story.examAnswers = extra.examAnswers;
      if (extra.recall) story.recall = extra.recall;
    });
  }
  window.BLOG_EXAM_PACK = PACK;
})();
