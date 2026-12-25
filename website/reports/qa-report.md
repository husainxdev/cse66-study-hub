# Failtush5 — Reading Notes Rebuild QA Report

## 1. Verified Deliverables
- **Reusable 10-Section Reading Notes Dataset:** `website/assets/reading-notes-data.js` covering all **224** topics (1 deep hand-verified gold-standard OOP Lecture 01 + 223 source-mapped structured topics across all 8 subjects).
- **Programmatic Vector SVG Diagrams:** `website/assets/diagrams/*.svg` (6 verified diagrams) + offline bundle `website/assets/reading-notes-diagrams.js`.
- **Python Processing & Generation Pipeline:** `website/scripts/extract_and_map_sources.py`, `website/scripts/generate_diagrams.py`, `website/scripts/build_reading_notes.py`.
- **Redesigned Reading Notes UI:** `vTopic()` in `website/assets/study-hub.js` + clean Reading Notes typography & layout styles in `website/assets/study-hub.css`.

## 2. OOP Lecture 01 (`oop_1`) Fact & Technical Verification
- **Primary PDF Verified:** `OOP-L1.pdf` (JIM Sir, Pages 1–5) extracted page-by-page. Verified 1991 Oak → 1995 Java (James Gosling, Sun Microsystems), WORA, all 8 features, Universal Charger & Translator/Office analogies, JDK/JRE/JVM difference table, `HelloWorld.java` structure, Engagement Activities, and Homework questions.
- **Platform Independence Accuracy:** Explicitly distinguishes **Platform-Independent Bytecode (`.class`)** from **Platform-Specific JVM implementations** (Windows/Linux/macOS JVMs).
- **String Pool, Immutability & Reference Comparison:** Verified against `L-1 Guide.html` and `OOP-L3.pdf` String section. Included Stack/Heap/SCP SVG diagram, runnable `JavaBasicsAndStringPoolDemo.java`, line-by-line dry-run table, before/after state, exact output (`true`, `false`, `true`, `LU`, `LU CSE`), and WHY each step occurs.

## 3. UI & Accessibility Checklist
- Notes render **first** inside a 780–850px reading column with sticky desktop Table of Contents and single-column mobile layout.
- YouTube videos moved **after** the notes into a compact, collapsed-by-default **Related Videos** `<details>` panel.
- Original PDFs and guides placed in a dedicated **Sources & References** panel with file names, page numbers, and working links.
- Added **Quick Revision** compact mode toggle alongside existing **Bookmark**, **Mark Complete**, **Practice →**, and **Easy-Bangla Blog** controls.
- Preserved `#f6f6f6` light / `#0b1120` dark background, `#ffffff` opaque reading surfaces, Noto Sans Bengali (17px, line-height 1.78), Inter, JetBrains Mono, and all existing Hub modules (Blog, Resources, Practice/Mocks, Flashcards, Lab Kits, Routine & Tools, Progress, Bookmarks).

## 4. Known Gaps & Remaining Manual/OCR Items
- **Java Runtime (`javac`/`java`) & Local Windows Python:** Not installed in the sandbox PATH; Java dry-run output was hand-verified against JLS/JVM specification, and Python scripts are syntax-verified for Python 3.10+.
- **Scanned / Image-Only PDFs:** Handwritten Mid/Final notes (`OOP Note(mid)_Aishi.pdf`, `OOP Note(Final)_Nafis_64(D).pdf`, `EEE Note`, `Stat Note`, and scanned PYQ PDFs) have no embedded text layer and require OCR + visual diagram review (run `python website/scripts/extract_and_map_sources.py --ocr` locally with `pymupdf` + `pytesseract`).
- **Missing Teacher Slides:** `02 - CAD (CSE-3121)` has no teacher slide PDFs in the folder (only Mid/Final PYQs and `computer architecture.txt`); `Database` has no standalone PYQ PDF.
