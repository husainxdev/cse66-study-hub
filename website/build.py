#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build "CSE-66 • Semester 5 Study Hub" — website/index.html
Content rule: reading text comes ONLY from local Guide HTML files (+ author
question data files). Nothing is invented; gaps are flagged in the app.
Run: python website/build.py
"""
import html, json, os, re, subprocess, tempfile, urllib.parse
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT  = Path(__file__).resolve().parent / "index.html"

COURSES = [
 dict(id="oop",   folder="01 - OOP (CSE-3111)",                 name="Java OOP",                      code="CSE-3111", type="theory", banner="assets/banners/oop.svg",    bannerAlt="Abstract Java programming illustration with code window, class diagram and cubes"),
 dict(id="cad",   folder="02 - CAD (CSE-3121)",                 name="Computer Architecture and Design", code="CSE-3121", type="theory", banner="assets/banners/cad.svg",    bannerAlt="Abstract computer architecture illustration with CPU chip and circuit traces"),
 dict(id="eee",   folder="03 - EEE (EEE-2121)",                 name="Electronic Device and Circuit",  code="EEE-2121", type="theory", banner="assets/banners/eee.svg",    bannerAlt="Abstract electronics illustration with transistor and waveform"),
 dict(id="stat",  folder="04 - Statistics (GED-2192)",          name="Statistics and Probability",     code="GED-2192", type="theory", banner="assets/banners/stat.svg",   bannerAlt="Abstract statistics illustration with bar chart and normal distribution curve"),
 dict(id="sd",    folder="05 - Sustainable Dev (GED-1261)",     name="Sustainable Development",        code="GED-1261", type="theory", banner="assets/banners/sd.svg",     bannerAlt="Abstract sustainable development illustration with globe and leaves"),
 dict(id="oopLab",folder="07 - OOP Lab (CSE-3112)",             name="Java OOP Lab",                   code="CSE-3112", type="lab",    banner="assets/banners/oopLab.svg", bannerAlt="Abstract programming lab illustration with terminal window and code"),
 dict(id="eeeLab",folder="06 - EEE Lab (EEE-2122)",             name="Circuit Lab",                    code="EEE-2122", type="lab",    banner="assets/banners/eeeLab.svg", bannerAlt="Abstract circuit lab illustration with PCB board, components and bulb"),
]
CODE2ID = {c["code"]: c["id"] for c in COURSES}
CODE2ID.update({"STA-2261":"stat","MAT-3151":"stat"})

def rel_href(p: Path):
    return "../" + urllib.parse.quote(p.relative_to(ROOT).as_posix())

def phase_of(parts):
    for x in parts:
        if "1. Mid" in x: return "Mid"
        if "2. Final" in x: return "Final"
    return "General"

# ---------------- guide parser ----------------
ALLOWED_INLINE = {"strong","b","em","i","code","sup","sub","br"}
BLOCK_TAGS = {"h1","h2","h3","p","li","pre","blockquote","table"}
class GuideParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.in_main = False; self.article_depth = 0; self.seen_article = False
        self.blocks = []      # (tag, inner_html, plain_text)
        self.stack = []       # [tag, htmlbuf, textbuf]
    def _emit_text(self, s):
        esc = html.escape(s)
        for fr in self.stack:
            fr[1] += esc; fr[2] += s
    def handle_starttag(self, tag, attrs):
        if tag == "article": self.seen_article = True; self.article_depth += 1; return
        if self.article_depth == 0 and not self.seen_article:
            if tag == "main": self.in_main = True
            return
        if tag in ("script","style"): self.stack.append(["__skip__","",""]); return
        if tag in BLOCK_TAGS and not any(f[0]=="table" for f in self.stack):
            self.stack.append([tag, "", ""]); return
        if not self.stack: return
        if any(f[0]=="__skip__" for f in self.stack): return
        ad = dict(attrs)
        if tag in ALLOWED_INLINE:
            for fr in self.stack: fr[1] += f"<{tag}>"
        elif tag == "a" and ad.get("href"):
            for fr in self.stack: fr[1] += f'<a href="{html.escape(ad["href"],quote=True)}">'
        elif tag in ("table","tr","td","th","thead","tbody"):
            for fr in self.stack: fr[1] += f"<{tag}>"
        elif tag == "br":
            for fr in self.stack: fr[1] += "<br>"
    def handle_endtag(self, tag):
        if tag == "article" and self.article_depth: self.article_depth -= 1; return
        if tag == "main": self.in_main = False
        if not self.stack: return
        top = self.stack[-1]
        if top[0] == "__skip__":
            if tag in ("script","style"): self.stack.pop()
            return
        if tag in ALLOWED_INLINE or tag in ("a","table","tr","td","th","thead","tbody"):
            for fr in self.stack: fr[1] += f"</{tag}>"
        if top[0] == tag:
            self.stack.pop()
            txt = re.sub(r"\s+", " ", top[2]).strip()
            if txt: self.blocks.append((tag, top[1].strip(), txt))
        elif tag in BLOCK_TAGS:
            # close any dangling frames up to matching tag
            while self.stack and self.stack[-1][0] not in (tag,):
                fr = self.stack.pop()
                txt = re.sub(r"\s+", " ", fr[2]).strip()
                if txt: self.blocks.append((fr[0], fr[1].strip(), txt))
            if self.stack:
                fr = self.stack.pop(); txt = re.sub(r"\s+", " ", fr[2]).strip()
                if txt: self.blocks.append((tag, fr[1].strip(), txt))
    def handle_data(self, data):
        if self.article_depth == 0 and not self.seen_article and not self.in_main: return
        if any(f[0]=="__skip__" for f in self.stack): return
        self._emit_text(data)

def parse_guide(path: Path):
    text = path.read_text(encoding="utf-8", errors="ignore")
    p = GuideParser()
    try: p.feed(text)
    except Exception: pass
    sections, cur = [], {"heading": "", "level": 1, "supplemental": False, "blocks": []}
    drop_rest = False
    title = ""
    for tag, inner, plain in p.blocks:
        if tag in ("h1","h2","h3"):
            if "Curated Study Resources" in plain: drop_rest = True; break
            if cur["blocks"] or cur["heading"]: sections.append(cur)
            sup = ("External" in plain) or ("বাইরের" in plain) or ("অনলাইন ভেরিফায়েড" in plain)
            cur = {"heading": plain, "level": int(tag[1]), "supplemental": sup, "blocks": []}
            if tag == "h1" and not title: title = plain
            continue
        if drop_rest: break
        if tag == "li": cur["blocks"].append({"t":"li","h":inner,"p":plain})
        elif tag == "pre": cur["blocks"].append({"t":"pre","h":inner,"p":plain})
        elif tag == "table": cur["blocks"].append({"t":"table","h":inner,"p":plain})
        else: cur["blocks"].append({"t":"p","h":inner,"p":plain})
    if cur["blocks"] or cur["heading"]: sections.append(cur)
    return title, sections

def plain_of(blocks): return " ".join(b["p"] for b in blocks)

# ---------------- collect topics + resources ----------------
topics, resources = [], {c["id"]: [] for c in COURSES}
topic_counter = 0
for c in COURSES:
    base = ROOT / c["folder"]
    if not base.exists():
        resources[c["id"]].append({"note": f"Folder not found: {c['folder']}", "name": "Folder missing", "href": "", "kind": "Missing", "phase": "", "folder": ""})
        continue
    for path in sorted(base.rglob("*")):
        if not path.is_file(): continue
        name = path.name
        low = name.lower()
        phase = phase_of(path.relative_to(base).parts)
        if low.endswith(".pptx"): kind = "Slides (PPTX)"
        elif low.endswith(".pdf"): kind = "PDF"
        elif low.endswith(".html"): kind = "Guide / HTML"
        elif path.suffix.lower() in (".jpg",".jpeg",".png"): kind = "Image"
        elif path.suffix.lower() in (".txt",".md"): kind = "Text"
        else: kind = path.suffix.lstrip(".").upper() or "File"
        resources[c["id"]].append({
            "name": name, "href": rel_href(path), "kind": kind, "phase": phase,
            "folder": "/".join(path.relative_to(base).parts[:-1])})
        if name.endswith("Guide.html") and "START HERE" not in name:
            title, sections = parse_guide(path)
            topic_counter += 1
            folder_name = path.parent.name
            sec_heads = [s["heading"] for s in sections]
            concept = next((s for s in sections if ("মূল কনসেপ্ট" in s["heading"] or "মূল সূত্র" in s["heading"])), None)
            worked  = next((s for s in sections if "Worked Example" in s["heading"]), None)
            pyq_sec = next((s for s in sections if "PYQ" in s["heading"]), None)
            priority_reasons = []
            for s in sections:
                if any(k in s["heading"] for k in ("PYQ","Teacher","পরীক্ষা","Exam","Traps")):
                    priority_reasons.append(s["heading"])
            first_bullets = [b["p"] for b in (concept["blocks"] if concept else []) if b["t"]=="li"][:3]
            companions = [q.name for q in sorted(path.parent.iterdir()) if q.is_file() and q != path]
            topics.append({
                "id": f"{c['id']}_{topic_counter}", "course": c["id"], "code": c["code"],
                "phase": phase, "folder": folder_name,
                "title": title or folder_name, "shortTitle": folder_name,
                "guideFile": name, "guideHref": rel_href(path),
                "videoHref": (rel_href(path.parent / "Video.html") if (path.parent / "Video.html").exists() else ""),
                "companions": companions,
                "sections": sections,
                "firstToStudy": first_bullets,
                "objective": (concept["heading"] + " — " + (first_bullets[0][:180] if first_bullets else "See guide sections below.")) if concept else "See guide sections below.",
                "workedHeading": worked["heading"] if worked else "",
                "pyqRef": plain_of(pyq_sec["blocks"])[:600] if pyq_sec else "",
                "priorityReasons": priority_reasons or ["No explicit priority/teacher reason stated in this guide — order follows the source folder sequence."],
                "conceptBullets": first_bullets,
            })

# ---------------- question data via node ----------------
raw = {"studio": {}, "flashcards": []}
node_ok = False
try:
    script = r"""
global.window={}; const fs=require("fs");
const out={studio:{}, flashcards:[]};
for(const [k,f] of Object.entries({mid:"assets/oop-studio-mid.js",final:"assets/oop-studio-final.js",extra:"assets/oop-studio-extra.js"})){
  global.window={};
  try{ eval(fs.readFileSync(f,"utf8")); out.studio[k]=window.OOP_STUDIO_DATA||{}; }catch(e){ out.studio[k]={}; }
}
global.window={};
try{ eval(fs.readFileSync("assets/flashcards-data.js","utf8")); out.flashcards=window.FLASHCARDS_DATA||[]; }catch(e){}
process.stdout.write(JSON.stringify(out));
"""
    r = subprocess.run(["node","-e",script], cwd=str(ROOT), capture_output=True, timeout=60)
    if r.returncode == 0 and r.stdout:
        raw = json.loads(r.stdout.decode("utf-8")); node_ok = True
except Exception as e:
    print("node extraction failed:", e)

questions, qn = [], 0
def opts_ans(item): return item.get("ans", 0)
def add_q(**kw):
    global qn; qn += 1
    kw["id"] = f"q{qn}"; questions.append(kw)

seen_q = set()
for src_key, lectures in (raw.get("studio") or {}).items():
    for lec_id, lec in (lectures or {}).items():
        title = lec.get("title","OOP lecture"); phase = lec.get("phase","Mid")
        for item in lec.get("quiz") or []:
            add_q(course="oop", phase=phase, topic=title, kind="MCQ", marks=1,
                  label="Original practice", q=item.get("q",""), opts=item.get("opts") or [],
                  ans=opts_ans(item), answer=(item.get("opts") or [""])[item.get("ans",0)] if item.get("opts") else "",
                  exp=item.get("exp",""), hint="Topic: " + title,
                  source=f"assets/oop-studio-{src_key}.js · {lec_id} quiz")
        for kind_, arr in (("Short", lec.get("shortQuestions") or []), ("Short", lec.get("flashcards") or [])):
            for item in arr:
                qtext = (item.get("q") or "").strip()
                if not qtext or qtext in seen_q: continue
                seen_q.add(qtext)
                add_q(course="oop", phase=phase, topic=title, kind=kind_, marks=5,
                      label="Original practice", q=qtext, opts=[], ans=-1,
                      answer=item.get("a",""), exp=item.get("a",""), hint="Topic: " + title,
                      source=f"assets/oop-studio-{src_key}.js · {lec_id}")

def opts_ans(item): return item.get("ans", 0)

for fc in raw.get("flashcards") or []:
    cid = CODE2ID.get(fc.get("course",""))
    if not cid: continue
    course = next(c for c in COURSES if c["id"]==cid)
    add_q(course=cid, phase=fc.get("phase","Mid"), topic=f"{course['code']} flashcards",
          kind="Short", marks=5, label="Original practice", q=fc.get("q",""), opts=[], ans=-1,
          answer=fc.get("a",""), exp=fc.get("a",""), hint="Flashcard set: assets/flashcards-data.js",
          source=f"assets/flashcards-data.js · {fc.get('id','')}")

# Guide-derived closed-book recall prompts (answer = guide bullet verbatim)
for t in topics:
    for i, b in enumerate(t["conceptBullets"][:2]):
        if len(b) < 25: continue
        add_q(course=t["course"], phase=t["phase"], topic=t["shortTitle"], kind="Recall", marks=2,
              label="Adapted — from guide",
              q="নোট না দেখে নিজের ভাষায় বলো (" + (t["conceptBullets"] and "guide-এর মূল কনসেপ্ট অনুযায়ী" or "") + "): " + t["shortTitle"],
              opts=[], ans=-1, answer=b, exp=b, hint="Guide: " + t["guideFile"],
              source=f"{t['guideFile']} · {t['folder']}")

# Long tracing (10-mark) — reconstructed ONLY from fragments + stated output in L-5 Guide (read verbatim by builder author)
add_q(course="oop", phase="Mid", topic="L-5 Inheritance & Polymorphism — long tracing", kind="Tracing", marks=10,
      label="Adapted — from guide worked example",
      q=("নিচের কোডের exact output লেখো, constructor dry-run সহ (compile-time error আছে কি না বলো):\n"
         "class Device { Device(){ show(); } void show(){ System.out.println(\"Device\"); } }\n"
         "class Laptop extends Device { int price; Laptop(){ super(); this.price = 50000; show(); } "
         "@Override void show(){ System.out.println(\"Laptop price: \" + price); } }\n"
         "class Main { public static void main(String[] a){ Laptop l = new Laptop(); } }"),
      opts=[], ans=-1,
      answer="Laptop price: 0\nLaptop price: 50000",
      exp="super() চলার সময় Device() constructor থেকে show() কল হয় → dynamic dispatch-এ Laptop.show() চলে, তখন price এখনো initialize হয়নি (default 0) → \"Laptop price: 0\"। তারপর this.price=50000 হয়ে আবার show() → \"Laptop price: 50000\"। (Source guide claims OpenJDK 17 verified; এই environment-এ JDK নেই, তাই re-run করা হয়নি।)",
      hint="Constructor-এর সময় overridden method কোন object-এর run হয় ভাবো।",
      source="01 - OOP (CSE-3111)/1. Mid/L-5 Inheritance & Polymorphism/L-5 Guide.html · Worked Example section")

# ---------------- exam pattern (Master Report §4.1 — past-paper derived, NOT current section instruction) ----------------
PATTERN = {
 "oop": dict(mid="1.5 h, 30 marks (3×10; Summer-25: Q1 compulsory — per Master Report §4.1)", final="2 h, 40 marks (4×10; Spring-26/25: Q1 compulsory 10×1 True/False or Short + choose 3 of remaining 4)", most="Long Java code output + error fixing (50%+), True/False (25%), scenario OOP design, JDBC/Thread theory (25%)", src="OOP_MID_QUES.pdf, CamScanner 23-8-26 00.09.pdf, oop qs.pdf"),
 "cad": dict(mid="1.5 h, 30 marks (answer any 3 of 4 sets)", final="2 h, 40 marks (any 4 of 5 sets; Spring-24 had Part A+B)", most="Diagram + explanation (Common Bus, Arithmetic Circuit, Control Unit, CAM, Interrupt); MUX/Shift/Pipeline numericals", src="CAD_Prev_Ques.pdf, cad final qs.pdf"),
 "eee": dict(mid="1.5 h, 30 marks (3×10)", final="2 h, 40 marks (4×10)", most="Diode/resistor circuit math, clipper/clamper waveforms, Zener regulator, BJT/JFET DC & AC biasing math (70%+)", src="CamScanner 23-8-26 00.05.pdf, CamScanner 22-8-26 23.37.pdf, eee qs.pdf"),
 "sd": dict(mid="1.5 h, 30 marks (3×10)", final="2 h, 40 marks (any 4 of 5 sets)", most="Case-based descriptive questions (Sylhet City / Khadimnagar Forest / Bangladesh context), comparison & diagrams", src="CamScanner 22-8-26 23.37.pdf (p4), CamScanner 23-8-26 00.11.pdf, SD qs.pdf"),
 "stat": dict(mid="1.5 h, 30 marks (3×10)", final="2 h, 40 marks (4×10; Tutorial 30 min + Quiz 10 marks)", most="Descriptive table/CV, Correlation & Regression math, Bayes/Binomial/Poisson/Normal, Markov Chain, short theory", src="CamScanner 23-8-26 00.07.pdf, Sec (E^MF) SET-A/B.pdf, Statistics_Practice_Final_Solutions.pdf"),
}
# source-suggested assessment items (Master Report §5.1/§5.3) — editable in app, NOT section instructions
ASSESS_SUGGEST = {
 "oop": ["Pre-Mid: early Tutorial", "Pre-Mid: Assignment", "Post-Mid: Tutorial", "Post-Mid: Quiz"],
 "cad": ["Post-Mid: Assignment"],
 "eee": ["Post-Mid: Tutorial"],
 "stat":["Pre-Mid: early Tutorial", "Post-Mid: Tutorial", "Post-Mid: Quiz (Probability)"],
 "sd":  [],
 "oopLab":["Weekly lab + Lab Report (suggested in report §5.3)"],
 "eeeLab":["Weekly lab + Lab Report (suggested in report §5.3)"],
}

# Numeric lecture ordering (L-1, L-2, ... L-9, L-10) within Mid/Final. IDs unchanged.
def _lec_num(t):
    m = re.search(r"(?:^|[^A-Za-z])(?:L|Exp)-?0*(\d+)", t["folder"], re.I)
    if not m: m = re.search(r"(\d+)", t["folder"])
    return int(m.group(1)) if m else 999
_course_rank = {c["id"]: i for i, c in enumerate(COURSES)}
_phase_rank = {"Mid": 0, "Final": 1, "General": 2}
topics = [t for _, t in sorted(enumerate(topics), key=lambda p: (_course_rank.get(p[1]["course"], 9), _phase_rank.get(p[1]["phase"], 2), _lec_num(p[1]), p[0]))]

# planner slots: actual topic titles in folder order
planner = {}
for c in COURSES:
    ts = [t for t in topics if t["course"]==c["id"]]
    mid = [t["shortTitle"] for t in ts if t["phase"]=="Mid"]
    fin = [t["shortTitle"] for t in ts if t["phase"]=="Final"]
    planner[c["id"]] = {
        "pre":  [mid[i] if i < len(mid) else "" for i in range(14)],
        "post": [fin[i] if i < len(fin) else "" for i in range(14)],
    }

# ---------------- YouTube lectures (assets/youtube-lectures.js) mapped per topic ----------------
yt_map, yt_total, yt_unmatched = {}, 0, 0
yt_src = ROOT / "assets" / "youtube-lectures.js"
if yt_src.exists():
    probe = [{
        "id": t["id"], "title": t["title"], "folder": t["shortTitle"], "guideFile": t["guideFile"],
        "courseFolder": next((c["folder"] for c in COURSES if c["id"] == t["course"]), ""),
        "courseName": next((c["name"] for c in COURSES if c["id"] == t["course"]), ""),
        "phase": t["phase"], "subject": t["course"],
    } for t in topics if t["course"] in ("oop", "cad", "eee", "stat", "sd")]
    yt_js = r"""
const fs = require("fs");
const src = fs.readFileSync("assets/youtube-lectures.js", "utf8");
const vStart = src.indexOf("const V = {");
const vEnd = src.indexOf("\n  };\n", vStart);
const V = new Function(src.slice(vStart, vEnd + 4) + "\nreturn V;")();
const topics = JSON.parse(fs.readFileSync(0, "utf8"));
const has = (ctx, ...ws) => ws.some(w => ctx.indexOf(w) !== -1);
/* Topic-aware routing over the lecture library's V map (same approach as pickVideos()
   in the library, with keyword collisions fixed and order tuned for these guide topics). */
function pick(subject, ctx) {
  if (subject === "oop") {
    if (has(ctx, "exception")) return [V.oop_exc1, V.oop_exc2, V.oop_exc3];
    if (has(ctx, "thread", "deadlock", "executor", "synchroniz", "concurrenc")) return [V.oop_th1, V.oop_th2, V.oop_th_join, V.oop_th_sync];
    if (has(ctx, "tostring", "equals", "hashcode", "clone", "java.lang.object")) return [V.oop_cls, V.oop_param, V.oop_cbv];
    if (has(ctx, "string")) return [V.oop_str, V.oop_fin1, V.oop_cls];
    if (has(ctx, "file", "nio", "serial")) return [V.oop_file, V.oop_exc2];
    if (has(ctx, "collection", "generic", "wildcard", "jdbc")) return [V.oop_arrlist, V.oop_ll1, V.oop_hmap, V.oop_hset];
    if (has(ctx, "swing", "gui")) return [V.oop_swing1, V.oop_swing2, V.oop_swing3];
    if (has(ctx, "lambda", "stream", "pattern", "functional")) return [V.oop_lambda_bn, V.oop_lambda_en, V.oop_int1];
    if (has(ctx, "abstract", "interface")) return [V.oop_abs1, V.oop_abs2, V.oop_int1, V.oop_int2, V.oop_abs_int];
    if (has(ctx, "inherit", "poly", "override")) return [V.oop_inh, V.oop_sup, V.oop_ovl, V.oop_ovr, V.oop_poly];
    if (has(ctx, "static", "final")) return [V.oop_statv, V.oop_statm, V.oop_statb, V.oop_fin1, V.oop_fin2];
    if (has(ctx, "encap", "construct")) return [V.oop_cons, V.oop_constype, V.oop_encap, V.oop_getset];
    if (has(ctx, "access", "package")) return [V.oop_access, V.oop_getset, V.oop_encap];
    if (has(ctx, "class", "heap", "object", "aggregat", "nested")) return [V.oop_cls, V.oop_param, V.oop_cbv];
    if (has(ctx, "array", "wrapper", "casting", "varargs")) return [V.oop_dtype, V.oop_arrlist, V.oop_ctrl];
    if (has(ctx, "jvm", "basics", "intro")) return [V.oop_intro, V.oop_jvm, V.oop_first, V.oop_dtype];
    return [V.oop_intro, V.oop_cls, V.oop_inh, V.oop_poly, V.oop_exc1];
  }
  if (subject === "cad") {
    if (has(ctx, "k-map", "kmap", "logic gate", "boolean")) return [V.cad_kmap_bn, V.cad_adder_bn];
    if (has(ctx, "flip", "counter", "sequential")) return [V.cad_ff_all, V.cad_jk, V.cad_counter];
    if (has(ctx, "ieee", "float", "complement", "number system")) return [V.cad_ieee_bn1, V.cad_ieee_bn2, V.cad_ieee_bn3];
    if (has(ctx, "cache", "cam", "associative")) return [V.cad_cache1, V.cad_cache2, V.cad_cache3];
    if (has(ctx, "virtual", "paging", "page table", "page replacement")) return [V.cad_vm_bn, V.cad_vm_gs];
    if (has(ctx, "pipe", "hazard")) return [V.cad_cpu_bn, V.cad_pipe];
    if (has(ctx, "vector", "multiprocessor")) return [V.cad_cpu_bn, V.cad_pipe];
    if (has(ctx, "booth", "division", "multiplication")) return [V.cad_booth, V.cad_adder_bn];
    if (has(ctx, "dma", "interrupt", "i/o", "i-o")) return [V.cad_dma1, V.cad_dma2];
    if (has(ctx, "rtl", "bus", "micro", "multiplexer", "tri-state")) return [V.cad_intro_bn, V.cad_bus, V.cad_rtl];
    if (has(ctx, "addressing", "risc", "cisc", "instruction", "cpu", "register")) return [V.cad_cpu_bn, V.cad_addr, V.cad_risc, V.cad_inst];
    return [V.cad_intro_bn, V.cad_vn, V.cad_bus, V.cad_basic_bn];
  }
  if (subject === "eee") {
    if (has(ctx, "op-amp", "opamp", "operational")) return [V.eee_opamp1, V.eee_opamp2, V.eee_opamp3];
    if (has(ctx, "mosfet", "cmos")) return [V.eee_mosfet, V.eee_jfet];
    if (has(ctx, "jfet", "shockley")) return [V.eee_jfet, V.eee_mosfet];
    if (has(ctx, "filter", "ripple", "rectif")) return [V.eee_rect, V.eee_hwr];
    if (has(ctx, "clipper", "clamper")) return [V.eee_clip, V.eee_rect];
    if (has(ctx, "zener", "regulator")) return [V.eee_zener1, V.eee_zener2, V.eee_zener_math];
    if (has(ctx, "bjt", "transistor", "emitter", "collector", "small-signal", "re model", "q-point", "dc analysis", "amplifier", "configurations", "voltage-divider")) return [V.eee_bjt_ce, V.eee_bjt_em, V.eee_bjt_vd, V.eee_bjt_re];
    return [V.eee_diode1, V.eee_depl, V.eee_bias, V.eee_iv];
  }
  if (subject === "stat") {
    if (has(ctx, "hypothesis", "z-test", "t-test", "markov", "stochastic", "p-value", "central limit")) return [V.st_ci, V.st_hyp, V.st_pval];
    if (has(ctx, "normal", "z-score")) return [V.st_norm, V.st_dist_all, V.st_ci];
    if (has(ctx, "binomial", "bernoulli", "random variable", "probability distribution")) return [V.st_dist_all, V.st_binom, V.st_pois, V.st_norm];
    if (has(ctx, "poisson")) return [V.st_pois, V.st_dist_all];
    if (has(ctx, "bayes", "conditional", "probability")) return [V.st_cond, V.st_bayes1, V.st_bayes2];
    if (has(ctx, "regress")) return [V.st_reg, V.st_corr1];
    if (has(ctx, "skew", "kurtos", "moment", "box", "symmetry")) return [V.st_skew1, V.st_skew2];
    if (has(ctx, "correlat", "pearson", "spearman")) return [V.st_corr1, V.st_corr2, V.st_reg];
    if (has(ctx, "variance", "standard deviation", "dispersion", "chebyshev", "range", "mean deviation", "quartile", "cv")) return [V.st_all, V.st_sd];
    return [V.st_ct, V.st_gfd, V.st_all];
  }
  if (subject === "sd") {
    if (has(ctx, "climate", "paris", "kyoto", "cop", "greenhouse", "carbon", "footprint", "global warming", "ekc", "kuznets")) return [V.sd_clim_bn, V.sd_full_ch, V.sd_green];
    if (has(ctx, "renewable", "energy", "waste", "circular", "green", "transport", "sustainab", "forestry", "agriculture", "water", "building", "construction", "eia", "biodiversity", "ecosystem")) return [V.sd_green, V.sd_clim_bn, V.sd_full_ch];
    if (has(ctx, "govern", "bangladesh", "delta", "ngo", "csr", "esg")) return [V.sd_sdg2, V.sd_bd_gov, V.sd_sdg1];
    return [V.sd_sdg1, V.sd_sdg2, V.sd_sdg3, V.sd_sdg_mem, V.sd_sdg_en];
  }
  return [];
}
const out = {}; let total = 0, unmatched = 0;
for (const t of topics) {
  const ctx = [(t.title || ""), (t.folder || "")].join(" ").toLowerCase();
  let vids = [];
  try { vids = pick(t.subject, ctx) || []; } catch (e) { vids = []; }
  const seen = new Set(); const clean = [];
  for (const v of vids) {
    if (!v || !v.url || seen.has(v.url)) continue;
    const m = /(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/.exec(v.url);
    if (!m) continue;
    seen.add(v.url);
    clean.push({ id: m[1], title: v.title || "", ch: v.ch || "", dur: v.dur || "", lang: v.lang || "", url: v.url, note: v.note || "" });
  }
  if (clean.length) { out[t.id] = clean; total += clean.length; } else unmatched++;
}
process.stdout.write(JSON.stringify({ out, total, unmatched }));
"""
    try:
        rr = subprocess.run(["node", "-e", yt_js], cwd=str(ROOT), input=json.dumps(probe).encode("utf-8"),
                            capture_output=True, timeout=90)
        yres = json.loads(rr.stdout.decode("utf-8"))
        yt_map, yt_total, yt_unmatched = yres.get("out", {}), yres.get("total", 0), yres.get("unmatched", 0)
        print(f"youtube: {len(yt_map)} topics mapped, {yt_total} video links, {yt_unmatched} theory topics unmatched")
    except Exception as e:
        print("youtube mapping failed:", e)
for t in topics:
    t["videos"] = yt_map.get(t["id"], [])
print("  topics with video:", sum(1 for t in topics if t.get("videoHref")), "| with youtube:", sum(1 for t in topics if t["videos"]))

data = {
 "courses": COURSES, "topics": topics, "questions": questions, "resources": resources,
 "pattern": PATTERN, "assessSuggest": ASSESS_SUGGEST, "planner": planner,
 "meta": {
   "nodeOk": node_ok, "topicCount": len(topics), "questionCount": len(questions),
   "generatedFrom": "Local Guide HTML files + assets/oop-studio-*.js + assets/flashcards-data.js + Master Report §4.1/§5 (pattern/suggestions only)",
   "flags": [
     "No current-section instruction file (teacher notice for CSE-66 section) was found in the uploaded folders — exam pattern shown is past-paper-derived (Master Report §4.1). If your section notice differs, the section notice wins.",
     "Master Report (older) says OOP Lab & Circuit Lab folders were empty; the CURRENT folders 06/07 contain experiment guides — this app follows the current files and flags the conflict.",
     "PDFs are linked as originals in Resources; their pages were NOT OCR-transcribed into reading text. Page numbers are shown only where a guide itself states them (PYQ reference sections).",
     "Java code was NOT re-run in this build environment (no JDK installed). Tracing answers carry the source guide's claim where stated.",
     "External links inside guides are labelled Supplemental and are not treated as this section's syllabus.",
   ],
 },
}
# strip heavy fields from topics sent to client? keep sections (needed for reading)
# strip emoji/pictographs from generated content (professional look; data text itself unchanged otherwise)
EMOJI_RE = re.compile(r"[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u2B00-\u2BFF\u2300-\u23FF\u2B1B\u2B1C\u2934\u2935]")
def strip_emoji(o):
    if isinstance(o, str): return EMOJI_RE.sub("", o)
    if isinstance(o, list): return [strip_emoji(x) for x in o]
    if isinstance(o, dict): return {k: strip_emoji(v) for k, v in o.items()}
    return o
data = strip_emoji(data)
payload = json.dumps(data, ensure_ascii=False).replace("</", "<\\/")
counts = {}
for c in COURSES:
    counts[c["id"]] = dict(
        topics=sum(1 for t in topics if t["course"]==c["id"]),
        midTopics=sum(1 for t in topics if t["course"]==c["id"] and t["phase"]=="Mid"),
        finTopics=sum(1 for t in topics if t["course"]==c["id"] and t["phase"]=="Final"),
        questions=sum(1 for q in questions if q["course"]==c["id"]),
        resources=len(resources[c["id"]]),
    )
print("topics:", len(topics), "questions:", len(questions), "node:", node_ok)
for k,v in counts.items(): print(" ", k, v)

TEMPLATE = r"""<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="description" content="Private self-study hub for Leading University CSE-66, Semester 5. Source-backed reading topics, practice, mocks and study tracking. Data stays on this device.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230891b2'/%3E%3Ctext x='32' y='44' font-family='Arial,sans-serif' font-size='30' font-weight='700' fill='white' text-anchor='middle'%3ES5%3C/text%3E%3C/svg%3E">
<title>CSE-66 • Semester 5 Study Hub</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Hind+Siliguri:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet"><style>
:root{--bg:#faf8f4;--card:#ffffff;--ink:#1c2430;--mut:#5c6a7d;--acc:#0f766e;--acc2:#115e59;--line:#e3ded2;--bad:#b91c1c;--warn:#b45309;--ok:#15803d;--soft:#eef6f4}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.65 "Noto Sans Bengali","Hind Siliguri","Segoe UI",system-ui,sans-serif}
:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
a{color:var(--acc2)} code,pre{font-family:ui-monospace,Consolas,monospace}
.topbar{position:sticky;top:0;z-index:20;background:var(--card);border-bottom:1px solid var(--line)}
.topbar-in{max-width:68rem;margin:auto;display:flex;gap:.6rem;align-items:center;flex-wrap:wrap;padding:.6rem 1rem}
.brand{font-weight:800;font-size:1.05rem} .brand small{display:block;font-weight:400;color:var(--mut);font-size:.72rem}
nav.tabs{display:flex;gap:.35rem;flex-wrap:wrap;margin-left:auto}
button,.btn{display:inline-flex;align-items:center;gap:.3rem;padding:.5rem .9rem;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;font:inherit;font-size:.92rem;text-decoration:none}
button:hover,.btn:hover{border-color:var(--acc)}
.btn-p{background:var(--acc);color:#fff;border-color:var(--acc)} .btn-p:hover{background:var(--acc2)}
.btn-danger{background:#fef2f2;border-color:#fecaca;color:var(--bad)}
.wrap{max-width:68rem;margin:auto;padding:1rem}
h1{font-size:clamp(1.5rem,3.4vw,2.1rem);line-height:1.25;margin:.4rem 0} h2{margin:1.4rem 0 .5rem;font-size:1.25rem} h3{margin:1.1rem 0 .4rem}
.mut{color:var(--mut)} .small{font-size:.85rem}
.chips{display:flex;gap:.5rem;flex-wrap:wrap;margin:.4rem 0 1rem}
.chip{background:var(--soft);border:1px solid #cfe3de;border-radius:999px;padding:.25rem .8rem;font-size:.85rem}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(16.5rem,1fr));gap:1rem}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:1rem 1.1rem}
.card h3{margin:.1rem 0 .3rem} .card .code{color:var(--acc2);font-weight:700;font-size:.8rem;letter-spacing:.03em}
.bar{height:.5rem;background:#eee7d8;border-radius:99px;overflow:hidden;margin:.5rem 0} .bar>i{display:block;height:100%;background:var(--acc)}
.row{display:flex;gap:.6rem;flex-wrap:wrap;align-items:center} .sp{flex:1}
.row>label{min-width:0;max-width:100%} .row label>select,.row label>input{max-width:100%;min-width:0} .row select{max-width:100%;min-width:0}
input,select,textarea{padding:.55rem .8rem;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--ink);font:inherit;font-size:.95rem;max-width:100%}
textarea{width:100%;min-height:5.5rem} input[type=search]{flex:1;min-width:12rem}
table{width:100%;border-collapse:collapse;background:var(--card)} th,td{border:1px solid var(--line);padding:.45rem .6rem;text-align:left;font-size:.92rem;vertical-align:top}
th{background:var(--soft)}
.topic-list{display:grid;gap:.55rem;grid-template-columns:minmax(0,1fr)} .topic-item{display:flex;gap:.7rem;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:.65rem .9rem;width:100%;min-width:0;text-align:left}
.topic-item:hover{border-color:var(--acc)} .topic-item .tt{flex:1;min-width:0;overflow-wrap:anywhere} .topic-item small{display:block;color:var(--mut);overflow-wrap:anywhere} .topic-item>.badge,.topic-item>.chip{flex:none}
.article a,.article p,.article li,.sup a,.sup p,.sourcebox a,.sourcebox{overflow-wrap:anywhere}
.badge{font-size:.72rem;font-weight:700;padding:.12rem .55rem;border-radius:99px;background:#e2e8f0;color:#334155;white-space:nowrap}
.b-mid{background:#dbeafe;color:#1e40af} .b-final{background:#ede9fe;color:#5b21b6} .b-lab{background:#fef3c7;color:#92400e}
.b-done{background:#dcfce7;color:#166534} .b-learn{background:#fef9c3;color:#854d0e} .b-prac{background:#dbeafe;color:#1e40af}
.article{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:1.1rem 1.3rem;max-width:46rem}
.article p,.article li{max-width:42em} .article pre{background:#0f172a;color:#e2e8f0;border-radius:12px;padding:.9rem;overflow-x:auto;font-size:.9rem}
.article code{background:#f1f5f9;border-radius:5px;padding:.05rem .3rem} .article pre code{background:none;padding:0}
.sourcebox{background:#fffbeb;border:1px solid #fde68a;border-radius:12px;padding:.8rem 1rem;font-size:.9rem}
.firstbox{background:var(--soft);border:1px solid #cfe3de;border-radius:12px;padding:.8rem 1rem}
details.sup{background:#f8fafc;border:1px dashed var(--line);border-radius:12px;padding:.6rem 1rem}
.qcard{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:1rem 1.2rem;margin:1rem 0}
.opt{display:flex;gap:.6rem;align-items:flex-start;border:1px solid var(--line);border-radius:10px;padding:.55rem .8rem;margin:.45rem 0;cursor:pointer;background:#fff}
.opt:hover{border-color:var(--acc)} .opt input{margin-top:.25rem}
.ansbox{border-radius:12px;padding:.8rem 1rem;margin-top:.7rem} .ans-ok{background:#f0fdf4;border:1px solid #bbf7d0} .ans-bad{background:#fef2f2;border:1px solid #fecaca}
.tag{font-size:.72rem;font-weight:700;border-radius:99px;padding:.1rem .5rem;background:#e2e8f0}
.tag-past{background:#fee2e2;color:#991b1b} .tag-ad{background:#fef3c7;color:#92400e} .tag-orig{background:#dcfce7;color:#166534}
.timer{font-size:2rem;font-weight:800;font-variant-numeric:tabular-nums}
.flag{background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:.6rem .9rem;font-size:.9rem;margin:.5rem 0}
.pl{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:.7rem .9rem}
.pl-off{background:#ecfdf5;border-color:#a7f3d0} .pl-per{background:#fef3c7;border-color:#fde68a}
.slot{display:grid;grid-template-columns:3.2rem 1fr;gap:.5rem;align-items:center;margin:.35rem 0}
.slot input{width:100%}
.hide{display:none!important} .center{text-align:center} .mt{margin-top:1rem}
footer{color:var(--mut);font-size:.85rem;text-align:center;padding:2rem 1rem}
@media(max-width:640px){.wrap{padding:.7rem}.article{padding:.9rem}.slot{grid-template-columns:2.6rem 1fr}nav.tabs{margin-left:0}}
</style>
<style id="design-v2">
:root{--bg:#e6f4f7;--card:#ffffff;--ink:#173a44;--mut:#527383;--acc:#0891b2;--acc2:#0e7490;--line:#bcdde6;--soft:#e2f4f8;--side:#e9f6f8}
[data-theme="dark"]{--bg:#0a1620;--card:#12242f;--ink:#e6f2f5;--mut:#9db8c2;--acc:#22d3ee;--acc2:#67e8f9;--line:#1f3d4a;--soft:#12303e;--side:#0c1c28}
[data-theme="dark"] input,[data-theme="dark"] select,[data-theme="dark"] textarea{background:#0f1930;color:var(--ink)}
[data-theme="dark"] .article pre{background:#070d1a}
[data-theme="dark"] .tag{background:#22304d;color:#c7d2e4}
[data-theme="dark"] .sourcebox{background:#2a2113;border-color:#8a6d2f;color:#f3e5c3}
[data-theme="dark"] .flag{background:#2a2113;border-color:#8a6d2f;color:#f3e5c3}
[data-theme="dark"] .ans-ok{background:#0f2b1d;border-color:#1e5c3a}
[data-theme="dark"] .ans-bad{background:#31151a;border-color:#7a2b36}
html,body{overflow-x:clip}
body{background:var(--bg);color:var(--ink)}
.layout{display:flex;align-items:flex-start;max-width:none}
.sidebar{width:238px;flex:0 0 238px;position:sticky;top:0;height:100vh;height:100dvh;background:var(--side);border-right:1px solid var(--line);padding:1.1rem .9rem;display:flex;flex-direction:column;gap:.9rem;z-index:30}
.sidebar .brand{font-size:1rem;line-height:1.3}
.side-nav{display:flex;flex-direction:column;gap:.3rem}
.side-nav button{justify-content:flex-start;border-color:transparent;background:transparent}
.side-nav button.btn-p{background:var(--acc);color:#fff}
.maincol{flex:1;min-width:0}
.topbar{background:var(--card)}
.topbar-in{max-width:none}
#pageTitle{font-weight:800;font-size:1.05rem;white-space:nowrap}
.head-search{position:relative;flex:1;max-width:26rem;min-width:10rem}
.head-search input{width:100%}
.head-results{position:absolute;top:calc(100% + 6px);left:0;right:0;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(15,23,42,.18);padding:.4rem;z-index:40;max-height:22rem;overflow:auto}
.head-results button{width:100%;justify-content:flex-start;border:none;text-align:left}
.scrollx{overflow-x:auto;max-width:100%}
.scrollx table{min-width:26rem}
.article{max-width:47rem}
.article table{border-collapse:collapse}
.card,.topic-item,.qcard{border-radius:14px}
button,.btn,.topic-item,.card{transition:background-color .15s ease,border-color .15s ease}
.continue-card{background:linear-gradient(135deg,var(--soft),var(--card));border:2px solid var(--acc);padding:1.4rem}
.continue-card h2{font-size:1.5rem;margin:.2rem 0 .6rem}
.next-action{font-weight:700;color:var(--acc2)}
.bar>i{background:var(--acc)}
@media (prefers-reduced-motion: reduce){*{transition:none!important;animation:none!important}html{scroll-behavior:auto}}
@media (max-width:900px){
 .layout{flex-direction:column;align-items:stretch}
 .maincol{width:100%;max-width:100%;align-self:stretch}
 .sidebar{width:100%;flex:none;height:auto;position:static;padding:.55rem .7rem;gap:.4rem;border-right:none;border-bottom:1px solid var(--line)}
 .sidebar .brand small{display:none}
 .side-nav{flex-direction:row;overflow-x:auto;padding-bottom:.15rem}
 .side-nav button{flex:0 0 auto;white-space:nowrap}
 .topbar-in{gap:.45rem}
 #pageTitle{font-size:.95rem}
 .head-search{order:5;flex-basis:100%;max-width:none}
}
</style>
<style id="design-v3">
/* ---- Typography (fluid rem) ---- */
html{font-size:clamp(16px,15px + 0.3vw,18px)}
body{font-family:'Inter','Hind Siliguri',sans-serif;font-size:1rem;line-height:1.75;font-weight:400;letter-spacing:normal;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
h1{font-size:clamp(1.45rem,4.5vw,2rem);font-weight:800;line-height:1.3}
h2{font-size:clamp(1.15rem,3vw,1.4rem);font-weight:700;line-height:1.4}
h3{font-size:clamp(1.02rem,2.4vw,1.18rem);font-weight:700;line-height:1.45}
h1,h2,h3,.brand{overflow-wrap:break-word;letter-spacing:normal}
label,.badge,.tag,.code{font-weight:600}
.code{letter-spacing:normal}
code{font-family:'JetBrains Mono',monospace;background-color:#f3f4f6;padding:2px 6px;border-radius:4px;font-size:.92em}
pre{font-family:'JetBrains Mono',monospace;font-size:.92em}
.article{line-height:1.8}
.article pre{overflow-x:auto;max-width:100%}
/* ---- Touch targets >=44px ---- */
button,.btn{min-height:44px}
input:not([type="checkbox"]):not([type="radio"]),select{min-height:44px}
.opt{min-height:44px;align-items:center}
.topic-item{min-height:48px}
.slot input{min-height:44px}
/* ---- Glass surfaces (solid fallback first, blur enhanced) ---- */
body{background:
 radial-gradient(42rem 26rem at 8% -6%, color-mix(in srgb,var(--acc) 22%, transparent), transparent 65%),
 radial-gradient(38rem 24rem at 96% 4%, rgba(34,211,238,.16), transparent 65%),
 var(--bg);background-attachment:fixed}
.sidebar{background:var(--side);background:color-mix(in srgb,var(--side) 78%, transparent);-webkit-backdrop-filter:blur(14px) saturate(1.25);backdrop-filter:blur(14px) saturate(1.25);border-right:1px solid color-mix(in srgb,var(--line) 75%, transparent)}
.topbar{background:var(--card);background:color-mix(in srgb,var(--card) 76%, transparent);-webkit-backdrop-filter:blur(14px) saturate(1.25);backdrop-filter:blur(14px) saturate(1.25)}
.card,.topic-item{background:var(--card);background:color-mix(in srgb,var(--card) 80%, transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid color-mix(in srgb,var(--line) 80%, transparent);box-shadow:0 6px 22px rgba(15,23,42,.07)}
.continue-card{background:var(--card);background:color-mix(in srgb,var(--acc) 14%, var(--card) 86%);border:2px solid var(--acc)}
.article,.qcard{background:var(--card);-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 4px 18px rgba(15,23,42,.06)}
.head-results{background:var(--card);background:color-mix(in srgb,var(--card) 92%, transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))){
 .sidebar,.topbar,.card,.topic-item,.continue-card,.head-results{background:var(--card)}
}
[data-theme="dark"] .card,[data-theme="dark"] .topic-item{box-shadow:0 6px 22px rgba(0,0,0,.35)}
/* ---- Responsive ---- */
.grid{grid-template-columns:repeat(auto-fill,minmax(min(16.5rem,100%),1fr))}
@media (max-width:480px){
 .grid{grid-template-columns:1fr}
 .wrap{padding:.65rem}
 .topbar-in{padding:.5rem .65rem}
 .card{padding:.85rem .95rem}
 .slot{grid-template-columns:2.6rem 1fr}
}
@media (min-width:481px) and (max-width:900px){.grid{grid-template-columns:repeat(2,1fr)}}
@media (prefers-reduced-motion: reduce){body{background-attachment:scroll}}
@media (max-width:900px){.sidebar>p{display:none}}
/* ---- Embedded Video.html panel (topic page) ---- */
details.video-embed{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:.7rem .9rem;max-width:47rem}
details.video-embed summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center;gap:.4rem}
details.video-embed iframe{display:block;width:100%;height:clamp(420px,72vh,680px);border:1px solid var(--line);border-radius:12px;background:#fff;margin-top:.6rem}
/* ---- YouTube lecture embeds (topic page) ---- */
details.yt-embed{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:.7rem .9rem;max-width:56rem}
details.yt-embed summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center;gap:.4rem}
.yt-grid{display:grid;gap:.9rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));margin-top:.7rem}
.yt-card{background:var(--bg2,var(--card));border:1px solid var(--line);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;min-width:0}
.yt-frame{position:relative;aspect-ratio:16/9;background:#000}
.yt-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.yt-meta{padding:.55rem .7rem .65rem;display:flex;flex-direction:column;gap:.2rem;font-size:.92rem;line-height:1.4;min-width:0}
.yt-meta strong{font-size:.95rem;overflow-wrap:anywhere}
.yt-meta a{align-self:flex-start;min-height:32px;display:inline-flex;align-items:center;font-weight:600}
@media (max-width:640px){details.yt-embed,details.video-embed{padding:.55rem .6rem}}
/* ===== Animation layer (motion design) =====
   Entry stagger, hover lift/shine, animated glass backdrop, progress shimmer.
   All movement is transform/opacity only (GPU-friendly, no layout thrash),
   and everything is disabled under prefers-reduced-motion below. */
body::before,body::after{content:"";position:fixed;border-radius:50%;pointer-events:none;z-index:-1;filter:blur(70px);opacity:.55;will-change:transform}
body::before{width:34rem;height:34rem;left:-10rem;top:-12rem;background:radial-gradient(circle,color-mix(in srgb,var(--acc) 45%,transparent),transparent 68%);animation:blobFloat 18s ease-in-out infinite alternate}
body::after{width:30rem;height:30rem;right:-11rem;bottom:-13rem;background:radial-gradient(circle,rgba(34,211,238,.38),transparent 68%);animation:blobFloat 22s ease-in-out infinite alternate-reverse}
@keyframes blobFloat{from{transform:translate3d(0,0,0) scale(1)}to{transform:translate3d(3.5rem,2.5rem,0) scale(1.12)}}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
@keyframes popIn{from{opacity:0;transform:scale(.97) translateY(8px)}to{opacity:1;transform:scale(1) translateY(0)}}
@keyframes barGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes shimmer{from{background-position:200% 0}to{background-position:-200% 0}}
@keyframes pulseGlow{0%,100%{box-shadow:0 0 0 0 color-mix(in srgb,var(--acc) 35%,transparent)}50%{box-shadow:0 0 0 6px color-mix(in srgb,var(--acc) 0%,transparent)}}
@keyframes gradShift{from{background-position:0% 50%}to{background-position:200% 50%}}
@keyframes spinOnce{from{transform:rotate(0)}to{transform:rotate(360deg)}}
/* Page entry: new view content animates in */
#app>*{animation:fadeUp .45s cubic-bezier(.22,.8,.32,1) backwards}
#app>.grid>.card,#app .topic-list>.topic-item{animation:popIn .4s cubic-bezier(.22,.8,.32,1) backwards}
.grid>.card:nth-child(2),.topic-list>.topic-item:nth-child(2){animation-delay:.05s}
.grid>.card:nth-child(3),.topic-list>.topic-item:nth-child(3){animation-delay:.1s}
.grid>.card:nth-child(4),.topic-list>.topic-item:nth-child(4){animation-delay:.15s}
.grid>.card:nth-child(5),.topic-list>.topic-item:nth-child(5){animation-delay:.2s}
.grid>.card:nth-child(6),.topic-list>.topic-item:nth-child(6){animation-delay:.25s}
.grid>.card:nth-child(n+7),.topic-list>.topic-item:nth-child(n+7){animation-delay:.3s}
/* Cards: lift + glow on hover (never while editing inside) */
.card,.qcard,.yt-card,.video-embed,.yt-embed{transition:transform .22s ease,box-shadow .22s ease,border-color .22s ease,background-color .35s ease,color .35s ease}
.card:hover,.qcard:hover{transform:translateY(-3px);box-shadow:0 14px 34px rgba(15,23,42,.13);border-color:color-mix(in srgb,var(--acc) 45%,var(--line))}
.card:focus-within,.qcard:focus-within{transform:none}
.continue-card{background-image:linear-gradient(120deg,color-mix(in srgb,var(--acc) 16%,transparent),transparent 40%,color-mix(in srgb,var(--acc2) 14%,transparent) 70%,transparent);background-size:200% 100%;animation:gradShift 7s linear infinite}
.continue-card:hover{box-shadow:0 16px 40px color-mix(in srgb,var(--acc) 24%,transparent)}
/* Buttons: press feel + shine sweep on primary */
button,.btn{transition:transform .15s ease,box-shadow .15s ease,background-color .15s ease,border-color .15s ease;position:relative}
button:hover,.btn:hover{transform:translateY(-1px)}
button:active,.btn:active{transform:translateY(0) scale(.98)}
.btn-p{overflow:hidden;box-shadow:0 4px 14px color-mix(in srgb,var(--acc) 32%,transparent)}
.btn-p:hover{box-shadow:0 8px 22px color-mix(in srgb,var(--acc) 38%,transparent)}
.btn-p::after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.45) 50%,transparent 65%);transform:translateX(-120%);pointer-events:none}
.btn-p:hover::after{transform:translateX(120%);transition:transform .55s ease}
/* Sidebar nav */
.side-nav button{transition:transform .18s ease,background-color .18s ease,color .18s ease}
.side-nav button:hover{transform:translateX(4px)}
.side-nav button.btn-p{animation:pulseGlow 2.6s ease-in-out infinite}
.brand{transition:opacity .2s ease}
/* Topic rows */
.topic-item{transition:transform .18s ease,box-shadow .18s ease,border-color .18s ease,background-color .35s ease}
.topic-item:hover{transform:translateX(4px);border-color:color-mix(in srgb,var(--acc) 50%,var(--line));box-shadow:0 8px 22px rgba(15,23,42,.1)}
.topic-item:active{transform:scale(.995)}
/* Progress bars: grow + moving sheen */
.bar>i{transform-origin:left center;animation:barGrow .8s cubic-bezier(.22,.8,.32,1) both;position:relative;background-image:linear-gradient(100deg,var(--acc) 40%,color-mix(in srgb,#fff 55%,var(--acc)) 50%,var(--acc) 60%);background-size:200% 100%;animation:barGrow .8s cubic-bezier(.22,.8,.32,1) both,shimmer 2.4s linear infinite}
/* YouTube / video cards */
.yt-card:hover{transform:translateY(-4px);box-shadow:0 16px 36px rgba(15,23,42,.16);border-color:color-mix(in srgb,var(--acc) 45%,var(--line))}
.yt-frame iframe{transition:opacity .3s ease}
.yt-card:hover .yt-frame{background:#111}
details.yt-embed[open],details.video-embed[open]{animation:popIn .35s ease backwards}
details.yt-embed summary,details.video-embed summary{transition:color .18s ease}
details.yt-embed summary:hover,details.video-embed summary:hover{color:var(--acc2)}
/* Tabs + inputs */
[role="tab"]{transition:transform .15s ease,background-color .15s ease}
[role="tab"]:hover{transform:translateY(-1px)}
input,select,textarea{transition:border-color .18s ease,box-shadow .18s ease}
input:focus,select:focus,textarea:focus{box-shadow:0 0 0 3px color-mix(in srgb,var(--acc) 22%,transparent)}
/* Theme + view colour transitions */
body,.sidebar,.topbar{transition:background-color .35s ease,border-color .35s ease,color .35s ease}
/* Timer running pulse (class added by JS when timer runs) */
.timer.running{animation:pulseGlow 1.6s ease-in-out infinite}
/* Spinner utility (any .spin element) */
.spin{animation:spinOnce .9s linear infinite;display:inline-block}
/* ===== Professional polish: measure, justify, hover, reveal ===== */
:root{--measure:46rem;--sp-xs:.5rem;--sp-sm:.75rem;--sp-md:1rem;--sp-lg:1.5rem}
.ic{width:1.08em;height:1.08em;flex:none;vertical-align:-.18em}
h1,h2,h3{letter-spacing:normal;text-wrap:balance}
.topic-title{max-width:var(--measure);line-height:1.25}
.article{max-width:var(--measure);text-align:left}
.article p,.article li{text-align:justify;text-justify:inter-word;overflow-wrap:break-word}
.article h2,.article h3,.firstbox li{text-align:left}
.firstbox ul{margin:.4rem 0;padding-left:1.25rem}
.firstbox li{margin:.35rem 0}
.objbox{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--acc);border-radius:12px;padding:.85rem 1.05rem;margin:.9rem 0;max-width:var(--measure)}
.objbox p{margin:.3rem 0 0;text-align:justify;text-justify:inter-word}
.lab{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--acc2)}
.srclabel{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--acc2);background:var(--soft);border:1px solid color-mix(in srgb,var(--acc) 25%,var(--line));padding:.18rem .55rem;border-radius:999px;margin-right:.5rem;vertical-align:middle}
.steps{display:flex;flex-wrap:wrap;gap:var(--sp-xs);margin:.85rem 0;padding:0;counter-reset:step;list-style:none}
.steps li{counter-increment:step;display:flex;align-items:center;gap:.5rem;background:var(--card);border:1px solid var(--line);border-radius:999px;padding:.42rem .85rem .42rem .45rem;font-size:.9rem;font-weight:600;transition:transform .18s ease,border-color .18s ease}
.steps li::before{content:counter(step);width:1.5rem;height:1.5rem;flex:none;border-radius:50%;background:var(--acc);color:#fff;display:grid;place-items:center;font-size:.8rem;font-weight:700}
.steps li:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--acc) 45%,var(--line))}
.worked{background:color-mix(in srgb,var(--soft) 55%,transparent);border:1px solid color-mix(in srgb,var(--acc) 30%,var(--line));border-radius:14px;padding:1rem 1.15rem;margin:1.2rem 0}
.worked h2{margin-top:0}
.worked h3:first-of-type{margin-top:.2rem}
/* Links: animated underline */
.article a,.sourcebox a,.yt-meta a,.sup a{text-decoration:none;background-image:linear-gradient(currentColor,currentColor);background-size:0% 1.5px;background-repeat:no-repeat;background-position:0 100%;transition:background-size .25s ease,color .18s ease;padding-bottom:1px}
.article a:hover,.sourcebox a:hover,.yt-meta a:hover,.sup a:hover{background-size:100% 1.5px}
/* Tables + chips + inputs hover */
table tbody tr{transition:background-color .15s ease}
table tbody tr:hover td{background:color-mix(in srgb,var(--soft) 65%,transparent)}
.chip{transition:transform .18s ease,border-color .18s ease}
.chip:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--acc) 45%,var(--line))}
input:hover,select:hover,textarea:hover{border-color:color-mix(in srgb,var(--acc) 40%,var(--line))}
.side-nav button:hover{background:var(--soft)}
.topic-item::after{content:"›";font-size:1.35rem;line-height:1;color:var(--mut);flex:none;transition:transform .18s ease,color .18s ease}
.topic-item:hover::after{transform:translateX(3px);color:var(--acc2)}
.opt:hover{border-color:color-mix(in srgb,var(--acc) 45%,var(--line));transform:translateY(-1px)}
.opt{transition:transform .15s ease,border-color .15s ease,background-color .15s ease}
/* Details chevron + play marker */
details>summary{list-style:none}
details>summary::-webkit-details-marker{display:none}
details>summary::after{content:"›";display:inline-block;margin-left:.5rem;font-size:1.25em;line-height:1;transition:transform .2s ease;color:var(--acc2)}
details[open]>summary::after{transform:rotate(90deg)}
details.yt-embed>summary::before,details.video-embed>summary::before{content:"";flex:none;border-left:10px solid var(--acc2);border-top:6px solid transparent;border-bottom:6px solid transparent;margin-right:.15rem}
/* Flag badge (CSS exclamation, no emoji in text) */
.flag{position:relative;padding-left:2.7rem}
.flag::before{content:"!";position:absolute;left:.85rem;top:.85rem;width:1.45rem;height:1.45rem;border-radius:50%;background:var(--warn);color:#fff;font-weight:800;font-size:.9rem;display:grid;place-items:center;line-height:1}
/* Scroll reveal (JS adds .in when visible) */
.reveal{opacity:0;transform:translateY(18px);transition:opacity .55s ease,transform .55s cubic-bezier(.22,.8,.32,1),box-shadow .22s ease,border-color .22s ease}
.reveal.in{opacity:1;transform:translateY(0)}
.card.reveal.in:hover{transform:translateY(-3px)}
@keyframes viewIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
#app.view-enter{animation:viewIn .38s cubic-bezier(.22,.8,.32,1) backwards}
.tilt{transform-style:preserve-3d;will-change:transform}
@media (max-width:640px){.steps li{padding:.38rem .7rem .38rem .4rem;font-size:.86rem}.worked{padding:.85rem .9rem}}
@media (prefers-reduced-motion: reduce){.reveal{opacity:1;transform:none;transition:none}#app.view-enter{animation:none}.topic-item::after{transition:none}}
/* ===== Liquid glass + 3D (pale cyan backdrop like reference) ===== */
html{scrollbar-color:rgba(8,145,178,.65) transparent}
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-thumb{background:linear-gradient(180deg,rgba(103,232,249,.85),rgba(8,145,178,.85));border-radius:99px;border:2px solid transparent;background-clip:padding-box}
::-webkit-scrollbar-track{background:transparent}
body{background:
 radial-gradient(46rem 28rem at 12% -8%,rgba(34,211,238,.34),transparent 62%),
 radial-gradient(40rem 26rem at 92% 0%,rgba(45,212,191,.26),transparent 62%),
 radial-gradient(52rem 32rem at 50% 115%,rgba(56,189,248,.22),transparent 65%),
 linear-gradient(180deg,#ffffff 0%,#f3fbfc 14%,#e4f5f8 44%,#d6f0f5 74%,#c9ecf3 100%);
 background-attachment:fixed}
[data-theme="dark"] body{background:
 radial-gradient(46rem 28rem at 12% -8%,rgba(34,211,238,.20),transparent 62%),
 radial-gradient(40rem 26rem at 92% 0%,rgba(45,212,191,.14),transparent 62%),
 linear-gradient(180deg,#0e1e2b 0%,#0a1620 46%,#071118 100%);background-attachment:fixed}
body::before{background:radial-gradient(circle,rgba(103,232,249,.55),transparent 68%);opacity:.5}
body::after{background:radial-gradient(circle,rgba(45,212,191,.45),transparent 68%);opacity:.45}
/* Liquid glass surfaces: bright specular edge, frosted blur, layered depth */
.sidebar,.topbar,.card,.topic-item,.qcard,.article,.yt-card,.firstbox,.sourcebox,.objbox,.ansbox,.flag,.steps li,.pl,.opt,.head-results,.yt-embed,.video-embed,.sup{
 background-color:rgba(255,255,255,.62);
 background-image:linear-gradient(115deg,rgba(255,255,255,.78),rgba(255,255,255,0) 42%),linear-gradient(165deg,rgba(255,255,255,.55),rgba(255,255,255,.30) 52%,rgba(165,226,238,.38));
 -webkit-backdrop-filter:blur(18px) saturate(1.65) brightness(1.05);backdrop-filter:blur(18px) saturate(1.65) brightness(1.05);
 border:1px solid rgba(255,255,255,.85);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(8,145,178,.10),inset 0 0 28px rgba(255,255,255,.38),0 10px 28px rgba(8,145,178,.12),0 26px 52px rgba(8,145,178,.09)}
.flag{background-color:rgba(255,247,224,.66)}
.sourcebox{background-color:rgba(255,251,235,.60)}
.ans-ok{background-color:rgba(220,252,231,.55)}
.ans-bad{background-color:rgba(254,226,226,.55)}
.card,.qcard,.article,.yt-card,.firstbox,.objbox,.pl{border-radius:20px}
.topic-item,.opt,.yt-embed,.video-embed,.sup{border-radius:16px}
.sidebar{border-right:1px solid rgba(255,255,255,.70)}
.topbar{border-bottom:1px solid rgba(255,255,255,.75);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 10px 30px rgba(8,145,178,.10)}
.continue-card{background-color:rgba(255,255,255,.58);background-image:linear-gradient(115deg,rgba(255,255,255,.82),rgba(255,255,255,0) 42%),linear-gradient(135deg,rgba(103,232,249,.38),rgba(255,255,255,.30) 55%,rgba(45,212,191,.32));border:1.5px solid rgba(8,145,178,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(8,145,178,.12),inset 0 0 34px rgba(255,255,255,.40),0 18px 44px rgba(8,145,178,.20),0 34px 64px rgba(8,145,178,.12)}
/* 3D depth: grid perspective, stronger hover lift + shadow */
.grid{perspective:1200px}
.card:hover,.qcard:hover{transform:translateY(-4px) scale(1.01);box-shadow:inset 0 1px 0 rgba(255,255,255,.95),inset 0 -1px 0 rgba(8,145,178,.10),inset 0 0 28px rgba(255,255,255,.38),0 22px 44px rgba(8,145,178,.22),0 34px 64px rgba(8,145,178,.12)}
.topic-item:hover{transform:translateX(4px) translateY(-1px) scale(1.005)}
.yt-card:hover{transform:translateY(-4px) scale(1.01)}
.card:focus-within{transform:none}
/* Liquid buttons + inputs */
.btn-p{background-image:linear-gradient(135deg,#22d3ee,#0891b2 52%,#0e7490);background-color:#0891b2;border-color:rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.65),inset 0 -2px 6px rgba(8,47,73,.25),0 10px 24px rgba(8,145,178,.38)}
.btn-p:hover{filter:brightness(1.07)}
.btn-p:active{transform:translateY(1px) scale(.98);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -1px 3px rgba(8,47,73,.3),0 5px 14px rgba(8,145,178,.30)}
button:not(.btn-p),.btn:not(.btn-p){background-color:rgba(255,255,255,.55);background-image:linear-gradient(180deg,rgba(255,255,255,.65),rgba(255,255,255,.25));border-color:rgba(255,255,255,.80);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 4px 14px rgba(8,145,178,.10);-webkit-backdrop-filter:blur(10px) saturate(1.4);backdrop-filter:blur(10px) saturate(1.4)}
.side-nav button{background:transparent;background-image:none;border-color:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}
.side-nav button.btn-p{background-image:linear-gradient(135deg,#22d3ee,#0891b2 52%,#0e7490)}
input,select,textarea{background-color:rgba(255,255,255,.66);background-image:linear-gradient(180deg,rgba(255,255,255,.70),rgba(255,255,255,.35));border-color:rgba(14,116,144,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.85),inset 0 -6px 14px rgba(165,226,238,.25),0 4px 12px rgba(8,145,178,.06)}
.chip,.tag{background-color:rgba(255,255,255,.62);background-image:linear-gradient(180deg,rgba(255,255,255,.75),rgba(255,255,255,.30));border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 4px 12px rgba(8,145,178,.08);-webkit-backdrop-filter:blur(8px) saturate(1.4);backdrop-filter:blur(8px) saturate(1.4)}
.badge{border:1px solid rgba(255,255,255,.65);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
/* Dark liquid glass */
[data-theme="dark"] .sidebar,[data-theme="dark"] .topbar,[data-theme="dark"] .card,[data-theme="dark"] .topic-item,[data-theme="dark"] .qcard,[data-theme="dark"] .article,[data-theme="dark"] .yt-card,[data-theme="dark"] .firstbox,[data-theme="dark"] .sourcebox,[data-theme="dark"] .objbox,[data-theme="dark"] .ansbox,[data-theme="dark"] .flag,[data-theme="dark"] .steps li,[data-theme="dark"] .pl,[data-theme="dark"] .opt,[data-theme="dark"] .head-results,[data-theme="dark"] .yt-embed,[data-theme="dark"] .video-embed,[data-theme="dark"] .sup{
 background-color:rgba(18,36,47,.62);
 background-image:linear-gradient(115deg,rgba(255,255,255,.14),rgba(255,255,255,0) 42%),linear-gradient(165deg,rgba(103,232,249,.12),rgba(255,255,255,.04) 52%,rgba(45,212,191,.10));
 border-color:rgba(165,243,252,.16);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.14),inset 0 -1px 0 rgba(0,0,0,.35),0 18px 40px rgba(0,0,0,.45)}
[data-theme="dark"] button:not(.btn-p),[data-theme="dark"] .btn:not(.btn-p){background-color:rgba(18,36,47,.62);background-image:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03));border-color:rgba(165,243,252,.18)}
[data-theme="dark"] input,[data-theme="dark"] select,[data-theme="dark"] textarea{background-color:rgba(10,25,38,.72);background-image:linear-gradient(180deg,rgba(255,255,255,.08),rgba(255,255,255,.02));border-color:rgba(165,243,252,.20)}
[data-theme="dark"] .chip,[data-theme="dark"] .tag{background-color:rgba(18,36,47,.66);background-image:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.04));border-color:rgba(165,243,252,.18)}
/* Homework checklist */
.hw-item{align-items:flex-start}
.hw-check{display:flex;gap:.7rem;align-items:flex-start;flex:1;min-width:0;cursor:pointer;min-height:44px}
.hw-check input[type="checkbox"]{width:1.35rem;height:1.35rem;flex:none;margin-top:.18rem;accent-color:var(--acc);cursor:pointer}
.hw-check .tt{flex:1;min-width:0}
.hw-item:has(input:checked){opacity:.72}
.hw-item:has(input:checked) .tt{color:var(--ok)}
@media (max-width:480px){.hw-item{flex-wrap:wrap}.hw-item>button{margin-left:auto}}
/* Inline code (user snippet values, incl. article override; code blocks stay clean) */
.article code{background-color:#f3f4f6;padding:2px 6px;border-radius:4px}
.article pre code{background:transparent;padding:0;border-radius:0}
[data-theme="dark"] code{background-color:#1c2f3f;color:#d7f0f5}
[data-theme="dark"] .article code{background-color:#1c2f3f}
[data-theme="dark"] .article pre code{background:transparent}
/* Class routine grid */
.cr-grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,21rem),1fr));perspective:1200px}
.cr-day{min-width:0}
.cr-today{border:1.5px solid color-mix(in srgb,var(--acc) 55%,var(--line));box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 18px 44px rgba(8,145,178,.20)}
.cr-row{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center;margin:.5rem 0}
.cr-row .cr-time{flex:0 1 10.5rem;min-width:7.5rem}
.cr-row select{flex:1 1 11rem;min-width:0}
.cr-row .cr-room{flex:1 1 8rem;min-width:6.5rem}
.cr-row button{flex:none}
.cr-list .row{gap:.6rem}
/* ===== Course card (spec: 360x430, white -> cyan diagonal gradient) ===== */
.subjects-grid{grid-template-columns:repeat(auto-fill,minmax(min(360px,100%),1fr));justify-items:center}
.course-card{width:min(360px,100%);max-width:360px;min-height:430px;height:100%;padding:28px;border-radius:26px;
 font-family:'Inter','Hind Siliguri',sans-serif;
 background-color:#ffffff;
 background-image:radial-gradient(130% 130% at 0% 0%,#ffffff 0%,#eef9fb 38%,#d5f1f7 72%,#bce8f1 100%);
 border:1px solid rgba(255,255,255,.8);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.95),0 18px 40px rgba(13,84,104,.12),0 6px 16px rgba(13,84,104,.07)}
.course-card:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.95),0 26px 52px rgba(13,84,104,.18),0 10px 22px rgba(13,84,104,.10)}
.course-card .code{font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#1b6679}
.course-card h3{font-size:24px;font-weight:700;color:#1e293b;margin:8px 0 0;line-height:1.25}
.course-card .next-action{font-size:16px;font-weight:600;color:#1b6679;margin:24px 0 0}
.course-card .bar{height:8px;border-radius:999px;background:#e8dfd5;margin:18px 0 0;overflow:hidden}
.course-card .bar>i{height:100%;border-radius:999px}
.course-meta{font-size:13.5px;color:#5c6f7b;margin:18px 0 0;line-height:1.45}
.course-meta.meta-2{margin-top:6px}
.course-card .row{margin-top:24px;gap:12px}
.course-card .row button{font-size:14px}
.course-card .btn-p{background-image:linear-gradient(135deg,#26b5d3,#0f7690);background-color:#0f7690;color:#fff;font-weight:700;padding:12px 22px;border-radius:999px;border:1px solid rgba(255,255,255,.55);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),inset 0 -2px 6px rgba(8,47,73,.22),0 10px 22px rgba(15,118,144,.35)}
.course-card .row button:not(.btn-p){background-color:rgba(255,255,255,.75);background-image:none;color:#1e293b;font-weight:600;padding:12px 24px;border-radius:999px;border:1px solid rgba(255,255,255,.85);box-shadow:inset 0 1px 0 #ffffff,0 6px 16px rgba(13,84,104,.08)}
.course-card .row button:not(.btn-p):hover{background-color:rgba(255,255,255,.92)}
[data-theme="dark"] .course-card{background-color:rgba(18,36,47,.72);background-image:radial-gradient(130% 130% at 0% 0%,rgba(255,255,255,.14) 0%,rgba(103,232,249,.10) 45%,rgba(45,212,191,.12) 100%);border-color:rgba(165,243,252,.18)}
[data-theme="dark"] .course-card h3{color:#e6f2f5}
[data-theme="dark"] .course-card .code,[data-theme="dark"] .course-card .next-action{color:#67e8f9}
[data-theme="dark"] .course-meta{color:#9db8c2}
[data-theme="dark"] .course-card .row button:not(.btn-p){background-color:rgba(18,36,47,.7);color:#e6f2f5;border-color:rgba(165,243,252,.18)}
@media (max-width:400px){.course-card{padding:24px;min-height:0}}
.side-nav>a.side-link{justify-content:flex-start;border-color:transparent;background:transparent}
.side-nav>a.side-link:hover{background:var(--soft)}
/* ===== Lecture cards grid (Reading tab): compact responsive cards ===== */
.lec-wrap{width:100%;background:linear-gradient(135deg,#e0f4f8,#f4fbfd);padding:24px;border-radius:20px;border:1px solid rgba(255,255,255,.7)}
.lec-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:16px;width:100%}
.lec-card{flex:1 1 280px;min-height:150px;border-radius:18px;padding:18px;background:#ffffff;border:1px solid rgba(15,118,144,.12);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 10px 24px rgba(13,84,104,.10),0 3px 8px rgba(13,84,104,.06);display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease;animation:popIn .4s cubic-bezier(.22,.8,.32,1) backwards}
.lec-grid>.lec-card:nth-child(2){animation-delay:.05s}
.lec-grid>.lec-card:nth-child(3){animation-delay:.1s}
.lec-grid>.lec-card:nth-child(4){animation-delay:.15s}
.lec-grid>.lec-card:nth-child(5){animation-delay:.2s}
.lec-grid>.lec-card:nth-child(6){animation-delay:.25s}
.lec-grid>.lec-card:nth-child(n+7){animation-delay:.3s}
.lec-card:hover{transform:translateY(-2px);border-color:rgba(15,118,144,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 16px 32px rgba(13,84,104,.16),0 5px 12px rgba(13,84,104,.08)}
.lec-card:focus-visible{outline:none;transform:translateY(-2px);box-shadow:0 0 0 3px rgba(15,118,144,.28),0 16px 32px rgba(13,84,104,.16)}
.lec-badges{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:8px}
.lec-card .badge{font-size:11px;padding:.28rem .7rem;border-radius:999px;border:1px solid transparent}
.lec-card .badge.b-mid{background:#e0e7ff;color:#3730a3;font-weight:700}
.lec-card .badge.b-final{background:#ede9fe;color:#5b21b6;font-weight:700}
.lec-card .badge.b-lab{background:#fef3c7;color:#92400e;font-weight:700}
.lec-card .badge.b-learn{background:#fef9c3;color:#854d0e;font-weight:600}
.lec-card .badge.b-prac{background:#dbeafe;color:#1e40af;font-weight:600}
.lec-card .badge.b-done{background:#dcfce7;color:#166534;font-weight:600}
.lec-card .badge:not(.b-mid):not(.b-final):not(.b-lab):not(.b-learn):not(.b-prac):not(.b-done){background:#f1f5f9;color:#475569;font-weight:600}
.lec-title{font-size:16px;font-weight:700;color:#1e293b;margin:0 0 6px;line-height:1.35}
.lec-sub{font-size:12.5px;color:#64748b;line-height:1.4;margin:0}
.lec-open{margin-top:auto;padding-top:12px;text-align:right;font-size:13px;font-weight:600;color:#0f7690;transition:transform .18s ease}
.lec-card:hover .lec-open{transform:translateX(2px)}
[data-theme="dark"] .lec-wrap{background:linear-gradient(135deg,rgba(18,48,62,.85),rgba(10,30,42,.85));border-color:rgba(165,243,252,.14)}
[data-theme="dark"] .lec-card{background-color:rgba(18,36,47,.78);background-image:linear-gradient(165deg,rgba(103,232,249,.10),rgba(255,255,255,.03));border-color:rgba(165,243,252,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 30px rgba(0,0,0,.4)}
[data-theme="dark"] .lec-title{color:#e6f2f5}
[data-theme="dark"] .lec-sub{color:#9db8c2}
[data-theme="dark"] .lec-open{color:#67e8f9}
@media (max-width:480px){.lec-wrap{padding:16px}.lec-grid{grid-template-columns:1fr}}
/* Course cards: top-banner thumbnail variant (subject banner + glass badge) */
.banner-card{padding:0;overflow:hidden}
.card-banner-img{position:relative;height:150px;overflow:hidden;flex:none}
.card-banner-img img{width:100%;height:100%;display:block;object-fit:cover}
.card-badge{position:absolute;left:16px;bottom:12px;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#0f5b72;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.75);-webkit-backdrop-filter:blur(10px) saturate(1.5);backdrop-filter:blur(10px) saturate(1.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 6px 16px rgba(13,84,104,.14)}
.banner-card .course-body{padding:24px}
.banner-card h3{margin:0}
.banner-card .next-action{margin-top:14px}
/* Lecture cards: background watermark artwork (topic-wise, behind content) */
.lec-card.wm-lec{position:relative;overflow:hidden}
.lec-wm{position:absolute;right:-16px;bottom:-20px;width:210px;height:158px;object-fit:contain;opacity:.08;pointer-events:none;z-index:0}
.lec-inner{position:relative;z-index:1;display:flex;flex-direction:column;justify-content:space-between;flex:1;min-height:114px}
[data-theme="dark"] .lec-wm{opacity:.14}
/* ===== Sessions section (featured card + course rows + week accordion) ===== */
.feat-card{max-width:440px;padding:0;overflow:hidden;margin-bottom:1.4rem}
.feat-banner{position:relative;height:190px;overflow:hidden}
.feat-banner img{width:100%;height:100%;object-fit:cover;display:block}
.feat-badge{position:absolute;top:14px;left:14px;background:#16a34a;color:#fff;font-weight:700;font-size:13px;padding:.45rem .9rem;border-radius:10px;box-shadow:0 8px 20px rgba(22,101,52,.35)}
.feat-body{padding:20px 22px 22px}
.feat-body h3{font-size:22px;margin:0 0 1rem;color:#1e293b;line-height:1.3}
.btn-outline{display:inline-flex;align-items:center;gap:.4rem;min-height:44px;padding:11px 20px;border-radius:12px;border:1.5px solid #2563eb;color:#2563eb;background:rgba(255,255,255,.75);font-weight:700;font-size:15px;transition:background-color .18s ease,color .18s ease,transform .15s ease}
.btn-outline:hover{background:#2563eb;color:#ffffff;transform:translateY(-1px)}
.sess-list{display:grid;gap:1rem}
.sess-row{display:flex;gap:1.2rem;align-items:center;padding:18px}
.sess-thumb{flex:none;width:190px;height:122px;border-radius:14px;overflow:hidden}
.sess-thumb img{width:100%;height:100%;object-fit:cover;display:block}
.sess-mid{flex:1;min-width:0}
.sess-track{display:inline-block;background:#fff1e0;color:#c2690a;font-size:12.5px;font-weight:600;padding:.4rem .8rem;border-radius:10px;line-height:1.35}
.sess-mid h3{font-size:20px;margin:.55rem 0 .3rem;color:#1e293b}
.sess-side{flex:none;min-width:190px;border-left:1px solid var(--line);padding-left:1.2rem;display:flex;flex-direction:column;gap:.65rem;align-items:flex-start}
.sess-badge{background:#dbeafe;color:#1d4ed8;font-size:12px;padding:.3rem .8rem}
.sess-kind{display:inline-flex;align-items:center;gap:.45rem;font-weight:600;color:#334155;font-size:15px}
.sess-kind .ic{color:var(--acc2)}
.week-acc{padding:1rem 1.15rem}
.week-acc>summary{display:flex;align-items:center;cursor:pointer;list-style:none;min-height:44px}
.week-acc>summary::after{margin-left:auto}
.week-head{display:flex;flex-direction:column;gap:.15rem;min-width:0}
.week-t{font-size:18px;font-weight:700;color:#1e293b}
.week-m{font-size:13px;color:var(--mut)}
.week-items{display:grid;gap:.35rem;margin-top:.8rem}
.sess-item{display:flex;gap:.8rem;align-items:flex-start;padding:.8rem .9rem;border-radius:12px;cursor:pointer;border-left:5px solid transparent;transition:background-color .15s ease,box-shadow .15s ease}
.sess-item:hover{background:var(--soft)}
.sess-item.active{background:#ffffff;border-left-color:#2563eb;box-shadow:0 10px 26px rgba(13,84,104,.13)}
.sess-ic{flex:none;width:26px;height:26px;display:grid;place-items:center;color:#2563eb}
.sess-ic svg{width:24px;height:24px}
.sess-item.done .sess-ic{color:#16a34a}
.sess-item-main{display:flex;flex-direction:column;gap:.15rem;min-width:0}
.sess-item-title{font-weight:700;font-size:16px;color:#1e293b}
.sess-item.done .sess-item-title{color:var(--mut)}
.sess-item-sub{font-size:13px;color:var(--mut);display:inline-flex;align-items:center;gap:.35rem;flex-wrap:wrap}
[data-theme="dark"] .sess-item.active{background:rgba(255,255,255,.08)}
[data-theme="dark"] .sess-track{background:rgba(217,119,6,.18);color:#fbbf24}
[data-theme="dark"] .feat-body h3,[data-theme="dark"] .sess-mid h3,[data-theme="dark"] .week-t,[data-theme="dark"] .sess-item-title{color:#e6f2f5}
@media (max-width:760px){.sess-row{flex-direction:column;align-items:stretch}.sess-thumb{width:100%;height:150px}.sess-side{border-left:none;padding-left:0;flex-direction:row;flex-wrap:wrap;align-items:center}}
/* ===== Site-wide watermark artwork (background art, content above) ===== */
.has-wm{position:relative;overflow:hidden}
.card-wm{position:absolute;right:-16px;bottom:-20px;width:210px;height:158px;object-fit:contain;opacity:.08;pointer-events:none;z-index:0}
.card-wm-lg{width:290px;height:218px;right:-24px;bottom:-28px}
.has-wm>*:not(.card-wm){position:relative;z-index:1}
[data-theme="dark"] .card-wm{opacity:.14}
/* ===== Dashboard home (Phitron-style layout) ===== */
.dash-top{display:grid;grid-template-columns:2fr 1fr;gap:1rem;margin-bottom:1.2rem;align-items:stretch}
.dash-mid{display:grid;grid-template-columns:2fr 1fr;gap:1rem;align-items:start;margin-bottom:1.2rem}
.feat-course{display:flex;gap:1.1rem;align-items:center;padding:18px;margin:0}
.feat-course .sess-mid h3{font-size:20px;margin:.55rem 0 .35rem}
.dash-msg{font-weight:700;color:#15803d;margin:.55rem 0 .9rem;font-size:14px}
.nextup{padding:18px;margin:0}
.cat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:1rem}
.cat-card{padding:0;overflow:hidden;margin:0}
.cat-banner{position:relative;height:150px;overflow:hidden}
.cat-banner img{width:100%;height:100%;object-fit:cover;display:block}
.cat-badge{position:absolute;top:12px;left:12px;color:#fff;font-weight:700;font-size:12px;padding:.4rem .8rem;border-radius:9px;box-shadow:0 8px 20px rgba(13,84,104,.25)}
.cat-body{padding:16px 18px 18px}
.cat-body h3{font-size:17px;margin:0 0 .85rem;color:#1e293b;line-height:1.35}
[data-theme="dark"] .cat-body h3{color:#e6f2f5}
.sup-card{padding:18px;margin:0}
.sup-row{display:flex;justify-content:space-between;gap:.8rem;align-items:center;padding:.6rem .75rem;border-radius:10px;background:#f6f8fa;margin-top:.5rem;font-size:13.5px}
.sup-row.today{background:color-mix(in srgb,#22c55e 14%,transparent);border:1px solid color-mix(in srgb,#22c55e 40%,transparent)}
[data-theme="dark"] .sup-row{background:rgba(255,255,255,.06)}
.analytics-grid{display:grid;grid-template-columns:1fr 1.25fr;gap:1rem;margin:.8rem 0 1.4rem}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:.8rem}
.cal-day{aspect-ratio:1;display:grid;place-items:center;border-radius:9px;background:#eef2f5;color:#64748b;font-size:12.5px;font-weight:600}
.cal-day.done{background:#22c55e;color:#ffffff}
.cal-day.today{outline:2px solid #2563eb;outline-offset:1px}
[data-theme="dark"] .cal-day{background:rgba(255,255,255,.08);color:#9db8c2}
[data-theme="dark"] .cal-day.done{background:#22c55e;color:#ffffff}
.chart{display:flex;align-items:flex-end;gap:10px;height:150px;margin-top:1rem;border-bottom:2px solid var(--line);padding-top:.5rem}
.chart-col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:.35rem;min-width:0}
.chart-bar{width:70%;max-width:38px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,#2f7df6,#1450c8);min-height:3px}
.chart-lab{font-size:11px;color:var(--mut);white-space:nowrap}
.chart-val{font-size:11px;font-weight:700;color:#1450c8;min-height:14px}
@media (max-width:900px){.dash-top,.dash-mid,.analytics-grid{grid-template-columns:1fr}}
/* ===== Site footer (dark navy) ===== */
.site-footer{background:linear-gradient(180deg,#0d2136,#081726);color:#c7d7e4;margin-top:3rem}
.sf-in{max-width:1200px;margin:auto;padding:2.4rem 1.25rem 1.2rem;display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:2rem}
.sf-brand{color:#ffffff;font-weight:800;font-size:1.3rem;margin:0 0 .6rem}
.sf-in p{margin:.35rem 0;font-size:.92rem;line-height:1.55;color:#aebfd2}
.sf-h{color:#ffffff;font-weight:700;font-size:1rem;margin:0 0 .7rem}
.sf-in a.fl{display:block;color:#aebfd2;text-decoration:none;padding:.32rem 0;font-size:.94rem;transition:color .15s ease,transform .15s ease}
.sf-in a.fl:hover{color:#ffffff;transform:translateX(3px)}
.sf-dl{display:inline-flex;align-items:center;gap:.45rem;margin-top:.9rem;min-height:44px;padding:10px 18px;border-radius:12px;background:linear-gradient(135deg,#26b5d3,#0f7690);color:#ffffff;font-weight:700;text-decoration:none;box-shadow:0 10px 22px rgba(8,145,178,.35)}
.sf-dl:hover{filter:brightness(1.08)}
.sf-bottom{border-top:1px solid rgba(255,255,255,.12);max-width:1200px;margin:auto;padding:1rem 1.25rem 1.4rem;display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:.85rem;color:#8fa6ba}
@media (max-width:760px){.sf-in{grid-template-columns:1fr}}
/* ===== Blog cards (topic articles) ===== */
.blog-feat{display:grid;grid-template-columns:340px 1fr;padding:0;overflow:hidden;margin:0;cursor:pointer}
.blog-feat-img{position:relative;min-height:190px}
.blog-feat-img img{width:100%;height:100%;object-fit:cover;display:block;position:absolute;inset:0}
.blog-feat-body{padding:22px 24px;display:flex;flex-direction:column}
.blog-feat-body h3{font-size:24px;margin:.6rem 0 .4rem;color:#1e293b;line-height:1.3}
.blog-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:16px}
.blog-card{padding:0;overflow:hidden;margin:0;cursor:pointer;display:flex;flex-direction:column}
.blog-thumb{position:relative;height:150px;overflow:hidden;flex:none;background:#e0f4f8}
.blog-thumb img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}
.blog-card:hover .blog-thumb img,.blog-feat:hover .blog-feat-img img{transform:scale(1.04)}
.blog-phase{position:absolute;top:12px;left:12px;font-size:11px;padding:.3rem .75rem;border-radius:999px;border:1px solid rgba(255,255,255,.7);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.blog-phase.b-mid{background:rgba(224,231,255,.88);color:#3730a3}
.blog-phase.b-final{background:rgba(237,233,254,.88);color:#5b21b6}
.blog-phase.b-lab{background:rgba(254,243,199,.88);color:#92400e}
.blog-body{padding:18px;display:flex;flex-direction:column;flex:1}
.blog-body h3{font-size:18px;margin:.55rem 0 .35rem;color:#1e293b;line-height:1.35}
.blog-ex{font-size:13.5px;color:#5c6f7b;line-height:1.55;margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.blog-body .lec-open,.blog-feat-body .lec-open{margin-top:auto;padding-top:12px;text-align:right}
[data-theme="dark"] .blog-body h3,[data-theme="dark"] .blog-feat-body h3{color:#e6f2f5}
@media (max-width:760px){.blog-feat{grid-template-columns:1fr}.blog-feat-img{min-height:170px;height:170px}}
/* Brand logo lockup + YouTube click-to-play facade */
.brand-lockup{display:flex;gap:.65rem;align-items:center}
.brand-logo{flex:none;width:44px;height:44px;display:block}
.brand-logo svg{width:44px;height:44px;display:block;filter:drop-shadow(0 6px 14px rgba(8,145,178,.35))}
.brand-text{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.yt-facade{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:0;padding:0;cursor:pointer;overflow:hidden;background:linear-gradient(135deg,#0f7690,#082f3d);box-shadow:none}
.yt-facade:hover{transform:none;filter:brightness(1.05)}
.yt-facade img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s ease}
.yt-facade:hover img{transform:scale(1.04)}
.yt-play{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none}
.yt-play::before{content:"▶";width:64px;height:64px;border-radius:50%;background:rgba(220,38,38,.94);color:#ffffff;display:grid;place-items:center;font-size:26px;padding-left:4px;box-shadow:0 12px 28px rgba(0,0,0,.35);transition:transform .2s ease}
.yt-facade:hover .yt-play::before{transform:scale(1.1)}
.yt-fallback{display:none;position:absolute;left:12px;right:12px;bottom:12px;color:#ffffff;background:rgba(8,47,73,.78);padding:.5rem .8rem;border-radius:10px;font-size:13px;line-height:1.4}
.yt-fallback.show{display:block}
/* ===== Dashboard home (welcome + continue strip + stats + course rows) ===== */
.dash-continue{margin-bottom:1rem}
.dash-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:1rem;margin:1rem 0}
.dash-next{margin-top:.35rem}
.dash-bar{width:100%;margin:0}
.dash-tabs{display:flex;gap:.3rem;background:#eef2f5;border-radius:16px;padding:.35rem;margin:0 0 1.1rem;flex-wrap:wrap}
.dash-tabs button{flex:1;min-width:120px;border:0;background:transparent;border-radius:12px;font-weight:600;color:#475569;box-shadow:none}
.dash-tabs button.active{background:#ffffff;color:#1450c8;box-shadow:0 4px 14px rgba(13,84,104,.12)}
.dash-tabs button:hover{transform:none}
[data-theme="dark"] .dash-tabs{background:rgba(255,255,255,.06)}
[data-theme="dark"] .dash-tabs button{color:#9db8c2}
[data-theme="dark"] .dash-tabs button.active{background:rgba(255,255,255,.14);color:#7ddcf0}
.dash-prog{align-items:center}
.dash-prog .bar{flex:1;margin:0;height:10px}
.dash-done{font-weight:700;color:#1e293b;margin:0;line-height:1.45;font-size:15px}
.dash-done span{color:var(--mut);font-weight:600}
[data-theme="dark"] .dash-done{color:#e6f2f5}
.dash-mocklink{background:none;border:0;box-shadow:none;color:var(--acc2);font-weight:700;padding:.15rem .2rem;min-height:32px;text-align:left}
.dash-mocklink:hover{background:none;transform:none;text-decoration:underline}
/* Reduced motion: kill the whole layer */
@media (prefers-reduced-motion: reduce){
 *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
 body::before,body::after{animation:none!important}
 .card:hover,.qcard:hover,.yt-card:hover,.topic-item:hover,.side-nav button:hover,button:hover,.btn:hover{transform:none!important}
}
</style></head><body>
<div class="layout">
<aside class="sidebar">
<div class="brand brand-lockup"><span class="brand-logo" aria-hidden="true"><svg viewBox="0 0 48 48"><defs><linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#0891b2"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#logoGrad)"/><text x="24" y="33" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="800" font-style="italic" fill="#ffffff">S5</text></svg></span><span class="brand-text">CSE-66 • Semester 5 Study Hub<small>Leading University • private self-study • data stays on this device</small></span></div>
<nav class="side-nav" aria-label="Main">
<button data-nav="home" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/></svg> Home</button>
<button data-nav="today" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg> Today</button>
<button data-nav="subjects" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C10 4.5 7.5 4 4 4v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2z"/><path d="M12 6v14"/></svg> Subjects</button>
<button data-nav="homework" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4.5A2.5 2.5 0 0 1 12 2a2.5 2.5 0 0 1 3 2.5"/><path d="m9 14 2 2 4-4"/></svg> Homework</button>
<button data-nav="classroutine" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M12 12v3l2 1"/></svg> Class Routine</button>
<button data-nav="sessions" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6L15 12z" fill="currentColor" stroke="none"/></svg> Sessions</button>
<button data-nav="blog" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg> Blog</button>
<button data-nav="mistakes" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg> Mistakes <span id="mistakeBadge" class="badge b-final hide">0</span></button>
<button data-nav="routine" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/></svg> Routine &amp; PL</button>
<a class="btn side-link" href="card-showcase.html"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="4"/><rect x="3" y="13" width="8" height="8" rx="4"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg> Card Designs</a>
</nav>

</aside>
<div class="maincol">
<header class="topbar"><div class="topbar-in">
<span id="pageTitle">Home</span>
<div class="head-search"><input type="search" id="headSearch" placeholder="Topic search…" aria-label="Search topics"><div id="headResults" class="head-results hide"></div></div>
<span class="sp"></span>
<button id="themeToggle" type="button" title="Dark / light theme">Dark</button>
<button id="exportBtn" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 21h16"/></svg> Export</button>
<label class="btn" style="cursor:pointer"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4"/><path d="M4 21h16"/></svg> Import<input id="importInput" type="file" accept="application/json" style="display:none"></label>
</div></header>
<main class="wrap" id="app" tabindex="-1"></main>
</div></div>

<footer class="site-footer">
<div class="sf-in">
  <div>
    <p class="sf-brand" style="display:flex;align-items:center;gap:.6rem"><span class="brand-logo" style="width:36px;height:36px" aria-hidden="true"><svg viewBox="0 0 48 48" style="width:36px;height:36px"><defs><linearGradient id="logoGradF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset=".55" stop-color="#0891b2"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#logoGradF)"/><text x="24" y="33" text-anchor="middle" font-family="Arial,sans-serif" font-size="20" font-weight="800" font-style="italic" fill="#ffffff">S5</text></svg></span><span>CSE-66 Study Hub</span></p>
    <p>Leading University — CSE (Section 66)<br>Semester 5 private self-study hub</p>
    <p>Progress, logs &amp; routine stay saved in this browser.</p>
    <a class="sf-dl" href="../CSE-66-Semester5-Study-Hub.zip" download>Download Website (ZIP)</a>
  </div>
  <div>
    <p class="sf-h">Useful Links</p>
    <a class="fl" href="#" onclick="navigate('home');return false">Home</a>
    <a class="fl" href="#" onclick="navigate('sessions');return false">Conceptual Sessions</a>
    <a class="fl" href="#" onclick="navigate('blog');return false">Blog</a>
    <a class="fl" href="#" onclick="navigate('homework');return false">Homework</a>
    <a class="fl" href="#" onclick="navigate('classroutine');return false">Class Routine</a>
    <a class="fl" href="#" onclick="navigate('routine');return false">Routine &amp; PL</a>
  </div>
  <div>
    <p class="sf-h">Study Tools</p>
    <a class="fl" href="#" onclick="navigate('today');return false">Today &amp; Timer</a>
    <a class="fl" href="#" onclick="navigate('mistakes');return false">Mistake Retry</a>
    <a class="fl" href="card-showcase.html">Card Designs</a>
    <a class="fl" href="../CSE-66-Semester5-Study-Hub.zip" download>Download Website (ZIP)</a>
  </div>
</div>
<div class="sf-bottom"><span>Copyright © 2026 CSE-66 Study Hub</span><span>Semester 5 • Private self-study</span><span>v1.0.0</span></div>
</footer>
<script>const DATA=__DATA_JSON__;</script>
<script>
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const K={ts:"sem5hub_v1_topicStatus",logs:"sem5hub_v1_logs",mist:"sem5hub_v1_mistakes",plan:"sem5hub_v1_planner",rout:"sem5hub_v1_routine",targ:"sem5hub_v1_targets",last:"sem5hub_v1_lastTopic",res:"sem5hub_v1_results",assess:"sem5hub_v1_assessChecks",hw:"sem5hub_v1_homework",cr:"sem5hub_v1_classRoutine"};
const load=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??f}catch(e){return f}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const THEME_KEY="sem5hub_v1_theme";
if(document.fonts&&document.fonts.load){["400","600","700"].forEach(function(w){try{document.fonts.load(w+' 16px "Hind Siliguri"');document.fonts.load(w+' 16px "JetBrains Mono"')}catch(e){}})}
function applyTheme(t){document.documentElement.setAttribute("data-theme",t);try{localStorage.setItem(THEME_KEY,t)}catch(e){}const b=document.getElementById("themeToggle");if(b)b.innerHTML=t==="dark"?'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg> Light':'<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg> Dark'}
applyTheme(localStorage.getItem(THEME_KEY)==="dark"?"dark":"light");
function dhakaDate(d=new Date()){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Dhaka",year:"numeric",month:"2-digit",day:"2-digit"}).format(d)}
function dhakaPlus(days){const base=new Date(dhakaDate()+"T12:00:00");base.setDate(base.getDate()+days);return dhakaDate(base)}
const courseById=id=>DATA.courses.find(c=>c.id===id);
const topicsOf=id=>DATA.topics.filter(t=>t.course===id);
const qsOf=(id,phase)=>DATA.questions.filter(q=>q.course===id&&(!phase||q.phase===phase));
const topicStatus=()=>load(K.ts,{});
function setTopicStatus(tid,patch){const m=topicStatus();m[tid]={...(m[tid]||{}),...patch};save(K.ts,m)}
function courseProgress(id){const ts=topicsOf(id);if(!ts.length)return 0;const m=topicStatus();const done=ts.filter(t=>["Practiced","Revised"].includes((m[t.id]||{}).status)).length;return Math.round(done/ts.length*100)}
function navigate(view,arg){state.view=view;state.arg=arg||null;render();window.scrollTo(0,0)}
const state={view:"home",arg:null,session:null,timer:{run:false,sec:0,id:null},courseTab:"reading",phase:"",search:"",hwCourse:""};

// ---------- shared renders ----------
function statusBadge(tid){const s=(topicStatus()[tid]||{}).status;if(!s||s==="Not Started")return `<span class="badge">Not Started</span>`;
 const cls=s==="Revised"?"b-done":s==="Practiced"?"b-prac":"b-learn";return `<span class="badge ${cls}">${esc(s)}</span>`}
function flagsHTML(){return DATA.meta.flags.map(f=>`<div class="flag">${esc(f)}</div>`).join("")}
function tagFor(q){const l=q.label||"";const cls=l.startsWith("Past")?"tag-past":l.startsWith("Adapted")?"tag-ad":"tag-orig";return `<span class="tag ${cls}">${esc(l)}</span>`}

// ---------- HOME ----------
function vHome(){
 const last=load(K.last,null); const lastTopic=last?DATA.topics.find(t=>t.id===last):null;
 const mist=load(K.mist,[]); const today=dhakaDate();
 const due=mist.filter(m=>m.retryDate<=today&&!m.done);
 const allLogs=load(K.logs,[]);
 const logs=allLogs.filter(l=>l.date===today); const mins=logs.reduce((a,l)=>a+(+l.minutes||0),0);
 const tg=load(K.targ,{min:60,target:90});
 const contTopic=lastTopic||DATA.topics.find(t=>!["Practiced","Revised"].includes((topicStatus()[t.id]||{}).status));
 const contCourse=contTopic?courseById(contTopic.course):null;
 // featured course = highest progress (falls back to continue course)
 let featC=contCourse, featNx=contTopic, bestPct=featC?courseProgress(featC.id):0;
 for(const c of DATA.courses){const p=courseProgress(c.id); if(p>bestPct){bestPct=p;featC=c;featNx=topicsOf(c.id).find(t=>!["Practiced","Revised"].includes((topicStatus()[t.id]||{}).status))||topicsOf(c.id)[0];}}
 // analytics: last 7 days minutes
 const week=[]; let weekTotal=0;
 for(let i=6;i>=0;i--){const d=dhakaPlus(-i);const mm=allLogs.filter(l=>l.date===d).reduce((a,l)=>a+(+l.minutes||0),0);weekTotal+=mm;const dt=new Date(d+"T12:00:00");week.push({d,mm,label:new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short"}).format(dt)});}
 const chartMax=Math.max(5,...week.map(w=>w.mm));
 const totalTxt=weekTotal>=60?Math.floor(weekTotal/60)+" Hours and "+(weekTotal%60)+" Minutes":(weekTotal+" Minutes");
 // calendar (module finish track) for displayed month
 const calOff=window._calOff||0;
 const baseD=new Date(today+"T12:00:00");
 const calBase=new Date(baseD.getFullYear(),baseD.getMonth()+calOff,1);
 const cy=calBase.getFullYear(), cm=calBase.getMonth();
 const dim=new Date(cy,cm+1,0).getDate();
 const leadBlanks=(new Date(cy,cm,1).getDay()+6)%7;
 const loggedSet=new Set(allLogs.map(l=>l.date));
 const calLabel=new Intl.DateTimeFormat("en-US",{month:"long",year:"numeric"}).format(calBase);
 let calCells="";
 for(let i=0;i<leadBlanks;i++)calCells+=`<span></span>`;
 for(let dnum=1;dnum<=dim;dnum++){
  const ds=cy+"-"+String(cm+1).padStart(2,"0")+"-"+String(dnum).padStart(2,"0");
  const isToday=ds===today;
  calCells+=`<span class="cal-day ${loggedSet.has(ds)?"done":""} ${isToday?"today":""}" title="${ds}">${dnum}</span>`;
 }
 // next-up (announcements analog: user's next routine item)
 const nextRout=(load(K.rout,[]).filter(x=>x.date&&x.date>=today).sort((a,b)=>a.date.localeCompare(b.date))[0]);
 // class routine: next 7 days with entries
 const cr=load(K.cr,{});
 const upRows=[];
 for(let i=0;i<7&&upRows.length<5;i++){
  const d=dhakaPlus(i); const dt=new Date(d+"T12:00:00");
  const wd=new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(dt);
  const ents=Array.isArray(cr[wd])?cr[wd]:[];
  if(ents.length)upRows.push({d,wd:"Today ("+wd+")"===("Today ("+wd+")")&&i===0?"Today":wd,when:i===0?"Today":(i===1?"Tomorrow":wd),label:new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"short"}).format(dt),times:ents.map(e=>esc(e.t||"—")).join(" · ")});
 }
 let html=`<h1>Welcome back, ready for your next lesson?</h1>
 <div class="dash-top">
  ${featC?`<div class="card feat-course has-wm">${wmImg(courseWmSrc(featC.id))}<div class="sess-thumb"><img src="${esc(featC.banner||"")}" alt="${esc(featC.bannerAlt||"")}"></div><div class="sess-mid"><span class="sess-track">CSE-66 • Semester 5 — ${esc(featC.code)} • ${featC.type==="lab"?"LAB":"THEORY"}</span><h3>${esc(featC.name)}</h3><div class="row small" style="gap:.6rem"><span class="mut">Progress</span><span class="bar dash-bar" style="flex:1;min-width:120px"><i style="width:${bestPct}%;background:#22c55e;background-image:none"></i></span><strong>${bestPct}%</strong></div><p class="dash-msg">${bestPct>=100?"Congrats, you finished all lessons in this course!":bestPct>0?("Keep going — next: "+esc(featNx?featNx.shortTitle:"")):"Start this course — first lesson is ready."}</p><div class="row"><button type="button" class="btn-p" onclick="${featNx?`openTopic('${featNx.id}')`:`openCourse('${featC.id}')`}">Continue Course</button><button type="button" class="btn-outline" onclick="navigate('sessioncourse','${featC.id}')">Course Outline</button></div></div></div>`:""}
  <div class="card nextup has-wm">${wmImg("assets/banners/topics-wm/hypothesis.svg")}<div class="row"><h3 style="margin:0">Next up</h3><span class="sp"></span><span class="badge sess-badge">Upcoming</span></div>
  ${nextRout?`<p style="margin:.7rem 0 .2rem"><strong>${esc(nextRout.date)}</strong></p><p class="small mut" style="margin:0">${esc(courseById(nextRout.course)?.name||nextRout.course)} — ${esc(nextRout.item)}</p>`:`<p style="margin:.7rem 0 .2rem"><strong>Not scheduled</strong></p><p class="small mut" style="margin:0">Routine &amp; PL e date add korle ekhane dekhabe.</p>`}
  <button type="button" class="btn-outline" style="width:100%;justify-content:center;margin-top:1rem" onclick="navigate('routine')">See All in Routine &amp; PL</button></div>
 </div>
 <div class="dash-mid">
  <div>
   <h2>All Courses</h2>
   <div class="cat-grid">
    <div class="card cat-card"><div class="cat-banner"><img src="assets/banners/oop.svg" alt="Java OOP course banner" loading="lazy"><span class="cat-badge" style="background:#f59e0b">Main Courses</span></div><div class="cat-body"><h3>CSE-66 Semester 5 (Main Courses)</h3><button type="button" class="btn-outline" onclick="document.getElementById('subjectsSection').scrollIntoView({behavior:'smooth'})">Continue Course <span aria-hidden="true">↗</span></button></div></div>
    <div class="card cat-card"><div class="cat-banner"><img src="assets/banners/oopLab.svg" alt="Conceptual sessions banner" loading="lazy"><span class="cat-badge" style="background:#16a34a">Conceptual Sessions</span></div><div class="cat-body"><h3>CSE-66 Semester 5 (Conceptual Sessions)</h3><button type="button" class="btn-outline" onclick="navigate('sessions')">Continue Course <span aria-hidden="true">↗</span></button></div></div>
    <div class="card cat-card"><div class="cat-banner"><img src="assets/banners/sd.svg" alt="Bonus designs banner" loading="lazy"><span class="cat-badge" style="background:#9333ea">Bonus Courses</span></div><div class="cat-body"><h3>CSE-66 Semester 5 (Bonus Designs)</h3><a class="btn-outline" href="card-showcase.html">Continue Course <span aria-hidden="true">↗</span></a></div></div>
   </div>
   <h2 style="margin-top:1.4rem">Today at a glance</h2>
   <div class="dash-stats" style="margin-top:.6rem">
    <div class="card has-wm">${wmImg("assets/banners/topics-wm/thread.svg")}<h3>Today's study</h3><p><strong>${mins} min</strong> logged <span class="mut">(minimum ${tg.min} • target ${tg.target})</span></p>
    <div class="bar"><i style="width:${Math.min(100,Math.round(mins/Math.max(1,tg.target)*100))}%"></i></div><p class="small mut">${mins}/${tg.target} min (${Math.min(100,Math.round(mins/Math.max(1,tg.target)*100))}%)</p>
    <button class="btn-p" onclick="navigate('today')">Open Today + timer →</button></div>
    <div class="card has-wm">${wmImg("assets/banners/topics-wm/hypothesis.svg")}<h3>Today's practice</h3><p>${due.length?`<strong>${due.length} mistake retry due</strong> aajke:`:"Aajke kono mistake retry due nai."}</p>
    ${due.slice(0,2).map(m=>`<div class="row small"><span class="sp">${esc(m.qtext.slice(0,70))}…</span><button onclick="retryMistake('${m.id}')">Retry</button></div>`).join("")}
    <button class="mt" onclick="navigate('mistakes')">All mistakes</button></div>
   </div>
  </div>
  <div class="card has-wm sup-card">${wmImg("assets/banners/topics-wm/class.svg")}<h3 style="margin-top:0">Class Routine</h3>
  ${upRows.length?upRows.map(r=>`<div class="sup-row ${r.when==="Today"?"today":""}"><strong>${esc(r.when)} · ${esc(r.label)}</strong><span>${r.times}</span></div>`).join(""):`<p class="small mut">Next 7 days e kono class entry nai.</p>`}
  <button type="button" class="btn-outline" style="width:100%;justify-content:center;margin-top:.8rem" onclick="navigate('classroutine')">Open Class Routine</button></div>
 </div>
 <h2>Analytics</h2>
 <div class="analytics-grid">
  <div class="card has-wm">${wmImg("assets/banners/topics-wm/normal.svg")}<div class="row"><h3 style="margin:0" class="sp">Module Finish Track</h3><button type="button" onclick="window._calOff=(window._calOff||0)-1;render()" aria-label="Previous month">‹</button><span class="small" style="font-weight:700">${calLabel}</span><button type="button" onclick="window._calOff=(window._calOff||0)+1;render()" aria-label="Next month">›</button></div><div class="cal-grid">${calCells}</div><p class="small mut" style="margin:.7rem 0 0">Green = study logged that day (from Today logs).</p></div>
  <div class="card has-wm">${wmImg("assets/banners/topics-wm/regression.svg")}<div class="row"><h3 style="margin:0" class="sp">Study Duration</h3><span class="badge sess-badge">Last 7 days</span></div><p class="small" style="margin:.6rem 0 0;color:#1450c8;font-weight:700">Total: ${totalTxt} (last 7 days, Asia/Dhaka)</p><div class="chart">${week.map(w=>`<div class="chart-col"><span class="chart-val">${w.mm? w.mm+"m":""}</span><div class="chart-bar" style="height:${Math.max(2,Math.round(w.mm/chartMax*100))}%" title="${w.d}: ${w.mm} minutes"></div><span class="chart-lab">${w.label}</span></div>`).join("")}</div></div>
 </div>
 <div class="row"><input type="search" id="globalSearch" placeholder="Sob topic khujo — jemon: polymorphism, Bayes, BJT, BREEAM…" aria-label="Search topics"></div>
 <div id="searchResults" class="mt"></div>`;
 const homeTab=state.homeTab||"all";
 html+=`<h2 id="subjectsSection">My Courses</h2><div class="dash-tabs" role="tablist">${[["progress","In Progress"],["upcoming","Upcoming"],["completed","Completed"],["all","All Courses"]].map(([k,l])=>`<button type="button" role="tab" aria-selected="${homeTab===k}" class="${homeTab===k?"active":""}" onclick="state.homeTab='${k}';render()">${l}</button>`).join("")}</div><div class="sess-list">`;
 let shown=0;
 for(const c of DATA.courses){
   const ts=topicsOf(c.id), qs=qsOf(c.id), res=DATA.resources[c.id]||[];
   const stM=topicStatus(); const nx=ts.find(t=>!["Practiced","Revised"].includes((stM[t.id]||{}).status));
   const pct=courseProgress(c.id); const vc=ts.reduce((a,t)=>a+((t.videos&&t.videos.length)||0),0);
   if(homeTab==="progress"&&!(pct>0&&pct<100))continue;
   if(homeTab==="upcoming"&&pct!==0)continue;
   if(homeTab==="completed"&&pct!==100)continue;
   shown++;
   const sideMsg=pct>=100?`<p class="dash-done">Congrats !!<br>Finished all lessons.<br><span>Next lesson coming soon….</span></p>`:`<span class="badge sess-badge">Next Unit</span><span class="sess-kind">${IC_PLAY} ${esc(nx.shortTitle)}</span>`;
   html+=`<div class="card sess-row dash-row has-wm">${wmImg(courseWmSrc(c.id))}<div class="sess-thumb"><img src="${esc(c.banner||"")}" alt="${esc(c.bannerAlt||"")}" loading="lazy"></div><div class="sess-mid"><span class="sess-track">CSE-66 • Semester 5 — ${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</span><h3>${esc(c.name)}</h3><div class="row small dash-prog"><span class="mut">Progress</span><span class="bar"><i style="width:${pct}%;background:#22c55e;background-image:none"></i></span><strong>${pct}%</strong></div><p class="small mut">${IC_PLAY} ${ts.length} Lecture • ${qs.length} Questions • ${res.length} Files • ${vc} Videos</p></div><div class="sess-side">${sideMsg}<div class="row" style="gap:.5rem">${nx?`<button type="button" class="btn-p" onclick="openTopic('${nx.id}')">Continue Course</button>`:`<button type="button" class="btn-p" onclick="openCourse('${c.id}')">Continue Course</button>`}<button type="button" class="btn-outline" onclick="navigate('sessioncourse','${c.id}')">Course Outline</button></div>${c.type==="theory"?`<button type="button" class="dash-mocklink" onclick="startMock('${c.id}','Mid')">Mid mock →</button>`:`<button type="button" class="dash-mocklink" onclick="openCourse('${c.id}','reading')">Experiments →</button>`}</div></div>`;
 }
 if(!shown)html+=`<p class="mut">Ei tab e kono course nai.</p>`;
 html+=`</div><h2>Content &amp; honesty notes</h2>${flagsHTML()}
 `;
 $("#app").innerHTML=html;
 $("#globalSearch").addEventListener("input",e=>{
   const s=e.target.value.trim().toLowerCase(); const box=$("#searchResults");
   if(s.length<2){box.innerHTML="";return}
   const hits=DATA.topics.filter(t=>((t.title+" "+t.shortTitle+" "+t.guideFile).toLowerCase().includes(s))).slice(0,12);
   box.innerHTML=hits.length?`<div class="topic-list">${hits.map(t=>`<button class="topic-item" onclick="openTopic('${t.id}')"><span class="tt">${esc(t.shortTitle)}<small>${esc(courseById(t.course).name)} • ${esc(t.phase)} • ${esc(t.guideFile)}</small></span>${statusBadge(t.id)}</button>`).join("")}</div>`:`<p class="mut">Kono topic pai ni “${esc(s)}” diye.</p>`;
 });
}

// ---------- COURSE ----------
function openCourse(id,tab){state.courseTab=tab||state.courseTab||"reading";navigate("course",id)}
function vCourse(){
 const c=courseById(state.arg); if(!c){navigate("home");return}
 const ts=topicsOf(c.id);
 let html=`<button onclick="navigate('home')">← All subjects</button>
 <div class="code mt" style="color:var(--acc2);font-weight:700">${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</div>
 <h1>${esc(c.name)}</h1>
 <p class="mut">${ts.length} reading topics • ${qsOf(c.id).length} questions • ${courseProgress(c.id)}% practiced/revised</p>`;
 if(c.id==="eeeLab"||c.id==="oopLab") html+=`<div class="flag">Lab conflict flagged: purono Master Report (§3.6–3.7) bolechilo lab folder khali, kintu <strong>current folder e experiment guides ache</strong> — app current files follow kore. Lab manual / report template folder e pai ni (Resources tab dekho); ja nai ta invent kora hoyni.</div>`;
 const tabs=[["reading","Reading"],["practice","Practice"],["resources","Resources"],["assess","Assessment & Planner"]];
 html+=`<div class="row mt" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${state.courseTab===k}" class="${state.courseTab===k?"btn-p":""}" onclick="state.courseTab='${k}';render()">${l}</button>`).join("")}</div>`;
 html+=`<div class="row mt"><label>Phase <select id="phaseSel" onchange="state.phase=this.value;render()"><option value="">All</option><option ${state.phase==="Mid"?"selected":""}>Mid</option><option ${state.phase==="Final"?"selected":""}>Final</option></select></label>
 <input type="search" id="topicSearch" placeholder="Search topics in this course…" value="${esc(state.search||"")}" aria-label="Search topics in course"></div><div id="courseBody" class="mt"></div>`;
 $("#app").innerHTML=html;
 const body=$("#courseBody");
 $("#topicSearch").addEventListener("input",e=>{state.search=e.target.value;renderCourseBody(body,c)});
 renderCourseBody(body,c);
}
function filteredTopics(c){
 let ts=topicsOf(c.id);
 if(state.phase) ts=ts.filter(t=>t.phase===state.phase);
 const s=(state.search||"").toLowerCase().trim();
 if(s) ts=ts.filter(t=>(t.title+" "+t.shortTitle).toLowerCase().includes(s));
 return ts;
}
function renderCourseBody(body,c){
 if(state.courseTab==="reading") body.innerHTML=readingHTML(c);
 else if(state.courseTab==="practice") body.innerHTML=practiceHTML(c);
 else if(state.courseTab==="resources") body.innerHTML=resourcesHTML(c);
 else body.innerHTML=assessHTML(c);
 if(state.courseTab==="reading"){const si=$("#topicSearch"); if(si&&document.activeElement!==si){si.focus();si.setSelectionRange(si.value.length,si.value.length)}}
 if(state.courseTab==="practice") bindPracticePanel(c);
 if(state.courseTab==="assess") bindAssess(c);
}
// Topic-wise watermark artwork for lecture cards (keyword-matched SVG, course fallback)
const LEC_WM_RULES=[
 [["op-amp","opamp","operational","summing","integrator","differentiator"],"opamp.svg"],
 [["mosfet","jfet","shockley"],"mosfet.svg"],
 [["bjt","transistor","emitter","collector","q-point","small-signal"],"bjt.svg"],
 [["zener"],"zener.svg"],
 [["rectifier","filter","ripple"],"rectifier.svg"],
 [["clipper","clamper"],"clipper.svg"],
 [["hypothesis","z-test","t-test","markov","stochastic","p-value"],"hypothesis.svg"],
 [["normal","z-score"],"normal.svg"],
 [["regress","correlat","pearson","spearman"],"regression.svg"],
 [["bayes","conditional","probability","binomial","poisson","bernoulli","random variable","distribution"],"probability.svg"],
 [["climate","paris","kyoto","greenhouse","carbon","global warming","ekc","kuznets"],"climate.svg"],
 [["renewable","solar","wind","energy"],"energy.svg"],
 [["waste","water","circular","forestry","agriculture","biodiversity","transport","building","construction","breeam","eia","ecosystem"],"nature.svg"],
 [["govern","bangladesh","delta","csr","esg","sdg","poverty","hdi","brundtland","pillars","mdgs"],"sdg.svg"],
 [["cache","cam","associative","coherence"],"cache.svg"],
 [["virtual","paging","page table","page replacement"],"vm.svg"],
 [["pipeline","hazard","vector","multiprocessor"],"pipeline.svg"],
 [["booth","division","multiplication","arithmetic","adder","alu design","complete alu","shift micro","logic micro"],"adder.svg"],
 [["dma","interrupt","i-o","i/o"],"dma.svg"],
 [["exception"],"exception.svg"],
 [["thread","deadlock","executor","synchroniz","concurrenc"],"thread.svg"],
 [["string"],"string.svg"],
 [["file","serial","nio"],"file.svg"],
 [["swing","gui"],"gui.svg"],
 [["lambda","functional interface","design pattern"],"lambda.svg"],
 [["collection","generic","wildcard","jdbc","array","varargs","wrapper","type casting"],"array.svg"],
 [["inherit","poly","override","super keyword"],"inherit.svg"],
 [["class","object","heap","abstract","interface","nested","aggregation","association","equals","clone"],"class.svg"],
 [["encapsul","construct","access","package","static"],"encap.svg"],
 [["diode","semiconductor","p-n","biasing","load line","instrument"],"diode.svg"]
];
const COURSE_WM={oop:"class",cad:"pipeline",eee:"diode",stat:"normal",sd:"sdg",oopLab:"gui",eeeLab:"diode"};
function lecWmSrc(t){const s=(t.shortTitle+" "+t.title).toLowerCase();for(const [kws,file] of LEC_WM_RULES){if(kws.some(k=>s.includes(k)))return "assets/banners/topics-wm/"+file;}return "assets/banners/topics-wm/"+(COURSE_WM[t.course]||"class")+".svg";}
function courseWmSrc(cid){return "assets/banners/topics-wm/"+(COURSE_WM[cid]||"class")+".svg";}
function wmImg(src,cls){return `<img class="card-wm ${cls||""}" src="${src}" alt="" aria-hidden="true" loading="lazy">`;}
function readingHTML(c){
 const ts=filteredTopics(c);
 if(!ts.length) return `<p class="mut">Ei filter e kono topic nai. Lab hole: folder e je experiment guide ache sudhu setai dekhano hocche — missing experiment invent kora hoyni.</p>`;
 return `<div class="lec-wrap"><div class="lec-grid">${ts.map(t=>`<article class="lec-card wm-lec" tabindex="0" role="button" aria-label="Open ${esc(t.shortTitle)}" onclick="openTopic('${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTopic('${t.id}')}"><img class="lec-wm" src="${lecWmSrc(t)}" alt="" aria-hidden="true" loading="lazy"><div class="lec-inner"><div class="lec-badges"><span class="badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(t.phase)}</span>${statusBadge(t.id)}</div><div class="lec-text"><h3 class="lec-title">${esc(t.shortTitle)}</h3><p class="lec-sub">${esc(t.title)} • ${esc(t.guideFile)}</p></div><span class="lec-open">Open ›</span></div></article>`).join("")}</div></div>`;
}

// ---------- TOPIC ----------
function openTopic(tid){save(K.last,tid);navigate("topic",tid)}
function vTopic(){
 const t=DATA.topics.find(x=>x.id===state.arg); if(!t){navigate("home");return}
 const c=courseById(t.course); const st=topicStatus()[t.id]||{};
 const concept=t.sections.find(s=>s.heading.includes("মূল কনসেপ্ট")||s.heading.includes("মূল সূত্র"));
 const worked=t.sections.find(s=>s.heading.includes("Worked Example"));
 const rest=t.sections.filter(s=>s!==concept&&s!==worked&&!s.supplemental&&s.level>=2);
 const sup=t.sections.filter(s=>s.supplemental);
 const renderSec=s=>s?`<h3>${esc(s.heading)}</h3>${s.blocks.map(b=>b.t==="pre"?`<pre>${b.h}</pre>`:b.t==="li"?`<li>${b.h}</li>`:b.t==="table"?`<div class="scrollx">${b.h}</div>`:`<p>${b.h}</p>`).join("")}`:"";
 const closedPrompt=t.conceptBullets[0]||"";
 const steps=["Read the concept",...(worked?["Study the worked example"]:[]),...(((t.videos&&t.videos.length)||t.videoHref)?["Watch the lecture video"]:[]),"Closed-book recall","Practice this topic"];
 let html=`<button onclick="openCourse('${c.id}','reading')">← ${esc(c.name)} · Reading</button>
 <h1 class="topic-title">${esc(t.title)}</h1>
 <div class="chips"><span class="chip">${esc(c.code)}</span><span class="badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(t.phase)}</span>${statusBadge(t.id)}</div>
 <ol class="steps" aria-label="How to study this lecture">${steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
 <div class="firstbox"><h3 style="margin-top:0">What to study first</h3>
 ${t.firstToStudy.length?`<ul>${t.firstToStudy.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>`:"<p>No bullet points found in the concept section of this guide — read the guide sections below in order.</p>"}
 </div>
 <div class="objbox"><span class="lab">Learning objective</span><p>${esc(t.objective)}</p></div>
 <div class="sourcebox"><span class="srclabel">Source guide</span><a href="${esc(t.guideHref)}" target="_blank" rel="noopener">${esc(t.guideFile)}</a> <span class="mut">(in <code>${esc(t.folder)}/</code>)</span>
 ${t.pyqRef?`<br><strong>Past-paper reference (stated in guide):</strong> ${esc(t.pyqRef)}`:"<br><strong>Past-paper reference:</strong> none stated in this guide — page/question numbers are not invented."}
 ${t.companions.length?`<br><strong>Companion files in this folder:</strong> ${t.companions.map(x=>esc(x)).join(", ")} — <strong>uporer reading sudhu Guide HTML theke; original PDF/slides nije khule dekhle seta Resources tab e ache. PDF reviewed bole claim kora hocche na.</strong>`:""}</div>
 ${(t.videos&&t.videos.length)?`<details class="yt-embed mt" open><summary>YouTube lectures — ei topic er jonno (${t.videos.length} ta video, Bangla-first)</summary>
 
 <div class="yt-grid">${t.videos.map((v,i)=>`<div class="yt-card"><div class="yt-frame"><button type="button" class="yt-facade" data-yt="${esc(v.id)}" aria-label="Play video: ${esc(v.title||t.shortTitle)}"><img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" onerror="this.parentElement.querySelector('.yt-fallback').classList.add('show');this.remove()"><span class="yt-play" aria-hidden="true"></span><span class="yt-fallback">Preview load hoy ni — niche YouTube te kholo link use koro.</span></button></div>
 <div class="yt-meta"><strong>${esc(v.title||("Video "+(i+1)))}</strong><span class="small mut">${esc(v.ch||"—")}${v.dur?` · ${esc(v.dur)}`:""}${v.lang?` · ${esc(v.lang)}`:""}</span>${v.note?`<span class="small mut">${esc(v.note)}</span>`:""}<a href="${esc(v.url)}" target="_blank" rel="noopener">YouTube te kholo ↗</a></div></div>`).join("")}</div></details>`:""}
 ${t.videoHref?`<details class="video-embed mt" open><summary>Video &amp; animated slides — direct embedded (Video.html)</summary>
 <iframe src="${esc(t.videoHref)}" title="${esc(t.shortTitle)} — video &amp; animated slides" loading="lazy" referrerpolicy="no-referrer"></iframe>
 </details>`:""}
 <div class="article mt has-wm">${wmImg(lecWmSrc(t),"card-wm-lg")}`;
 html+=renderSec(concept);
 if(worked) html+=`<section class="worked"><h2>Worked example (from source)</h2>${renderSec(worked)}</section>`;
 for(const s of rest){ if(s.heading===t.title) continue; html+=`<h2>${esc(s.heading)}</h2>${s.blocks.map(b=>b.t==="pre"?`<pre>${b.h}</pre>`:b.t==="li"?`<li>${b.h}</li>`:b.t==="table"?`<div class="scrollx">${b.h}</div>`:`<p>${b.h}</p>`).join("")}` }
 html+=`</div>`;
 if(sup.length) html+=`<details class="sup mt"><summary><strong>Supplemental external resources</strong> (guide-er baire — section syllabus na)</summary>${sup.map(s=>`<h3>${esc(s.heading)}</h3>${s.blocks.map(b=>`<p>${b.h}</p>`).join("")}`).join("")}</details>`;
 html+=`<div class="card mt"><h3>Closed-book check</h3><p>${esc(closedPrompt)}</p>
 <button type="button" onclick="this.nextElementSibling.classList.toggle('hide')">Answer dekho (guide bullet)</button><p class="hide ansbox ans-ok">${esc(closedPrompt)}</p></div>
 <div class="card mt"><h3>Your status</h3><div class="row" role="group" aria-label="Topic status">
 ${["Not Started","Learning","Practiced","Revised"].map(s=>`<button class="${st.status===s?"btn-p":""}" onclick="markTopic('${t.id}','status','${s}')">${s}</button>`).join("")}
 <label class="row small"><input type="checkbox" ${st.withoutNotes?"checked":""} onchange="markTopic('${t.id}','withoutNotes',this.checked)"> Note chara answer korte perechi</label></div>
 <div class="row mt"><button class="btn-p" onclick="startTopicPractice('${t.id}')">Practice this topic →</button>
 <button onclick="logTopicQuick('${t.id}')">Log study time (Today)</button></div></div>`;
 $("#app").innerHTML=html;
}
function markTopic(tid,key,val){const patch={};patch[key]=val;setTopicStatus(tid,patch);render()}
function logTopicQuick(tid){const t=DATA.topics.find(x=>x.id===tid);state.logPrefill={course:t.course,topic:t.shortTitle};navigate("today")}

// ---------- PRACTICE / EXAM / MOCK ----------
function practiceHTML(c){
 const isTheory=c.type==="theory";
 return `<div class="card has-wm">${wmImg(courseWmSrc(c.id))}<h3>Practice set</h3>
 <div class="row"><label>Phase <select id="pqPhase"><option value="Mid">Mid</option><option value="Final">Final</option><option value="">All</option></select></label>
 <label>Kind <select id="pqKind"><option value="">All kinds</option><option>MCQ</option><option>Short</option><option>Recall</option><option>Tracing</option></select></label></div>
 <div class="row mt"><button class="btn-p" id="startPractice">Practice (untimed, hints open)</button>
 <button id="startExam">Exam (timed, answers hidden)</button>
 ${isTheory?`<button id="startMockBtn">${state.phase==="Final"?"Final":"Mid"} mock (${state.phase==="Final"?"40":"30"} marks)</button>`:""}</div>
 
 <div id="mockInfo"></div></div><div id="sessionBox"></div>`;
}
function bindPracticePanel(c){
 const ph=()=>$("#pqPhase").value, kd=()=>$("#pqKind").value;
 const pool=()=>qsOf(c.id,ph()).filter(q=>!kd()||q.kind===kd());
 $("#startPractice").onclick=()=>startSession({mode:"practice",course:c.id,phase:ph(),qs:pool().slice(0,20)});
 $("#startExam").onclick=()=>startSession({mode:"exam",course:c.id,phase:ph(),qs:pool().slice(0,20),minutes:30});
 const mb=$("#startMockBtn"); if(mb) mb.onclick=()=>startMock(c.id, $("#pqPhase").value==="Final"?"Final":"Mid");
}
function subsetSum(pool,target){
 pool=[...pool].sort((a,b)=>b.marks-a.marks);
 const chosen=[]; let rem=target;
 function dfs(i){ if(rem===0) return true; if(i>=pool.length||rem<0) return false;
   if(pool[i].marks<=rem){chosen.push(pool[i]);rem-=pool[i].marks;if(dfs(i+1))return true;chosen.pop();rem+=pool[i].marks}
   return dfs(i+1); }
 return dfs(0)?chosen:null;
}
function buildMock(courseId,phase){
 const target=phase==="Final"?40:30;
 const pool=qsOf(courseId,phase);
 // prefer MCQ+Short first, recall fills (keeps 10-mark tracing if present at front for OOP mid)
 const ordered=[...pool.filter(q=>q.kind==="Tracing"),...pool.filter(q=>q.kind==="MCQ"),...pool.filter(q=>q.kind==="Short"),...pool.filter(q=>q.kind==="Recall")];
 const picked=subsetSum(ordered,target);
 if(picked) return {qs:picked,target,gap:0,complete:true};
 // greedy partial
 let rem=target,part=[]; for(const q of ordered){if(q.marks<=rem){part.push(q);rem-=q.marks}}
 return {qs:part,target,gap:rem,complete:false};
}
function startMock(courseId,phase){
 phase=phase||state.phase||"Mid"; if(phase!=="Mid"&&phase!=="Final") phase="Mid";
 const m=buildMock(courseId,phase);
 if(!m.qs.length){alert("Ei course/phase e verified question nai — mock banano jay ni. Gap Resources/Practice tab e dekho.");return}
 startSession({mode:"exam",course:courseId,phase,qs:m.qs,minutes:phase==="Final"?120:90,mock:m});
}
function startTopicPractice(tid){
 const t=DATA.topics.find(x=>x.id===tid);
 const qs=DATA.questions.filter(q=>q.course===t.course&&q.phase===t.phase&&(q.topic.includes(t.shortTitle.split(" ")[0])||t.folder.toLowerCase().includes(q.topic.toLowerCase().split("—")[0].trim().slice(0,12))));
 startSession({mode:"practice",course:t.course,phase:t.phase,qs:qs.length?qs:qsOf(t.course,t.phase).slice(0,10)});
}
function retryMistake(mid){
 const m=load(K.mist,[]).find(x=>x.id===mid); if(!m)return;
 const q=DATA.questions.find(x=>x.id===m.qid);
 const similar=DATA.questions.filter(x=>x.course===m.courseId&&x.id!==m.qid&&(x.topic===m.topic)).slice(0,4);
 startSession({mode:"practice",course:m.courseId,phase:m.phase,qs:[q,...similar].filter(Boolean)});
}
function startSession(s){
 if(!s.qs||!s.qs.length){alert("Ei selection e question nai. Onno phase/kind try koro — filler question banano hoyni.");return}
 s.idx=0;s.answers={};s.hints={};s.revealed={};s.self={};s.startedAt=Date.now();
 s.deadline=s.minutes?Date.now()+s.minutes*60000:null;
 state.session=s; state.view="session"; render();
 if(s.deadline){clearInterval(state._sessTimer);state._sessTimer=setInterval(()=>{const el=$("#sessClock");if(!el){clearInterval(state._sessTimer);return}const left=Math.max(0,Math.round((s.deadline-Date.now())/1000));el.textContent=fmtClock(left);if(left<=0){clearInterval(state._sessTimer);submitSession()}},500)}
}
function fmtClock(sec){return String(Math.floor(sec/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function renderSession(){
 const s=state.session; if(!s){navigate("home");return}
 const q=s.qs[s.idx]; const totalMarks=s.qs.reduce((a,x)=>a+x.marks,0);
 let html=`<button onclick="if(confirm('Session chere diba? Unsaved answer jabe na.')){state.session=null;navigate('home')}">← Leave</button>
 <h1>${s.mock?"Mock":s.mode==="exam"?"Exam mode":"Practice mode"} <span class="mut small">Q${s.idx+1}/${s.qs.length} • ${totalMarks} marks</span></h1>`;
 if(s.mock) html+=`<div class="${s.mock.complete?"ansbox ans-ok":"flag"}">${s.mock.complete?`Complete ${s.mock.target}-mark mock (structure: Master Report §4.1 past-paper pattern; practice questions).`:`Coverage gap: only ${s.mock.target-s.mock.gap}/${s.mock.target} verified marks available — eta partial mock, filler nai. Missing ${s.mock.gap} marks er source material ekhono verify hoyni.`}</div>`;
 if(s.mode==="exam"&&s.deadline) html+=`<p><span class="lab">Time left</span> <span id="sessClock" class="timer">--:--</span> <span class="mut small">shomoy sesh hole auto-submit</span></p>`;
 html+=`<div class="qcard has-wm">${wmImg(lecWmSrc({shortTitle:q.topic,title:q.q,course:q.course}))}<div class="row">${tagFor(q)}<span class="tag">${esc(q.kind)} • ${q.marks} mark</span><span class="tag">${esc(q.topic)}</span></div>
 <p style="white-space:pre-wrap"><strong>${esc(q.q)}</strong></p>`;
 if(q.kind==="MCQ"){
   html+=q.opts.map((o,i)=>`<label class="opt"><input type="radio" name="mcq" value="${i}" ${s.answers[q.id]===i?"checked":""} onchange="state.session.answers['${q.id}']=${i}"><span>${esc(o)}</span></label>`).join("");
 } else {
   html+=`<textarea id="shortAns" aria-label="Your answer" placeholder="Tomar answer likho…">${esc(s.answers[q.id]||"")}</textarea>`;
 }
 if(s.mode==="practice"){
   html+=`<div class="row mt"><button type="button" onclick="state.session.hints['${q.id}']=true;render()">Hint</button>
   <button type="button" onclick="state.session.revealed['${q.id}']=true;render()">Answer dekho</button></div>`;
   if(s.hints[q.id]) html+=`<div class="ansbox" style="background:#fffbeb;border:1px solid #fde68a"><strong>Hint:</strong> ${esc(q.hint||"—")}</div>`;
   if(s.revealed[q.id]) html+=answerBox(q);
 }
 html+=`</div><div class="row">
 ${s.idx>0?`<button onclick="prevQ()">← Prev</button>`:""}
 <span class="sp"></span>
 ${s.idx<s.qs.length-1?`<button class="btn-p" onclick="saveShort();nextQ()">Next →</button>`:`<button class="btn-p" onclick="saveShort();submitSession()">${s.mode==="exam"?"Submit exam":"Finish practice"}</button>`}
 </div>`;
 $("#app").innerHTML=html;
}
function answerBox(q){
 const src=`<p class="small mut">Source: ${esc(q.source||"—")}</p>`;
 if(q.kind==="MCQ") return `<div class="ansbox ans-ok"><strong>Correct:</strong> ${esc(q.opts[q.ans]||q.answer)}<br>${esc(q.exp||"")}${src}</div>`;
 return `<div class="ansbox ans-ok"><strong>Model answer:</strong><br><span style="white-space:pre-wrap">${esc(q.answer)}</span>${q.exp&&q.exp!==q.answer?`<br><span class="mut">${esc(q.exp)}</span>`:""}${src}</div>`;
}
function saveShort(){const el=$("#shortAns");if(el&&state.session){const q=state.session.qs[state.session.idx];state.session.answers[q.id]=el.value}}
function nextQ(){saveShort();state.session.idx++;render()}
function prevQ(){saveShort();state.session.idx--;render()}
function submitSession(){
 const s=state.session; saveShort(); clearInterval(state._sessTimer);
 let auto=0,autoMax=0; const results=[];
 for(const q of s.qs){
   let verdict=null,score=0;
   if(q.kind==="MCQ"){autoMax+=q.marks;const ok=s.answers[q.id]===q.ans;verdict=ok?"correct":"wrong";if(ok){score=q.marks;auto+=q.marks}}
   results.push({qid:q.id,verdict,score,self:null});
 }
 s.results=results; s.autoScore=auto; s.autoMax=autoMax;
 state.view="results"; render();
}
function vResults(){
 const s=state.session; if(!s||!s.results){navigate("home");return}
 const byId=id=>DATA.questions.find(q=>q.id===id);
 let html=`<h1>Checked results</h1><p>MCQ auto-checked: <strong>${s.autoScore}/${s.autoMax}</strong>. Short/Recall/Tracing: model answer dekhe nijeke mark koro (honest self-check — app free-text grade kore na).</p>`;
 html+=s.qs.map((q,i)=>{
   const r=s.results[i];
   let head="";
   if(q.kind==="MCQ") head=`<span class="badge ${r.verdict==="correct"?"b-done":"b-final"}">${r.verdict==="correct"?"Correct":"Wrong"} (${r.score}/${q.marks})</span>`;
   else head=`<span class="row small">Tomar mark: ${["correct","partial","wrong"].map(v=>`<button class="${r.self===v?"btn-p":""}" onclick="selfGrade('${q.id}','${v}')">${v}</button>`).join("")}</span>`;
   return `<div class="qcard has-wm">${wmImg(lecWmSrc({shortTitle:q.topic,title:q.q,course:q.course}))}<div class="row">${tagFor(q)}<span class="tag">${esc(q.kind)} • ${q.marks}</span>${head}</div>
   <p style="white-space:pre-wrap"><strong>${esc(q.q)}</strong></p>
   ${q.kind!=="MCQ"&&s.answers[q.id]?`<p class="small"><strong>Tomar answer:</strong> ${esc(s.answers[q.id])}</p>`:""}
   ${answerBox(q)}</div>`;
 }).join("");
 html+=`<div class="row mt"><button class="btn-p" onclick="finishSession()">Save mistakes &amp; finish</button><button onclick="state.session=null;navigate('home')">Skip saving</button></div>`;
 $("#app").innerHTML=html;
}
function selfGrade(qid,v){const s=state.session;const r=s.results.find(x=>x.qid===qid);if(r){r.self=v;r.verdict=v}render()}
function finishSession(){
 const s=state.session; const mist=load(K.mist,[]);
 const retry=dhakaPlus(1);
 for(const q of s.qs){
   const r=s.results.find(x=>x.qid===q.id);
   const bad=q.kind==="MCQ"?(r.verdict==="wrong"):(r.self==="wrong"||r.self==="partial");
   if(bad&&!mist.some(m=>m.qid===q.id&&m.date===dhakaDate())){
     mist.push({id:uid(),qid:q.id,courseId:q.course,phase:q.phase,topic:q.topic,qtext:q.q,date:dhakaDate(),retryDate:retry,done:false});
   }
 }
 save(K.mist,mist);
 const res=load(K.res,[]); res.push({id:uid(),date:dhakaDate(),mode:s.mode,mock:!!s.mock,autoScore:s.autoScore,autoMax:s.autoMax,totalQs:s.qs.length});
 save(K.res,res);
 // mark topic practiced for recall/mcq topics touched
 state.session=null; navigate("mistakes");
 const el=$("#app"); if(el) window.scrollTo(0,0);
}

// ---------- RESOURCES ----------
function resGroup(r){
 const s=(r.name+" "+r.folder).toLowerCase();
 if(/pyq|prev|question|_qs\.|qs\.pdf|set-|camspinner|camscanner/.test(s)) return "Past papers (PYQ)";
 if(r.kind==="Slides (PPTX)") return "Slides";
 if(r.kind==="Guide / HTML") return "Guides (HTML)";
 if(r.kind==="PDF") return /book/i.test(s)?"Books":"Notes / PDFs";
 if(r.kind==="Image") return "Images";
 return "Other files";
}
function resourcesHTML(c){
 const res=DATA.resources[c.id]||[]; const groups={};
 let ts=topicsOf(c.id); if(state.phase) {} // phase filter applies below per item
 for(const r of res){ if(state.phase&&r.phase&&r.phase!==state.phase) continue; const g=resGroup(r); (groups[g]=groups[g]||[]).push(r) }
 let html=``;
 const hasPYQ=res.some(r=>resGroup(r).startsWith("Past"));
 if(!hasPYQ) html+=`<div class="flag">Ei course folder e alada past-paper file pai ni Resources group e — jodi PYQ onno folder e thake (Mixed &amp; Extra), seta ekhane invented kore bosano hoyni.</div>`;
 if(c.type==="lab"){const hasManual=res.some(r=>/manual|template|rubric/i.test(r.name)); if(!hasManual) html+=`<div class="flag">Lab manual / report template ei folder e nai — ki missing: experiment guide gulo ache, manual/template nai. Tumi pore add korle Resources update hobe.</div>`}
 for(const [g,items] of Object.entries(groups).sort()){
   html+=`<h3>${esc(g)} (${items.length})</h3><div class="topic-list">${items.map(r=>r.href?`<a class="topic-item" href="${esc(r.href)}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="tt">${esc(r.name)}<small>${esc(r.folder||"course root")}</small></span><span class="badge">${esc(r.kind)}</span></a>`:`<div class="topic-item">${esc(r.note||r.name)}</div>`).join("")}</div>`;
 }
 return html;
}

// ---------- ASSESSMENT & PLANNER ----------
function assessHTML(c){
 const p=DATA.pattern[c.id]; const plan=load(K.plan,{})[c.id]||{};
 const checks=load(K.assess,{})[c.id]||{};
 const slots=(arr,key,label)=>`<h3>${label}</h3>`+arr.map((v,i)=>`<div class="slot"><span class="small mut">Slot ${i+1}</span><input data-plan="${key}:${i}" value="${esc(plan[key+":"+i]??v)}" aria-label="Slot ${i+1}"></div>`).join("");
 let html="";
 if(p) html+=`<div class="card has-wm">${wmImg(courseWmSrc(c.id))}<h3>Exam pattern (past-paper derived)</h3>
 <div class="scrollx"><table><tr><th></th><th>Mid</th><th>Final</th></tr><tr><th>Time &amp; marks</th><td>${esc(p.mid)}</td><td>${esc(p.final)}</td></tr>
 <tr><th>Most frequent types</th><td colspan="2">${esc(p.most)}</td></tr><tr><th>Main source files</th><td colspan="2">${esc(p.src)}</td></tr></table></div>
 </div>`;
 else html+=`<div class="flag">Lab course — written exam pattern report e nai. Assessment: weekly lab, lab report, viva jodi section bole thake (confirm koro). Invented marks pattern bosano hoyni.</div>`;
 const sugg=DATA.assessSuggest[c.id]||[];
 html+=`<div class="card has-wm mt">${wmImg(courseWmSrc(c.id))}<h3>Assessment checklist (editable)</h3>
 
 ${sugg.length?sugg.map((s,i)=>`<label class="row small"><input type="checkbox" data-assess="${i}" ${checks[i]?"checked":""}> ${esc(s)}</label>`).join(""):'<p class="mut small">Report e ei course er jonno specific suggestion pai ni — nijer checklist add koro Routine &amp; Deadlines e.</p>'}
 ${[0,1,2].map(i=>sugg.length+i<3?`<label class="row small"><input type="checkbox" data-assess="x${i}" ${checks["x"+i]?"checked":""}> <input data-assessnote="${i}" placeholder="Add own item…" value="${esc(checks["x"+i+"_note"]||"")}"></label>`:"").join("")}
 </div>`;
 if(c.type==="theory"){
   const pl=DATA.planner[c.id];
   html+=`<div class="card has-wm mt">${wmImg(courseWmSrc(c.id))}<h3>14-slot plan (editable — save auto)</h3>
   
   ${slots(pl.pre,"pre","Pre-Mid slots (Tutorial/Assignment shurur dike; viva nai)")}
   ${slots(pl.post,"post","Post-Mid slots (Tutorial/Quiz/Presentation/Viva/Assignment — course onujayi applicable hole)")}
   </div>`;
 } else {
   html+=`<div class="card has-wm mt">${wmImg(courseWmSrc(c.id))}<h3>Experiment sequence (from current folder)</h3>${topicsOf(c.id).map((t,i)=>`<p>${i+1}. ${esc(t.shortTitle)} <span class="mut small">(${esc(t.phase)})</span></p>`).join("")||'<p class="mut">Folder e experiment guide pai ni.</p>'}</div>`;
 }
 return html;
}
function bindAssess(c){
 $$("[data-plan]").forEach(el=>el.addEventListener("change",()=>{
   const m=load(K.plan,{}); m[c.id]=m[c.id]||{}; m[c.id][el.dataset.plan]=el.value; save(K.plan,m);
 }));
 $$("[data-assess]").forEach(el=>el.addEventListener("change",()=>{
   const m=load(K.assess,{}); m[c.id]=m[c.id]||{}; m[c.id][el.dataset.assess]=el.checked; save(K.assess,m);
 }));
 $$("[data-assessnote]").forEach(el=>el.addEventListener("change",()=>{
   const m=load(K.assess,{}); m[c.id]=m[c.id]||{}; m[c.id]["x"+el.dataset.assessnote+"_note"]=el.value; save(K.assess,m);
 }));
}

// ---------- CLASS ROUTINE ----------
// No official CSE-66 class-routine PDF exists in the local folders (Master Report
// states this explicitly), so NO timetable is invented here. This section is an
// editable weekly grid: the student fills in their own class times/courses/rooms,
// saved in localStorage (sem5hub_v1_classRoutine) and included in Export/Import.
const CR_DAYS=["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday","Friday"];
function dhakaWeekday(){try{return new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Dhaka",weekday:"long"}).format(new Date())}catch(e){return ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][new Date().getDay()]}}
function vClassRoutine(){
 const routine=load(K.cr,{});
 const todayName=dhakaWeekday();
 const dayEntries=d=>Array.isArray(routine[d])?routine[d]:[];
 const total=CR_DAYS.reduce((a,d)=>a+dayEntries(d).length,0);
 const courseOpts=(sel)=>DATA.courses.map(c=>`<option value="${c.id}" ${c.id===sel?"selected":""}>${esc(c.code)} — ${esc(c.name)}</option>`).join("");
 const todayList=dayEntries(todayName);
 let html=`<h1>Class Routine</h1>
 
 <div class="flag">Honesty note: folder e CSE-66 er official class routine PDF pai ni (Master Report onujayi-o nai), tai ekhane kono timetable invent kora hoyni — nicher gulo <strong>tomar nijer entry</strong>. Official routine PDF pele seta course folder e rekhe dio, pore Resources e link hobe.</div>
 <div class="card mt"><div class="row"><h3 style="margin:0" class="sp">Today (${esc(todayName)}, Asia/Dhaka) — ${todayList.length} class${todayList.length===1?"":"es"}</h3><button type="button" onclick="navigate('routine')">Deadlines &amp; PL →</button><button type="button" onclick="window.print()">Print routine</button></div>
 ${todayList.length?`<div class="cr-list">${todayList.map(e=>`<div class="row mt small"><span class="badge b-mid">${esc(e.t||"—")}</span><span class="sp"><strong>${esc(courseById(e.c)?.name||e.c||"")}</strong> <span class="mut">${esc(e.r||"")}</span></span><button type="button" onclick="openCourse('${esc(e.c||"") }')">Open course</button></div>`).join("")}</div>`:""}
 </div>
 <div class="cr-grid mt">${CR_DAYS.map(d=>{const list=dayEntries(d);return `<section class="card cr-day ${d===todayName?"cr-today":""}"><div class="row"><h3 style="margin:0" class="sp">${esc(d)}${d===todayName?' <span class="badge b-mid">Today</span>':""}</h3><span class="small mut">${list.length} class${list.length===1?"":"es"}</span></div>
 ${list.map((e,i)=>`<div class="cr-row"><input type="text" class="cr-time" data-cr-day="${d}" data-cr-idx="${i}" data-cr-field="t" value="${esc(e.t||"")}" placeholder="9:00–10:30 AM" aria-label="${d} class ${i+1} time"><select data-cr-day="${d}" data-cr-idx="${i}" data-cr-field="c" aria-label="${d} class ${i+1} course">${courseOpts(e.c)}</select><input type="text" class="cr-room" data-cr-day="${d}" data-cr-idx="${i}" data-cr-field="r" value="${esc(e.r||"")}" placeholder="Room / Online" aria-label="${d} class ${i+1} room"><button type="button" data-crdel-day="${d}" data-crdel-idx="${i}" aria-label="Remove ${d} class ${i+1}">Remove</button></div>`).join("")||""}
 <button type="button" class="mt" data-cradd="${d}">+ Add class</button></section>`}).join("")}</div>
 <div class="row mt"><button type="button" id="crClear">Clear all routine</button><span class="small mut">Clear korle shob entry muche jabe (confirm chaibe).</span></div>`;
 $("#app").innerHTML=html;
 const saveRoutine=r=>save(K.cr,r);
 $$("#app [data-cr-day]").forEach(el=>el.addEventListener("change",()=>{
  const r=load(K.cr,{}); const d=el.dataset.crDay, i=+el.dataset.crIdx, f=el.dataset.crField;
  if(!Array.isArray(r[d]))r[d]=[]; if(!r[d][i])r[d][i]={t:"",c:"oop",r:""};
  r[d][i][f]=el.value; saveRoutine(r);
 }));
 $$("#app [data-cradd]").forEach(b=>b.onclick=()=>{
  const r=load(K.cr,{}); const d=b.dataset.cradd;
  if(!Array.isArray(r[d]))r[d]=[]; r[d].push({t:"",c:"oop",r:""}); saveRoutine(r);
  const y=window.scrollY; render(); window.scrollTo(0,y);
 });
 $$("#app [data-crdel-day]").forEach(b=>b.onclick=()=>{
  const r=load(K.cr,{}); const d=b.dataset.crdelDay, i=+b.dataset.crdelIdx;
  if(Array.isArray(r[d]))r[d].splice(i,1); saveRoutine(r);
  const y=window.scrollY; render(); window.scrollTo(0,y);
 });
 const clr=$("#crClear"); if(clr)clr.onclick=()=>{if(confirm("Shob class routine entry muche diba?")){save(K.cr,{});render()}};
}

// ---------- SESSIONS (course session rows + phase weeks) ----------
const IC_PLAY='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z" fill="currentColor" stroke="none"/></svg>';
const IC_CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#16a34a"/><path d="m8 12.5 2.5 2.5L16 9.5" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const IC_BOOK='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6C10 4.5 7.5 4 4 4v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2z"/><path d="M12 6v14"/></svg>';
function vSessions(){
 const st=topicStatus();
 const last=load(K.last,null); let featTopic=last?DATA.topics.find(t=>t.id===last):null;
 if(!featTopic){for(const c of DATA.courses){const nx=topicsOf(c.id).find(t=>!["Practiced","Revised"].includes((st[t.id]||{}).status));if(nx){featTopic=nx;break}}}
 const featCourse=featTopic?courseById(featTopic.course):null;
 let html=`<h1>Welcome back, ready for your next lesson?</h1>`;
 if(featTopic&&featCourse){
  html+=`<div class="card feat-card"><div class="feat-banner"><img src="${esc(featCourse.banner||"")}" alt="${esc(featCourse.bannerAlt||"")}"><span class="feat-badge">Conceptual Sessions</span></div><div class="feat-body"><h3>${esc(featCourse.name)} (Conceptual Sessions)</h3><button type="button" class="btn-outline" onclick="openTopic('${featTopic.id}')">Continue Course <span aria-hidden="true">↗</span></button></div></div>`;
 }
 html+=`<h2>My Sessions</h2><div class="sess-list">${DATA.courses.map(c=>{
  const ts=topicsOf(c.id); const vc=ts.reduce((a,t)=>a+((t.videos&&t.videos.length)||0),0);
  return `<div class="card sess-row"><div class="sess-thumb"><img src="${esc(c.banner||"")}" alt="${esc(c.bannerAlt||"")}" loading="lazy"></div><div class="sess-mid"><span class="sess-track">CSE-66 • Semester 5 — ${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"}</span><h3>${esc(c.name)} (Sessions)</h3><p class="small mut">${IC_PLAY} ${ts.length} topics • ${qsOf(c.id).length} questions • ${vc} videos • ${courseProgress(c.id)}% practiced/revised</p></div><div class="sess-side"><span class="badge sess-badge">Sessions</span><span class="sess-kind">${IC_PLAY} Conceptual Sessions</span><button type="button" class="btn-p" onclick="navigate('sessioncourse','${c.id}')">Conceptual Sessions</button></div></div>`;
 }).join("")}</div>`;
 $("#app").innerHTML=html;
}
function vSessionCourse(){
 const c=courseById(state.arg); if(!c){navigate("sessions");return}
 const ts=topicsOf(c.id); const st=topicStatus();
 const phases=[]; for(const t of ts){if(!phases.includes(t.phase))phases.push(t.phase)}
 let html=`<button type="button" onclick="navigate('sessions')">← All sessions</button>
 <h1>${esc(c.name)} (Conceptual Sessions)</h1>
 <p class="mut">${esc(c.code)} • ${c.type==="lab"?"LAB":"THEORY"} • ${ts.length} sessions</p>`;
 phases.forEach((ph,pi)=>{
  const list=ts.filter(t=>t.phase===ph);
  const vc=list.reduce((a,t)=>a+((t.videos&&t.videos.length)||0),0);
  const active=(list.find(t=>!["Practiced","Revised"].includes((st[t.id]||{}).status))||{}).id;
  const phaseName=ph==="Mid"?"Mid Term":ph==="Final"?"Final Term":ph;
  html+=`<details class="card week-acc has-wm mt" ${pi===0?"open":""}>${wmImg(courseWmSrc(c.id))}<summary><span class="week-head"><span class="week-t">${esc(c.name)} | ${esc(phaseName)}</span><span class="week-m">${list.length} sessions • ${vc} videos</span></span></summary><div class="week-items">${list.map(t=>{
   const done=["Practiced","Revised"].includes((st[t.id]||{}).status);
   const vids=t.videos||[]; const dur=vids[0]&&vids[0].dur?vids[0].dur:"";
   const icon=done?IC_CHECK:(vids.length?IC_PLAY:IC_BOOK);
   const sub=vids.length?(IC_PLAY+" "+(dur?esc(dur)+" • ":"")+vids.length+" video"+(vids.length>1?"s":"")):(IC_BOOK+" Reading • "+esc(t.guideFile));
   return `<article class="sess-item ${t.id===active?"active":""} ${done?"done":""}" tabindex="0" role="button" aria-label="Open ${esc(t.shortTitle)}" onclick="openTopic('${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTopic('${t.id}')}"><span class="sess-ic">${icon}</span><span class="sess-item-main"><span class="sess-item-title">${esc(t.shortTitle)}</span><span class="sess-item-sub">${sub}</span></span></article>`;
  }).join("")}</div></details>`;
 });
 $("#app").innerHTML=html;
}

// ---------- BLOG (topic articles from guides) ----------
function blogBannerSrc(t){return lecWmSrc(t).replace("topics-wm/","topics/");}
function readMins(t){const w=(t.sections||[]).reduce((a,s)=>a+s.blocks.reduce((x,b)=>x+((b.p||"").split(/\s+/).filter(Boolean).length),0),0);return Math.max(1,Math.round(w/180));}
function vBlog(){
 const st=topicStatus();
 const feat=DATA.topics.find(t=>!["Practiced","Revised"].includes((st[t.id]||{}).status))||DATA.topics[0];
 const fc=feat?courseById(feat.course):null;
 let html=`<h1>Blog</h1>`;
 if(feat&&fc){
  html+=`<article class="card blog-feat" tabindex="0" role="button" aria-label="Read ${esc(feat.shortTitle)}" onclick="openTopic('${feat.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTopic('${feat.id}')}"><div class="blog-feat-img"><img src="${blogBannerSrc(feat)}" alt="${esc(fc.bannerAlt||"")}"><span class="badge blog-phase ${feat.phase==="Mid"?"b-mid":feat.phase==="Final"?"b-final":"b-lab"}">${esc(feat.phase)}</span></div><div class="blog-feat-body"><span class="sess-track">${esc(fc.code)} • ${esc(fc.name)}</span><h3>${esc(feat.shortTitle)}</h3><p class="blog-ex">${esc((feat.objective||"").slice(0,180))}</p><p class="small mut">${readMins(feat)} min read • ${esc(feat.guideFile)}</p><span class="lec-open">Read article ›</span></div></article>`;
 }
 html+=`<div class="row mt"><label>Course <select id="blogCourse" aria-label="Filter blog by course"><option value="">All courses</option>${DATA.courses.map(c=>`<option value="${c.id}" ${state.blogCourse===c.id?"selected":""}>${esc(c.name)} (${esc(c.code)})</option>`).join("")}</select></label><input type="search" id="blogSearch" placeholder="Blog khujo — jemon: Bayes, BJT, Cache…" value="${esc(state.blogQ||"")}" aria-label="Search blog posts" style="flex:1;min-width:12rem"></div><div id="blogGrid" class="blog-grid mt"></div>`;
 $("#app").innerHTML=html;
 const renderBlog=()=>{
  const f=state.blogCourse||"", q=(state.blogQ||"").toLowerCase().trim();
  let ts=DATA.topics.filter(t=>(!f||t.course===f)&&(!q||(t.title+" "+t.shortTitle+" "+t.guideFile).toLowerCase().includes(q)));
  $("#blogGrid").innerHTML=ts.length?ts.map(t=>{const c=courseById(t.course);return `<article class="card blog-card" tabindex="0" role="button" aria-label="Read ${esc(t.shortTitle)}" onclick="openTopic('${t.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openTopic('${t.id}')}"><div class="blog-thumb"><img src="${blogBannerSrc(t)}" alt="" loading="lazy"><span class="badge blog-phase ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(t.phase)}</span></div><div class="blog-body"><span class="sess-track">${esc(c?c.code:"")}</span><h3>${esc(t.shortTitle)}</h3><p class="blog-ex">${esc((t.objective||"").slice(0,140))}</p><p class="small mut">${readMins(t)} min read • ${esc(t.guideFile)}</p><span class="lec-open">Read ›</span></div></article>`}).join(""):`<p class="mut">Ei filter e kono post nai.</p>`;
 };
 renderBlog();
 const bc=$("#blogCourse"); if(bc)bc.onchange=()=>{state.blogCourse=bc.value;renderBlog()};
 const bs=$("#blogSearch"); if(bs)bs.addEventListener("input",()=>{state.blogQ=bs.value;renderBlog();const n=$("#blogSearch");if(n){n.focus();try{n.setSelectionRange(n.value.length,n.value.length)}catch(e){}}});
}

// ---------- HOMEWORK ----------
// HW tasks are taken from each guide's own "What to study first" bullet +
// closed-book prompt (labelled as such). No due dates are invented; the only
// original assignment file found locally is Statistics Assignment-1 (PDF).
// Master Report §5 checkpoints are labelled "suggested", not section instructions.
function vHomework(){
 const done=load(K.hw,{});
 const asg=(DATA.resources.stat||[]).find(r=>/aasihnment|assignment/i.test(r.name));
 const l1=DATA.topics.find(t=>t.course==="stat"&&t.shortTitle.startsWith("L-1 "));
 let html=`<h1>Class Homework</h1>
 
 <div class="flag">Source honesty: nicher task gulo guide bullet theke newa (prottek topic page e source guide link ache). Master Report §5 er assignment checkpoint gulo <strong>suggested sequence</strong>, confirmed section instruction na.</div>`
 + (asg&&asg.href?`<div class="card mt"><h3>Original assignment file</h3><div class="row"><span class="sp"><strong>${esc(asg.name)}</strong></span>${l1?`<button type="button" onclick="openTopic('${l1.id}')">Open related topic (L-1)</button>`:""}<a class="btn btn-p" href="${esc(asg.href)}" target="_blank" rel="noopener">PDF kholo</a></div></div>`:`<div class="card mt"><h3>Original assignment file</h3><p class="mut small">Statistics Assignment-1 PDF folder e ekhon pai ni — jodi pore add koro, seta Resources (Statistics) e dekhabe.</p></div>`)
 + `<div class="card mt"><h3>Report-suggested assignment checkpoints</h3>${DATA.courses.map(c=>{const s=DATA.assessSuggest[c.id]||[];return s.length?`<p><strong>${esc(c.code)} — ${esc(c.name)}</strong><br>${s.map(x=>esc(x)).join(" · ")}</p>`:""}).join("")||'<p class="mut small">Kono suggestion nai.</p>'}</div>`
 + `<h2>Guide-based HW by topic</h2>
 <div class="row mt"><label>Course <select id="hwCourse" aria-label="Filter homework by course"><option value="">All courses</option>${DATA.courses.map(c=>`<option value="${c.id}" ${state.hwCourse===c.id?"selected":""}>${esc(c.name)} (${esc(c.code)})</option>`).join("")}</select></label><span class="small mut sp" id="hwProg"></span></div><div id="hwList" class="mt"></div>`;
 $("#app").innerHTML=html;
 const renderList=()=>{
  const m=load(K.hw,{}); const f=state.hwCourse||"";
  const courses=DATA.courses.filter(c=>!f||c.id===f);
  let h="",tot=0,dn=0;
  for(const c of courses){
   const ts=topicsOf(c.id); const cd=ts.filter(t=>m[t.id]).length; tot+=ts.length; dn+=cd;
   h+=`<h2>${esc(c.name)} <span class="small mut">(${cd}/${ts.length} done)</span></h2><div class="topic-list hw-list">${ts.map(t=>{const task=t.firstToStudy[0]||t.objective||"Guide er concept section dekho";const recall=t.conceptBullets[0]||"";return `<div class="topic-item hw-item has-wm">${wmImg(lecWmSrc(t))}<label class="hw-check"><input type="checkbox" data-hw="${t.id}" ${m[t.id]?"checked":""} aria-label="Mark ${esc(t.shortTitle)} homework done"><span class="tt">${esc(t.shortTitle)}<small>HW: ${esc(task.length>170?task.slice(0,170)+"…":task)}</small>${recall&&recall!==task?`<small>Recall: ${esc(recall.length>150?recall.slice(0,150)+"…":recall)}</small>`:""}</span></label><span class="badge ${t.phase==="Mid"?"b-mid":t.phase==="Final"?"b-final":"b-lab"}">${esc(t.phase)}</span><button type="button" onclick="openTopic('${t.id}')">Topic</button></div>`}).join("")}</div>`;
  }
  $("#hwList").innerHTML=h||'<p class="mut">Ei course e topic nai.</p>';
  const pr=$("#hwProg"); if(pr)pr.textContent=dn+"/"+tot+" homework done";
  $$("#hwList [data-hw]").forEach(el=>el.addEventListener("change",()=>{const mm=load(K.hw,{});mm[el.dataset.hw]=el.checked;save(K.hw,mm);const y=window.scrollY;renderList();window.scrollTo(0,y)}));
 };
 renderList();
 const sel=$("#hwCourse"); if(sel)sel.onchange=()=>{state.hwCourse=sel.value;renderList()};
}

// ---------- TODAY ----------
function vToday(){
 const today=dhakaDate(); const tg=load(K.targ,{min:60,target:90});
 const logs=load(K.logs,[]).filter(l=>l.date===today); const mins=logs.reduce((a,l)=>a+(+l.minutes||0),0);
 const mist=load(K.mist,[]).filter(m=>m.retryDate<=today&&!m.done);
 const pre=state.logPrefill||{}; state.logPrefill=null;
 const subjOpts=(sel)=>DATA.courses.map(c=>`<option value="${esc(c.name)}" ${c.name===sel?"selected":""}>${esc(c.name)} (${esc(c.code)})</option>`).join("");
 let html=`<h1>Today — ${today} <span class="mut small">(Asia/Dhaka)</span></h1>
 <div class="grid"><div class="card has-wm">${wmImg("assets/banners/topics-wm/thread.svg")}<h3>Timer</h3><div class="timer" id="timerClock">00:00</div>
 <div class="row mt"><button id="tmStart" class="btn-p" type="button">Start</button><button id="tmPause" type="button">Pause</button><button id="tmFinish" type="button">Finish &amp; log</button></div>
 </div>
 <div class="card has-wm">${wmImg("assets/banners/topics-wm/normal.svg")}<h3>Today's target</h3>
 <p>Logged: <strong>${mins} min</strong> <span class="mut">(min ${tg.min} • target ${tg.target})</span></p>
 <div class="bar"><i style="width:${Math.min(100,Math.round(mins/Math.max(1,tg.target)*100))}%"></i></div>
 <div class="row"><label>Minimum <input type="number" id="tgMin" value="${tg.min}" style="width:5rem"> min</label>
 <label>Target <input type="number" id="tgTarget" value="${tg.target}" style="width:5rem"> min</label>
 <button id="tgSave" type="button">Save targets</button></div>
 <h3 class="mt">Mistakes due today (${mist.length})</h3>
 ${mist.length?mist.map(m=>`<div class="row small"><span class="sp">${esc(m.qtext.slice(0,60))}…</span><button onclick="retryMistake('${m.id}')">Retry similar</button><button onclick="mistDone('${m.id}')">Done</button></div>`).join(""):'<p class="mut small">Kono due mistake nai.</p>'}
 </div></div>
 <div class="card has-wm mt">${wmImg("assets/banners/topics-wm/class.svg")}<h3>Manual log (what to read / practice / retry)</h3>
 <div class="row"><label>Subject <select id="lgSubject">${subjOpts(pre.course?courseById(pre.course).name:"")}</select></label>
 <label>Topic <input id="lgTopic" value="${esc(pre.topic||"")}" placeholder="Topic name"></label>
 <label>Minutes <input type="number" id="lgMins" min="1" style="width:6rem"></label></div>
 <div class="row mt"><label>Status <select id="lgStatus"><option>Learning</option><option>Practiced</option><option>Revised</option></select></label>
 <label>Result <select id="lgResult"><option>Partially understood</option><option>Understood</option><option>Need retry</option><option>Not started</option></select></label>
 <label class="row small"><input type="checkbox" id="lgNoNotes"> Note chara answer korte perechi</label>
 <label>Next revision <input type="date" id="lgNext"></label>
 <button class="btn-p" id="lgSave" type="button">Save log</button></div>
 </div>
 <h2>Today's logs</h2>${logs.length?`<div style="overflow-x:auto"><table><tr><th>Subject</th><th>Topic</th><th>Min</th><th>Status</th><th>Result</th><th>Without notes?</th><th>Next revision</th></tr>${logs.map(l=>`<tr><td>${esc(l.subject)}</td><td>${esc(l.topic)}</td><td>${l.minutes}</td><td>${esc(l.status)}</td><td>${esc(l.result)}</td><td>${l.withoutNotes?"Yes":"No"}</td><td>${esc(l.nextRevision||"—")}</td></tr>`).join("")}</table></div>`:'<p class="mut">Aajke ekono log nai.</p>'}
 <h2>Last 7 days</h2>`;
 const all=load(K.logs,[]);
 let week=`<div style="overflow-x:auto"><table><tr><th>Date</th><th>Minutes</th><th>Sessions</th></tr>`;
 for(let i=6;i>=0;i--){const d=dhakaPlus(-i);const day=all.filter(l=>l.date===d);week+=`<tr><td>${d}</td><td>${day.reduce((a,l)=>a+(+l.minutes||0),0)}</td><td>${day.length}</td></tr>`}
 html+=week+"</table></div>";
 $("#app").innerHTML=html;
 // timer bind
 let sec=0,id=null;
 const clock=$("#timerClock");
 $("#tmStart").onclick=()=>{if(id)return;clock.classList.add("running");id=setInterval(()=>{sec++;clock.textContent=fmtClock(sec)},1000)};
 $("#tmPause").onclick=()=>{clearInterval(id);id=null;clock.classList.remove("running")};
 $("#tmFinish").onclick=()=>{clearInterval(id);id=null;clock.classList.remove("running");const m=Math.max(1,Math.round(sec/60));$("#lgMins").value=m;$("#lgTopic").focus()};
 $("#tgSave").onclick=()=>{save(K.targ,{min:+$("#tgMin").value||60,target:+$("#tgTarget").value||90});render()};
 $("#lgSave").onclick=()=>{
   const mins=+$("#lgMins").value||0; if(!mins){alert("Minutes dao");return}
   const logs=load(K.logs,[]);
   logs.push({id:uid(),date:today,subject:$("#lgSubject").value,topic:$("#lgTopic").value||"(no topic)",minutes:mins,status:$("#lgStatus").value,result:$("#lgResult").value,withoutNotes:$("#lgNoNotes").checked,nextRevision:$("#lgNext").value||"",source:"manual/timer"});
   save(K.logs,logs); render();
 };
}
function mistDone(mid){const m=load(K.mist,[]);const x=m.find(i=>i.id===mid);if(x)x.done=true;save(K.mist,m);render()}

// ---------- MISTAKES ----------
function vMistakes(){
 const mist=load(K.mist,[]).slice().sort((a,b)=>(a.retryDate||"").localeCompare(b.retryDate||""));
 $("#app").innerHTML=`<h1>Mistake retry queue</h1>`+
 (mist.length?mist.map(m=>`<div class="card has-wm">${wmImg(lecWmSrc({shortTitle:m.topic,title:m.qtext,course:m.courseId}))}<div class="row">${m.done?'<span class="badge b-done">Done</span>':`<span class="badge b-final">Due ${esc(m.retryDate)}</span>`}<span class="tag">${esc(courseById(m.courseId)?.name||m.courseId)}</span></div>
 <p style="white-space:pre-wrap">${esc(m.qtext)}</p><p class="small mut">Missed: ${esc(m.date)} • Topic: ${esc(m.topic)}</p>
 <div class="row"><button class="btn-p" onclick="retryMistake('${m.id}')">Retry similar →</button>${m.done?"":`<button onclick="mistDone('${m.id}')">Mark done</button>`}</div></div>`).join(""):'<p class="mut">Kono mistake save hoyni. Practice/Exam e vul korle ekhane asbe.</p>');
}

// ---------- ROUTINE & PL ----------
function vRoutine(){
 const rows=load(K.rout,[]);
 const plCard=(title,cls,dates,note)=>`<div class="pl has-wm ${cls}">${wmImg("assets/banners/topics-wm/sdg.svg")}<h3 style="margin-top:0">${title}</h3><p><strong>${dates}</strong></p><p class="small">${note}</p></div>`;
 let html=`<h1>Routine &amp; Deadlines</h1>
 <div class="grid">
 ${plCard("Official Mid PL (5 days)","pl-off","Feb 28 – Mar 4, 2027","University preparatory leave window — official.")}
 ${plCard("Personal extra before Mid PL (2 days)","pl-per","Feb 26 – 27, 2027","Personal revision add-on — NOT official PL.")}
 ${plCard("Official Final PL (5 days)","pl-off","May 23 – 27, 2027","University preparatory leave window — official.")}
 ${plCard("Personal extra before Final PL (2 days)","pl-per","May 21 – 22, 2027","Personal revision add-on — NOT official PL.")}
 </div>
 <div class="card has-wm mt">${wmImg("assets/banners/topics-wm/class.svg")}<h3>Editable routine / deadlines</h3>
 <div class="row"><input type="date" id="rtDate"><select id="rtCourse">${DATA.courses.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select>
 <input id="rtItem" placeholder="Item — jemon: Tutorial-2 submit, Quiz, Lab report…" style="flex:1;min-width:12rem">
 <button class="btn-p" id="rtAdd" type="button">Add</button></div>
 <div class="mt" style="overflow-x:auto"><table><tr><th>Date</th><th>Course</th><th>Item</th><th></th></tr>
 ${rows.length?rows.map((r,i)=>`<tr><td>${esc(r.date||"—")}</td><td>${esc(courseById(r.course)?.name||r.course)}</td><td>${esc(r.item)}</td><td><button onclick="delRoutine(${i})">Delete</button></td></tr>`).join(""):'<tr><td colspan="4" class="mut">Ekono routine item nai — upore add koro.</td></tr>'}
 </table></div></div>`;
 $("#app").innerHTML=html;
 $("#rtAdd").onclick=()=>{const item=$("#rtItem").value.trim();if(!item){alert("Item likho");return}const r=load(K.rout,[]);r.push({id:uid(),date:$("#rtDate").value,course:$("#rtCourse").value,item});save(K.rout,r);render()};
}
function delRoutine(i){const r=load(K.rout,[]);r.splice(i,1);save(K.rout,r);render()}

// ---------- export/import ----------
$("#themeToggle").onclick=()=>applyTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");
$("#headSearch").addEventListener("input",e=>{
 const s=e.target.value.trim().toLowerCase(); const box=$("#headResults");
 if(s.length<2){box.classList.add("hide");box.innerHTML="";return}
 const hits=DATA.topics.filter(t=>(t.title+" "+t.shortTitle+" "+t.guideFile+" "+t.folder).toLowerCase().includes(s)).slice(0,8);
 box.innerHTML=hits.length?hits.map(t=>`<button type="button" onclick="document.getElementById('headResults').classList.add('hide');openTopic('${t.id}')">${esc(t.shortTitle)} <span class="mut small">— ${esc(courseById(t.course).name)} · ${esc(t.phase)}</span></button>`).join(""):`<p class="small mut" style="padding:.4rem .6rem">Kono topic pai ni.</p>`;
 box.classList.remove("hide");
});
document.addEventListener("click",e=>{if(!e.target.closest(".head-search"))$("#headResults").classList.add("hide")});
$("#exportBtn").onclick=()=>{
 const payload={app:"sem5-study-hub",version:1,exportedAt:new Date().toISOString(),todayDhaka:dhakaDate(),
  topicStatus:load(K.ts,{}),logs:load(K.logs,[]),mistakes:load(K.mist,[]),planner:load(K.plan,{}),routine:load(K.rout,[]),targets:load(K.targ,{min:60,target:90}),results:load(K.res,[]),assessChecks:load(K.assess,{}),homework:load(K.hw,{}),classRoutine:load(K.cr,{})};
 const blob=new Blob([JSON.stringify(payload,null,1)],{type:"application/json"});
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="sem5-study-hub-backup.json";a.click();URL.revokeObjectURL(a.href);
};
$("#importInput").addEventListener("change",async e=>{
 const f=e.target.files[0];if(!f)return;
 try{const d=JSON.parse(await f.text());
  if(!d||typeof d!=="object"||Array.isArray(d))throw new Error("Invalid backup file — kisu overwrite kora hoyni.");
  for(const k of ["logs","mistakes","routine","results"])if(d[k]!==undefined&&!Array.isArray(d[k]))throw new Error("Invalid field '"+k+"' — kisu overwrite kora hoyni.");
  for(const k of ["topicStatus","planner","targets","assessChecks","homework","classRoutine"])if(d[k]!==undefined&&(typeof d[k]!=="object"||d[k]===null||Array.isArray(d[k])))throw new Error("Invalid field '"+k+"' — kisu overwrite kora hoyni.");
  // merge logs/mistakes by id — never overwrite blindly
  const logs=load(K.logs,[]);const lids=new Set(logs.map(x=>x.id));(d.logs||[]).forEach(x=>{if(x&&x.id&&!lids.has(x.id))logs.push(x)});save(K.logs,logs);
  const mist=load(K.mist,[]);const mids=new Set(mist.map(x=>x.id));(d.mistakes||[]).forEach(x=>{if(x&&x.id&&!mids.has(x.id))mist.push(x)});save(K.mist,mist);
  if(d.topicStatus)save(K.ts,{...load(K.ts,{}),...d.topicStatus});
  if(d.planner)save(K.plan,{...load(K.plan,{}),...d.planner});
  if(d.routine)save(K.rout,[...load(K.rout,[]),...d.routine]);
  if(d.targets)save(K.targ,d.targets);
  if(d.assessChecks)save(K.assess,{...load(K.assess,{}),...d.assessChecks});
   if(d.homework)save(K.hw,{...load(K.hw,{}),...d.homework});
   if(d.classRoutine)save(K.cr,{...load(K.cr,{}),...d.classRoutine});
  alert("Import done — purono logs merge kore rakha hoyeche (duplicate id skip).");
  render();
 }catch(err){alert("Import fail: "+err.message)}
});

// ---------- motion: scroll reveal + subtle tilt ----------
const REDUCED=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function bindReveal(){
 const els=$$("#app .card,#app .topic-item,#app .lec-card,#app .yt-card,#app .qcard,#app .article,#app .flag,#app .sourcebox,#app .firstbox,#app .objbox,#app .steps li,#app .pl");
 if(!els.length)return;
 if(REDUCED()||!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
 const io=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:.06,rootMargin:"0px 0px -30px 0px"});
 els.forEach(e=>{e.classList.add("reveal");io.observe(e)});
}
function bindTilt(){
 if(REDUCED()||!matchMedia("(pointer: fine)").matches)return;
 $$("#app .tilt").forEach(el=>{
  el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateX(${(-py*5).toFixed(2)}deg) rotateY(${(px*6).toFixed(2)}deg) translateY(-2px)`});
  el.addEventListener("mouseleave",()=>{el.style.transform=""});
 });
}

// ---------- router ----------
document.addEventListener("click",e=>{
 const b=e.target.closest&&e.target.closest(".yt-facade"); if(!b)return;
 const vid=b.dataset.yt; if(!vid)return;
 const f=document.createElement("iframe");
 f.src="https://www.youtube.com/embed/"+encodeURIComponent(vid)+"?autoplay=1&rel=0";
 f.title=b.getAttribute("aria-label")||"YouTube video";
 f.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
 f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
 f.allowFullscreen=true;
 b.replaceWith(f);
});
function render(){
 $$("[data-nav]").forEach(b=>b.classList.toggle("btn-p",b.dataset.nav===state.view||(state.view==="course"&&b.dataset.nav==="home")||(state.view==="sessioncourse"&&b.dataset.nav==="sessions")));
 const titles={home:"Home",today:"Today",homework:"Homework",classroutine:"Class Routine",sessions:"Sessions",sessioncourse:"Sessions",blog:"Blog",mistakes:"Mistakes",routine:"Routine & PL",session:state.session?.mode==="exam"?"Exam":"Practice",results:"Results"};
 let pt=titles[state.view]||"Study Hub";
 if(state.view==="course"&&courseById(state.arg))pt=courseById(state.arg).name;
 if(state.view==="topic"){const tt=DATA.topics.find(x=>x.id===state.arg);if(tt)pt=tt.shortTitle}
 const ptEl=$("#pageTitle"); if(ptEl)ptEl.textContent=pt;
 document.title="CSE-66 • Semester 5 Study Hub — "+pt;
 const due=load(K.mist,[]).filter(m=>m.retryDate<=dhakaDate()&&!m.done).length;
 const bd=$("#mistakeBadge");bd.textContent=due;bd.classList.toggle("hide",!due);
 if(state.view==="home")vHome();
 else if(state.view==="course")vCourse();
 else if(state.view==="topic")vTopic();
 else if(state.view==="session")renderSession();
 else if(state.view==="results")vResults();
 else if(state.view==="today")vToday();
 else if(state.view==="homework")vHomework();
 else if(state.view==="sessions")vSessions();
 else if(state.view==="blog")vBlog();
 else if(state.view==="sessioncourse")vSessionCourse();
 else if(state.view==="classroutine")vClassRoutine();
 else if(state.view==="mistakes")vMistakes();
 else if(state.view==="routine")vRoutine();
 const appEl=$("#app"); if(appEl){appEl.classList.remove("view-enter");void appEl.offsetWidth;appEl.classList.add("view-enter")}
 bindReveal(); bindTilt();
}
$$("[data-nav]").forEach(b=>b.onclick=()=>{if(b.dataset.nav==="subjects"){state.view="home";state.arg=null;render();const el=document.getElementById("subjectsSection");if(el)el.scrollIntoView()}else navigate(b.dataset.nav)});
// expose used by inline onclick
window.openCourse=openCourse;window.openTopic=openTopic;window.navigate=navigate;window.startMock=startMock;
window.retryMistake=retryMistake;window.mistDone=mistDone;window.markTopic=markTopic;window.startTopicPractice=startTopicPractice;window.logTopicQuick=logTopicQuick;
window.nextQ=nextQ;window.prevQ=prevQ;window.saveShort=saveShort;window.submitSession=submitSession;window.selfGrade=selfGrade;window.finishSession=finishSession;window.delRoutine=delRoutine;
render();
</script></body></html>"""

# ---------------- emit: separate CSS / JS / data files ----------------
ASSETS = OUT.parent / "assets"
ASSETS.mkdir(exist_ok=True)

styles  = re.findall(r"<style[^>]*>(.*?)</style>", TEMPLATE, re.S)
scripts = re.findall(r"<script>(.*?)</script>", TEMPLATE, re.S)
if len(scripts) != 2:
    raise SystemExit(f"expected 2 inline scripts in TEMPLATE, found {len(scripts)}")
data_js, app_js = scripts[0], scripts[1]
if "__DATA_JSON__" not in data_js:
    raise SystemExit("data script marker missing")
data_js = data_js.replace("__DATA_JSON__", payload)

CSS_SECTIONS = ["Base (layout, components, states)", "Dashboard shell — sidebar, topbar, theme tokens", "Typography, glass surfaces, responsive"]
css = [
    "/* CSE-66 Semester 5 Study Hub — stylesheet",
    "   Generated by website/build.py. Edit the generator, not this file. */",
]
for i, s in enumerate(styles):
    title = CSS_SECTIONS[i] if i < len(CSS_SECTIONS) else f"Section {i+1}"
    css.append(f"\n/* ===== {title} ===== */\n" + s.strip())
css.append("""
/* ===== Print (reading view) ===== */
@media print{
  .sidebar,.topbar,footer,.chips,button,.btn,.sourcebox{display:none!important}
  body{background:#fff;color:#000}
  .article,.qcard,.card{box-shadow:none;border:none;background:#fff}
  .article{max-width:none;font-size:11pt}
  a[href^="http"]::after{content:" (" attr(href) ")";font-size:9pt;color:#555}
}
""")
CSS_FILE = ASSETS / "study-hub.css"
CSS_FILE.write_text("\n".join(css), encoding="utf-8")

DATA_FILE = ASSETS / "study-hub-data.js"
DATA_FILE.write_text(
    "/* Course, topic, question and resource data — generated from local source files.\n"
    "   Do not hand-edit: run `python website/build.py`. */\n"
    + data_js.strip() + "\n",
    encoding="utf-8")

APP_FILE = ASSETS / "study-hub.js"
APP_FILE.write_text(
    "/* CSE-66 Semester 5 Study Hub — application logic.\n"
    "   All progress is stored in this browser's localStorage (keys sem5hub_v1_*).\n"
    "   No network calls, no backend, no analytics. */\n"
    + app_js.strip() + """

/* Offline shell: register the service worker (only on http/https, never file://). */
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  });
}
""",
    encoding="utf-8")

# ---------------- 404 page ----------------
NOT_FOUND = r"""<!DOCTYPE html><html lang="bn"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230891b2'/%3E%3Ctext x='32' y='44' font-family='Arial,sans-serif' font-size='30' font-weight='700' fill='white' text-anchor='middle'%3ES5%3C/text%3E%3C/svg%3E">
<title>Page khuje pai ni — CSE-66 Study Hub</title>
<link rel="stylesheet" href="assets/study-hub.css">
</head><body>
<main class="wrap" style="max-width:38rem;margin:10vh auto;text-align:center">
  <div class="card" style="padding:2rem 1.5rem">
    <p class="code" style="color:var(--acc2)">404 • CSE-66 Semester 5 Study Hub</p>
    <h1 style="margin:.4rem 0">Ei page ta khuje pai ni</h1>
    
    <div class="row" style="justify-content:center;margin-top:1.2rem">
      <a class="btn btn-p" href="index.html">← Study Hub e phiro</a>
      <a class="btn" href="index.html#today">Today</a>
      <a class="btn" href="index.html#routine">Routine &amp; PL</a>
    </div>
  </div>
</main>
</body></html>"""
(OUT.parent / "404.html").write_text(NOT_FOUND, encoding="utf-8")

# ---------------- service worker ----------------
import hashlib
cache_ver = "sem5hub-" + hashlib.md5((payload + CSS_FILE.read_text(encoding="utf-8") + APP_FILE.read_text(encoding="utf-8") + TEMPLATE).encode("utf-8")).hexdigest()[:8]
SW = r"""/* CSE-66 Semester 5 Study Hub — offline app shell.
   Caches only this site's own files (no third-party data, no tracking).
   Reading content is already inside assets/study-hub-data.js, so all 158 topics
   work offline; original PDFs/slides in the course folders are NOT pre-cached. */
const CACHE = "__VER__";
const SHELL = [
  "./",
  "./index.html",
  "./404.html",
  "./assets/study-hub.css",
  "./assets/study-hub-data.js",
  "./assets/study-hub.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("sem5hub-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // cross-origin (fonts, links): browser default

  // Navigations: network first so updates show up, fall back to cached shell / 404.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("./index.html")).then((hit) => hit || caches.match("./404.html")))
    );
    return;
  }

  // Own assets: cache-first, refresh in background (stale-while-revalidate).
  if (url.pathname.includes("/assets/")) {
    event.respondWith(
      caches.match(req).then((hit) => {
        const fresh = fetch(req).then((res) => {
          if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
          return res;
        }).catch(() => hit);
        return hit || fresh;
      })
    );
  }
});
""".replace("__VER__", cache_ver)
(OUT.parent / "sw.js").write_text(SW, encoding="utf-8")

page = re.sub(r"\s*<style[^>]*>.*?</style>", "", TEMPLATE, flags=re.S)
page = re.sub(r"\s*<script>.*?</script>", "", page, flags=re.S)
page = page.replace("</head>", '\n  <link rel="stylesheet" href="assets/study-hub.css">\n</head>')
page = page.replace("<body>", '<body>\n<noscript><p style="padding:1rem;font-family:system-ui">Ei study hub chalate JavaScript lagbe. Browser e JavaScript chalu koro.</p></noscript>')
page = page.replace("</body>",
    '  <script src="assets/study-hub-data.js" defer></script>\n'
    '  <script src="assets/study-hub.js" defer></script>\n</body>')
OUT.write_text(page, encoding="utf-8")

for f in (OUT, OUT.parent / "404.html", OUT.parent / "sw.js", CSS_FILE, DATA_FILE, APP_FILE):
    print(f"  {f.relative_to(OUT.parent)}  {f.stat().st_size//1024} KB")
print(f"Wrote {OUT.parent} ({len(topics)} topics, {len(questions)} questions)")
print(META := json.dumps({c['id']: counts[c['id']] for c in COURSES}, indent=1))
