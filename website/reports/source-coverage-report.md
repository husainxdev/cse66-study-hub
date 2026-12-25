# Failtush5 — Source Coverage Report (LU CSE-66, Semester 5)

Total non-HTML source files audited recursively: **95**  
Active Study Hub courses: **8** (CSE-3111, CSE-3121, EEE-2121, MAT-3151, CSE-3113, CSE-3112, EEE-2122, CSE-3114)  
Total Reading Notes topics covered: **224 / 224**

## 1. Course-by-Course Resource Coverage & Gaps

| Course | Teacher Slides / Modules | PYQ PDFs | Notes / Books | Status & Identified Gaps |
|---|---:|---:|---:|---|
| **CSE-3111 — Object-Oriented Programming** | 9 (`OOP-L1..L8.pdf`, `multiThreading 1 from Lisa Ma'am.pdf`) | 3 (Mid & Final) | 13 (Notes, Summaries, Tutorials) | **Strong coverage.** Folder-vs-PDF numbering mismatches detected in `OOP-L2..L8.pdf` (see Section 2). Several combined notes & PYQs are scanned image PDFs requiring visual/OCR inspection. |
| **CSE-3113 / 3114 — Database Management Systems** | 12 (`Module 1–4, 6 by AFR`, `VIEW AFR.pdf`, `SQL_Part_2.1–3.0.pdf`, `Lab_Assignment_01.pdf`) | 0 separate PYQ PDF | 2 (Nafis Mid/Final) + 2 TXT | **Strong teacher module coverage (searchable text).** Missing dedicated DBMS PYQ PDFs in folder. |
| **CSE-3121 — Computer Architecture & Design** | **0 teacher slide PDFs** | 2 (Mid & Final) | 1 (`computer architecture.txt`) | **Gap:** No teacher lecture slide PDFs present in `02 - CAD (CSE-3121)`. Notes are grounded in existing guides + PYQ archives; flagged transparently. |
| **EEE-2121 — Electronic Device & Circuit** | 0 slide PDFs (Boylestad textbook + Nafis/Mahfuz notes) | 2 (Mid & Final) | 8 (Notes, Boylestad Book, Failtush Notes) | **Good note & textbook coverage.** Most handwritten notes are scanned PDFs. |
| **MAT-3151 — Statistics & Probability** | 6 (`Chapters 1–4`, `Probability Distribution.pdf`, `Stochastic Process.pdf`) | 4 (Mid PYQ + Final Tutorials) | 9 (Nafis/Fahima Notes, Theory Guides) | **Strong coverage.** Note folder is named `04 - Statistics (GED-2192)` while hub code is `MAT-3151`. |
| **CSE-3112 — OOP Lab** | 0 PDFs (9 HTML lab guides) | 0 | 0 | Lab exercises covered via interactive `oop-lab-kit.js` + HTML guides. |
| **EEE-2122 — Circuit Lab** | 0 PDFs (8 HTML lab guides) | 0 | 0 | Lab experiments covered via interactive `eee-lab-kit.js` + HTML guides. |
| **GED-1261 — Sustainable Dev (Folder `05`)** | 8 PPTX (`Lecture_6..13.pptx`) | 2 | 5 PDFs | Present on disk, **not** one of the 8 active courses in Semester 5 Hub (untouched). |

## 2. Critical Folder vs. PDF Title Mismatches Found (OOP)

Direct text extraction from JIM Sir's PDFs revealed that several PDFs inside `01 - OOP (CSE-3111)` have different actual lecture titles than their parent folder names:

- `1. Mid/L-1 JVM & Basics/OOP-L1.pdf` (5 pp.) → **Match:** *Lecture 01: Introduction to Java* (History, 8 Features, JVM/JDK/JRE, HelloWorld). String Pool & Immutability appear in `L-1 Guide.html` and `OOP-L3.pdf`.
- `1. Mid/L-2 Class, Object & Heap/OOP-L2.pdf` (17 pp.) → **Mismatch:** Actual PDF title is *Lecture 02: Java Basics* (Syntax, Output, Comments, Variables, Data Types, Input).
- `1. Mid/L-3 Encapsulation & Constructors/OOP-L3.pdf` (10 pp.) → **Mismatch:** Actual PDF title is *Lecture 03: Arrays and Strings* (1D/2D Arrays, String vs StringBuffer vs StringBuilder).
- `1. Mid/L-4 Static & Final/OOP-L4.pdf` (10 pp.) → **Mismatch:** Actual PDF title is *Lecture 04: Pattern Printing (Java)*.
- `1. Mid/L-5 Inheritance & Polymorphism/OOP-L5.pdf` (18 pp.) → **Mismatch:** Actual PDF title is *Lecture 05: Classes and Objects* (Classes, Objects, Variable Types, Constructors).
- `1. Mid/L-6 Abstract & Interface/OOP-L6.pdf` (13 pp.) → **Mismatch:** Actual PDF title is *Lecture 06: Inheritance in Java* (Inheritance, `super`).
- `2. Final/L-7 Exceptions/OOP-L7.pdf` (9 pp.) → **Mismatch:** Actual PDF title is *Lecture 07: Polymorphism in Java* (Overloading vs Overriding).
- `2. Final/L-8 Generics, Collections & JDBC/OOP-L8.pdf` (1 p.) → **Mismatch:** Actual PDF title is *Encapsulation and Abstraction* (Access Modifiers, Getters & Setters).
- `2. Final/L-9 Multithreading/multiThreading 1 from Lisa Ma'am.pdf` (39 pp.) → **Match:** Multithreading in Java (Lisa Ma'am).

Original files were **not** renamed or moved so no existing links break; mismatches are documented here for accurate studying.

## 3. Exact Binary Duplicates (SHA-256)

- No exact binary duplicates detected across the 91+ non-HTML source files.
