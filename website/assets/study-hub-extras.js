/* CSE-66 Semester 5 Study Hub — Runtime YouTube Lecture Additions & Credit.
   Curated by Failtush. All URLs verified via YouTube search (Bangla-first). */
(function () {
  "use strict";
  window.STUDY_HUB_CREDIT = "Failtush";
  if (typeof DATA === "undefined" || !Array.isArray(DATA.topics)) return;

  const EXTRA_VIDEOS = {
    oopAssoc: [
      {
        id: "GReXrr5D4nI",
        title: "Association Part 01 | Advanced Java Programming Tutorial in Bangla",
        ch: "Mithun Kumar riju",
        dur: "14:48",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=GReXrr5D4nI",
        note: "Association & object relationships in Java explained in Bangla."
      },
      {
        id: "fm5iYFyTekY",
        title: "Composition, Association, Aggregation in Java : Java Tutorial",
        ch: "UnfltrdX Ankit",
        dur: "23:27",
        lang: "Hindi/EN",
        url: "https://www.youtube.com/watch?v=fm5iYFyTekY",
        note: "Side-by-side comparison of Association, Aggregation, and Composition."
      }
    ],
    oopLabCore: [
      {
        id: "bSrm9RXwBaI",
        title: "Java OOPs in One Shot | Object Oriented Programming | Java Language",
        ch: "Apna College",
        dur: "1:06:26",
        lang: "Hindi/EN",
        url: "https://www.youtube.com/watch?v=bSrm9RXwBaI",
        note: "Complete hands-on Java OOP coding walkthrough for lab practice."
      },
      {
        id: "GReXrr5D4nI",
        title: "Association Part 01 | Advanced Java Programming Tutorial in Bangla",
        ch: "Mithun Kumar riju",
        dur: "14:48",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=GReXrr5D4nI",
        note: "Practical Java class relationship coding in Bangla."
      }
    ],
    eeeLabInstruments: [
      {
        id: "jL3DGqt8k7s",
        title: "Lab Instruments Bangla Tutorial (Trainerboard, Breadboard, Multimeter, Oscilloscope)",
        ch: "Rifat 123",
        dur: "10:32",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=jL3DGqt8k7s",
        note: "Complete EEE lab instrument familiarization in Bangla."
      },
      {
        id: "7VtAndpsoLg",
        title: "Familiarization with Oscilloscope & Signal Generator in Bangla",
        ch: "Protidin Chakrir Khobor",
        dur: "26:05",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=7VtAndpsoLg",
        note: "Detailed Bangla walkthrough of Oscilloscope & Function Generator."
      }
    ],
    eeeLabBreadboard: [
      {
        id: "OEtuSLFoIeY",
        title: "How to use Breadboard (Bangla Tutorial)",
        ch: "Mridul Hasan",
        dur: "4:32",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=OEtuSLFoIeY",
        note: "Quick practical breadboard connection tutorial in Bangla."
      },
      {
        id: "McFwXjuz3Kk",
        title: "Breadboard Internal Connection Explained (Bangla)",
        ch: "Technical BD",
        dur: "8:44",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=McFwXjuz3Kk",
        note: "How breadboard power rails and terminal strips connect internally."
      }
    ],
    cadControl: [
      {
        id: "S_OVW3p5Ebs",
        title: "Hardwired Control Organization vs Microprogrammed Control Organization | COA (Bangla)",
        ch: "COMPUTER SCIENCE WITH BHASKAR SIR",
        dur: "7:07",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=S_OVW3p5Ebs",
        note: "Clear exam-focused comparison in Bangla."
      },
      {
        id: "Qomo2htS_kI",
        title: "Microprogrammed Control Unit | Computer Architecture | Bangla Lecture",
        ch: "Sticky Notes",
        dur: "8:13",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=Qomo2htS_kI",
        note: "Control memory and microinstruction sequencing in Bangla."
      }
    ],
    statMarkov: [
      {
        id: "DeW-XuEAsLU",
        title: "Markov Chain | Bangla | Mathematical Analysis | CSE",
        ch: "Compilation Error by Ikram",
        dur: "10:15",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=DeW-XuEAsLU",
        note: "Transition probability matrix and Markov states in Bangla."
      },
      {
        id: "i3AkTO9HLXo",
        title: "Markov Chains Clearly Explained! Part - 1",
        ch: "Normalized Nerd",
        dur: "9:24",
        lang: "English",
        url: "https://www.youtube.com/watch?v=i3AkTO9HLXo",
        note: "Intuitive visual explanation of Markov Chains."
      }
    ],
    sdIndicators: [
      {
        id: "09pBESzzrb8",
        title: "GDP, GNP, PPP, Gini Coefficient & HDI Explained in Bangla",
        ch: "Sutro Publication",
        dur: "57:45",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=09pBESzzrb8",
        note: "Covers GDP measurement, Real GDP, PPP, Gini Coefficient, and HDI."
      },
      {
        id: "pOvvcRrdot4",
        title: "Economic Development & Indicators | HDI, Gini, Lorenz Curve, Green GDP (Bangla)",
        ch: "Kuheli Maji",
        dur: "43:17",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=pOvvcRrdot4",
        note: "Economic growth vs development, HDI, Lorenz curve, and Green GDP."
      }
    ],
    sdPoverty: [
      {
        id: "F8tuBITy1Es",
        title: "Poverty and Inequality | Economy in Bengali",
        ch: "ND CAMPUS",
        dur: "30:33",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=F8tuBITy1Es",
        note: "Absolute vs relative poverty, inequality indices, and measurement."
      },
      {
        id: "IGxqv9Dx9O0",
        title: "Inclusive Growth, SDG & Green GDP in Bengali",
        ch: "EGIE CHOLO",
        dur: "10:46",
        lang: "Bangla",
        url: "https://www.youtube.com/watch?v=IGxqv9Dx9O0",
        note: "Concise Bangla overview of Inclusive Growth, SDGs, and Green GDP."
      }
    ]
  };

  function addUnique(topic, list) {
    if (!Array.isArray(topic.videos)) topic.videos = [];
    const seen = new Set(topic.videos.map((v) => v.id));
    for (const v of list) {
      if (!seen.has(v.id)) {
        topic.videos.push(v);
        seen.add(v.id);
      }
    }
  }

  for (const t of DATA.topics) {
    const text = ((t.shortTitle || "") + " " + (t.title || "") + " " + (t.folder || "")).toLowerCase();

    if (t.course === "oop") {
      if (/associat|aggregat|composit/.test(text)) addUnique(t, EXTRA_VIDEOS.oopAssoc);
    } else if (t.course === "oopLab") {
      if (/associat|aggregat|composit/.test(text)) addUnique(t, EXTRA_VIDEOS.oopAssoc);
      addUnique(t, EXTRA_VIDEOS.oopLabCore);
    } else if (t.course === "eeeLab") {
      if (/breadboard|resistor|circuit|diode|rectifier|clipper|clamper|bjt|transistor|op-amp|opamp/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.eeeLabBreadboard);
      }
      addUnique(t, EXTRA_VIDEOS.eeeLabInstruments);
    } else if (t.course === "cad") {
      if (/microprogram|hardwired|control unit|control memory/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.cadControl);
      }
    } else if (t.course === "stat") {
      if (/markov|stochastic/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.statMarkov);
      }
    } else if (t.course === "sd") {
      if (/gdp|hdi|gini|lorenz|indicator|growth/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.sdIndicators);
      }
      if (/poverty|inequal|sdg|green|inclusive/.test(text)) {
        addUnique(t, EXTRA_VIDEOS.sdPoverty);
      }
    }
  }

  // Register newly added EEE Chapter Notes PDF at top of EEE resources
  if (DATA.resources) {
    if (!Array.isArray(DATA.resources.eee)) DATA.resources.eee = [];
    const eeeNoteHref = "../03%20-%20EEE%20(EEE-2121)/FAILTUSH_Chapter_Notes.pdf";
    const exists = DATA.resources.eee.some(
      (r) => r && (r.href === eeeNoteHref || r.name === "FAILTUSH_Chapter_Notes.pdf")
    );
    if (!exists) {
      DATA.resources.eee.unshift({
        name: "FAILTUSH_Chapter_Notes.pdf",
        kind: "PDF",
        folder: "03 - EEE (EEE-2121) • Curated by Failtush",
        phase: "",
        href: eeeNoteHref
      });
    }
  }
})();
