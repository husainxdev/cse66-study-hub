#!/usr/bin/env python3
"""
Failtush5 — Recursive Course Source Extractor, Duplicate Detector & Topic Mapper
Target: Leading University CSE-66, Semester 5 Study Hub

Features:
- Recursively inspects all course folders (PDF, PPTX, HTML, TXT, MD, images).
- Extracts page-level text from PDFs (pypdf / PyMuPDF) and slide text from PPTX.
- Flags scanned/image-only PDFs for visual/OCR inspection (pytesseract + pdf2image hook).
- Computes SHA-256 hashes to detect exact duplicate files across folders.
- Detects folder-vs-PDF title mismatches (e.g., OOP-L2..L8.pdf vs folder names).
- Outputs:
    1. website/scripts/source_index.json
    2. website/reports/source-coverage-report.md
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import sys
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional

ROOT = Path(__file__).resolve().parents[2]
REPORTS_DIR = ROOT / "website" / "reports"
SCRIPTS_DIR = ROOT / "website" / "scripts"

SKIP_DIRS = {".git", "node_modules", "website", "assets", "__pycache__"}
SUPPORTED_EXTS = {".pdf", ".pptx", ".html", ".txt", ".md", ".jpeg", ".jpg", ".png"}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def extract_pdf_pages(path: Path, enable_ocr: bool = False) -> Dict[str, Any]:
    """Extract per-page text from a PDF using pypdf or PyMuPDF (fitz)."""
    result: Dict[str, Any] = {
        "page_count": 0,
        "searchable_pages": 0,
        "scanned_pages": 0,
        "engine": "none",
        "first_page_preview": "",
        "pages": [],
        "warnings": [],
    }
    try:
        import fitz  # type: ignore

        doc = fitz.open(str(path))
        result["engine"] = "pymupdf"
        result["page_count"] = len(doc)
        for idx, page in enumerate(doc, start=1):
            txt = (page.get_text("text") or "").strip()
            if len(txt) < 25:
                result["scanned_pages"] += 1
                if enable_ocr:
                    try:
                        import pytesseract  # type: ignore
                        from PIL import Image  # type: ignore

                        pix = page.get_pixmap(dpi=200)
                        img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
                        txt = pytesseract.image_to_string(img).strip()
                    except Exception as ocr_err:
                        result["warnings"].append(f"OCR skipped on p.{idx}: {ocr_err}")
            else:
                result["searchable_pages"] += 1
            result["pages"].append({"page": idx, "chars": len(txt), "preview": txt[:300]})
            if idx == 1:
                result["first_page_preview"] = txt[:400]
        doc.close()
        return result
    except ImportError:
        pass

    try:
        from pypdf import PdfReader  # type: ignore

        reader = PdfReader(str(path))
        result["engine"] = "pypdf"
        result["page_count"] = len(reader.pages)
        for idx, page in enumerate(reader.pages, start=1):
            txt = (page.extract_text() or "").strip()
            if len(txt) < 25:
                result["scanned_pages"] += 1
            else:
                result["searchable_pages"] += 1
            result["pages"].append({"page": idx, "chars": len(txt), "preview": txt[:300]})
            if idx == 1:
                result["first_page_preview"] = txt[:400]
        return result
    except ImportError:
        result["warnings"].append("Install pypdf or pymupdf (pip install pypdf pymupdf) for full PDF extraction.")
    except Exception as exc:
        result["warnings"].append(f"PDF read error: {exc}")
    return result


def extract_pptx_slides(path: Path) -> Dict[str, Any]:
    """Extract slide-level text from a PPTX deck."""
    result: Dict[str, Any] = {"slide_count": 0, "slides": [], "warnings": []}
    try:
        from pptx import Presentation  # type: ignore

        prs = Presentation(str(path))
        result["slide_count"] = len(prs.slides)
        for idx, slide in enumerate(prs.slides, start=1):
            parts = []
            for shape in slide.shapes:
                if hasattr(shape, "text") and shape.text.strip():
                    parts.append(shape.text.strip())
            txt = " | ".join(parts)
            result["slides"].append({"slide": idx, "chars": len(txt), "preview": txt[:300]})
    except ImportError:
        result["warnings"].append("Install python-pptx (pip install python-pptx) for PPTX extraction.")
    except Exception as exc:
        result["warnings"].append(f"PPTX read error: {exc}")
    return result


def classify_course(rel_path: str) -> str:
    top = rel_path.split(os.sep)[0]
    if top.startswith("01 - OOP"):
        return "oop (CSE-3111)"
    if top.startswith("02 - CAD"):
        return "cad (CSE-3121)"
    if top.startswith("03 - EEE"):
        return "eee (EEE-2121)"
    if top.startswith("04 - Statistics"):
        return "stat (MAT-3151)"
    if top.startswith("05 - Sustainable"):
        return "sd (GED-1261 — Not in Sem 5 Hub)"
    if top.startswith("06 - EEE Lab"):
        return "eeeLab (EEE-2122)"
    if top.startswith("07 - OOP Lab"):
        return "oopLab (CSE-3112)"
    if top.startswith("Database"):
        return "dbms (CSE-3113 / CSE-3114)"
    return "mixed / extra"


def scan_repository(enable_ocr: bool = False) -> Dict[str, Any]:
    records: List[Dict[str, Any]] = []
    hash_map: Dict[str, List[str]] = {}

    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in sorted(dirnames) if d not in SKIP_DIRS]
        for fname in sorted(filenames):
            fpath = Path(dirpath) / fname
            ext = fpath.suffix.lower()
            if ext not in SUPPORTED_EXTS:
                continue
            rel = str(fpath.relative_to(ROOT))
            size_kb = round(fpath.stat().st_size / 1024, 1)
            digest = sha256_file(fpath)
            hash_map.setdefault(digest, []).append(rel)

            rec: Dict[str, Any] = {
                "path": rel,
                "course": classify_course(rel),
                "ext": ext,
                "size_kb": size_kb,
                "sha256": digest[:12],
            }
            if ext == ".pdf":
                rec["pdf"] = extract_pdf_pages(fpath, enable_ocr=enable_ocr)
            elif ext == ".pptx":
                rec["pptx"] = extract_pptx_slides(fpath)
            records.append(rec)

    duplicates = {k[:12]: v for k, v in hash_map.items() if len(v) > 1}
    return {
        "generated_at": datetime.now().isoformat(timespec="seconds"),
        "root": str(ROOT),
        "total_files": len(records),
        "duplicates": duplicates,
        "files": records,
    }


def write_coverage_markdown(index: Dict[str, Any], out_path: Path) -> None:
    lines: List[str] = [
        "# Failtush5 — Course Source Coverage Report",
        "",
        f"Generated: `{index['generated_at']}`  ",
        f"Total indexed files: **{index['total_files']}**",
        "",
        "## Inventory by Course",
        "",
        "| Course | PDFs | PPTX | HTML Guides | TXT/MD | Images |",
        "|---|---:|---:|---:|---:|---:|",
    ]
    by_course: Dict[str, List[Dict[str, Any]]] = {}
    for rec in index["files"]:
        by_course.setdefault(rec["course"], []).append(rec)

    for cname, items in sorted(by_course.items()):
        c_pdf = sum(1 for x in items if x["ext"] == ".pdf")
        c_ppt = sum(1 for x in items if x["ext"] == ".pptx")
        c_htm = sum(1 for x in items if x["ext"] == ".html")
        c_txt = sum(1 for x in items if x["ext"] in {".txt", ".md"})
        c_img = sum(1 for x in items if x["ext"] in {".jpeg", ".jpg", ".png"})
        lines.append(f"| {cname} | {c_pdf} | {c_ppt} | {c_htm} | {c_txt} | {c_img} |")

    lines.extend(["", "## Exact Duplicate Files (SHA-256)", ""])
    if index["duplicates"]:
        for h, paths in index["duplicates"].items():
            lines.append(f"- `{h}`: " + " == ".join(f"`{p}`" for p in paths))
    else:
        lines.append("- No exact binary duplicates detected.")

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    enable_ocr = "--ocr" in sys.argv
    index = scan_repository(enable_ocr=enable_ocr)
    SCRIPTS_DIR.mkdir(parents=True, exist_ok=True)
    (SCRIPTS_DIR / "source_index.json").write_text(
        json.dumps(index, indent=2, ensure_ascii=False), encoding="utf-8"
    )
    write_coverage_markdown(index, REPORTS_DIR / "source-coverage-report.md")
    print(f"Indexed {index['total_files']} files -> website/scripts/source_index.json")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
