#!/usr/bin/env python3
"""
FAILTUSH — Custom Dark-Neon Blog Visual Diagram Generator (v204)
Generates crisp, zero-dependency vector SVG infographics for blog posts:
  1. website/assets/diagrams/cad_von_neumann.svg
  2. website/assets/diagrams/stat_binomial_poisson.svg
  3. website/assets/diagrams/eeelab_opamp_comp_int.svg
"""
from pathlib import Path

OUT_DIR = Path(__file__).resolve().parents[1] / "assets" / "diagrams"


def wrap_svg(viewbox: str, title: str, body: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}" role="img" '
        f'aria-label="{title}" style="width:100%;height:auto;display:block;font-family:Inter,system-ui,sans-serif">'
        f"<title>{title}</title>"
        "<defs>"
        '<linearGradient id="bgDark" x1="0" y1="0" x2="1" y2="1">'
        '<stop offset="0%" stop-color="#0b1324"/><stop offset="100%" stop-color="#111c34"/>'
        "</linearGradient>"
        '<linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="0">'
        '<stop offset="0%" stop-color="#06b6d4"/><stop offset="100%" stop-color="#3b82f6"/>'
        "</linearGradient>"
        '<linearGradient id="violetGrad" x1="0" y1="0" x2="1" y2="0">'
        '<stop offset="0%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#ec4899"/>'
        "</linearGradient>"
        '<marker id="arrCyan" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">'
        '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#38bdf8"/></marker>'
        '<marker id="arrRed" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">'
        '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#f87171"/></marker>'
        '<marker id="arrGreen" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">'
        '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#34d399"/></marker>'
        '<marker id="arrAmber" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">'
        '<path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#fbbf24"/></marker>'
        "</defs>"
        f"{body}</svg>"
    )


def build_cad_von_neumann() -> str:
    body = """
    <rect x="2" y="2" width="756" height="356" rx="16" fill="url(#bgDark)" stroke="#1e3a5f" stroke-width="1.5"/>
    <text x="26" y="34" font-size="15" font-weight="800" fill="#f8fafc">Von Neumann vs Harvard Architecture (Bus Bottleneck)</text>
    <text x="26" y="52" font-size="11.5" fill="#94a3b8">Why 1 shared bus stalls the CPU — and how L1-I / L1-D cache solves it</text>

    <!-- LEFT PANEL: Von Neumann -->
    <rect x="22" y="70" width="346" height="266" rx="12" fill="rgba(248,113,113,0.06)" stroke="rgba(248,113,113,0.35)" stroke-width="1.4"/>
    <rect x="34" y="82" width="144" height="24" rx="12" fill="rgba(248,113,113,0.18)"/>
    <text x="106" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fca5a5">VON NEUMANN (1 Bus)</text>

    <rect x="40" y="132" width="102" height="72" rx="10" fill="#172554" stroke="#38bdf8" stroke-width="1.8"/>
    <text x="91" y="164" text-anchor="middle" font-size="15" font-weight="800" fill="#f8fafc">CPU</text>
    <text x="91" y="182" text-anchor="middle" font-size="10.5" fill="#7dd3fc">ALU + CU</text>

    <rect x="234" y="122" width="118" height="92" rx="10" fill="#1e293b" stroke="#f87171" stroke-width="1.8"/>
    <text x="293" y="148" text-anchor="middle" font-size="12.5" font-weight="700" fill="#f8fafc">Shared RAM</text>
    <rect x="246" y="158" width="94" height="20" rx="5" fill="rgba(56,189,248,0.18)"/>
    <text x="293" y="172" text-anchor="middle" font-size="10.5" fill="#bae6fd">Instructions</text>
    <rect x="246" y="184" width="94" height="20" rx="5" fill="rgba(251,191,36,0.18)"/>
    <text x="293" y="198" text-anchor="middle" font-size="10.5" fill="#fde68a">Data</text>

    <line x1="145" y1="168" x2="229" y2="168" stroke="#f87171" stroke-width="3" marker-start="url(#arrRed)" marker-end="url(#arrRed)"/>
    <rect x="148" y="142" width="78" height="18" rx="4" fill="#7f1d1d"/>
    <text x="187" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fecaca">BOTTLENECK!</text>

    <rect x="38" y="238" width="314" height="82" rx="9" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.2)"/>
    <text x="52" y="260" font-size="11.5" font-weight="700" fill="#fca5a5">1-Lane Bridge Traffic Jam:</text>
    <text x="52" y="280" font-size="11" fill="#cbd5e1">Cycle 1: Fetch Instruction (Data waits)</text>
    <text x="52" y="298" font-size="11" fill="#cbd5e1">Cycle 2: Read Data (Next fetch waits)</text>

    <!-- RIGHT PANEL: Harvard -->
    <rect x="392" y="70" width="346" height="266" rx="12" fill="rgba(52,211,153,0.06)" stroke="rgba(52,211,153,0.35)" stroke-width="1.4"/>
    <rect x="404" y="82" width="154" height="24" rx="12" fill="rgba(52,211,153,0.18)"/>
    <text x="481" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#6ee7b7">HARVARD (2 Buses)</text>

    <rect x="410" y="132" width="102" height="72" rx="10" fill="#172554" stroke="#34d399" stroke-width="1.8"/>
    <text x="461" y="164" text-anchor="middle" font-size="15" font-weight="800" fill="#f8fafc">CPU</text>
    <text x="461" y="182" text-anchor="middle" font-size="10.5" fill="#6ee7b7">Parallel!</text>

    <rect x="606" y="114" width="118" height="44" rx="9" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
    <text x="665" y="134" text-anchor="middle" font-size="11.5" font-weight="700" fill="#bae6fd">Instruction Mem</text>
    <text x="665" y="149" text-anchor="middle" font-size="9.5" fill="#7dd3fc">(or L1-I Cache)</text>

    <rect x="606" y="176" width="118" height="44" rx="9" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>
    <text x="665" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fde68a">Data Memory</text>
    <text x="665" y="211" text-anchor="middle" font-size="9.5" fill="#fcd34d">(or L1-D Cache)</text>

    <line x1="515" y1="146" x2="601" y2="136" stroke="#38bdf8" stroke-width="2.5" marker-start="url(#arrCyan)" marker-end="url(#arrCyan)"/>
    <text x="558" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7dd3fc">I-Bus</text>
    <line x1="515" y1="186" x2="601" y2="198" stroke="#fbbf24" stroke-width="2.5" marker-start="url(#arrAmber)" marker-end="url(#arrAmber)"/>
    <text x="558" y="207" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fde68a">D-Bus</text>

    <rect x="408" y="238" width="314" height="82" rx="9" fill="rgba(15,23,42,0.75)" stroke="rgba(52,211,153,0.28)"/>
    <text x="422" y="260" font-size="11.5" font-weight="700" fill="#6ee7b7">2-Lane Flyover (Zero Stall):</text>
    <text x="422" y="280" font-size="11" fill="#cbd5e1">Same Cycle: Fetch Instruction + Read Data</text>
    <text x="422" y="298" font-size="11" fill="#93c5fd">Modern CPUs = Modified Harvard (L1-I / L1-D)</text>
    """
    return wrap_svg("0 0 760 360", "Von Neumann vs Harvard Architecture", body)


def build_stat_binomial_poisson() -> str:
    body = """
    <rect x="2" y="2" width="756" height="346" rx="16" fill="url(#bgDark)" stroke="#1e3a5f" stroke-width="1.5"/>
    <text x="26" y="34" font-size="15" font-weight="800" fill="#f8fafc">Exam Decision Map: Binomial vs Poisson vs Normal</text>
    <text x="26" y="52" font-size="11.5" fill="#94a3b8">Spot the right probability formula in 3 seconds</text>

    <!-- Card 1: Binomial -->
    <rect x="22" y="72" width="228" height="252" rx="12" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="136" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#38bdf8">1. BINOMIAL</text>
    <text x="136" y="116" text-anchor="middle" font-size="10.5" fill="#bae6fd">Discrete · Fixed n Trials</text>
    <!-- Mini bar chart -->
    <rect x="52" y="176" width="20" height="26" rx="3" fill="#0284c7"/>
    <rect x="80" y="152" width="20" height="50" rx="3" fill="#0ea5e9"/>
    <rect x="108" y="136" width="20" height="66" rx="3" fill="#38bdf8"/>
    <rect x="136" y="148" width="20" height="54" rx="3" fill="#0ea5e9"/>
    <rect x="164" y="168" width="20" height="34" rx="3" fill="#0284c7"/>
    <rect x="192" y="186" width="20" height="16" rx="3" fill="#0369a1"/>
    <line x1="42" y1="202" x2="226" y2="202" stroke="#475569" stroke-width="1.2"/>
    <text x="136" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">P(X=x) = C(n,x) p^x q^(n-x)</text>
    <text x="136" y="256" text-anchor="middle" font-size="11.5" fill="#7dd3fc">Mean = np  |  Var = npq</text>
    <rect x="38" y="274" width="196" height="34" rx="7" fill="rgba(15,23,42,0.7)"/>
    <text x="136" y="295" text-anchor="middle" font-size="10.5" fill="#e2e8f0">Mean &gt; Variance · 10 Coin Tosses</text>

    <!-- Card 2: Poisson -->
    <rect x="266" y="72" width="228" height="252" rx="12" fill="rgba(139,92,246,0.1)" stroke="#a78bfa" stroke-width="1.5"/>
    <text x="380" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#c4b5fd">2. POISSON</text>
    <text x="380" y="116" text-anchor="middle" font-size="10.5" fill="#ddd6fe">Discrete · Rare Events (Rate λ)</text>
    <!-- Skewed bar chart -->
    <rect x="296" y="144" width="20" height="58" rx="3" fill="#8b5cf6"/>
    <rect x="324" y="134" width="20" height="68" rx="3" fill="#a78bfa"/>
    <rect x="352" y="152" width="20" height="50" rx="3" fill="#8b5cf6"/>
    <rect x="380" y="172" width="20" height="30" rx="3" fill="#7c3aed"/>
    <rect x="408" y="186" width="20" height="16" rx="3" fill="#6d28d9"/>
    <rect x="436" y="194" width="20" height="8" rx="3" fill="#5b21b6"/>
    <line x1="286" y1="202" x2="470" y2="202" stroke="#475569" stroke-width="1.2"/>
    <text x="380" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">P(X=x) = (e^-λ · λ^x) / x!</text>
    <text x="380" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fde68a">Mean = Variance = λ</text>
    <rect x="282" y="274" width="196" height="34" rx="7" fill="rgba(15,23,42,0.7)"/>
    <text x="380" y="295" text-anchor="middle" font-size="10.5" fill="#e2e8f0">Calls/hour · Large n, Small p (λ=np)</text>

    <!-- Card 3: Normal -->
    <rect x="510" y="72" width="228" height="252" rx="12" fill="rgba(52,211,153,0.08)" stroke="#34d399" stroke-width="1.5"/>
    <text x="624" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#34d399">3. NORMAL</text>
    <text x="624" y="116" text-anchor="middle" font-size="10.5" fill="#a7f3d0">Continuous · Bell Curve</text>
    <!-- Bell curve -->
    <path d="M 532 202 C 562 202, 588 134, 624 134 C 660 134, 686 202, 716 202" fill="rgba(52,211,153,0.22)" stroke="#34d399" stroke-width="2.5"/>
    <line x1="624" y1="134" x2="624" y2="202" stroke="#6ee7b7" stroke-width="1.2" stroke-dasharray="4 3"/>
    <line x1="528" y1="202" x2="720" y2="202" stroke="#475569" stroke-width="1.2"/>
    <text x="624" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">Z = (X - μ) / σ</text>
    <text x="624" y="256" text-anchor="middle" font-size="11.5" fill="#6ee7b7">68% – 95% – 99.7% Rule</text>
    <rect x="526" y="274" width="196" height="34" rx="7" fill="rgba(15,23,42,0.7)"/>
    <text x="624" y="295" text-anchor="middle" font-size="10.5" fill="#e2e8f0">Height, Weight, Exam Marks</text>
    """
    return wrap_svg("0 0 760 350", "Binomial vs Poisson vs Normal Distributions", body)


def build_eeelab_opamp_comp_int() -> str:
    body = """
    <rect x="2" y="2" width="756" height="346" rx="16" fill="url(#bgDark)" stroke="#1e3a5f" stroke-width="1.5"/>
    <text x="26" y="34" font-size="15" font-weight="800" fill="#f8fafc">LM741 Op-Amp Lab: Comparator &amp; Practical Integrator</text>
    <text x="26" y="52" font-size="11.5" fill="#94a3b8">Waveform transformations + why Rf parallel to C stops DC saturation</text>

    <!-- LEFT: Comparator -->
    <rect x="22" y="72" width="346" height="252" rx="12" fill="rgba(56,189,248,0.07)" stroke="rgba(56,189,248,0.35)" stroke-width="1.4"/>
    <text x="40" y="98" font-size="13" font-weight="800" fill="#38bdf8">1. Open-Loop Comparator</text>
    <text x="40" y="115" font-size="10.5" fill="#94a3b8">No feedback resistor → Gain ≈ 10^5 → Instant ±Vsat</text>

    <!-- Sine input box -->
    <rect x="38" y="132" width="110" height="70" rx="8" fill="#0f172a" stroke="#334155"/>
    <text x="93" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#94a3b8">Sine Input</text>
    <path d="M 48 175 Q 63 148, 78 175 T 108 175 T 138 175" fill="none" stroke="#fbbf24" stroke-width="2.4"/>

    <line x1="154" y1="167" x2="218" y2="167" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#arrCyan)"/>
    <text x="186" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#7dd3fc">LM741</text>

    <!-- Square output box -->
    <rect x="224" y="132" width="126" height="70" rx="8" fill="#0f172a" stroke="#38bdf8"/>
    <text x="287" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#7dd3fc">Square (±Vsat)</text>
    <polyline points="236,188 236,160 264,160 264,188 292,188 292,160 320,160 320,188 338,188" fill="none" stroke="#34d399" stroke-width="2.4"/>

    <rect x="38" y="220" width="312" height="86" rx="9" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.2)"/>
    <text x="52" y="244" font-size="11.5" font-weight="700" fill="#e2e8f0">Rule (Zero-Crossing Detector):</text>
    <text x="52" y="266" font-size="11" fill="#6ee7b7">• V+ &gt; V-  →  Vout = +Vsat (≈ +11V)</text>
    <text x="52" y="286" font-size="11" fill="#fca5a5">• V+ &lt; V-  →  Vout = -Vsat (≈ -11V)</text>

    <!-- RIGHT: Practical Integrator -->
    <rect x="392" y="72" width="346" height="252" rx="12" fill="rgba(139,92,246,0.08)" stroke="rgba(167,139,250,0.4)" stroke-width="1.4"/>
    <text x="410" y="98" font-size="13" font-weight="800" fill="#c4b5fd">2. Practical Integrator (Rf || C)</text>
    <text x="410" y="115" font-size="10.5" fill="#94a3b8">Rf ≥ 10·R1 limits DC gain so output never saturates</text>

    <!-- Square input box -->
    <rect x="408" y="132" width="110" height="70" rx="8" fill="#0f172a" stroke="#334155"/>
    <text x="463" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#94a3b8">Square Input</text>
    <polyline points="418,188 418,160 444,160 444,188 470,188 470,160 496,160 496,188 508,188" fill="none" stroke="#fbbf24" stroke-width="2.3"/>

    <line x1="524" y1="167" x2="588" y2="167" stroke="#34d399" stroke-width="2.2" marker-end="url(#arrGreen)"/>
    <text x="556" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#c4b5fd">Rf || C</text>

    <!-- Triangular output box -->
    <rect x="594" y="132" width="126" height="70" rx="8" fill="#0f172a" stroke="#a78bfa"/>
    <text x="657" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#ddd6fe">Triangular Out</text>
    <polyline points="604,186 626,158 648,186 670,158 692,186 710,163" fill="none" stroke="#38bdf8" stroke-width="2.4"/>

    <rect x="408" y="220" width="312" height="86" rx="9" fill="rgba(15,23,42,0.75)" stroke="rgba(167,139,250,0.28)"/>
    <text x="422" y="244" font-size="11.5" font-weight="700" fill="#ddd6fe">Why Rf in Parallel with C?</text>
    <text x="422" y="266" font-size="11" fill="#fca5a5">• Without Rf: DC sees C = Open → Saturates!</text>
    <text x="422" y="286" font-size="11" fill="#6ee7b7">• With Rf: DC gain = -Rf/R1 → Clean Triangle!</text>
    """
    return wrap_svg("0 0 760 350", "LM741 Comparator and Practical Integrator", body)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    files = {
        "cad_von_neumann.svg": build_cad_von_neumann(),
        "stat_binomial_poisson.svg": build_stat_binomial_poisson(),
        "eeelab_opamp_comp_int.svg": build_eeelab_opamp_comp_int(),
    }
    for name, content in files.items():
        (OUT_DIR / name).write_text(content, encoding="utf-8")
        print(f"Generated {OUT_DIR / name} ({len(content)} bytes)")


if __name__ == "__main__":
    main()
