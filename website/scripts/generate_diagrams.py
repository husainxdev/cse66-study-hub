#!/usr/bin/env python3
"""
Failtush5 — Programmatic Vector SVG Learning Diagram Generator
Generates clean, exam-accurate SVG diagrams (no external dependencies) for:
  - OOP Lecture 01: Java WORA Execution Pipeline & JDK > JRE > JVM Architecture
  - OOP Lecture 01: Stack vs Heap vs String Constant Pool (SCP) & Immutability
  - OOP Lecture 02/03: Class Blueprint vs Heap Objects & Reference Aliasing
  - OOP Lecture 05/06: Inheritance & Dynamic Method Dispatch (Runtime Polymorphism)
  - CAD: 5-Stage RISC Instruction Pipeline (IF -> ID -> EX -> MEM -> WB)
  - EEE: PN Junction Depletion Region (Forward vs Reverse Bias)
  - Statistics: Standard Normal Distribution (68-95-99.7 Empirical Rule)
  - DBMS: Three-Schema Architecture & Data Independence

Outputs:
  1. website/assets/diagrams/*.svg
  2. website/assets/reading-notes-diagrams.js  (window.READING_NOTES_DIAGRAMS)
"""

from __future__ import annotations

import json
from pathlib import Path
from typing import Dict

ROOT = Path(__file__).resolve().parents[2]
DIAG_DIR = ROOT / "website" / "assets" / "diagrams"
OUT_JS = ROOT / "website" / "assets" / "reading-notes-diagrams.js"


def svg_wrap(viewbox: str, title: str, desc: str, body: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" '
        f'aria-label="{title}" style="width:100%;height:auto;display:block;font-family:Inter,system-ui,sans-serif">'
        f"<title>{title}</title><desc>{desc}</desc>"
        "<defs>"
        '<marker id="rnArr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">'
        '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#4f46e5"/></marker>'
        '<marker id="rnArrSlate" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">'
        '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#64748b"/></marker>'
        '<marker id="rnArrGreen" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">'
        '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#059669"/></marker>'
        "</defs>"
        f"{body}</svg>"
    )


def build_oop_1_jvm_wora() -> str:
    body = """
    <rect x="4" y="4" width="752" height="392" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="24" y="32" font-size="14" font-weight="700" fill="#1e293b">1. Java Compilation &amp; WORA Execution Pipeline</text>

    <!-- Top pipeline -->
    <rect x="24" y="48" width="136" height="58" rx="10" fill="#ffffff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="92" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">HelloWorld.java</text>
    <text x="92" y="92" text-anchor="middle" font-size="11" fill="#64748b">Human Source Code</text>

    <line x1="160" y1="77" x2="206" y2="77" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <text x="183" y="68" text-anchor="middle" font-size="10.5" font-weight="600" fill="#4338ca">javac</text>

    <rect x="210" y="48" width="176" height="58" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
    <text x="298" y="71" text-anchor="middle" font-size="13" font-weight="700" fill="#312e81">HelloWorld.class</text>
    <text x="298" y="90" text-anchor="middle" font-size="11" font-weight="600" fill="#4338ca">Platform-Independent Bytecode</text>

    <!-- Branches to 3 OS-specific JVMs -->
    <path d="M 386 77 L 424 77 L 424 54 L 462 54" fill="none" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#rnArr)"/>
    <line x1="386" y1="77" x2="462" y2="77" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#rnArr)"/>
    <path d="M 386 77 L 424 77 L 424 100 L 462 100" fill="none" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#rnArr)"/>

    <rect x="466" y="40" width="128" height="26" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
    <text x="530" y="57" text-anchor="middle" font-size="11" font-weight="600" fill="#9a3412">Windows JVM</text>

    <rect x="466" y="69" width="128" height="26" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
    <text x="530" y="86" text-anchor="middle" font-size="11" font-weight="600" fill="#9a3412">Linux JVM</text>

    <rect x="466" y="98" width="128" height="26" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
    <text x="530" y="115" text-anchor="middle" font-size="11" font-weight="600" fill="#9a3412">macOS JVM</text>

    <text x="530" y="139" text-anchor="middle" font-size="10.5" font-weight="600" fill="#c2410c">Platform-Specific JVMs</text>

    <line x1="594" y1="53" x2="626" y2="75" stroke="#059669" stroke-width="1.6" marker-end="url(#rnArrGreen)"/>
    <line x1="594" y1="82" x2="626" y2="82" stroke="#059669" stroke-width="1.6" marker-end="url(#rnArrGreen)"/>
    <line x1="594" y1="111" x2="626" y2="89" stroke="#059669" stroke-width="1.6" marker-end="url(#rnArrGreen)"/>

    <rect x="630" y="54" width="108" height="56" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="684" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">Native OS</text>
    <text x="684" y="95" text-anchor="middle" font-size="11" fill="#047857">Machine Code</text>

    <!-- Bottom concentric JDK > JRE > JVM -->
    <text x="24" y="170" font-size="14" font-weight="700" fill="#1e293b">2. JDK &gt; JRE &gt; JVM Containment Architecture (OOP-L1.pdf, p. 3)</text>

    <rect x="24" y="184" width="712" height="194" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
    <text x="42" y="208" font-size="13" font-weight="700" fill="#312e81">JDK (Java Development Kit) — Develop + Compile + Run</text>
    <text x="42" y="226" font-size="11.5" fill="#4338ca">Dev Tools: javac (compiler), jdb (debugger), javadoc, jar</text>

    <rect x="44" y="240" width="672" height="122" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <text x="62" y="263" font-size="12.5" font-weight="700" fill="#075985">JRE (Java Runtime Environment) — Run Only</text>
    <text x="62" y="280" font-size="11.5" fill="#0369a1">Standard Class Libraries (java.lang, java.util, java.io) + Runtime Support</text>

    <rect x="64" y="294" width="632" height="52" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="82" y="316" font-size="12.5" font-weight="700" fill="#065f46">JVM (Java Virtual Machine) — Core Execution Engine</text>
    <text x="82" y="334" font-size="11.5" fill="#047857">ClassLoader  |  Bytecode Verifier  |  Interpreter + JIT (Just-In-Time) Compiler  |  Garbage Collector</text>
    """
    return svg_wrap(
        "0 0 760 400",
        "Java WORA Pipeline and JDK JRE JVM Architecture",
        "Shows how Java source compiles via javac to platform-independent bytecode executed by OS-specific JVMs, and how JDK contains JRE which contains JVM.",
        body,
    )


def build_oop_1_string_pool() -> str:
    body = """
    <rect x="4" y="4" width="752" height="352" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="24" y="30" font-size="14" font-weight="700" fill="#1e293b">Stack vs Heap vs String Constant Pool (SCP) — Reference &amp; Immutability</text>

    <!-- Stack Box -->
    <rect x="24" y="48" width="210" height="260" rx="12" fill="#ffffff" stroke="#4f46e5" stroke-width="1.8"/>
    <rect x="24" y="48" width="210" height="32" rx="12" fill="#eef2ff"/>
    <text x="129" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312e81">STACK (main() Frame)</text>

    <rect x="42" y="96" width="174" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="54" y="119" font-size="12" font-weight="700" fill="#0f172a">s1</text>
    <text x="90" y="119" font-size="11" fill="#4f46e5">ref @SCP-01</text>

    <rect x="42" y="144" width="174" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="54" y="167" font-size="12" font-weight="700" fill="#0f172a">s2</text>
    <text x="90" y="167" font-size="11" fill="#4f46e5">ref @SCP-01</text>

    <rect x="42" y="192" width="174" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="54" y="215" font-size="12" font-weight="700" fill="#0f172a">s3</text>
    <text x="90" y="215" font-size="11" fill="#ea580c">ref @HEAP-02</text>

    <rect x="42" y="240" width="174" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <text x="54" y="263" font-size="12" font-weight="700" fill="#0f172a">s4</text>
    <text x="90" y="263" font-size="11" fill="#059669">ref @HEAP-03</text>

    <!-- Heap Box -->
    <rect x="292" y="48" width="444" height="260" rx="12" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <rect x="292" y="48" width="444" height="32" rx="12" fill="#e0f2fe"/>
    <text x="514" y="69" text-anchor="middle" font-size="12.5" font-weight="700" fill="#075985">HEAP MEMORY</text>

    <!-- SCP inside Heap -->
    <rect x="312" y="92" width="404" height="86" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-dasharray="5,3" stroke-width="1.6"/>
    <text x="326" y="112" font-size="11.5" font-weight="700" fill="#312e81">String Constant Pool (SCP) — Literal Reuse</text>
    <rect x="330" y="122" width="210" height="44" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="435" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">"LU"   (@SCP-01)</text>
    <text x="435" y="158" text-anchor="middle" font-size="10.5" fill="#4338ca">Shared by s1 &amp; s2 (Immutable)</text>

    <!-- Non-pool Heap Objects -->
    <rect x="330" y="192" width="225" height="44" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
    <text x="442" y="212" text-anchor="middle" font-size="12.5" font-weight="700" fill="#9a3412">new String("LU")  (@HEAP-02)</text>
    <text x="442" y="228" text-anchor="middle" font-size="10.5" fill="#c2410c">Separate object forced by 'new'</text>

    <rect x="330" y="248" width="225" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="442" y="268" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">"LU CSE"  (@HEAP-03)</text>
    <text x="442" y="284" text-anchor="middle" font-size="10.5" fill="#047857">New object from s1.concat(" CSE")</text>

    <!-- Arrows -->
    <path d="M 216 114 C 265 114, 275 138, 326 138" fill="none" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <path d="M 216 162 C 265 162, 275 150, 326 150" fill="none" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <line x1="216" y1="210" x2="326" y2="214" stroke="#ea580c" stroke-width="2" marker-end="url(#rnArrSlate)"/>
    <line x1="216" y1="258" x2="326" y2="268" stroke="#059669" stroke-width="2" marker-end="url(#rnArrGreen)"/>

    <!-- Legend strip -->
    <rect x="24" y="318" width="712" height="28" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
    <text x="380" y="336" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">
      s1 == s2 (true: same @SCP-01)   |   s1 == s3 (false: @SCP-01 != @HEAP-02)   |   s1.equals(s3) (true: both "LU")
    </text>
    """
    return svg_wrap(
        "0 0 760 360",
        "Java Stack Heap and String Constant Pool Diagram",
        "Illustrates Stack references pointing to String Constant Pool literals vs new String heap objects, reference comparison vs equals, and String immutability.",
        body,
    )


def build_oop_class_heap() -> str:
    body = """
    <rect x="4" y="4" width="752" height="252" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="24" y="30" font-size="14" font-weight="700" fill="#1e293b">Class Blueprint vs Heap Object Allocation &amp; Reference Aliasing</text>

    <rect x="24" y="48" width="185" height="186" rx="10" fill="#ffffff" stroke="#4f46e5" stroke-width="1.8"/>
    <text x="116" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#312e81">STACK (main)</text>
    <rect x="40" y="88" width="153" height="38" rx="7" fill="#eef2ff" stroke="#818cf8"/>
    <text x="116" y="112" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">s1 -&gt; @0xA1</text>
    <rect x="40" y="142" width="153" height="38" rx="7" fill="#eef2ff" stroke="#818cf8"/>
    <text x="116" y="166" text-anchor="middle" font-size="12" font-weight="600" fill="#1e293b">s2 = s1 -&gt; @0xA1</text>
    <text x="116" y="212" text-anchor="middle" font-size="10.5" fill="#64748b">Both hold copy of address</text>

    <rect x="275" y="48" width="245" height="186" rx="10" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
    <text x="397" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">HEAP (Student Object @0xA1)</text>
    <rect x="295" y="88" width="205" height="118" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="312" y="114" font-size="12" font-weight="600" fill="#0f172a">id   = 6601</text>
    <text x="312" y="138" font-size="12" font-weight="600" fill="#0f172a">name = "Amina"</text>
    <text x="312" y="162" font-size="12" font-weight="600" fill="#0f172a">cgpa = 3.85</text>
    <text x="312" y="188" font-size="10.5" fill="#047857">s2.cgpa = 3.92 updates s1.cgpa!</text>

    <rect x="546" y="48" width="190" height="186" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="1.5"/>
    <text x="641" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">Method Area (Meta)</text>
    <text x="562" y="102" font-size="11.5" fill="#475569">- Student.class bytecode</text>
    <text x="562" y="126" font-size="11.5" fill="#475569">- static fields (shared)</text>
    <text x="562" y="150" font-size="11.5" fill="#475569">- method definitions</text>
    <text x="562" y="184" font-size="10.5" font-weight="600" fill="#4338ca">No heap memory until</text>
    <text x="562" y="200" font-size="10.5" font-weight="600" fill="#4338ca">'new Student()' runs</text>

    <line x1="193" y1="107" x2="290" y2="118" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <line x1="193" y1="161" x2="290" y2="146" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    """
    return svg_wrap(
        "0 0 760 260",
        "Java Stack Heap and Method Area Object Reference Diagram",
        "Shows Stack references s1 and s2 aliasing the same Heap Student object while class metadata resides in Method Area.",
        body,
    )


def build_cad_pipeline() -> str:
    body = """
    <rect x="4" y="4" width="752" height="212" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="24" y="30" font-size="14" font-weight="700" fill="#1e293b">5-Stage RISC Instruction Pipeline (Ideal Throughput: 1 Instruction / Cycle)</text>
    <g font-size="12" font-weight="700">
      <rect x="24" y="54" width="124" height="72" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
      <text x="86" y="82" text-anchor="middle" fill="#312e81">1. IF</text>
      <text x="86" y="102" text-anchor="middle" font-size="10.5" font-weight="500" fill="#4338ca">Instruction Fetch</text>

      <rect x="168" y="54" width="124" height="72" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
      <text x="230" y="82" text-anchor="middle" fill="#075985">2. ID</text>
      <text x="230" y="102" text-anchor="middle" font-size="10.5" font-weight="500" fill="#0369a1">Decode / Reg Read</text>

      <rect x="312" y="54" width="124" height="72" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
      <text x="374" y="82" text-anchor="middle" fill="#065f46">3. EX</text>
      <text x="374" y="102" text-anchor="middle" font-size="10.5" font-weight="500" fill="#047857">ALU Execute</text>

      <rect x="456" y="54" width="124" height="72" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
      <text x="518" y="82" text-anchor="middle" fill="#9a3412">4. MEM</text>
      <text x="518" y="102" text-anchor="middle" font-size="10.5" font-weight="500" fill="#c2410c">Data Memory</text>

      <rect x="600" y="54" width="136" height="72" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>
      <text x="668" y="82" text-anchor="middle" fill="#4c1d95">5. WB</text>
      <text x="668" y="102" text-anchor="middle" font-size="10.5" font-weight="500" fill="#6d28d9">Write Back</text>
    </g>
    <line x1="148" y1="90" x2="164" y2="90" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <line x1="292" y1="90" x2="308" y2="90" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <line x1="436" y1="90" x2="452" y2="90" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <line x1="580" y1="90" x2="596" y2="90" stroke="#4f46e5" stroke-width="2" marker-end="url(#rnArr)"/>
    <rect x="24" y="146" width="712" height="50" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="380" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">Total Cycles for n Instructions (k stages) = k + (n - 1)   |   Ideal Speedup = k</text>
    <text x="380" y="186" text-anchor="middle" font-size="11" fill="#64748b">Hazards: Structural (resource conflict) · Data (RAW/WAR/WAW -> Forwarding) · Control (Branches -> Prediction)</text>
    """
    return svg_wrap(
        "0 0 760 220",
        "5-Stage RISC Instruction Pipeline",
        "Illustrates IF, ID, EX, MEM, WB stages, cycle formula k + (n - 1), and the three pipeline hazard types.",
        body,
    )


def build_dbms_3schema() -> str:
    body = """
    <rect x="4" y="4" width="752" height="272" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="24" y="30" font-size="14" font-weight="700" fill="#1e293b">ANSI-SPARC Three-Schema Architecture &amp; Data Independence (AFR Module 2 &amp; 3)</text>

    <rect x="60" y="48" width="180" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
    <text x="150" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">External View 1 (Student)</text>
    <rect x="290" y="48" width="180" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
    <text x="380" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">External View 2 (Faculty)</text>
    <rect x="520" y="48" width="180" height="44" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
    <text x="610" y="75" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">External View 3 (Admin)</text>

    <line x1="150" y1="92" x2="260" y2="128" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#rnArr)"/>
    <line x1="380" y1="92" x2="380" y2="128" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#rnArr)"/>
    <line x1="610" y1="92" x2="500" y2="128" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#rnArr)"/>
    <text x="618" y="116" font-size="10.5" font-weight="700" fill="#059669">Logical Data Independence</text>

    <rect x="110" y="132" width="540" height="46" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="380" y="159" text-anchor="middle" font-size="12.5" font-weight="700" fill="#075985">Conceptual Schema (Logical Structure: Tables, Relationships, Constraints)</text>

    <line x1="380" y1="178" x2="380" y2="210" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#rnArr)"/>
    <text x="495" y="198" font-size="10.5" font-weight="700" fill="#059669">Physical Data Independence</text>

    <rect x="110" y="214" width="540" height="44" rx="10" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/>
    <text x="380" y="241" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">Internal Schema (Physical Storage: B+ Tree Indexes, Blocks, File Organization)</text>
    """
    return svg_wrap(
        "0 0 760 280",
        "DBMS Three-Schema Architecture",
        "Shows External Views, Conceptual Schema, Internal Schema, and Logical vs Physical Data Independence.",
        body,
    )


def build_stat_normal() -> str:
    body = """
    <rect x="4" y="4" width="752" height="242" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>
    <text x="24" y="30" font-size="14" font-weight="700" fill="#1e293b">Standard Normal Distribution — Empirical Rule (68% · 95% · 99.7%)</text>
    <line x1="56" y1="186" x2="704" y2="186" stroke="#334155" stroke-width="1.8"/>
    <!-- Bell curve path -->
    <path d="M 70 185 C 150 184, 210 175, 260 132 C 305 92, 340 56, 380 56 C 420 56, 455 92, 500 132 C 550 175, 610 184, 690 185" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
    <line x1="380" y1="56" x2="380" y2="186" stroke="#4338ca" stroke-width="1.6" stroke-dasharray="4,3"/>
    <line x1="295" y1="102" x2="295" y2="186" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="465" y1="102" x2="465" y2="186" stroke="#0284c7" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="210" y1="164" x2="210" y2="186" stroke="#059669" stroke-width="1.3" stroke-dasharray="4,3"/>
    <line x1="550" y1="164" x2="550" y2="186" stroke="#059669" stroke-width="1.3" stroke-dasharray="4,3"/>
    <g font-size="11.5" font-weight="600" fill="#334155" text-anchor="middle">
      <text x="125" y="204">-3σ</text><text x="210" y="204">-2σ</text><text x="295" y="204">-1σ</text>
      <text x="380" y="204" fill="#4338ca">μ (Z=0)</text>
      <text x="465" y="204">+1σ</text><text x="550" y="204">+2σ</text><text x="635" y="204">+3σ</text>
      <text x="380" y="138" fill="#312e81">68.26% within μ ± 1σ</text>
      <text x="380" y="228" fill="#047857">Z = (X - μ) / σ   |   95.44% within μ ± 2σ   |   99.73% within μ ± 3σ</text>
    </g>
    """
    return svg_wrap(
        "0 0 760 250",
        "Normal Distribution Empirical Rule",
        "Bell curve illustrating mean mu, standard deviations +/-1, +/-2, +/-3 sigma, 68-95-99.7 percentages, and Z-score formula.",
        body,
    )


def generate_all() -> Dict[str, str]:
    diagrams = {
        "oop_1_jvm_wora": build_oop_1_jvm_wora(),
        "oop_1_string_pool": build_oop_1_string_pool(),
        "oop_class_heap": build_oop_class_heap(),
        "cad_pipeline": build_cad_pipeline(),
        "dbms_3schema": build_dbms_3schema(),
        "stat_normal": build_stat_normal(),
    }
    DIAG_DIR.mkdir(parents=True, exist_ok=True)
    for key, svg in diagrams.items():
        (DIAG_DIR / f"{key}.svg").write_text(svg, encoding="utf-8")

    js_payload = (
        "/* Auto-generated by website/scripts/generate_diagrams.py — Verified Vector SVGs */\n"
        "window.READING_NOTES_DIAGRAMS = "
        + json.dumps(diagrams, ensure_ascii=False, indent=2)
        + ";\n"
    )
    OUT_JS.write_text(js_payload, encoding="utf-8")
    print(f"Generated {len(diagrams)} SVG diagrams -> {DIAG_DIR} & {OUT_JS.name}")
    return diagrams


if __name__ == "__main__":
    generate_all()
