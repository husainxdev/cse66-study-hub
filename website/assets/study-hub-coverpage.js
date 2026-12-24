/* CSE-66 Semester 5 Study Hub — Simple Leading University Cover Page Maker
   Official Leading University logo (with offline SVG fallback), 3-step simple UI,
   Leading University CSE-66 auto-fill, 8 templates, A4 PDF/Print, HD PNG & HTML export. */
(function(){
"use strict";

const CP_PROFILE_KEY = "sem5hub_v1_coverpage_profile";
const CP_DRAFT_KEY = "sem5hub_v1_coverpage_draft";
const LU_OFFICIAL_LOGO_URL = "https://upload.wikimedia.org/wikipedia/bn/3/32/%E0%A6%B2%E0%A6%BF%E0%A6%A1%E0%A6%BF%E0%A6%82_%E0%A6%87%E0%A6%89%E0%A6%A8%E0%A6%BF%E0%A6%AD%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%B8%E0%A6%BF%E0%A6%9F%E0%A6%BF.png";

let cachedLuLogoDataUri = "";

const ACCENTS = [
  { id: "navy",     label: "LU Blue",  hex: "#1e4b8f" },
  { id: "maroon",   label: "Maroon",   hex: "#7f1d1d" },
  { id: "forest",   label: "Forest",   hex: "#14532d" },
  { id: "charcoal", label: "Charcoal", hex: "#1f2937" },
  { id: "royal",    label: "Royal",    hex: "#1d4ed8" },
  { id: "teal",     label: "Teal",     hex: "#0f766e" }
];

const QUICK_TEMPLATES = [
  { id: "lu",      name: "LU Official", desc: "Leading University ক্লিন স্ট্যান্ডার্ড ফরম্যাট" },
  { id: "classic", name: "Classic",     desc: "ক্লাসিক সেন্টার্ড একাডেমিক লেআউট" },
  { id: "modern",  name: "Modern",      desc: "ক্লিন অ্যাক্সেন্ট ব্যান্ড ও মডার্ন লুক" },
  { id: "minimal", name: "Minimal",     desc: "সাদাসিধে লেফট-অ্যালাইনড স্টাইল" }
];

const EXTRA_TEMPLATES = [
  { id: "formal", name: "Formal Report",    desc: "বর্ডার্ড টেবিল ও ফ্রেমড টাইটেল" },
  { id: "border", name: "Clean Border",     desc: "রুইল্ড কী-লাইন ফ্রেম" },
  { id: "ribbon", name: "Executive Ribbon", desc: "কালার্ড টপ হেডার রিবন" },
  { id: "plain",  name: "Plain Text",       desc: "মনোস্পেস সিম্পল স্কেলিটন" }
];

const QUICK_DOC_TYPES = ["Assignment", "Lab Report", "Project Report", "Case Study"];
const ALL_DOC_TYPES = [
  "Assignment", "Lab Report", "Project Report", "Case Study",
  "Term Paper", "Presentation", "Research Report", "Other"
];

const FONTS = [
  { id: "Times New Roman", label: "Times New Roman", stack: "'Times New Roman', Times, Georgia, serif" },
  { id: "Georgia",         label: "Georgia",         stack: "Georgia, 'Times New Roman', serif" },
  { id: "Cambria",         label: "Cambria",         stack: "Cambria, Georgia, serif" },
  { id: "Arial",           label: "Arial",           stack: "Arial, Helvetica, sans-serif" },
  { id: "Inter",           label: "Inter",           stack: "'Inter', system-ui, -apple-system, sans-serif" }
];

const BORDERS = [
  { id: "double",  label: "Double (LU Standard)" },
  { id: "thin",    label: "Thin line" },
  { id: "rounded", label: "Rounded" },
  { id: "corner",  label: "Corner marks" },
  { id: "none",    label: "None" }
];

function todayISO(){
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  } catch(e){
    return new Date().toISOString().slice(0, 10);
  }
}

function fmtDate(iso){
  if(!iso) return "";
  try {
    const d = new Date(iso + "T12:00:00");
    if(isNaN(d.getTime())) return iso;
    return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "long", year: "numeric" }).format(d);
  } catch(e){
    return iso;
  }
}

function escH(s){
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}

function luFallbackCrestUri(accent){
  const col = accent || "#1b365d";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">`
    + `<circle cx="60" cy="60" r="56" fill="#ffffff" stroke="${col}" stroke-width="4"/>`
    + `<circle cx="60" cy="60" r="49" fill="none" stroke="${col}" stroke-width="1.3" stroke-dasharray="3 2"/>`
    + `<path d="M60 22 L88 33 V58 C88 76 75 90 60 97 C45 90 32 76 32 58 V33 Z" fill="${col}" fill-opacity="0.08" stroke="${col}" stroke-width="2.5"/>`
    + `<text x="60" y="56" text-anchor="middle" font-family="Georgia,serif" font-size="20" font-weight="700" fill="${col}">LU</text>`
    + `<text x="60" y="76" text-anchor="middle" font-family="Arial,sans-serif" font-size="8.5" font-weight="700" letter-spacing="1.1" fill="${col}">SYLHET</text>`
    + `</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Preload official Leading University logo into Data URI so PNG/HTML exports work cleanly
function preloadOfficialLogo(){
  if(cachedLuLogoDataUri) return;
  try {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function(){
      try {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth || 308;
        c.height = img.naturalHeight || 323;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0);
        cachedLuLogoDataUri = c.toDataURL("image/png");
      } catch(e){}
    };
    img.src = LU_OFFICIAL_LOGO_URL;
  } catch(e){}
}

function loadJSON(k, fb){
  try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fb; } catch(e){ return fb; }
}
function saveJSON(k, v){
  try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){}
}

function defaultState(){
  const savedProfile = loadJSON(CP_PROFILE_KEY, null);
  const savedDraft = loadJSON(CP_DRAFT_KEY, null);
  const base = {
    showLogo: true,
    customLogo: "",
    university: "Leading University",
    department: "Department of Computer Science & Engineering",
    faculty: "Faculty of Science & Engineering",
    address: "",
    docType: "Assignment",
    title: "",
    expNo: "",
    perfDate: "",
    courseId: "",
    courseName: "",
    courseCode: "",
    courseCredit: "3",
    semester: "Spring 2027",
    section: "A",
    subDate: todayISO(),
    instructorName: "",
    instructorDesig: "Lecturer",
    instructorDept: "Department of Computer Science and Engineering",
    students: [{
      name: "",
      id: "",
      program: "B.Sc. in CSE",
      dept: "Computer Science & Engineering",
      batch: "66th",
      section: "A",
      group: ""
    }],
    template: "lu",
    accent: "#1e4b8f",
    font: "Times New Roman",
    fontSize: "M",
    align: "center",
    logoSize: "M",
    logoPos: "center",
    border: "none",
    pageSpace: "normal",
    headSpace: "normal",
    fileName: "LU_Cover_Page",
    fileNameManual: false,
    zoom: "fit"
  };
  if(savedProfile){
    Object.assign(base, savedProfile);
    if(Array.isArray(savedProfile.students) && savedProfile.students.length){
      base.students = savedProfile.students.map(s => ({ ...s }));
    }
  }
  if(savedDraft){
    Object.assign(base, savedDraft);
    if(Array.isArray(savedDraft.students) && savedDraft.students.length){
      base.students = savedDraft.students.map(s => ({ ...s }));
    }
  }
  return base;
}

let cp = null;
function ensureState(){
  if(!cp) cp = defaultState();
  return cp;
}
function persistDraft(){
  if(cp) saveJSON(CP_DRAFT_KEY, cp);
}

function getMissingFields(d){
  return [
    { key: "courseName", label: "Course",      ok: !!d.courseName.trim() },
    { key: "title",      label: "Title",       ok: !!d.title.trim() },
    { key: "instructor", label: "Teacher",     ok: !!d.instructorName.trim() },
    { key: "studentName",label: "Your Name",   ok: !!(d.students[0] && d.students[0].name.trim()) },
    { key: "studentId",  label: "Student ID",  ok: !!(d.students[0] && d.students[0].id.trim()) }
  ];
}

function getLogoSrc(d, forInlineExport){
  if(d.customLogo) return d.customLogo;
  if(cachedLuLogoDataUri) return cachedLuLogoDataUri;
  if(forInlineExport) return luFallbackCrestUri(d.accent);
  return LU_OFFICIAL_LOGO_URL;
}

function buildCoverHTML(d, forExport){
  const isPlain = d.template === "plain";
  const fontObj = FONTS.find(f => f.id === d.font) || FONTS[0];
  const fontStack = isPlain ? "'JetBrains Mono', 'Courier New', monospace" : fontObj.stack;
  const accent = d.accent || "#1b365d";
  const fsBase = d.fontSize === "S" ? 13 : d.fontSize === "L" ? 16 : 14.5;
  const padPage = d.pageSpace === "compact" ? "34px 42px" : d.pageSpace === "relaxed" ? "58px 60px" : "46px 52px";
  const headGap = d.headSpace === "tight" ? "6px" : d.headSpace === "wide" ? "20px" : "12px";
  const logoPx = d.logoSize === "S" ? 68 : d.logoSize === "L" ? 112 : 90;
  const logoAlign = d.logoPos === "left" ? "flex-start" : d.logoPos === "right" ? "flex-end" : "center";
  const textAlign = (d.template === "minimal" || d.template === "plain") ? "left" : (d.align || "center");

  const logoSrc = getLogoSrc(d, forExport === "png");
  const fallbackUri = luFallbackCrestUri(accent);
  const logoImgAttr = forExport === "png"
    ? `src="${logoSrc}"`
    : `src="${logoSrc}" crossorigin="anonymous" onerror="this.onerror=null;this.src='${fallbackUri}'"`;
  const logoHTML = d.showLogo
    ? `<div style="display:flex;justify-content:${logoAlign};margin-bottom:${headGap}"><img ${logoImgAttr} alt="Leading University Logo" style="width:${logoPx}px;height:${logoPx}px;object-fit:contain;display:block"></div>`
    : "";

  const uniName = escH(d.university || "Leading University");
  const deptName = escH(d.department || "Department of Computer Science & Engineering");
  const facultyLine = d.faculty.trim() ? `<div style="font-size:${fsBase-1}px;color:#475569;margin-top:2px">${escH(d.faculty)}</div>` : "";
  const addrLine = d.address.trim() ? `<div style="font-size:${fsBase-2}px;color:#64748b;margin-top:2px">${escH(d.address)}</div>` : "";

  const docTypeLabel = escH(d.docType || "Assignment");
  const titleText = escH(d.title || "Assignment / Lab Report Title");
  const expBadge = (d.docType === "Lab Report" && d.expNo.trim())
    ? `<div style="font-size:${fsBase}px;font-weight:700;color:${accent};margin-bottom:4px">${escH(d.expNo)}</div>` : "";

  const courseLines = [];
  if(d.courseCode.trim()) courseLines.push(`<div><strong>Course Code:</strong> ${escH(d.courseCode)}${d.courseCredit.trim() ? ` &nbsp;|&nbsp; <strong>Credit:</strong> ${escH(d.courseCredit)}` : ""}</div>`);
  courseLines.push(`<div><strong>Course Title:</strong> ${escH(d.courseName || "Course Name")}</div>`);
  if(d.semester.trim() || d.section.trim()){
    const parts = [];
    if(d.semester.trim()) parts.push(`<strong>Semester:</strong> ${escH(d.semester)}`);
    if(d.section.trim()) parts.push(`<strong>Section:</strong> ${escH(d.section)}`);
    courseLines.push(`<div>${parts.join(" &nbsp;|&nbsp; ")}</div>`);
  }

  const instBlock = `
    <div style="font-weight:700;font-size:${fsBase+0.5}px;color:#0f172a">${escH(d.instructorName || "Teacher Name")}</div>
    ${d.instructorDesig.trim() ? `<div style="color:#334155">${escH(d.instructorDesig)}</div>` : ""}
    ${d.instructorDept.trim() ? `<div style="color:#475569">${escH(d.instructorDept)}</div>` : ""}
    ${d.university.trim() ? `<div style="color:#64748b;font-size:${fsBase-1.5}px">${uniName}</div>` : ""}
  `;

  const multiStu = d.students.length > 1;
  const stuBlock = multiStu
    ? `<table style="width:100%;border-collapse:collapse;font-size:${fsBase-1.5}px;margin-top:6px">
        <thead><tr style="background:${accent}14">
          <th style="border:1px solid #cbd5e1;padding:5px 7px;text-align:left">Name</th>
          <th style="border:1px solid #cbd5e1;padding:5px 7px;text-align:left">Student ID</th>
          <th style="border:1px solid #cbd5e1;padding:5px 7px;text-align:left">Batch / Sec</th>
        </tr></thead>
        <tbody>${d.students.map(s => `<tr>
          <td style="border:1px solid #cbd5e1;padding:5px 7px;font-weight:600">${escH(s.name || "Student Name")}</td>
          <td style="border:1px solid #cbd5e1;padding:5px 7px">${escH(s.id || "Student ID")}</td>
          <td style="border:1px solid #cbd5e1;padding:5px 7px">${escH([s.batch, s.section ? "Sec "+s.section : "", s.group ? "Grp "+s.group : ""].filter(Boolean).join(" · "))}</td>
        </tr>`).join("")}</tbody>
      </table>`
    : (() => {
        const s = d.students[0] || {};
        return `
          <div style="font-weight:700;font-size:${fsBase+0.5}px;color:#0f172a">${escH(s.name || "Student Name")}</div>
          <div><strong>ID:</strong> ${escH(s.id || "Student ID")}</div>
          ${s.program.trim() ? `<div><strong>Program:</strong> ${escH(s.program)}</div>` : ""}
          ${(s.batch.trim() || s.section.trim() || s.group.trim()) ? `<div>${[s.batch.trim() ? "<strong>Batch:</strong> "+escH(s.batch) : "", s.section.trim() ? "<strong>Section:</strong> "+escH(s.section) : "", s.group.trim() ? "<strong>Group:</strong> "+escH(s.group) : ""].filter(Boolean).join(" &nbsp;|&nbsp; ")}</div>` : ""}
          ${s.dept.trim() ? `<div style="color:#475569">Department of ${escH(s.dept)}</div>` : ""}
        `;
      })();

  const dateLine = (d.docType === "Lab Report" && d.perfDate)
    ? `<span><strong>Date of Performance:</strong> ${escH(fmtDate(d.perfDate))}</span> &nbsp;&nbsp;|&nbsp;&nbsp; <span><strong>Date of Submission:</strong> ${escH(fmtDate(d.subDate) || "—")}</span>`
    : `<strong>Date of Submission:</strong> ${escH(fmtDate(d.subDate) || "—")}`;

  let outerBorder = "border:none;";
  let cornerMarks = "";
  if(d.border === "thin") outerBorder = `border:1.5px solid ${accent};`;
  else if(d.border === "double") outerBorder = `border:4px double ${accent};outline:1px solid ${accent}44;outline-offset:4px;`;
  else if(d.border === "rounded") outerBorder = `border:2px solid ${accent};border-radius:16px;`;
  else if(d.border === "corner"){
    const cs = `position:absolute;width:28px;height:28px;border-color:${accent};border-style:solid;pointer-events:none;`;
    cornerMarks = `<span style="${cs}top:18px;left:18px;border-width:3px 0 0 3px"></span>`
      + `<span style="${cs}top:18px;right:18px;border-width:3px 3px 0 0"></span>`
      + `<span style="${cs}bottom:18px;left:18px;border-width:0 0 3px 3px"></span>`
      + `<span style="${cs}bottom:18px;right:18px;border-width:0 3px 3px 0"></span>`;
  }

  let bodyHTML = "";
  if(d.template === "plain"){
    bodyHTML = `
      ${logoHTML}
      <div style="text-align:left;line-height:1.7">
        <div style="font-size:${fsBase+5}px;font-weight:700;letter-spacing:.04em;color:#0f172a">${uniName.toUpperCase()}</div>
        <div style="color:#334155">[${deptName}]</div>
        <div style="border-top:1px dashed #94a3b8;margin:18px 0"></div>
        <div style="color:${accent};font-weight:700">[${docTypeLabel.toUpperCase()}]</div>
        ${expBadge}
        <div style="font-size:${fsBase+6}px;font-weight:700;margin:6px 0 14px;color:#0f172a">${titleText}</div>
        <div style="line-height:1.8">${courseLines.join("")}</div>
        <div style="border-top:1px dashed #94a3b8;margin:22px 0"></div>
        <div style="margin-bottom:18px"><div style="font-weight:700;color:${accent};margin-bottom:4px">SUBMITTED TO:</div>${instBlock}</div>
        <div style="border:1.5px solid #334155;padding:14px 16px;margin-bottom:20px"><div style="font-weight:700;color:${accent};margin-bottom:4px">SUBMITTED BY:</div>${stuBlock}</div>
        <div style="font-size:${fsBase-0.5}px;color:#334155">${dateLine}</div>
      </div>`;
  } else if(d.template === "ribbon"){
    bodyHTML = `
      <div style="background:${accent};color:#ffffff;padding:24px 28px;border-radius:8px;margin-bottom:26px;text-align:${textAlign}">
        ${d.showLogo ? `<div style="display:flex;justify-content:${logoAlign};margin-bottom:10px"><img ${logoImgAttr} alt="Logo" style="width:${Math.round(logoPx*0.85)}px;height:${Math.round(logoPx*0.85)}px;object-fit:contain;background:#fff;border-radius:50%;padding:5px"></div>` : ""}
        <div style="font-size:${fsBase+7}px;font-weight:800;letter-spacing:.03em">${uniName}</div>
        <div style="font-size:${fsBase}px;opacity:.92;margin-top:3px">${deptName}</div>
        ${d.address.trim() ? `<div style="font-size:${fsBase-2.5}px;opacity:.8;margin-top:3px">${escH(d.address)}</div>` : ""}
      </div>
      <div style="text-align:${textAlign};margin:24px 0 28px">
        <span style="display:inline-block;padding:4px 14px;border-radius:999px;background:${accent}16;color:${accent};font-weight:700;font-size:${fsBase-1.5}px;letter-spacing:.08em;text-transform:uppercase">${docTypeLabel}</span>
        ${expBadge}
        <h1 style="font-size:${fsBase+10}px;line-height:1.25;margin:14px 0 10px;color:#0f172a">${titleText}</h1>
        <div style="width:72px;height:3px;background:${accent};margin:${textAlign==="center"?"12px auto":"12px 0"};border-radius:3px"></div>
        <div style="margin-top:16px;line-height:1.75;color:#334155">${courseLines.join("")}</div>
      </div>
      <div style="display:grid;grid-template-columns:${multiStu?"1fr":"1fr 1fr"};gap:18px;margin-top:auto;padding-top:20px;border-top:1.5px solid ${accent}33">
        <div style="background:#f8fafc;border-left:3.5px solid ${accent};padding:14px 16px;border-radius:4px">
          <div style="font-size:${fsBase-2}px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${accent};margin-bottom:6px">Submitted To</div>
          ${instBlock}
        </div>
        <div style="background:#f8fafc;border-left:3.5px solid ${accent};padding:14px 16px;border-radius:4px">
          <div style="font-size:${fsBase-2}px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${accent};margin-bottom:6px">Submitted By</div>
          ${stuBlock}
        </div>
      </div>
      <div style="text-align:center;margin-top:22px;padding-top:12px;border-top:1px solid #e2e8f0;font-size:${fsBase-0.5}px;color:#334155">${dateLine}</div>`;
  } else if(d.template === "formal"){
    bodyHTML = `
      <div style="text-align:${textAlign}">
        ${logoHTML}
        <div style="font-size:${fsBase+7}px;font-weight:800;color:${accent};letter-spacing:.02em">${uniName}</div>
        <div style="font-size:${fsBase+0.5}px;font-weight:600;color:#1e293b;margin-top:3px">${deptName}</div>
        ${facultyLine}${addrLine}
      </div>
      <div style="border:2px solid ${accent};padding:20px 24px;margin:28px 0 22px;text-align:${textAlign};background:${accent}06">
        <div style="font-size:${fsBase-1.5}px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:${accent};margin-bottom:6px">${docTypeLabel}</div>
        ${expBadge}
        <div style="font-size:${fsBase+8}px;font-weight:700;color:#0f172a;line-height:1.3">${titleText}</div>
      </div>
      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;font-size:${fsBase-0.5}px">
        ${d.courseCode.trim() ? `<tr><td style="border:1px solid #cbd5e1;padding:8px 12px;width:34%;font-weight:700;background:#f8fafc">Course Code</td><td style="border:1px solid #cbd5e1;padding:8px 12px">${escH(d.courseCode)}${d.courseCredit.trim() ? " ("+escH(d.courseCredit)+" Credits)" : ""}</td></tr>` : ""}
        <tr><td style="border:1px solid #cbd5e1;padding:8px 12px;width:34%;font-weight:700;background:#f8fafc">Course Title</td><td style="border:1px solid #cbd5e1;padding:8px 12px">${escH(d.courseName || "Course Name")}</td></tr>
        ${d.semester.trim() ? `<tr><td style="border:1px solid #cbd5e1;padding:8px 12px;font-weight:700;background:#f8fafc">Semester &amp; Section</td><td style="border:1px solid #cbd5e1;padding:8px 12px">${escH(d.semester)}${d.section.trim() ? " · Section "+escH(d.section) : ""}</td></tr>` : ""}
        <tr><td style="border:1px solid #cbd5e1;padding:8px 12px;font-weight:700;background:#f8fafc">Submission Date</td><td style="border:1px solid #cbd5e1;padding:8px 12px">${escH(fmtDate(d.subDate) || "—")}${d.docType==="Lab Report"&&d.perfDate ? " (Performed: "+escH(fmtDate(d.perfDate))+")" : ""}</td></tr>
      </table>
      <div style="display:grid;grid-template-columns:${multiStu?"1fr":"1fr 1fr"};gap:16px;margin-top:auto">
        <div style="border:1px solid #cbd5e1;padding:14px 16px"><div style="font-weight:700;color:${accent};border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:8px;text-transform:uppercase;font-size:${fsBase-2}px">Submitted To</div>${instBlock}</div>
        <div style="border:1px solid #cbd5e1;padding:14px 16px"><div style="font-weight:700;color:${accent};border-bottom:1px solid #e2e8f0;padding-bottom:6px;margin-bottom:8px;text-transform:uppercase;font-size:${fsBase-2}px">Submitted By</div>${stuBlock}</div>
      </div>`;
  } else if(d.template === "modern"){
    bodyHTML = `
      <div style="border-left:5px solid ${accent};padding-left:20px;margin-bottom:26px;text-align:left">
        ${logoHTML}
        <div style="font-size:${fsBase+7}px;font-weight:800;color:#0f172a">${uniName}</div>
        <div style="font-size:${fsBase}px;color:${accent};font-weight:600;margin-top:2px">${deptName}</div>
        ${facultyLine}${addrLine}
      </div>
      <div style="margin:26px 0 30px;text-align:${textAlign}">
        <div style="font-size:${fsBase-1.5}px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#64748b">${docTypeLabel}</div>
        ${expBadge}
        <div style="font-size:${fsBase+11}px;font-weight:800;color:${accent};line-height:1.22;margin:8px 0 14px">${titleText}</div>
        <div style="line-height:1.75;color:#334155">${courseLines.join("")}</div>
      </div>
      <div style="display:grid;grid-template-columns:${multiStu?"1fr":"1fr 1fr"};gap:20px;margin-top:auto;padding-top:20px;border-top:2px solid ${accent}">
        <div><div style="font-size:${fsBase-2}px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:${accent};margin-bottom:6px">Submitted To</div>${instBlock}</div>
        <div><div style="font-size:${fsBase-2}px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:${accent};margin-bottom:6px">Submitted By</div>${stuBlock}</div>
      </div>
      <div style="margin-top:22px;font-size:${fsBase-0.5}px;color:#475569;text-align:${textAlign}">${dateLine}</div>`;
  } else if(d.template === "minimal"){
    bodyHTML = `
      <div style="text-align:left">
        ${logoHTML}
        <div style="font-size:${fsBase+5}px;font-weight:700;color:#0f172a">${uniName}</div>
        <div style="font-size:${fsBase-0.5}px;color:#475569;margin-top:2px">${deptName}</div>
        ${facultyLine}${addrLine}
      </div>
      <div style="height:1px;background:#cbd5e1;margin:26px 0"></div>
      <div style="text-align:left;margin-bottom:28px">
        <div style="font-size:${fsBase-2}px;letter-spacing:.14em;text-transform:uppercase;color:${accent};font-weight:700;margin-bottom:8px">${docTypeLabel}</div>
        ${expBadge}
        <div style="font-size:${fsBase+10}px;font-weight:700;color:#0f172a;line-height:1.28;margin-bottom:16px">${titleText}</div>
        <div style="line-height:1.8;color:#334155">${courseLines.join("")}</div>
      </div>
      <div style="height:1px;background:#e2e8f0;margin:auto 0 22px"></div>
      <div style="display:grid;grid-template-columns:${multiStu?"1fr":"1fr 1fr"};gap:22px;text-align:left">
        <div><div style="font-size:${fsBase-2}px;letter-spacing:.1em;text-transform:uppercase;color:#64748b;margin-bottom:6px">Submitted To</div>${instBlock}</div>
        <div><div style="font-size:${fsBase-2}px;letter-spacing:.1em;text-transform:uppercase;color:#64748b;margin-bottom:6px">Submitted By</div>${stuBlock}</div>
      </div>
      <div style="margin-top:26px;font-size:${fsBase-1}px;color:#475569;text-align:left">${dateLine}</div>`;
  } else if(d.template === "lu"){
    const luMetaParts = [
      d.courseName.trim() ? escH(d.courseName) : "",
      d.courseCode.trim() ? escH(d.courseCode) : "",
      d.courseCredit.trim() ? escH(d.courseCredit) + " Credit" : "",
      d.semester.trim() ? escH(d.semester) : "",
      d.section.trim() ? "Section " + escH(d.section) : ""
    ].filter(Boolean).join(" &nbsp;·&nbsp; ");
    const kvRow = (k, v) => v ? `<tr><td style="width:128px;padding:4px 8px 4px 0;font-weight:700;color:#111827;vertical-align:top">${k}:</td><td style="padding:4px 0;color:#111827;vertical-align:top">${escH(v)}</td></tr>` : "";
    const s0 = d.students[0] || {};
    const luStuInner = multiStu ? stuBlock : `<table style="width:100%;border-collapse:collapse;font-size:${fsBase-0.5}px">`
      + kvRow("Name", s0.name || "Student Name")
      + kvRow("Student ID", s0.id || "Student ID")
      + kvRow("Program", s0.program)
      + kvRow("Department", s0.dept)
      + kvRow("Batch", s0.batch)
      + kvRow("Section", s0.section)
      + kvRow("Group", s0.group)
      + `</table>`;
    const luInstInner = `<table style="width:100%;border-collapse:collapse;font-size:${fsBase-0.5}px">`
      + kvRow("Name", d.instructorName || "Instructor Name")
      + kvRow("Designation", d.instructorDesig)
      + kvRow("Department", d.instructorDept)
      + `</table>`;
    bodyHTML = `
      <div style="text-align:${textAlign}">
        ${logoHTML}
        <div style="font-size:${fsBase+12}px;font-weight:700;color:#111827;line-height:1.2;margin-top:4px">${uniName}</div>
        ${d.faculty.trim() ? `<div style="font-size:${fsBase-0.5}px;color:#1f2937;margin-top:6px">${escH(d.faculty)}</div>` : ""}
        <div style="font-size:${fsBase-0.5}px;color:#1f2937;margin-top:4px">${deptName}</div>
        ${addrLine}
      </div>
      <div style="border-top:1.5px solid ${accent}99;border-bottom:1.5px solid ${accent}99;padding:24px 12px;margin:28px 0 18px;text-align:${textAlign}">
        <div style="font-size:${fsBase-2}px;font-weight:700;letter-spacing:.22em;text-transform:uppercase;color:${accent}">${docTypeLabel}</div>
        ${expBadge}
        <div style="font-size:${fsBase+8.5}px;font-weight:700;color:#111827;line-height:1.3;margin-top:12px">${titleText}</div>
      </div>
      ${luMetaParts ? `<div style="text-align:${textAlign};font-size:${fsBase-0.5}px;color:#1f2937;margin:0 0 28px">${luMetaParts}</div>` : ""}
      <div style="border:1px solid #d1d5db;background:#ffffff;text-align:left;margin-top:4px">
        <div style="padding:18px 22px;border-bottom:1px solid #e5e7eb">
          <div style="font-size:${fsBase-2}px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${accent};margin-bottom:10px">Submitted To</div>
          ${luInstInner}
        </div>
        <div style="padding:18px 22px;border-bottom:1px solid #e5e7eb">
          <div style="font-size:${fsBase-2}px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${accent};margin-bottom:10px">Submitted By</div>
          ${luStuInner}
        </div>
        <div style="padding:18px 22px">
          <div style="font-size:${fsBase-2}px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${accent};margin-bottom:8px">${d.docType==="Lab Report"&&d.perfDate ? "Date of Performance &amp; Submission" : "Date of Submission"}</div>
          <div style="font-size:${fsBase-0.5}px;color:#111827">${d.docType==="Lab Report"&&d.perfDate ? `Performed: ${escH(fmtDate(d.perfDate))} &nbsp;·&nbsp; Submitted: ${escH(fmtDate(d.subDate)||"—")}` : escH(fmtDate(d.subDate)||"—")}</div>
        </div>
      </div>`;
  } else {
    const innerPanel = d.template === "border" ? `border:1.5px solid ${accent}66;padding:24px;border-radius:6px;flex:1;display:flex;flex-direction:column;` : `flex:1;display:flex;flex-direction:column;`;
    bodyHTML = `<div style="${innerPanel}">
      <div style="text-align:${textAlign}">
        ${logoHTML}
        <div style="font-size:${fsBase+8}px;font-weight:700;color:${accent};letter-spacing:.02em">${uniName}</div>
        <div style="font-size:${fsBase+0.5}px;font-weight:600;color:#1e293b;margin-top:4px">${deptName}</div>
        ${facultyLine}${addrLine}
      </div>
      <div style="width:120px;height:2px;background:${accent};margin:${textAlign==="center"?"22px auto":"22px 0"}"></div>
      <div style="text-align:${textAlign};margin:14px 0 26px">
        <div style="font-size:${fsBase}px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${accent}">${docTypeLabel}</div>
        ${expBadge}
        <div style="font-size:${fsBase+9}px;font-weight:700;color:#0f172a;line-height:1.3;margin:12px 0 16px">${titleText}</div>
        <div style="line-height:1.8;color:#334155">${courseLines.join("")}</div>
      </div>
      <div style="display:grid;grid-template-columns:${multiStu?"1fr":"1fr 1fr"};gap:20px;margin-top:auto;padding-top:20px;border-top:1px solid #cbd5e1;text-align:left">
        <div><div style="font-weight:700;color:${accent};margin-bottom:6px;text-transform:uppercase;font-size:${fsBase-1.5}px;letter-spacing:.06em">Submitted To</div>${instBlock}</div>
        <div><div style="font-weight:700;color:${accent};margin-bottom:6px;text-transform:uppercase;font-size:${fsBase-1.5}px;letter-spacing:.06em">Submitted By</div>${stuBlock}</div>
      </div>
      <div style="text-align:${textAlign};margin-top:24px;padding-top:12px;border-top:1px solid #e2e8f0;font-size:${fsBase-0.5}px;color:#334155">${dateLine}</div>
    </div>`;
  }

  const sheetWidth = forExport ? "794px" : "100%";
  const sheetHeight = forExport ? "1123px" : "100%";
  return `<div class="cp-a4" style="position:relative;box-sizing:border-box;width:${sheetWidth};height:${sheetHeight};background:#ffffff;color:#1e293b;font-family:${fontStack};font-size:${fsBase}px;line-height:1.55;padding:${padPage};display:flex;flex-direction:column;${outerBorder}">${cornerMarks}${bodyHTML}</div>`;
}

function buildStandaloneDoc(d){
  const safeTitle = escH(d.fileName || "LU_Cover_Page");
  return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${safeTitle}</title><style>@page{size:A4;margin:0}html,body{margin:0;padding:0;background:#fff;width:210mm;height:297mm}@media screen{body{background:#e2e8f0;display:flex;justify-content:center;padding:24px;width:auto;height:auto}.cp-a4{box-shadow:0 12px 36px rgba(15,23,42,.18)}}@media print{body{background:#fff;padding:0}.cp-a4{width:210mm!important;height:297mm!important;box-shadow:none!important}}</style></head><body>${buildCoverHTML(d, "print")}</body></html>`;
}

function cpPrintPDF(){
  const d = ensureState();
  const w = window.open("", "_blank", "width=900,height=1150");
  if(!w){
    if(typeof toast === "function") toast("Popup blocked — browser popup allow kore abar click koro.");
    return;
  }
  w.document.open();
  w.document.write(buildStandaloneDoc(d));
  w.document.close();
  w.focus();
  setTimeout(() => { try { w.print(); } catch(e){} }, 450);
}

function cpDownloadHTML(){
  const d = ensureState();
  const fname = (d.fileName || "LU_Cover_Page").trim().replace(/[^\w\-]+/g, "_") + ".html";
  const blob = new Blob([buildStandaloneDoc(d)], { type: "text/html;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = fname;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  if(typeof toast === "function") toast("Saved " + fname);
}

function cpDownloadPNG(){
  const d = ensureState();
  const fname = (d.fileName || "LU_Cover_Page").trim().replace(/[^\w\-]+/g, "_") + ".png";
  const W = 794, H = 1123, scale = 2;
  const xhtml = buildCoverHTML(d, "png");
  const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" width="${W*scale}" height="${H*scale}" viewBox="0 0 ${W} ${H}"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:${W}px;height:${H}px;margin:0;padding:0">${xhtml}</div></foreignObject></svg>`;
  const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = function(){
    try {
      const canvas = document.createElement("canvas");
      canvas.width = W * scale;
      canvas.height = H * scale;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob(function(pngBlob){
        if(!pngBlob){ if(typeof toast === "function") toast("PNG export failed — use Download PDF / Print."); return; }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(pngBlob);
        a.download = fname;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        if(typeof toast === "function") toast("Downloaded " + fname + " (HD)");
      }, "image/png");
    } catch(err){
      URL.revokeObjectURL(url);
      if(typeof toast === "function") toast("PNG export blocked — use Download PDF / Print.");
    }
  };
  img.onerror = function(){
    URL.revokeObjectURL(url);
    if(typeof toast === "function") toast("Could not render PNG — use Download PDF / Print.");
  };
  img.src = url;
}

function updatePreviewOnly(){
  const d = ensureState();
  persistDraft();
  const wrap = document.getElementById("cpPreviewInner");
  if(wrap) wrap.innerHTML = buildCoverHTML(d, false);
  const reqs = getMissingFields(d);
  const doneCnt = reqs.filter(r => r.ok).length;
  const allOk = doneCnt === reqs.length;
  const chkEl = document.getElementById("cpChecklist");
  if(chkEl){
    chkEl.innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:.4rem"><strong class="small">${allOk ? "কভার পেজ রেডি — এখন ডাউনলোড করতে পারো" : `আরও ${reqs.length - doneCnt} টি প্রয়োজনীয় তথ্য দাও`}</strong><span class="badge ${allOk ? "b-done" : "b-learn"}">${doneCnt} / ${reqs.length}</span></div>`
      + `<div class="cp-req-pills">${reqs.map(r => `<span class="badge ${r.ok ? "b-done" : ""}">${r.ok ? "Done · " : ""}${escH(r.label)}</span>`).join("")}</div>`;
  }
  const fnHint = document.getElementById("cpFileHint");
  if(fnHint){
    const clean = (d.fileName || "LU_Cover_Page").trim().replace(/[^\w\-]+/g, "_");
    fnHint.textContent = `File: ${clean}.pdf / .png / .html`;
  }
  ["cpBtnPdf","cpBtnPng","cpBtnHtml"].forEach(id => {
    const b = document.getElementById(id);
    if(b) b.disabled = !allOk;
  });
}

function applyCoursePreset(courseId){
  const d = ensureState();
  d.courseId = courseId;
  if(courseId && window.DATA && Array.isArray(DATA.courses)){
    const c = DATA.courses.find(x => x.id === courseId);
    if(c){
      d.courseCode = c.code;
      d.courseName = c.name;
      d.courseCredit = c.type === "lab" ? "1.5" : "3.0";
      d.docType = c.type === "lab" ? "Lab Report" : "Assignment";
      if(!d.fileNameManual){
        d.fileName = (c.code + "_" + d.docType).replace(/[^\w\-]+/g, "_");
      }
    }
  }
  persistDraft();
  vCoverPage();
}

function vCoverPage(){
  preloadOfficialLogo();
  const d = ensureState();
  const courses = (window.DATA && Array.isArray(DATA.courses)) ? DATA.courses : [];
  const courseTopics = (d.courseId && window.DATA && Array.isArray(DATA.topics))
    ? DATA.topics.filter(t => t.course === d.courseId) : [];

  const html = `
  <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.6rem;margin-bottom:.75rem">
    <div>
      <h1 style="margin:0">Cover Page Maker</h1>
      <p class="mut small" style="margin:.2rem 0 0">Leading University • CSE-66 — শুধু ৩টি ধাপ পূরণ করে ১ ক্লিকে PDF বা PNG ডাউনলোড করো।</p>
    </div>
    <div class="row" style="gap:.45rem">
      <button type="button" class="btn-outline" id="cpLoadDemo">Demo দেখো</button>
      <button type="button" class="btn-p" id="cpSaveInfo">আমার তথ্য Save করো</button>
      <button type="button" id="cpReset">Reset</button>
    </div>
  </div>

  <div class="cp-grid">
    <div class="cp-form-col">

      <div class="card">
        <div class="row" style="justify-content:space-between"><h3 style="margin:0">ধাপ ১ — কোর্স ও টপিক</h3><span class="badge b-mid">Leading University</span></div>
        <div class="cp-fields mt">
          <label style="grid-column:1/-1">কোর্স সিলেক্ট করো (অটো-ফিল হবে)
            <select id="cpCourseQuick">
              <option value="">-- Sem 5 কোর্স বাছাই করো (অথবা নিচে নিজে লেখো) --</option>
              ${courses.map(c => `<option value="${escH(c.id)}" ${d.courseId===c.id?"selected":""}>${escH(c.code)} — ${escH(c.name)} (${c.type==="lab"?"Lab":"Theory"})</option>`).join("")}
            </select>
          </label>
          <div style="grid-column:1/-1">
            <span class="small mut" style="display:block;margin-bottom:.25rem;font-weight:600">কভারের ধরন (Type)</span>
            <div class="cp-seg" style="margin-top:0">
              ${QUICK_DOC_TYPES.map(t => `<button type="button" class="${d.docType===t?"active":""}" data-cp-dtype="${escH(t)}">${escH(t)}</button>`).join("")}
            </div>
          </div>
          ${courseTopics.length ? `<label style="grid-column:1/-1">টপিক / এক্সপেরিমেন্ট সাজেশন (ঐচ্ছিক)
            <select id="cpTopicQuick">
              <option value="">-- লিস্ট থেকে টপিক বসাতে চাইলে বাছাই করো --</option>
              ${courseTopics.map((t, i) => `<option value="${escH(t.shortTitle)}">${i+1}. ${escH(t.shortTitle)}</option>`).join("")}
            </select>
          </label>` : ""}
          <label style="grid-column:1/-1">অ্যাসাইনমেন্ট / রিপোর্টের টাইটেল *<input type="text" data-cp="title" value="${escH(d.title)}" placeholder="যেমন: Exception Handling & Multithreading in Java"></label>
          ${d.docType === "Lab Report" ? `
            <label>Experiment No.<input type="text" data-cp="expNo" value="${escH(d.expNo)}" placeholder="যেমন: Experiment No. 03"></label>
            <label>Date of Performance<input type="date" data-cp="perfDate" value="${escH(d.perfDate)}"></label>
          ` : ""}
          <label>Course Name *<input type="text" data-cp="courseName" value="${escH(d.courseName)}" placeholder="যেমন: Object Oriented Programming"></label>
          <label>Course Code<input type="text" data-cp="courseCode" value="${escH(d.courseCode)}" placeholder="যেমন: CSE-3111"></label>
          <label>Submission Date<input type="date" data-cp="subDate" value="${escH(d.subDate)}"></label>
          <label>Semester<input type="text" data-cp="semester" value="${escH(d.semester)}" placeholder="Spring 2027 (5th Semester)"></label>
        </div>
      </div>

      <div class="card mt">
        <div class="row" style="justify-content:space-between">
          <h3 style="margin:0">ধাপ ২ — শিক্ষক ও শিক্ষার্থীর তথ্য</h3>
          <button type="button" class="btn-outline" id="cpAddStudent">+ Group Member</button>
        </div>
        <div class="cp-fields mt">
          <label>শিক্ষকের নাম (Submitted To) *<input type="text" data-cp="instructorName" value="${escH(d.instructorName)}" placeholder="যেমন: Md. Arifur Rahman"></label>
          <label>পদবি (Designation)<input type="text" data-cp="instructorDesig" value="${escH(d.instructorDesig)}" placeholder="যেমন: Lecturer / Assistant Professor"></label>
        </div>
        ${d.students.map((s, idx) => `
          <div class="cp-stu-box mt">
            <div class="row" style="justify-content:space-between;margin-bottom:.4rem">
              <strong class="small">${idx === 0 ? "তোমার তথ্য (Submitted By)" : "Group Member " + (idx + 1)}</strong>
              ${idx > 0 ? `<button type="button" class="small" data-cp-rmstu="${idx}">Remove</button>` : ""}
            </div>
            <div class="cp-fields">
              <label>তোমার নাম ${idx===0?"*":""}<input type="text" data-cp-stu="${idx}:name" value="${escH(s.name)}" placeholder="যেমন: Hussain Ahmed Humaidi"></label>
              <label>Student ID ${idx===0?"*":""}<input type="text" data-cp-stu="${idx}:id" value="${escH(s.id)}" placeholder="যেমন: 0182420012101001"></label>
              <label>Batch<input type="text" data-cp-stu="${idx}:batch" value="${escH(s.batch)}" placeholder="66th"></label>
              <label>Section<input type="text" data-cp-stu="${idx}:section" value="${escH(s.section)}" placeholder="A"></label>
            </div>
          </div>
        `).join("")}
      </div>

      <div class="card mt">
        <h3 style="margin:0">ধাপ ৩ — ডিজাইন ও রঙ বাছাই</h3>
        <div class="cp-tpl-grid mt">
          ${QUICK_TEMPLATES.map(t => `
            <button type="button" class="cp-tpl-btn ${d.template===t.id?"active":""}" data-cp-tpl="${t.id}">
              <strong>${escH(t.name)}</strong>
              <span>${escH(t.desc)}</span>
            </button>
          `).join("")}
        </div>
        <div class="row mt" style="gap:.5rem;align-items:center">
          <span class="small mut" style="font-weight:600">Accent Colour:</span>
          ${ACCENTS.map(a => `<button type="button" class="cp-swatch ${d.accent.toLowerCase()===a.hex?"active":""}" data-cp-acc="${a.hex}" title="${a.label}" style="background:${a.hex}" aria-label="${a.label}"></button>`).join("")}
          <input type="color" id="cpColorPick" value="${escH(d.accent)}" title="Custom Color" style="width:30px;height:28px;padding:2px;border-radius:6px;cursor:pointer">
        </div>
      </div>

      <details class="card mt">
        <summary style="cursor:pointer;font-weight:700;display:flex;align-items:center;justify-content:space-between">
          <span>আরও কাস্টমাইজেশন (Logo, Font, Border, More Templates)</span>
          <span class="badge">Optional</span>
        </summary>
        <div class="mt">
          <div class="row" style="justify-content:space-between;margin-bottom:.6rem">
            <label class="row small" style="gap:.4rem;cursor:pointer"><input type="checkbox" id="cpShowLogo" ${d.showLogo?"checked":""}> Leading University Logo দেখাও</label>
            <div class="row" style="gap:.45rem">
              <label class="btn btn-outline" style="cursor:pointer">নিজের Logo আপলোড<input type="file" id="cpLogoUpload" accept="image/*" style="display:none"></label>
              ${d.customLogo ? `<button type="button" id="cpClearLogo">LU Logo ফিরিয়ে আনো</button>` : ""}
            </div>
          </div>
          <div class="cp-tpl-grid">
            ${EXTRA_TEMPLATES.map(t => `
              <button type="button" class="cp-tpl-btn ${d.template===t.id?"active":""}" data-cp-tpl="${t.id}">
                <strong>${escH(t.name)}</strong>
                <span>${escH(t.desc)}</span>
              </button>
            `).join("")}
          </div>
          <div class="cp-fields mt">
            <label>Font<select id="cpFont">${FONTS.map(f => `<option value="${escH(f.id)}" ${d.font===f.id?"selected":""}>${escH(f.label)}</option>`).join("")}</select></label>
            <label>Border Style<select id="cpBorder">${BORDERS.map(b => `<option value="${escH(b.id)}" ${d.border===b.id?"selected":""}>${escH(b.label)}</option>`).join("")}</select></label>
            <label>Other Document Type<select id="cpDocType">${ALL_DOC_TYPES.map(t => `<option value="${escH(t)}" ${d.docType===t?"selected":""}>${escH(t)}</option>`).join("")}</select></label>
            <label>Course Credit<input type="text" data-cp="courseCredit" value="${escH(d.courseCredit)}" placeholder="3.0"></label>
            <label>University Name<input type="text" data-cp="university" value="${escH(d.university)}"></label>
            <label>Department<input type="text" data-cp="department" value="${escH(d.department)}"></label>
            <label>Faculty (optional)<input type="text" data-cp="faculty" value="${escH(d.faculty)}"></label>
            <label>Address (optional)<input type="text" data-cp="address" value="${escH(d.address)}"></label>
            <label style="grid-column:1/-1">File Name<input type="text" id="cpFileName" value="${escH(d.fileName)}" placeholder="LU_Cover_Page"></label>
          </div>
          <p class="small mut" id="cpFileHint" style="margin:.35rem 0 .6rem"></p>
          <div class="cp-seg-grid">
            <div><span class="small mut">Font Size</span><div class="cp-seg">${["S","M","L"].map(v => `<button type="button" class="${d.fontSize===v?"active":""}" data-cp-set="fontSize:${v}">${v}</button>`).join("")}</div></div>
            <div><span class="small mut">Logo Size</span><div class="cp-seg">${[["S","Small"],["M","Medium"],["L","Large"]].map(([v,l]) => `<button type="button" class="${d.logoSize===v?"active":""}" data-cp-set="logoSize:${v}">${l}</button>`).join("")}</div></div>
            <div><span class="small mut">Text Alignment</span><div class="cp-seg">${[["center","Center"],["left","Left"]].map(([v,l]) => `<button type="button" class="${d.align===v?"active":""}" data-cp-set="align:${v}">${l}</button>`).join("")}</div></div>
            <div><span class="small mut">Page Spacing</span><div class="cp-seg">${[["compact","Compact"],["normal","Normal"],["relaxed","Relaxed"]].map(([v,l]) => `<button type="button" class="${d.pageSpace===v?"active":""}" data-cp-set="pageSpace:${v}">${l}</button>`).join("")}</div></div>
          </div>
        </div>
      </details>

    </div>

    <div class="cp-preview-col">
      <div class="card cp-sticky">
        <div class="row" style="justify-content:space-between;margin-bottom:.7rem">
          <strong style="font-size:.95rem">লাইভ A4 প্রিভিউ</strong>
          <div class="cp-seg" style="margin:0;width:auto">
            ${[["fit","Fit"],["85","85%"],["100","100%"]].map(([z,l]) => `<button type="button" class="${d.zoom===z?"active":""}" data-cp-zoom="${z}">${l}</button>`).join("")}
          </div>
        </div>
        <div class="cp-paper-wrap ${d.zoom==="85"?"z85":d.zoom==="100"?"z100":""}">
          <div id="cpPreviewInner" class="cp-paper-sheet"></div>
        </div>
        <div id="cpChecklist" class="mt"></div>
        <div class="row mt" style="gap:.5rem">
          <button type="button" class="btn-p" id="cpBtnPdf" style="flex:1;justify-content:center">Download PDF / Print</button>
          <button type="button" class="btn-outline" id="cpBtnPng">HD PNG</button>
          <button type="button" class="btn-outline" id="cpBtnHtml">HTML</button>
        </div>
      </div>
    </div>
  </div>`;

  const app = document.getElementById("app");
  if(!app) return;
  app.innerHTML = html;
  updatePreviewOnly();

  document.getElementById("cpLoadDemo").onclick = () => {
    d.university = "Leading University";
    d.department = "Department of Computer Science & Engineering";
    d.faculty = "Faculty of Science & Engineering";
    d.address = "";
    d.docType = "Assignment";
    d.title = "Object-Oriented Design, Exception Handling & Multithreading in Java";
    d.courseId = "oop";
    d.courseCode = "CSE-3111";
    d.courseName = "Object Oriented Programming (Java)";
    d.courseCredit = "3";
    d.semester = "Spring 2027";
    d.section = "A";
    d.subDate = todayISO();
    d.instructorName = "Md. Al Fahad";
    d.instructorDesig = "Adjunct Lecturer";
    d.instructorDept = "Department of Computer Science and Engineering";
    d.students = [{
      name: "Failtush",
      id: "0182520012101389",
      program: "B.Sc. in CSE",
      dept: "Computer Science & Engineering",
      batch: "66th",
      section: "A",
      group: ""
    }];
    d.template = "lu";
    d.accent = "#1e4b8f";
    d.font = "Times New Roman";
    d.border = "none";
    d.fileName = "CSE-3111_Assignment_Cover";
    d.fileNameManual = false;
    persistDraft();
    vCoverPage();
    if(typeof toast === "function") toast("Demo তথ্য লোড হয়েছে!");
  };

  document.getElementById("cpSaveInfo").onclick = () => {
    saveJSON(CP_PROFILE_KEY, {
      showLogo: d.showLogo,
      customLogo: d.customLogo,
      university: d.university,
      department: d.department,
      faculty: d.faculty,
      address: d.address,
      semester: d.semester,
      section: d.section,
      instructorDept: d.instructorDept,
      students: d.students.map(s => ({ ...s })),
      template: d.template,
      accent: d.accent,
      font: d.font,
      border: d.border
    });
    if(typeof toast === "function") toast("তোমার তথ্য সেভ হয়েছে — পরেরবার আর লিখতে হবে না!");
  };

  document.getElementById("cpReset").onclick = () => {
    try { localStorage.removeItem(CP_DRAFT_KEY); } catch(e){}
    cp = defaultState();
    vCoverPage();
    if(typeof toast === "function") toast("ফর্ম রিসেট হয়েছে।");
  };

  const cq = document.getElementById("cpCourseQuick");
  if(cq) cq.onchange = e => applyCoursePreset(e.target.value);
  const tq = document.getElementById("cpTopicQuick");
  if(tq) tq.onchange = e => {
    if(e.target.value){
      d.title = e.target.value;
      const ti = document.querySelector('[data-cp="title"]');
      if(ti) ti.value = d.title;
      updatePreviewOnly();
    }
  };

  app.querySelectorAll("[data-cp-dtype]").forEach(btn => {
    btn.onclick = () => {
      d.docType = btn.dataset.cpDtype;
      if(!d.fileNameManual && d.courseCode) d.fileName = (d.courseCode + "_" + d.docType).replace(/[^\w\-]+/g, "_");
      persistDraft();
      vCoverPage();
    };
  });

  const dtSel = document.getElementById("cpDocType");
  if(dtSel) dtSel.onchange = e => {
    d.docType = e.target.value;
    if(!d.fileNameManual && d.courseCode) d.fileName = (d.courseCode + "_" + d.docType).replace(/[^\w\-]+/g, "_");
    persistDraft();
    vCoverPage();
  };

  document.getElementById("cpShowLogo").onchange = e => { d.showLogo = e.target.checked; updatePreviewOnly(); };
  document.getElementById("cpLogoUpload").onchange = e => {
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = () => { d.customLogo = String(reader.result || ""); d.showLogo = true; persistDraft(); vCoverPage(); };
    reader.readAsDataURL(f);
  };
  const clrLogo = document.getElementById("cpClearLogo");
  if(clrLogo) clrLogo.onclick = () => { d.customLogo = ""; persistDraft(); vCoverPage(); };

  app.querySelectorAll("[data-cp]").forEach(el => {
    el.addEventListener("input", () => {
      d[el.dataset.cp] = el.value;
      updatePreviewOnly();
    });
  });

  app.querySelectorAll("[data-cp-stu]").forEach(el => {
    el.addEventListener("input", () => {
      const [idxStr, field] = el.dataset.cpStu.split(":");
      const idx = Number(idxStr);
      if(d.students[idx]){
        d.students[idx][field] = el.value;
        if(idx === 0 && field === "section") d.section = el.value;
      }
      updatePreviewOnly();
    });
  });

  document.getElementById("cpAddStudent").onclick = () => {
    const base = d.students[0] || {};
    d.students.push({ name:"", id:"", program:base.program||"B.Sc. in CSE", dept:base.dept||"CSE", batch:base.batch||"66th", section:base.section||"A", group:"" });
    persistDraft();
    vCoverPage();
  };
  app.querySelectorAll("[data-cp-rmstu]").forEach(btn => {
    btn.onclick = () => {
      d.students.splice(Number(btn.dataset.cpRmstu), 1);
      persistDraft();
      vCoverPage();
    };
  });

  app.querySelectorAll("[data-cp-tpl]").forEach(btn => {
    btn.onclick = () => {
      d.template = btn.dataset.cpTpl;
      persistDraft();
      vCoverPage();
    };
  });

  app.querySelectorAll("[data-cp-acc]").forEach(btn => {
    btn.onclick = () => { d.accent = btn.dataset.cpAcc; persistDraft(); vCoverPage(); };
  });
  document.getElementById("cpColorPick").oninput = e => { d.accent = e.target.value; updatePreviewOnly(); };

  document.getElementById("cpFont").onchange = e => { d.font = e.target.value; updatePreviewOnly(); };
  document.getElementById("cpBorder").onchange = e => { d.border = e.target.value; updatePreviewOnly(); };
  app.querySelectorAll("[data-cp-set]").forEach(btn => {
    btn.onclick = () => {
      const [k, v] = btn.dataset.cpSet.split(":");
      d[k] = v;
      persistDraft();
      vCoverPage();
    };
  });

  app.querySelectorAll("[data-cp-zoom]").forEach(btn => {
    btn.onclick = () => { d.zoom = btn.dataset.cpZoom; persistDraft(); vCoverPage(); };
  });

  document.getElementById("cpFileName").oninput = e => {
    d.fileName = e.target.value;
    d.fileNameManual = true;
    updatePreviewOnly();
  };

  document.getElementById("cpBtnPdf").onclick = cpPrintPDF;
  document.getElementById("cpBtnPng").onclick = cpDownloadPNG;
  document.getElementById("cpBtnHtml").onclick = cpDownloadHTML;
}

window.vCoverPage = vCoverPage;
})();
