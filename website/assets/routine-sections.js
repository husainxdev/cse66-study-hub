/* FAILTUSH — Batch 66 All Sections (A-H) Spring 2027 Official Routines
   + Live Next-Class Tracker + In-App Bell & Browser/PWA Reminders + .ics Calendar Export */
(function () {
  "use strict";

  const ALL_SLOTS = [
    "08:50–09:50 AM",
    "09:50–10:50 AM",
    "10:50–11:50 AM",
    "11:50–12:50 PM",
    "1:10–2:10 PM",
    "2:10–3:10 PM",
    "3:10–4:10 PM"
  ];
  const LATE_SLOTS = ALL_SLOTS.slice(2); // 10:50 AM – 4:10 PM (Section H)

  const CODE_TO_ID = {
    "CSE-3111": "oop",
    "CSE-3112": "oopLab",
    "CSE-3113": "dbms",
    "CSE-3114": "dbmsLab",
    "CSE-3121": "cad",
    "EEE-2121": "eee",
    "EEE-2122": "eeeLab",
    "MAT-3151": "stat"
  };

  function mk(t, code, teacher, r) {
    return { t, c: CODE_TO_ID[code] || "oop", code, teacher, r };
  }

  const SECTIONS = {
    A: {
      id: "A", label: "Section A",
      classDays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Saturday"],
      offDays: ["Thursday", "Friday"],
      slots: ALL_SLOTS,
      routine: {
        Sunday: [
          mk("1:10–2:10 PM", "EEE-2121", "MMP", "RKB-303"),
          mk("2:10–3:10 PM", "CSE-3111", "MSA", "RAB-302"),
          mk("3:10–4:10 PM", "CSE-3112", "MSA", "ACL-5")
        ],
        Monday: [
          mk("08:50–09:50 AM", "CSE-3113", "FHD", "RAB-111 (LL)"),
          mk("09:50–10:50 AM", "CSE-3114", "FHD", "NL"),
          mk("10:50–11:50 AM", "CSE-3121", "SNC", "RKB-106"),
          mk("11:50–12:50 PM", "MAT-3151", "SIC", "RKB-402")
        ],
        Tuesday: [
          mk("08:50–09:50 AM", "EEE-2122", "MMP", "ECL-1"),
          mk("09:50–10:50 AM", "EEE-2121", "MMP", "RKB-404")
        ],
        Wednesday: [
          mk("11:50–12:50 PM", "CSE-3111", "MSA", "RAB-304"),
          mk("1:10–2:10 PM", "CSE-3112", "MSA", "ACL-5"),
          mk("2:10–3:10 PM", "CSE-3121", "SNC", "RKB-402"),
          mk("3:10–4:10 PM", "MAT-3151", "SIC", "RKB-103")
        ],
        Thursday: [], Friday: [],
        Saturday: [
          mk("08:50–09:50 AM", "CSE-3113", "FHD", "RAB-G-2"),
          mk("09:50–10:50 AM", "CSE-3114", "FHD", "ACL-2")
        ]
      },
      faculty: [
        { code: "MSA", name: "Md Saiful Ambia Chowdhury", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "FHD", name: "Md. Al Fahad", desig: "Adjunct Lecturer, SUST, CSE", courses: "CSE-3113, CSE-3114" },
        { code: "SNC", name: "Shabnaz Chowdhury", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "MMP", name: "Muin Mustahasin Pritom", desig: "Lecturer, EEE, LU", courses: "EEE-2121, EEE-2122" },
        { code: "SIC", name: "Muhammad Sakib Ibtidha Chowdhury", desig: "Lecturer, CSE", courses: "MAT-3151" }
      ]
    },
    B: {
      id: "B", label: "Section B",
      classDays: ["Sunday", "Monday", "Wednesday", "Thursday"],
      offDays: ["Tuesday", "Friday", "Saturday"],
      slots: ALL_SLOTS,
      routine: {
        Sunday: [
          mk("08:50–09:50 AM", "MAT-3151", "SIC", "RKB-103"),
          mk("09:50–10:50 AM", "CSE-3111", "JAC", "RKB-402"),
          mk("10:50–11:50 AM", "CSE-3112", "JAC", "ACL-3")
        ],
        Monday: [
          mk("1:10–2:10 PM", "EEE-2121", "MMP", "RAB-111 (LL)"),
          mk("2:10–3:10 PM", "CSE-3112", "JAC", "NL"),
          mk("3:10–4:10 PM", "CSE-3111", "JAC", "RAB-302")
        ],
        Tuesday: [],
        Wednesday: [
          mk("08:50–09:50 AM", "CSE-3114", "MMR", "ACL-3"),
          mk("09:50–10:50 AM", "CSE-3113", "MHH", "RKB-404"),
          mk("10:50–11:50 AM", "CSE-3121", "TCN", "RKB-407"),
          mk("1:10–2:10 PM", "EEE-2121", "MMP", "RAB-401"),
          mk("2:10–3:10 PM", "EEE-2122", "MMP", "ECL-1")
        ],
        Thursday: [
          mk("10:50–11:50 AM", "CSE-3113", "MHH", "RAB-111 (LL)"),
          mk("11:50–12:50 PM", "CSE-3114", "MMR", "NL"),
          mk("2:10–3:10 PM", "CSE-3121", "TCN", "RKB-303"),
          mk("3:10–4:10 PM", "MAT-3151", "SIC", "RKB-402")
        ],
        Friday: [], Saturday: []
      },
      faculty: [
        { code: "JAC", name: "Md. Jalal Uddin Chowdhury", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "MHH", name: "Md. Mahdi Hossain Hira", desig: "Adjunct Lecturer, CSE", courses: "CSE-3113" },
        { code: "MMR", name: "Md. Mizanur Rahman", desig: "Lecturer, CSE", courses: "CSE-3114" },
        { code: "TCN", name: "Tasfia Chowdhury Nujat", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "MMP", name: "Muin Mustahasin Pritom", desig: "Lecturer, EEE, LU", courses: "EEE-2121, EEE-2122" },
        { code: "SIC", name: "Muhammad Sakib Ibtidha Chowdhury", desig: "Lecturer, CSE", courses: "MAT-3151" }
      ]
    },
    C: {
      id: "C", label: "Section C",
      classDays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Saturday"],
      offDays: ["Thursday", "Friday"],
      slots: ALL_SLOTS,
      routine: {
        Sunday: [
          mk("10:50–11:50 AM", "CSE-3111", "NIR", "RKB-103"),
          mk("11:50–12:50 PM", "CSE-3112", "NIR", "ACL-3"),
          mk("1:10–2:10 PM", "EEE-2121", "KCM", "RKB-407"),
          mk("2:10–3:10 PM", "EEE-2122", "RDA", "ECL-1"),
          mk("3:10–4:10 PM", "MAT-3151", "SIC", "RAB-111 (LL)")
        ],
        Monday: [
          mk("1:10–2:10 PM", "MAT-3151", "SIC", "RKB-106"),
          mk("3:10–4:10 PM", "CSE-3121", "TCN", "RAB-111 (LL)")
        ],
        Tuesday: [
          mk("08:50–09:50 AM", "CSE-3113", "ABM", "RKB-106"),
          mk("09:50–10:50 AM", "CSE-3114", "ABM", "ACL-3")
        ],
        Wednesday: [
          mk("11:50–12:50 PM", "CSE-3121", "TCN", "RKB-106"),
          mk("2:10–3:10 PM", "CSE-3111", "NIR", "RAB-304"),
          mk("3:10–4:10 PM", "CSE-3112", "NIR", "ACL-3")
        ],
        Thursday: [], Friday: [],
        Saturday: [
          mk("11:50–12:50 PM", "EEE-2121", "KCM", "RKB-407"),
          mk("2:10–3:10 PM", "CSE-3113", "ABM", "RKB-402"),
          mk("3:10–4:10 PM", "CSE-3114", "ABM", "ACL-2")
        ]
      },
      faculty: [
        { code: "NIR", name: "Nahidul Islam Rupom", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "ABM", name: "Abdulla Al Mahmud Mugdo", desig: "Lecturer, CSE", courses: "CSE-3113, CSE-3114" },
        { code: "TCN", name: "Tasfia Chowdhury Nujat", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "KCM", name: "Kirrthi Uchhal Mojumder", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2121" },
        { code: "RDA", name: "Redowan Ahamed", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2122" },
        { code: "SIC", name: "Muhammad Sakib Ibtidha Chowdhury", desig: "Lecturer, CSE", courses: "MAT-3151" }
      ]
    },
    D: {
      id: "D", label: "Section D",
      classDays: ["Sunday", "Wednesday", "Thursday", "Friday", "Saturday"],
      offDays: ["Monday", "Tuesday"],
      slots: ALL_SLOTS,
      routine: {
        Sunday: [
          mk("11:50–12:50 PM", "MAT-3151", "SRR", "RKB-303"),
          mk("2:10–3:10 PM", "EEE-2121", "KCM", "RAB-G-2"),
          mk("3:10–4:10 PM", "EEE-2122", "KCM", "ECL-1")
        ],
        Monday: [], Tuesday: [],
        Wednesday: [
          mk("08:50–09:50 AM", "CSE-3111", "FBM", "RKB-404"),
          mk("09:50–10:50 AM", "CSE-3112", "FBM", "ACL-4")
        ],
        Thursday: [
          mk("11:50–12:50 PM", "CSE-3121", "TCN", "RAB-304"),
          mk("1:10–2:10 PM", "CSE-3113", "ASD", "RKB-407"),
          mk("2:10–3:10 PM", "CSE-3114", "ASD", "ACL-3"),
          mk("3:10–4:10 PM", "MAT-3151", "SRR", "RKB-404")
        ],
        Friday: [
          mk("08:50–09:50 AM", "CSE-3113", "ASD", "RAB-306"),
          mk("09:50–10:50 AM", "CSE-3114", "ASD", "NL"),
          mk("10:50–11:50 AM", "CSE-3111", "FBM", "RAB-304"),
          mk("11:50–12:50 PM", "CSE-3112", "FBM", "ACL-3")
        ],
        Saturday: [
          mk("08:50–09:50 AM", "CSE-3121", "TCN", "NL"),
          mk("09:50–10:50 AM", "EEE-2121", "KCM", "RKB-402")
        ]
      },
      faculty: [
        { code: "FBM", name: "Fahad Bin Mahbub", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "ASD", name: "Aushtmi Deb", desig: "Lecturer, CSE", courses: "CSE-3113, CSE-3114" },
        { code: "TCN", name: "Tasfia Chowdhury Nujat", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "KCM", name: "Kirrthi Uchhal Mojumder", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2121, EEE-2122" },
        { code: "SRR", name: "Md Sadekur Rahman Rani", desig: "Lecturer, CSE", courses: "MAT-3151" }
      ]
    },
    E: {
      id: "E", label: "Section E",
      classDays: ["Tuesday", "Wednesday", "Thursday", "Saturday"],
      offDays: ["Sunday", "Monday", "Friday"],
      slots: ALL_SLOTS,
      routine: {
        Sunday: [], Monday: [],
        Tuesday: [
          mk("11:50–12:50 PM", "EEE-2121", "UMP", "RKB-404"),
          mk("2:10–3:10 PM", "CSE-3121", "BPK", "RKB-402"),
          mk("3:10–4:10 PM", "MAT-3151", "SRR", "RKB-402")
        ],
        Wednesday: [
          mk("08:50–09:50 AM", "CSE-3113", "ASD", "RKB-407"),
          mk("09:50–10:50 AM", "CSE-3114", "ASD", "ACL-2"),
          mk("10:50–11:50 AM", "EEE-2121", "UMP", "RKB-303"),
          mk("11:50–12:50 PM", "EEE-2122", "MFA", "ECL-1")
        ],
        Thursday: [
          mk("08:50–09:50 AM", "CSE-3111", "NIR", "RAB-304"),
          mk("09:50–10:50 AM", "CSE-3112", "NIR", "ACL-1"),
          mk("10:50–11:50 AM", "MAT-3151", "SRR", "RKB-106")
        ],
        Friday: [],
        Saturday: [
          mk("10:50–11:50 AM", "CSE-3121", "BPK", "RKB-407"),
          mk("11:50–12:50 PM", "CSE-3113", "ASD", "RAB-302"),
          mk("1:10–2:10 PM", "CSE-3114", "ASD", "ACL-3"),
          mk("2:10–3:10 PM", "CSE-3111", "NIR", "RKB-106"),
          mk("3:10–4:10 PM", "CSE-3112", "NIR", "ACL-5")
        ]
      },
      faculty: [
        { code: "NIR", name: "Nahidul Islam Rupom", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "ASD", name: "Aushtmi Deb", desig: "Lecturer, CSE", courses: "CSE-3113, CSE-3114" },
        { code: "BPK", name: "Bipul Karmokar", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "UMP", name: "Uttam Paul", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2121" },
        { code: "MFA", name: "Md Fujael Ahmed", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2122" },
        { code: "SRR", name: "Md Sadekur Rahman Rani", desig: "Lecturer, CSE", courses: "MAT-3151" }
      ]
    },
    F: {
      id: "F", label: "Section F",
      classDays: ["Tuesday", "Wednesday", "Thursday", "Saturday"],
      offDays: ["Sunday", "Monday", "Friday"],
      slots: ALL_SLOTS,
      routine: {
        Sunday: [], Monday: [],
        Tuesday: [
          mk("10:50–11:50 AM", "CSE-3111", "JAC", "RAB-306"),
          mk("11:50–12:50 PM", "CSE-3112", "JAC", "ACL-2"),
          mk("2:10–3:10 PM", "MAT-3151", "SRR", "RKB-106"),
          mk("3:10–4:10 PM", "EEE-2121", "MFA", "RKB-404")
        ],
        Wednesday: [
          mk("08:50–09:50 AM", "EEE-2122", "UMP", "ECL-1"),
          mk("09:50–10:50 AM", "EEE-2121", "MFA", "RKB-303"),
          mk("10:50–11:50 AM", "CSE-3111", "JAC", "RKB-106"),
          mk("11:50–12:50 PM", "CSE-3112", "JAC", "ACL-3")
        ],
        Thursday: [
          mk("10:50–11:50 AM", "CSE-3113", "ASD", "RAB-304"),
          mk("11:50–12:50 PM", "CSE-3114", "ASD", "ACL-3"),
          mk("2:10–3:10 PM", "MAT-3151", "SRR", "RKB-402"),
          mk("3:10–4:10 PM", "CSE-3121", "BPK", "RAB-111 (LL)")
        ],
        Friday: [],
        Saturday: [
          mk("08:50–09:50 AM", "CSE-3121", "BPK", "RAB-304"),
          mk("09:50–10:50 AM", "CSE-3113", "ASD", "RAB-401"),
          mk("10:50–11:50 AM", "CSE-3114", "ASD", "ACL-1")
        ]
      },
      faculty: [
        { code: "JAC", name: "Md. Jalal Uddin Chowdhury", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "ASD", name: "Aushtmi Deb", desig: "Lecturer, CSE", courses: "CSE-3113, CSE-3114" },
        { code: "BPK", name: "Bipul Karmokar", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "MFA", name: "Md Fujael Ahmed", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2121" },
        { code: "UMP", name: "Uttam Paul", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2122" },
        { code: "SRR", name: "Md Sadekur Rahman Rani", desig: "Lecturer, CSE", courses: "MAT-3151" }
      ]
    },
    G: {
      id: "G", label: "Section G",
      classDays: ["Sunday", "Wednesday", "Thursday", "Friday", "Saturday"],
      offDays: ["Monday", "Tuesday"],
      slots: ALL_SLOTS,
      routine: {
        Sunday: [
          mk("09:50–10:50 AM", "EEE-2121", "OTR", "RKB-303"),
          mk("10:50–11:50 AM", "EEE-2122", "OTR", "ECL-1")
        ],
        Monday: [], Tuesday: [],
        Wednesday: [
          mk("10:50–11:50 AM", "EEE-2121", "OTR", "RKB-103"),
          mk("11:50–12:50 PM", "CSE-3113", "MHH", "RKB-404"),
          mk("1:10–2:10 PM", "CSE-3114", "ASD", "NL"),
          mk("2:10–3:10 PM", "MAT-3151", "SSS", "RKB-106"),
          mk("3:10–4:10 PM", "CSE-3121", "BPK", "RKB-106")
        ],
        Thursday: [
          mk("1:10–2:10 PM", "CSE-3111", "FBM", "RAB-G-2"),
          mk("2:10–3:10 PM", "CSE-3112", "FBM", "ACL-5"),
          mk("3:10–4:10 PM", "MAT-3151", "SSS", "RAB-304")
        ],
        Friday: [
          mk("09:50–10:50 AM", "CSE-3113", "MHH", "RAB-304"),
          mk("10:50–11:50 AM", "CSE-3114", "ASD", "ACL-5"),
          mk("11:50–12:50 PM", "CSE-3121", "BPK", "RAB-306")
        ],
        Saturday: [
          mk("08:50–09:50 AM", "CSE-3111", "FBM", "RKB-303"),
          mk("09:50–10:50 AM", "CSE-3112", "FBM", "ACL-1")
        ]
      },
      faculty: [
        { code: "FBM", name: "Fahad Bin Mahbub", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "MHH", name: "Md. Mahdi Hossain Hira", desig: "Adjunct Lecturer, CSE", courses: "CSE-3113" },
        { code: "ASD", name: "Aushtmi Deb", desig: "Lecturer, CSE", courses: "CSE-3114" },
        { code: "BPK", name: "Bipul Karmokar", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "OTR", name: "Owafa Tashmeem Rafa", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2121, EEE-2122" },
        { code: "SSS", name: "Sajida Sultana Shammy", desig: "Adjunct Lecturer, STAT, SUST", courses: "MAT-3151" }
      ]
    },
    H: {
      id: "H", label: "Section H",
      classDays: ["Sunday", "Tuesday", "Wednesday", "Thursday"],
      offDays: ["Monday", "Friday", "Saturday"],
      slots: LATE_SLOTS,
      routine: {
        Sunday: [
          mk("11:50–12:50 PM", "EEE-2121", "OTR", "RKB-404"),
          mk("1:10–2:10 PM", "EEE-2122", "MTM", "ECL-1"),
          mk("2:10–3:10 PM", "CSE-3111", "JAC", "RKB-404"),
          mk("3:10–4:10 PM", "CSE-3112", "JAC", "ACL-1")
        ],
        Monday: [],
        Tuesday: [
          mk("1:10–2:10 PM", "CSE-3113", "MHH", "RKB-303"),
          mk("2:10–3:10 PM", "CSE-3114", "ABM", "ACL-3"),
          mk("3:10–4:10 PM", "CSE-3121", "BPK", "RKB-407")
        ],
        Wednesday: [
          mk("10:50–11:50 AM", "CSE-3121", "BPK", "RKB-404"),
          mk("11:50–12:50 PM", "EEE-2121", "OTR", "RAB-306"),
          mk("1:10–2:10 PM", "CSE-3111", "JAC", "RKB-103"),
          mk("2:10–3:10 PM", "CSE-3112", "JAC", "ACL-3"),
          mk("3:10–4:10 PM", "MAT-3151", "SSS", "RKB-303")
        ],
        Thursday: [
          mk("1:10–2:10 PM", "MAT-3151", "SSS", "RAB-304"),
          mk("2:10–3:10 PM", "CSE-3113", "MHH", "RKB-404"),
          mk("3:10–4:10 PM", "CSE-3114", "ABM", "ACL-4")
        ],
        Friday: [], Saturday: []
      },
      faculty: [
        { code: "JAC", name: "Md. Jalal Uddin Chowdhury", desig: "Lecturer, CSE", courses: "CSE-3111, CSE-3112" },
        { code: "MHH", name: "Md. Mahdi Hossain Hira", desig: "Adjunct Lecturer, CSE", courses: "CSE-3113" },
        { code: "ABM", name: "Abdulla Al Mahmud Mugdo", desig: "Lecturer, CSE", courses: "CSE-3114" },
        { code: "BPK", name: "Bipul Karmokar", desig: "Adjunct Lecturer, CSE", courses: "CSE-3121" },
        { code: "OTR", name: "Owafa Tashmeem Rafa", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2121" },
        { code: "MTM", name: "Mahzabin Tabassum", desig: "Adjunct Lecturer, EEE, LU", courses: "EEE-2122" },
        { code: "SSS", name: "Sajida Sultana Shammy", desig: "Adjunct Lecturer, STAT, SUST", courses: "MAT-3151" }
      ]
    }
  };

  window.BATCH66_SECTIONS = SECTIONS;
  window.BATCH66_ALL_SLOTS = ALL_SLOTS;

  /* ===== Section Profile & Routine Helpers ===== */
  const PROF_KEY = "sem5hub_v1_profile";
  const CR_KEY = "sem5hub_v1_classRoutine";
  const ROUTINE_REV_KEY = "sem5hub_v1_routineRev";
  const ROUTINE_REV = "spring2027-updated-v3";
  const HW_KEY = "sem5_hw_custom_v1";
  const REM_PREF_KEY = "sem5hub_v1_remPref";
  const REM_SENT_KEY = "sem5hub_v1_remSent";

  function readJSON(k, fb) {
    try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch (_) { return fb; }
  }
  function writeJSON(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {}
    if (window.FailtushSync && typeof window.FailtushSync.schedulePush === "function") {
      window.FailtushSync.schedulePush();
    }
  }

  function getUserSection() {
    const p = readJSON(PROF_KEY, {});
    const s = String(p.section || "H").trim().toUpperCase();
    return SECTIONS[s] ? s : "H";
  }

  // One-time migration: replace cached old routine with updated Spring 2027 routine
  (function migrateUpdatedRoutine() {
    try {
      if (readJSON(ROUTINE_REV_KEY, "") !== ROUTINE_REV) {
        const sec = getUserSection();
        localStorage.setItem(CR_KEY, JSON.stringify(SECTIONS[sec].routine));
        localStorage.setItem(ROUTINE_REV_KEY, JSON.stringify(ROUTINE_REV));
        localStorage.setItem("sem5hub_v1_updatedAt", String(Date.now()));
      }
    } catch (_) {}
  })();

  function setUserSection(sec, applyPreset) {
    const s = String(sec || "H").trim().toUpperCase();
    const valid = SECTIONS[s] ? s : "H";
    const p = readJSON(PROF_KEY, {});
    p.section = valid;
    writeJSON(PROF_KEY, p);
    if (applyPreset) {
      writeJSON(CR_KEY, JSON.parse(JSON.stringify(SECTIONS[valid].routine)));
    }
    try {
      if (window.FailtushSync && typeof window.FailtushSync.trackActivity === "function") {
        window.FailtushSync.trackActivity("Section Changed", "Section " + valid, true);
      }
    } catch (_) {}
    return valid;
  }

  /* ===== Dhaka Time & Slot Parsing ===== */
  function getDhakaNow() {
    try {
      const d = new Date();
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        weekday: "long", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(d);
      const m = {};
      parts.forEach((p) => { m[p.type] = p.value; });
      const hh = Number(m.hour) % 24;
      const mm = Number(m.minute);
      return {
        weekday: m.weekday,
        dateStr: `${m.year}-${m.month}-${m.day}`,
        mins: hh * 60 + mm,
        hh, mm
      };
    } catch (_) {
      const d = new Date();
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      return {
        weekday: days[d.getDay()],
        dateStr: d.toISOString().slice(0, 10),
        mins: d.getHours() * 60 + d.getMinutes(),
        hh: d.getHours(), mm: d.getMinutes()
      };
    }
  }

  function parseSlotMins(slotStr) {
    // e.g. "08:50–09:50 AM", "11:50–12:50 PM", "1:10–2:10 PM"
    const s = String(slotStr || "").replace(/[–—]/g, "-").trim();
    const m = s.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (!m) return null;
    let sh = Number(m[1]), sm = Number(m[2]);
    let eh = Number(m[3]), em = Number(m[4]);
    const ap = (m[5] || "").toUpperCase();
    if (ap === "PM") {
      if (eh < 12) eh += 12;
      if (sh < 12 && sh <= eh - 12) sh += 12;
      else if (sh < 8) sh += 12;
    } else if (ap === "AM") {
      if (sh === 12) sh = 0;
      if (eh === 12) eh = 0;
    } else {
      if (sh < 8) sh += 12;
      if (eh < 8) eh += 12;
    }
    return { start: sh * 60 + sm, end: eh * 60 + em };
  }

  function getNextClassInfo(routine) {
    const now = getDhakaNow();
    const list = Array.isArray(routine && routine[now.weekday]) ? routine[now.weekday] : [];
    const parsed = list.map((e) => ({ entry: e, span: parseSlotMins(e.t) })).filter((x) => x.span);
    parsed.sort((a, b) => a.span.start - b.span.start);
    for (const item of parsed) {
      if (now.mins >= item.span.start && now.mins < item.span.end) {
        return { status: "live", minsLeft: item.span.end - now.mins, entry: item.entry, day: now.weekday };
      }
      if (item.span.start > now.mins) {
        return { status: "upcoming", minsUntil: item.span.start - now.mins, entry: item.entry, day: now.weekday };
      }
    }
    return null;
  }

  function fmtDur(mins) {
    const m = Math.max(0, Math.round(mins));
    const h = Math.floor(m / 60), r = m % 60;
    return h ? `${h}h ${r}m` : `${r} min`;
  }

  /* ===== Alerts & Notifications Engine ===== */
  function getAlerts() {
    const now = getDhakaNow();
    const alerts = [];
    const sec = getUserSection();
    const routine = readJSON(CR_KEY, null) || SECTIONS[sec].routine;
    const todayClasses = Array.isArray(routine[now.weekday]) ? routine[now.weekday] : [];

    todayClasses.forEach((e) => {
      const sp = parseSlotMins(e.t);
      if (!sp) return;
      if (now.mins >= sp.start && now.mins < sp.end) {
        alerts.push({
          id: `cls_live_${now.dateStr}_${e.code}_${e.t}`,
          kind: "class", urgent: true,
          title: `Live Now: ${e.code || e.c}`,
          sub: `${e.t}${e.teacher ? " · " + e.teacher : ""}${e.r ? " · " + e.r : ""} (${sp.end - now.mins}m left)`,
          nav: "classroutine"
        });
      } else if (sp.start > now.mins && sp.start - now.mins <= 180) {
        const diff = sp.start - now.mins;
        alerts.push({
          id: `cls_up_${now.dateStr}_${e.code}_${e.t}`,
          kind: "class", urgent: diff <= 20, notifySoon: diff <= 16,
          title: `${e.code || e.c} in ${fmtDur(diff)}`,
          sub: `${e.t}${e.teacher ? " · " + e.teacher : ""}${e.r ? " · " + e.r : ""}`,
          nav: "classroutine"
        });
      }
    });

    const hwList = readJSON(HW_KEY, []);
    const todayMs = Date.parse(now.dateStr + "T00:00:00+06:00");
    hwList.forEach((hw) => {
      if (!hw || hw.done || !hw.due) return;
      const dueMs = Date.parse(hw.due + "T00:00:00+06:00");
      if (isNaN(dueMs)) return;
      const days = Math.round((dueMs - todayMs) / 86400000);
      if (days < 0) {
        alerts.push({
          id: `hw_over_${now.dateStr}_${hw.id || hw.title}`,
          kind: "hw", urgent: true, notifySoon: true,
          title: `Overdue HW: ${hw.title}`,
          sub: `Was due ${hw.due}${hw.dueTime ? " " + hw.dueTime : ""}`,
          nav: "homework"
        });
      } else if (days === 0) {
        alerts.push({
          id: `hw_today_${now.dateStr}_${hw.id || hw.title}`,
          kind: "hw", urgent: true, notifySoon: true,
          title: `Due Today: ${hw.title}`,
          sub: `${hw.due}${hw.dueTime ? " at " + hw.dueTime : ""}`,
          nav: "homework"
        });
      } else if (days === 1) {
        alerts.push({
          id: `hw_tmrw_${now.dateStr}_${hw.id || hw.title}`,
          kind: "hw", urgent: false, notifySoon: true,
          title: `Due Tomorrow: ${hw.title}`,
          sub: `${hw.due}${hw.dueTime ? " at " + hw.dueTime : ""}`,
          nav: "homework"
        });
      }
    });

    return alerts;
  }

  function isRemindersEnabled() {
    const pref = readJSON(REM_PREF_KEY, { enabled: false });
    return !!pref.enabled && ("Notification" in window) && Notification.permission === "granted";
  }

  function showSystemNotification(title, opts) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const payload = Object.assign({ icon: "assets/icon-192.png", badge: "assets/icon-192.png" }, opts || {});
    try {
      if ("serviceWorker" in navigator) {
        navigator.serviceWorker.ready
          .then((reg) => {
            if (reg && typeof reg.showNotification === "function") {
              return reg.showNotification(title, payload);
            }
            try { new Notification(title, payload); } catch (_) {}
          })
          .catch(() => { try { new Notification(title, payload); } catch (_) {} });
        return;
      }
    } catch (_) {}
    try { new Notification(title, payload); } catch (_) {}
  }

  async function toggleReminders() {
    if (!("Notification" in window)) {
      if (typeof window.toast === "function") window.toast("Ei browser-e Notification support kore na — Calendar (.ics) export use koro!");
      return false;
    }
    const cur = readJSON(REM_PREF_KEY, { enabled: false });
    if (cur.enabled && Notification.permission === "granted") {
      localStorage.setItem(REM_PREF_KEY, JSON.stringify({ enabled: false }));
      renderBellUI();
      if (typeof window.toast === "function") window.toast("Class & HW reminders paused.");
      return false;
    }
    const perm = await Notification.requestPermission();
    if (perm === "granted") {
      localStorage.setItem(REM_PREF_KEY, JSON.stringify({ enabled: true }));
      renderBellUI();
      if (typeof window.toast === "function") window.toast("Reminders enabled! Class-er 15 min age & HW due hole alert paba.");
      showSystemNotification("Failtush Reminders Active", {
        body: `Batch 66 Section ${getUserSection()} — class & homework alerts active!`,
        tag: "failtush-reminders-on"
      });
      checkAndFireNotifications();
      return true;
    }
    if (typeof window.toast === "function") window.toast("Browser notification permission blocked — site settings theke allow koro.");
    return false;
  }

  function checkAndFireNotifications() {
    renderBellUI();
    if (!isRemindersEnabled()) return;
    const sent = readJSON(REM_SENT_KEY, {});
    const alerts = getAlerts();
    let changed = false;
    alerts.forEach((a) => {
      if (!a.notifySoon || sent[a.id]) return;
      showSystemNotification(a.title, { body: a.sub, tag: a.id, data: { url: "./#classroutine" } });
      sent[a.id] = Date.now();
      changed = true;
    });
    if (changed) {
      // keep only recent 50 sent keys
      const keys = Object.keys(sent);
      if (keys.length > 50) keys.slice(0, keys.length - 50).forEach((k) => delete sent[k]);
      try { localStorage.setItem(REM_SENT_KEY, JSON.stringify(sent)); } catch (_) {}
    }
  }

  /* ===== Navbar Notification Bell UI ===== */
  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function renderBellUI() {
    const wrap = document.getElementById("phNotifWrap");
    if (!wrap) return;
    const alerts = getAlerts();
    const count = alerts.length;
    const enabled = isRemindersEnabled();
    const wasOpen = !!wrap.querySelector(".ph-notif-pop.is-open");
    wrap.innerHTML = `
      <button type="button" id="phNotifBtn" class="ph-icon-btn ph-notif-btn" title="Class &amp; Homework Reminders" aria-label="Notifications">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        ${count ? `<span class="ph-notif-badge">${count > 9 ? "9+" : count}</span>` : ""}
      </button>
      <div id="phNotifPop" class="ph-notif-pop${wasOpen ? " is-open" : ""}" role="dialog" aria-label="Reminders">
        <div class="ph-notif-head">
          <div><strong>Reminders · Sec ${esc(getUserSection())}</strong><span>${count ? `${count} upcoming` : "All clear"}</span></div>
          <button type="button" id="phNotifToggleBtn" class="ph-notif-tog ${enabled ? "is-on" : ""}">${enabled ? "🔔 Alerts On" : "🔕 Enable Alerts"}</button>
        </div>
        <div class="ph-notif-list">
          ${count ? alerts.map((a) => `<button type="button" class="ph-notif-item${a.urgent ? " is-urg" : ""}" data-notif-nav="${esc(a.nav)}">
            <span class="ph-notif-ic">${a.kind === "class" ? "🕒" : "📝"}</span>
            <span class="ph-notif-txt"><strong>${esc(a.title)}</strong><small>${esc(a.sub)}</small></span>
          </button>`).join("") : `<div class="ph-notif-empty">আজকে আর কোনো আসন্ন ক্লাস বা ডিউ হোমওয়ার্ক নেই।</div>`}
        </div>
        <div class="ph-notif-foot">
          <button type="button" data-notif-nav="classroutine">Class Routine</button>
          <button type="button" data-notif-nav="homework">Homework</button>
        </div>
      </div>`;

    const btn = document.getElementById("phNotifBtn");
    const pop = document.getElementById("phNotifPop");
    if (btn && pop) {
      btn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !pop.classList.contains("is-open");
        if (willOpen && typeof window.closeAllHeaderPops === "function") window.closeAllHeaderPops("notif");
        pop.classList.toggle("is-open");
      };
    }
    const tog = document.getElementById("phNotifToggleBtn");
    if (tog) tog.onclick = (e) => { e.stopPropagation(); toggleReminders(); };
    wrap.querySelectorAll("[data-notif-nav]").forEach((b) => {
      b.onclick = () => {
        if (pop) pop.classList.remove("is-open");
        const sb = document.getElementById("sideNav"), mt = document.getElementById("mobNavToggle");
        if (sb) sb.classList.remove("mob-open");
        if (mt) mt.setAttribute("aria-expanded", "false");
        if (typeof window.navigate === "function") window.navigate(b.dataset.notifNav);
      };
    });

    const mobBadge = document.getElementById("mobMenuNotifBadge");
    if (mobBadge) {
      if (count) { mobBadge.textContent = count > 9 ? "9+" : String(count); mobBadge.classList.remove("hide"); }
      else mobBadge.classList.add("hide");
    }
    const mobNotifBtn = document.getElementById("mobMenuNotifBtn");
    if (mobNotifBtn && pop) {
      mobNotifBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !pop.classList.contains("is-open");
        if (willOpen && typeof window.closeAllHeaderPops === "function") window.closeAllHeaderPops("notif");
        pop.classList.toggle("is-open");
      };
    }
    const mobPill = document.getElementById("mobMenuSecPill");
    if (mobPill) mobPill.textContent = `CSE-66 · Sec ${getUserSection()}`;
  }

  document.addEventListener("click", (e) => {
    const wrap = document.getElementById("phNotifWrap");
    const pop = document.getElementById("phNotifPop");
    const mobBtn = document.getElementById("mobMenuNotifBtn");
    if (pop && pop.classList.contains("is-open") && wrap && !wrap.contains(e.target) && (!mobBtn || !mobBtn.contains(e.target))) {
      pop.classList.remove("is-open");
    }
  });

  /* ===== 1-Click .ics Calendar Export (Guaranteed Phone Alarms Even When Closed) ===== */
  const DAY_ICS = { Sunday: "SU", Monday: "MO", Tuesday: "TU", Wednesday: "WE", Thursday: "TH", Friday: "FR", Saturday: "SA" };
  const DAY_IDX = { Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3, Thursday: 4, Friday: 5, Saturday: 6 };

  function pad2(n) { return String(n).padStart(2, "0"); }
  function icsEsc(s) { return String(s || "").replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n"); }

  function triggerDownload(filename, content) {
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function downloadRoutineICS(sec, routine) {
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//FAILTUSH//CSE66 Routine//EN",
      "CALSCALE:GREGORIAN",
      `X-WR-CALNAME:FAILTUSH Batch 66 Sec ${sec} Routine`,
      "X-WR-TIMEZONE:Asia/Dhaka"
    ];
    const base = new Date();
    Object.keys(DAY_ICS).forEach((dayName) => {
      const list = Array.isArray(routine && routine[dayName]) ? routine[dayName] : [];
      const diff = (DAY_IDX[dayName] - base.getDay() + 7) % 7;
      const dt = new Date(base.getFullYear(), base.getMonth(), base.getDate() + diff);
      const ymd = `${dt.getFullYear()}${pad2(dt.getMonth() + 1)}${pad2(dt.getDate())}`;
      list.forEach((e, idx) => {
        const sp = parseSlotMins(e.t);
        if (!sp) return;
        const sh = pad2(Math.floor(sp.start / 60)), sm = pad2(sp.start % 60);
        const eh = pad2(Math.floor(sp.end / 60)), em = pad2(sp.end % 60);
        lines.push(
          "BEGIN:VEVENT",
          `UID:failtush-sec${sec}-${dayName}-${idx}@failtush`,
          `DTSTART;TZID=Asia/Dhaka:${ymd}T${sh}${sm}00`,
          `DTEND;TZID=Asia/Dhaka:${ymd}T${eh}${em}00`,
          `RRULE:FREQ=WEEKLY;BYDAY=${DAY_ICS[dayName]};COUNT=18`,
          `SUMMARY:${icsEsc((e.code || e.c) + " Class" + (e.teacher ? " (" + e.teacher + ")" : ""))}`,
          `LOCATION:${icsEsc(e.r || "Leading University")}`,
          `DESCRIPTION:${icsEsc(`Batch 66 Section ${sec} · ${e.t}`)}`,
          "BEGIN:VALARM",
          "TRIGGER:-PT15M",
          "ACTION:DISPLAY",
          `DESCRIPTION:${icsEsc((e.code || e.c) + " class starts in 15 minutes!")}`,
          "END:VALARM",
          "END:VEVENT"
        );
      });
    });
    lines.push("END:VCALENDAR");
    triggerDownload(`FAILTUSH-Sec-${sec}-Routine.ics`, lines.join("\r\n"));
    if (typeof window.toast === "function") window.toast(`Section ${sec} .ics downloaded! Google/Phone Calendar-e open korlei 15m alarm set hoye jabe.`);
  }

  function downloadHomeworkICS(customHw) {
    const pending = (customHw || []).filter((x) => x && !x.done && x.due);
    if (!pending.length) {
      if (typeof window.toast === "function") window.toast("Due date deya kono pending homework nai!");
      return;
    }
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//FAILTUSH//CSE66 Homework//EN",
      "CALSCALE:GREGORIAN",
      "X-WR-CALNAME:FAILTUSH Homework Deadlines",
      "X-WR-TIMEZONE:Asia/Dhaka"
    ];
    pending.forEach((hw, idx) => {
      const ymd = String(hw.due).replace(/-/g, "");
      const tm = String(hw.dueTime || "23:00").replace(":", "");
      lines.push(
        "BEGIN:VEVENT",
        `UID:failtush-hw-${hw.id || idx}@failtush`,
        `DTSTART;TZID=Asia/Dhaka:${ymd}T${tm}00`,
        `DTEND;TZID=Asia/Dhaka:${ymd}T${tm}00`,
        `SUMMARY:${icsEsc("[HW] " + hw.title)}`,
        `DESCRIPTION:${icsEsc(`Course: ${hw.course || ""} · Priority: ${hw.priority || "Normal"}`)}`,
        "BEGIN:VALARM",
        "TRIGGER:-PT2H",
        "ACTION:DISPLAY",
        `DESCRIPTION:${icsEsc("Homework due in 2 hours: " + hw.title)}`,
        "END:VALARM",
        "END:VEVENT"
      );
    });
    lines.push("END:VCALENDAR");
    triggerDownload("FAILTUSH-Homework.ics", lines.join("\r\n"));
    if (typeof window.toast === "function") window.toast("Homework .ics downloaded! Calendar-e open korlei reminder set hoye jabe.");
  }

  window.FailtushReminders = {
    getUserSection,
    setUserSection,
    getNextClassInfo,
    fmtDur,
    getAlerts,
    isRemindersEnabled,
    toggleReminders,
    checkAndFireNotifications,
    renderBellUI,
    downloadRoutineICS,
    downloadHomeworkICS
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      renderBellUI();
      setTimeout(checkAndFireNotifications, 2500);
      setInterval(checkAndFireNotifications, 60000);
    });
  } else {
    renderBellUI();
    setTimeout(checkAndFireNotifications, 2500);
    setInterval(checkAndFireNotifications, 60000);
  }
})();
