/* CSE-3114 Database Management System Lab Interactive Kit
   1. Live SQL Query Playground (Mini In-Browser SQL Engine + LU Tables)
   2. Normalization Stepper (UNF -> 1NF -> 2NF -> 3NF -> BCNF)
   3. Visual JOIN & Keys Explorer (INNER / LEFT / RIGHT / FULL + Venn SVG)
   4. DBMS Lab Viva Boss Battle (10-Second Smart Viva Trainer)
*/
(function(){
 "use strict";

 function esc(s){ return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

 // ---------- SAMPLE LU DATABASE TABLES ----------
 const DB = {
  students: [
   { sid: 101, name: "Hussain", dept: "CSE", cgpa: 3.88, batch: 66 },
   { sid: 102, name: "Rashed",  dept: "CSE", cgpa: 3.42, batch: 66 },
   { sid: 103, name: "Abdullah",dept: "CSE", cgpa: 3.71, batch: 66 },
   { sid: 104, name: "Shahadat",dept: "EEE", cgpa: 3.55, batch: 65 },
   { sid: 105, name: "Nusrat",  dept: "BBA", cgpa: 3.92, batch: 66 },
   { sid: 106, name: "Tanvir",  dept: "EEE", cgpa: 3.20, batch: 65 }
  ],
  courses: [
   { cid: "CSE-3113", title: "Database Systems", credits: 3, teacher: "MHH" },
   { cid: "CSE-3111", title: "Java OOP",         credits: 3, teacher: "JAC" },
   { cid: "EEE-2121", title: "Electronics",      credits: 3, teacher: "OTR" },
   { cid: "MAT-3151", title: "Statistics",       credits: 3, teacher: "SSS" }
  ],
  enrollments: [
   { eid: 1, sid: 101, cid: "CSE-3113", marks: 91, grade: "A+" },
   { eid: 2, sid: 101, cid: "CSE-3111", marks: 85, grade: "A+" },
   { eid: 3, sid: 102, cid: "CSE-3113", marks: 74, grade: "A-" },
   { eid: 4, sid: 103, cid: "CSE-3113", marks: 82, grade: "A+" },
   { eid: 5, sid: 104, cid: "EEE-2121", marks: 78, grade: "A"  },
   { eid: 6, sid: 105, cid: "MAT-3151", marks: 89, grade: "A+" }
  ]
 };

 const SQL_PRESETS = [
  { label: "Top CSE Students", phase: "Mid", sql: "SELECT sid, name, cgpa FROM students WHERE dept = 'CSE' ORDER BY cgpa DESC;" },
  { label: "Dept Avg CGPA (GROUP BY)", phase: "Mid", sql: "SELECT dept, COUNT(*) AS total, AVG(cgpa) AS avg_cgpa FROM students GROUP BY dept HAVING COUNT(*) >= 2;" },
  { label: "INNER JOIN (Marks)", phase: "Final", sql: "SELECT students.name, enrollments.cid, enrollments.marks, enrollments.grade FROM students INNER JOIN enrollments ON students.sid = enrollments.sid ORDER BY enrollments.marks DESC;" },
  { label: "LEFT JOIN (Unenrolled)", phase: "Final", sql: "SELECT students.sid, students.name, enrollments.cid, enrollments.grade FROM students LEFT JOIN enrollments ON students.sid = enrollments.sid;" },
  { label: "LIKE Pattern Search", phase: "Mid", sql: "SELECT sid, name, dept, cgpa FROM students WHERE name LIKE '%a%' AND cgpa >= 3.5;" },
  { label: "All Courses & Teachers", phase: "Mid", sql: "SELECT cid, title, credits, teacher FROM courses ORDER BY cid ASC;" },
  { label: "A+ Grade Holders", phase: "Final", sql: "SELECT students.name, enrollments.cid, enrollments.marks FROM students INNER JOIN enrollments ON students.sid = enrollments.sid WHERE enrollments.grade = 'A+';" },
  { label: "Distinct Departments", phase: "Mid", sql: "SELECT DISTINCT dept FROM students;" }
 ];

 // ---------- MINI IN-BROWSER SQL EVALUATOR ----------
 function resolveVal(row, expr){
  const k = expr.trim();
  if(k in row) return row[k];
  const low = k.toLowerCase();
  for(const key of Object.keys(row)){ if(key.toLowerCase()===low) return row[key]; }
  if(k.includes(".")){
   const bare = k.split(".").pop().toLowerCase();
   for(const key of Object.keys(row)){
    if(key.toLowerCase()===bare || key.toLowerCase().endsWith("."+bare)) return row[key];
   }
  }
  return undefined;
 }

 function parseLiteral(raw){
  const s = raw.trim();
  if((s.startsWith("'") && s.endsWith("'")) || (s.startsWith('"') && s.endsWith('"'))) return s.slice(1,-1);
  if(/^null$/i.test(s)) return null;
  if(!isNaN(Number(s)) && s !== "") return Number(s);
  return s;
 }

 function matchCondition(row, cond){
  const c = cond.trim();
  if(!c) return true;
  const isNullM = c.match(/^([\w.]+)\s+IS\s+(NOT\s+)?NULL$/i);
  if(isNullM){
   const v = resolveVal(row, isNullM[1]);
   return isNullM[2] ? (v !== null && v !== undefined) : (v === null || v === undefined);
  }
  const likeM = c.match(/^([\w.]+)\s+LIKE\s+(['"].*['"])$/i);
  if(likeM){
   const v = String(resolveVal(row, likeM[1]) ?? "");
   const pat = parseLiteral(likeM[2]).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".");
   return new RegExp("^" + pat + "$", "i").test(v);
  }
  const inM = c.match(/^([\w.]+)\s+IN\s*\(([^)]+)\)$/i);
  if(inM){
   const v = resolveVal(row, inM[1]);
   const list = inM[2].split(",").map(parseLiteral);
   return list.some(x => String(x).toLowerCase() === String(v).toLowerCase());
  }
  const cmpM = c.match(/^([\w.*()]+)\s*(=|!=|<>|>=|<=|>|<)\s*(.+)$/);
  if(cmpM){
   let lv = resolveVal(row, cmpM[1]);
   if(lv === undefined && /^[\w.*()]+$/.test(cmpM[1])) lv = row[cmpM[1].toLowerCase()];
   const rv = parseLiteral(cmpM[3]);
   const op = cmpM[2];
   if(lv === null || lv === undefined) return false;
   if(op === "=") return String(lv).toLowerCase() === String(rv).toLowerCase();
   if(op === "!=" || op === "<>") return String(lv).toLowerCase() !== String(rv).toLowerCase();
   const ln = Number(lv), rn = Number(rv);
   if(!isNaN(ln) && !isNaN(rn)){
    if(op === ">") return ln > rn;
    if(op === "<") return ln < rn;
    if(op === ">=") return ln >= rn;
    if(op === "<=") return ln <= rn;
   }
   if(op === ">") return String(lv) > String(rv);
   if(op === "<") return String(lv) < String(rv);
   if(op === ">=") return String(lv) >= String(rv);
   if(op === "<=") return String(lv) <= String(rv);
  }
  return true;
 }

 function evalWhere(row, clause){
  if(!clause) return true;
  const orParts = clause.split(/\s+OR\s+/i);
  return orParts.some(orP => orP.split(/\s+AND\s+/i).every(andP => matchCondition(row, andP)));
 }

 function runMiniSQL(rawSql){
  const clean = String(rawSql||"").trim().replace(/;+\s*$/, "").replace(/\s+/g, " ");
  if(!/^SELECT\s+/i.test(clean)){
   return { error: "এই Mini SQL Playground শুধু SELECT কোয়েরি সাপোর্ট করে (SELECT ... FROM ... JOIN ... WHERE ... GROUP BY ... HAVING ... ORDER BY ... LIMIT)।" };
  }
  const m = clean.match(/^SELECT\s+(DISTINCT\s+)?(.+?)\s+FROM\s+(\w+)(?:\s+(INNER|LEFT|RIGHT)?\s*JOIN\s+(\w+)\s+ON\s+([\w.]+)\s*=\s*([\w.]+))?(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+([\w.,\s]+?))?(?:\s+HAVING\s+(.+?))?(?:\s+ORDER\s+BY\s+([\w.,\s]+?)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i);
  if(!m){
   return { error: "SQL সিনট্যাক্স পার্স করা যায়নি। ফরম্যাট চেক করো: SELECT cols FROM table [INNER/LEFT JOIN t2 ON a=b] [WHERE ...] [GROUP BY ...] [HAVING ...] [ORDER BY col ASC|DESC] [LIMIT n]" };
  }
  const isDistinct = !!m[1];
  const selectRaw = m[2].trim();
  const t1Name = m[3].toLowerCase();
  const joinType = (m[4] || (m[5] ? "INNER" : "")).toUpperCase();
  const t2Name = m[5] ? m[5].toLowerCase() : null;
  const onLeft = m[6], onRight = m[7];
  const whereClause = m[8];
  const groupByRaw = m[9];
  const havingClause = m[10];
  const orderCol = m[11] ? m[11].trim() : null;
  const orderDir = (m[12] || "ASC").toUpperCase();
  const limitNum = m[13] ? parseInt(m[13], 10) : null;

  if(!DB[t1Name]) return { error: `টেবিল '${t1Name}' পাওয়া যায়নি। আছে: students, courses, enrollments` };
  if(t2Name && !DB[t2Name]) return { error: `জয়েন টেবিল '${t2Name}' পাওয়া যায়নি। আছে: students, courses, enrollments` };

  // Build rows with qualified + bare keys
  function prefixRow(tbl, r){
   const out = {};
   for(const [k,v] of Object.entries(r)){ out[tbl+"."+k] = v; out[k] = v; }
   return out;
  }

  let rows = [];
  if(!t2Name){
   rows = DB[t1Name].map(r => prefixRow(t1Name, r));
  } else {
   const leftRows = DB[t1Name].map(r => prefixRow(t1Name, r));
   const rightRows = DB[t2Name].map(r => prefixRow(t2Name, r));
   const emptyRight = {};
   Object.keys(DB[t2Name][0]||{}).forEach(k => { emptyRight[t2Name+"."+k] = null; });
   const emptyLeft = {};
   Object.keys(DB[t1Name][0]||{}).forEach(k => { emptyLeft[t1Name+"."+k] = null; });

   if(joinType === "RIGHT"){
    rightRows.forEach(rr => {
     const rv = resolveVal(rr, onRight) ?? resolveVal(rr, onLeft);
     const matches = leftRows.filter(lr => (resolveVal(lr, onLeft) ?? resolveVal(lr, onRight)) === rv);
     if(matches.length){ matches.forEach(lr => rows.push({ ...lr, ...rr })); }
     else rows.push({ ...emptyLeft, ...rr });
    });
   } else {
    leftRows.forEach(lr => {
     const lv = resolveVal(lr, onLeft) ?? resolveVal(lr, onRight);
     const matches = rightRows.filter(rr => (resolveVal(rr, onRight) ?? resolveVal(rr, onLeft)) === lv);
     if(matches.length){ matches.forEach(rr => rows.push({ ...lr, ...rr })); }
     else if(joinType === "LEFT"){ rows.push({ ...lr, ...emptyRight }); }
    });
   }
  }

  // WHERE
  if(whereClause) rows = rows.filter(r => evalWhere(r, whereClause));

  // Parse SELECT list
  const selCols = selectRaw.split(",").map(s => {
   const am = s.trim().match(/^(.+?)\s+AS\s+(\w+)$/i);
   const expr = am ? am[1].trim() : s.trim();
   const alias = am ? am[2].trim() : expr;
   return { expr, alias };
  });
  const hasAgg = selCols.some(c => /^(COUNT|AVG|SUM|MIN|MAX)\s*\(/i.test(c.expr));

  function evalAgg(groupRows, expr){
   const am = expr.match(/^(COUNT|AVG|SUM|MIN|MAX)\s*\((.+)\)$/i);
   if(!am) return resolveVal(groupRows[0], expr);
   const fn = am[1].toUpperCase(), arg = am[2].trim();
   if(fn === "COUNT"){
    if(arg === "*") return groupRows.length;
    return groupRows.filter(r => resolveVal(r, arg) !== null && resolveVal(r, arg) !== undefined).length;
   }
   const nums = groupRows.map(r => Number(resolveVal(r, arg))).filter(x => !isNaN(x));
   if(!nums.length) return null;
   if(fn === "SUM") return Number(nums.reduce((a,b)=>a+b,0).toFixed(2));
   if(fn === "AVG") return Number((nums.reduce((a,b)=>a+b,0)/nums.length).toFixed(2));
   if(fn === "MIN") return Math.min(...nums);
   if(fn === "MAX") return Math.max(...nums);
   return null;
  }

  let outCols = [];
  let outRows = [];

  if(groupByRaw || hasAgg){
   const gCols = groupByRaw ? groupByRaw.split(",").map(s=>s.trim()) : [];
   const groups = new Map();
   rows.forEach(r => {
    const key = gCols.length ? gCols.map(gc => String(resolveVal(r, gc))).join("||") : "__ALL__";
    if(!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
   });
   outCols = selCols.map(c => c.alias);
   for(const grp of groups.values()){
    const obj = {};
    selCols.forEach(c => {
     const val = evalAgg(grp, c.expr);
     obj[c.alias] = val;
     obj[c.expr.toLowerCase()] = val;
    });
    if(havingClause){
     // allow HAVING COUNT(*) >= 2 even if aliased
     const havTestRow = { ...obj };
     const aggMatches = havingClause.match(/(COUNT|AVG|SUM|MIN|MAX)\s*\([^)]+\)/ig) || [];
     aggMatches.forEach(am => { havTestRow[am] = evalAgg(grp, am); havTestRow[am.toLowerCase()] = havTestRow[am]; });
     if(!evalWhere(havTestRow, havingClause)) continue;
    }
    const cleanRow = {};
    outCols.forEach(k => { cleanRow[k] = obj[k]; });
    outRows.push(cleanRow);
   }
  } else {
   if(selectRaw === "*"){
    const baseCols = t2Name
     ? [...Object.keys(DB[t1Name][0]).map(k=>t1Name+"."+k), ...Object.keys(DB[t2Name][0]).map(k=>t2Name+"."+k)]
     : Object.keys(DB[t1Name][0]);
    outCols = baseCols;
    outRows = rows.map(r => {
     const o = {};
     baseCols.forEach(k => { o[k] = r[k]; });
     return o;
    });
   } else {
    outCols = selCols.map(c => c.alias);
    outRows = rows.map(r => {
     const o = {};
     selCols.forEach(c => { o[c.alias] = resolveVal(r, c.expr); });
     return o;
    });
   }
  }

  if(isDistinct){
   const seen = new Set();
   outRows = outRows.filter(r => {
    const sig = JSON.stringify(r);
    if(seen.has(sig)) return false;
    seen.add(sig);
    return true;
   });
  }

  if(orderCol){
   outRows.sort((a,b) => {
    const av = resolveVal(a, orderCol), bv = resolveVal(b, orderCol);
    if(av === bv) return 0;
    if(av === null || av === undefined) return 1;
    if(bv === null || bv === undefined) return -1;
    const cmp = (typeof av === "number" && typeof bv === "number") ? (av - bv) : String(av).localeCompare(String(bv));
    return orderDir === "DESC" ? -cmp : cmp;
   });
  }

  if(limitNum !== null && !isNaN(limitNum)) outRows = outRows.slice(0, limitNum);
  return { cols: outCols, rows: outRows };
 }

 // ---------- DATA: 2. NORMALIZATION STEPPER ----------
 const NORM_CASES = [
  {
   id: "n1", title: "LU Course Registration Schema (Mid + Final Classic)",
   stages: [
    {
     nf: "UNF", badge: "Unnormalized",
     rule: "একই সেলে একাধিক ভ্যালু (Repeating Groups) আছে — যেমন Courses কলামে কমা দিয়ে ২টা কোর্স!",
     anomaly: "Update/Search Anomaly: 'CSE-3113' কারা নিয়েছে খুঁজতে গেলে স্ট্রিং ভাঙতে হয়, আর গ্রেড আপডেট করা ঝামেলা।",
     fds: ["Multivalued attributes present: Courses, Grades"],
     tables: [
      { name: "Registration_UNF", pk: "StudentID", cols: ["StudentID","Name","Dept","DeptHead","Courses","Grades"],
        rows: [
         ["101","Hussain","CSE","Dr. Rahman","CSE-3113, CSE-3111","A+, A+"],
         ["102","Rashed","CSE","Dr. Rahman","CSE-3113","A-"],
         ["104","Shahadat","EEE","Dr. Karim","EEE-2121","A"]
        ]
      }
     ]
    },
    {
     nf: "1NF", badge: "Atomic Values",
     rule: "প্রতিটা সেলে মাত্র ১টা Atomic (অবিভাজ্য) ভ্যালু থাকবে। এখন Composite Primary Key = (StudentID, CourseID)।",
     anomaly: "Partial Dependency তৈরি হয়েছে! Name, Dept, DeptHead শুধু StudentID-এর ওপর নির্ভর করে (CourseID লাগে না)।",
     fds: ["(StudentID, CourseID) → Grade", "StudentID → Name, Dept, DeptHead (Partial ❌)"],
     tables: [
      { name: "Registration_1NF", pk: "(StudentID, CourseID)", cols: ["StudentID","CourseID","Name","Dept","DeptHead","Grade"],
        rows: [
         ["101","CSE-3113","Hussain","CSE","Dr. Rahman","A+"],
         ["101","CSE-3111","Hussain","CSE","Dr. Rahman","A+"],
         ["102","CSE-3113","Rashed","CSE","Dr. Rahman","A-"],
         ["104","EEE-2121","Shahadat","EEE","Dr. Karim","A"]
        ]
      }
     ]
    },
    {
     nf: "2NF", badge: "No Partial Dependency",
     rule: "Partial Dependency ভেঙে টেবিল ২ ভাগ করা হলো: Student_2NF (PK: StudentID) এবং Enrollment (PK: StudentID, CourseID)।",
     anomaly: "Transitive Dependency রয়ে গেছে! StudentID → Dept → DeptHead (Non-key কলাম আরেকটা Non-key কলামকে নির্ধারণ করছে)।",
     fds: ["StudentID → Name, Dept", "Dept → DeptHead (Transitive ❌)", "(StudentID, CourseID) → Grade"],
     tables: [
      { name: "Student_2NF", pk: "StudentID", cols: ["StudentID","Name","Dept","DeptHead"],
        rows: [["101","Hussain","CSE","Dr. Rahman"],["102","Rashed","CSE","Dr. Rahman"],["104","Shahadat","EEE","Dr. Karim"]]
      },
      { name: "Enrollment", pk: "(StudentID, CourseID)", cols: ["StudentID (FK)","CourseID","Grade"],
        rows: [["101","CSE-3113","A+"],["101","CSE-3111","A+"],["102","CSE-3113","A-"],["104","EEE-2121","A"]]
      }
     ]
    },
    {
     nf: "3NF / BCNF", badge: "No Transitive Dependency ✅",
     rule: "Dept → DeptHead আলাদা Department টেবিলে সরানো হলো। এখন প্রতিটা Determinant-ই Super Key — তাই এটি 3NF এবং BCNF উভয়ই!",
     anomaly: "কোনো Insertion, Update বা Deletion Anomaly নেই! নতুন ডিপার্টমেন্ট যোগ করতে এখন আর ডামি স্টুডেন্ট লাগবে না।",
     fds: ["StudentID → Name, Dept", "Dept → DeptHead", "(StudentID, CourseID) → Grade"],
     tables: [
      { name: "Student", pk: "StudentID", cols: ["StudentID","Name","Dept (FK)"],
        rows: [["101","Hussain","CSE"],["102","Rashed","CSE"],["104","Shahadat","EEE"]]
      },
      { name: "Department", pk: "Dept", cols: ["Dept","DeptHead"],
        rows: [["CSE","Dr. Rahman"],["EEE","Dr. Karim"]]
      },
      { name: "Enrollment", pk: "(StudentID, CourseID)", cols: ["StudentID (FK)","CourseID","Grade"],
        rows: [["101","CSE-3113","A+"],["101","CSE-3111","A+"],["102","CSE-3113","A-"],["104","EEE-2121","A"]]
      }
     ]
    }
   ]
  },
  {
   id: "n2", title: "E-Commerce Order & Product Schema",
   stages: [
    {
     nf: "UNF", badge: "Unnormalized",
     rule: "একটা Order-এর ভেতরে একাধিক Product এবং Qty এক সেলে রাখা হয়েছে।",
     anomaly: "মোট বিল হিসাব করা বা নির্দিষ্ট প্রোডাক্টের স্টক আপডেট করা অসম্ভব।",
     fds: ["Repeating group: Products, Qtys"],
     tables: [
      { name: "Orders_UNF", pk: "OrderID", cols: ["OrderID","CustID","CustCity","Products","UnitPrices"],
        rows: [["O1","C10","Sylhet","Mouse, Keyboard","500, 1200"],["O2","C11","Dhaka","Mouse","500"]]
      }
     ]
    },
    {
     nf: "1NF", badge: "Atomic Values",
     rule: "প্রতিটা প্রোডাক্ট আলাদা রো-তে আনা হলো। Composite Key = (OrderID, ProdID)।",
     anomaly: "Partial Dependency: UnitPrice শুধু ProdID-এর ওপর, আর CustID/CustCity শুধু OrderID-এর ওপর নির্ভরশীল।",
     fds: ["OrderID → CustID, CustCity (Partial ❌)", "ProdID → ProdName, UnitPrice (Partial ❌)", "(OrderID, ProdID) → Qty"],
     tables: [
      { name: "Orders_1NF", pk: "(OrderID, ProdID)", cols: ["OrderID","ProdID","CustID","CustCity","ProdName","UnitPrice","Qty"],
        rows: [["O1","P1","C10","Sylhet","Mouse","500","1"],["O1","P2","C10","Sylhet","Keyboard","1200","1"],["O2","P1","C11","Dhaka","Mouse","500","2"]]
      }
     ]
    },
    {
     nf: "2NF", badge: "No Partial Dependency",
     rule: "Orders, Product এবং OrderItem আলাদা করা হলো।",
     anomaly: "Orders টেবিলে Transitive Dependency আছে: OrderID → CustID → CustCity।",
     fds: ["OrderID → CustID", "CustID → CustCity (Transitive ❌)", "ProdID → ProdName, UnitPrice"],
     tables: [
      { name: "Orders_2NF", pk: "OrderID", cols: ["OrderID","CustID","CustCity"], rows: [["O1","C10","Sylhet"],["O2","C11","Dhaka"]] },
      { name: "Product", pk: "ProdID", cols: ["ProdID","ProdName","UnitPrice"], rows: [["P1","Mouse","500"],["P2","Keyboard","1200"]] },
      { name: "OrderItem", pk: "(OrderID, ProdID)", cols: ["OrderID (FK)","ProdID (FK)","Qty"], rows: [["O1","P1","1"],["O1","P2","1"],["O2","P1","2"]] }
     ]
    },
    {
     nf: "3NF / BCNF", badge: "Clean Relational Design ✅",
     rule: "Customer আলাদা টেবিলে নেওয়ায় Transitive Dependency পুরোপুরি দূর হয়েছে।",
     anomaly: "কাস্টমারের শহর বদলালে শুধু Customer টেবিলের ১টা রো আপডেট করলেই হবে!",
     fds: ["OrderID → CustID", "CustID → CustCity", "ProdID → ProdName, UnitPrice", "(OrderID, ProdID) → Qty"],
     tables: [
      { name: "Customer", pk: "CustID", cols: ["CustID","CustCity"], rows: [["C10","Sylhet"],["C11","Dhaka"]] },
      { name: "Orders", pk: "OrderID", cols: ["OrderID","CustID (FK)"], rows: [["O1","C10"],["O2","C11"]] },
      { name: "Product", pk: "ProdID", cols: ["ProdID","ProdName","UnitPrice"], rows: [["P1","Mouse","500"],["P2","Keyboard","1200"]] },
      { name: "OrderItem", pk: "(OrderID, ProdID)", cols: ["OrderID (FK)","ProdID (FK)","Qty"], rows: [["O1","P1","1"],["O1","P2","1"],["O2","P1","2"]] }
     ]
    }
   ]
  }
 ];

 // ---------- DATA: 3. VISUAL JOIN EXPLORER ----------
 const JOIN_LEFT = [
  { sid: 101, name: "Hussain", dept: "CSE" },
  { sid: 102, name: "Rashed",  dept: "CSE" },
  { sid: 106, name: "Tanvir",  dept: "EEE" }
 ];
 const JOIN_RIGHT = [
  { sid: 101, cid: "CSE-3113", grade: "A+" },
  { sid: 102, cid: "CSE-3113", grade: "A-" },
  { sid: 109, cid: "MAT-3151", grade: "B+" }
 ];
 const JOIN_MODES = {
  INNER: {
   title: "INNER JOIN",
   desc: "শুধুমাত্র দুই টেবিলেই ম্যাচ করা রো-গুলো (sid = 101, 102) দেখায়। ম্যাচ না করলে বাদ!",
   sql: "SELECT s.sid, s.name, e.cid, e.grade\nFROM students s\nINNER JOIN enrollments e ON s.sid = e.sid;",
   venn: { left: "rgba(99,102,241,.12)", right: "rgba(16,185,129,.12)", mid: "rgba(79,70,229,.72)" }
  },
  LEFT: {
   title: "LEFT OUTER JOIN",
   desc: "বামের টেবিলের (students) সব রো রাখবে; ডানে ম্যাচ না পেলে (Tanvir) সেখানে NULL বসাবে।",
   sql: "SELECT s.sid, s.name, e.cid, e.grade\nFROM students s\nLEFT JOIN enrollments e ON s.sid = e.sid;",
   venn: { left: "rgba(79,70,229,.65)", right: "rgba(16,185,129,.12)", mid: "rgba(79,70,229,.78)" }
  },
  RIGHT: {
   title: "RIGHT OUTER JOIN",
   desc: "ডানের টেবিলের (enrollments) সব রো রাখবে; বামে ম্যাচ না পেলে (sid 109) সেখানে NULL বসাবে।",
   sql: "SELECT s.sid, s.name, e.cid, e.grade\nFROM students s\nRIGHT JOIN enrollments e ON s.sid = e.sid;",
   venn: { left: "rgba(99,102,241,.12)", right: "rgba(16,185,129,.65)", mid: "rgba(16,185,129,.78)" }
  },
  FULL: {
   title: "FULL OUTER JOIN",
   desc: "দুই টেবিলের সব রো-ই রাখবে; যেখানে ম্যাচ নেই সেখানে NULL (MySQL-এ LEFT JOIN UNION RIGHT JOIN দিয়ে করতে হয়)।",
   sql: "SELECT s.sid, s.name, e.cid, e.grade\nFROM students s LEFT JOIN enrollments e ON s.sid = e.sid\nUNION\nSELECT s.sid, s.name, e.cid, e.grade\nFROM students s RIGHT JOIN enrollments e ON s.sid = e.sid;",
   venn: { left: "rgba(79,70,229,.62)", right: "rgba(16,185,129,.62)", mid: "rgba(14,165,233,.8)" }
  }
 };

 function computeJoinRows(mode){
  const out = [];
  if(mode === "INNER"){
   JOIN_LEFT.forEach(l => JOIN_RIGHT.filter(r=>r.sid===l.sid).forEach(r => out.push({ sid: l.sid, name: l.name, cid: r.cid, grade: r.grade, kind: "match" })));
  } else if(mode === "LEFT"){
   JOIN_LEFT.forEach(l => {
    const ms = JOIN_RIGHT.filter(r=>r.sid===l.sid);
    if(ms.length) ms.forEach(r => out.push({ sid: l.sid, name: l.name, cid: r.cid, grade: r.grade, kind: "match" }));
    else out.push({ sid: l.sid, name: l.name, cid: "NULL", grade: "NULL", kind: "null" });
   });
  } else if(mode === "RIGHT"){
   JOIN_RIGHT.forEach(r => {
    const ms = JOIN_LEFT.filter(l=>l.sid===r.sid);
    if(ms.length) ms.forEach(l => out.push({ sid: l.sid, name: l.name, cid: r.cid, grade: r.grade, kind: "match" }));
    else out.push({ sid: r.sid, name: "NULL", cid: r.cid, grade: r.grade, kind: "null" });
   });
  } else {
   JOIN_LEFT.forEach(l => {
    const ms = JOIN_RIGHT.filter(r=>r.sid===l.sid);
    if(ms.length) ms.forEach(r => out.push({ sid: l.sid, name: l.name, cid: r.cid, grade: r.grade, kind: "match" }));
    else out.push({ sid: l.sid, name: l.name, cid: "NULL", grade: "NULL", kind: "null" });
   });
   JOIN_RIGHT.forEach(r => {
    if(!JOIN_LEFT.some(l=>l.sid===r.sid)) out.push({ sid: r.sid, name: "NULL", cid: r.cid, grade: r.grade, kind: "null" });
   });
  }
  return out;
 }

 // ---------- DATA: 4. LAB VIVA BOSS BATTLE ----------
 const VIVA = [
  { phase: "Mid", q: "WHERE আর HAVING-এর মধ্যে মূল পার্থক্য কী?", a: "WHERE গ্রুপিংয়ের আগেই individual রো ফিল্টার করে (aggregate ফাংশন নেয় না); HAVING GROUP BY-এর পর গ্রুপের ওপর (যেমন HAVING COUNT(*) > 2) কন্ডিশন দেয়।" },
  { phase: "Mid", q: "DELETE, TRUNCATE আর DROP-এর পার্থক্য বলো।", a: "DELETE হলো DML (WHERE দিয়ে নির্দিষ্ট রো মুছে, ROLLBACK করা যায়); TRUNCATE হলো DDL (সব রো দ্রুত মুছে, স্ট্রাকচার রাখে); DROP পুরো টেবিলের স্ট্রাকচার+ডাটা সব মুছে দেয়।" },
  { phase: "Mid", q: "PRIMARY KEY আর UNIQUE KEY-এর মধ্যে পার্থক্য কী?", a: "একটা টেবিলে PRIMARY KEY মাত্র ১টা থাকে এবং কোনো NULL ভ্যালু নেয় না; UNIQUE KEY একাধিক হতে পারে এবং NULL ভ্যালু সাপোর্ট করে।" },
  { phase: "Mid", q: "Foreign Key-তে ON DELETE CASCADE দিলে কী হয়?", a: "Parent টেবিল থেকে কোনো রো ডিলিট করলে Child টেবিলে ওই Foreign Key রেফার করা সব সংশ্লিষ্ট রো অটোমেটিক ডিলিট হয়ে যায় (Referential Integrity বজায় থাকে)।" },
  { phase: "Mid", q: "CHAR(10) আর VARCHAR(10)-এর মধ্যে কোনটা কখন ব্যবহার করবে?", a: "CHAR fixed-length (কম ক্যারেক্টার দিলেও ১০ বাইট জায়গা নেয় — ID/Gender-এ ভালো); VARCHAR variable-length (যতটুকু লেখা ততটুকুই জায়গা নেয় — Name/Address-এ ভালো)।" },
  { phase: "Mid", q: "Super Key, Candidate Key আর Primary Key-এর সম্পর্ক কী?", a: "Super Key = ইউনিকলি রো চেনার যেকোনো কলাম সেট; Candidate Key = মিনিমাল Super Key; Primary Key = Candidate Key-গুলো থেকে বেছে নেওয়া মূল কী।" },
  { phase: "Final", q: "2NF আর 3NF-এর মূল শর্ত কী?", a: "2NF-এ 1NF মানতে হবে + কোনো Partial Dependency থাকা যাবে না। 3NF-এ 2NF মানতে হবে + কোনো Transitive Dependency (Non-key → Non-key) থাকা যাবে না।" },
  { phase: "Final", q: "BCNF কখন 3NF-এর চেয়ে স্ট্রিক্ট হয়?", a: "প্রতিটি non-trivial functional dependency X → Y-তে X অবশ্যই Super Key হতে হবে। টেবিলে একাধিক overlapping Candidate Key থাকলে 3NF হলেও BCNF নাও হতে পারে।" },
  { phase: "Final", q: "Transaction-এর ACID প্রোপার্টি কী কী?", a: "Atomicity (সব হবে না হয় কিছুই না), Consistency (ভ্যালিড স্টেট বজায়), Isolation (প্যারালাল ট্রানজ্যাকশন একে অন্যকে নষ্ট করবে না), Durability (COMMIT হলে ক্র্যাশেও ডাটা থাকবে)।" },
  { phase: "Final", q: "SQL View কী? এতে কি ডাটা ফিজিক্যালি স্টোর থাকে?", a: "View হলো একটা ভার্চুয়াল টেবিল যা SELECT কোয়েরির ওপর ভিত্তি করে তৈরি হয়। এটি ফিজিক্যালি আলাদা ডাটা স্টোর করে না, বরং সিকিউরিটি ও জটিল কোয়েরি সহজ করতে ব্যবহৃত হয়।" },
  { phase: "Final", q: "Database Index কী করে? বেশি Index দিলে সমস্যা কী?", a: "Index (B-Tree) SELECT সার্চ অনেক ফাস্ট করে, কিন্তু প্রতিবার INSERT/UPDATE/DELETE-এর সময় ইনডেক্স আপডেট করতে হয় বলে রাইট স্পিড কমে এবং বাড়তি স্টোরেজ লাগে।" },
  { phase: "Final", q: "Correlated Subquery আর Normal Subquery-এর পার্থক্য কী?", a: "Normal Subquery একবার রান হয়ে রেজাল্ট Outer query-কে দেয়; Correlated Subquery Outer query-র প্রতিটি রো-র জন্য আলাদাভাবে বারবার এক্সিকিউট হয়।" }
 ];

 // ---------- STATE ----------
 let kitTab = "sql";
 let sqlInput = SQL_PRESETS[0].sql;
 let sqlRes = runMiniSQL(sqlInput);
 let normCaseIdx = 0;
 let normStageIdx = 0;
 let joinMode = "INNER";
 let vivaIdx = 0;
 let vivaShown = false;
 let vivaScore = { ok: 0, miss: 0 };
 let vivaTimer = null;
 let vivaSec = 10;

 function clearVivaTimer(){ if(vivaTimer){ clearInterval(vivaTimer); vivaTimer = null; } }

 // ---------- RENDERERS ----------
 function renderSqlPlayground(){
  const resHTML = sqlRes.error
   ? `<div class="dlk-err">⚠️ ${esc(sqlRes.error)}</div>`
   : `<div class="small mut" style="margin-bottom:.4rem">✅ ${sqlRes.rows.length} row(s) returned</div>
      <div class="dlk-tbl-wrap"><table class="dlk-tbl"><thead><tr>${sqlRes.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${
       sqlRes.rows.length
        ? sqlRes.rows.map(r=>`<tr>${sqlRes.cols.map(c=>`<td>${r[c]===null||r[c]===undefined?'<span class="dlk-null">NULL</span>':esc(r[c])}</td>`).join("")}</tr>`).join("")
        : `<tr><td colspan="${sqlRes.cols.length}" class="mut" style="text-align:center">(0 rows matched)</td></tr>`
      }</tbody></table></div>`;

  return `<div class="card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem">
    <div><h3 style="margin:0">🧪 Live SQL Query Playground</h3><p class="small mut" style="margin:.15rem 0 0">অফলাইনেই SELECT, JOIN, WHERE, GROUP BY, HAVING, ORDER BY রান করে আউটপুট দেখো!</p></div>
    <span class="badge b-mid">3 LU Tables Loaded</span>
   </div>
   <div class="row mt" style="flex-wrap:wrap;gap:.35rem">
    ${SQL_PRESETS.map((p,i)=>`<button type="button" class="btn-outline small" data-sqlpre="${i}">${esc(p.label)} <span class="mut">(${p.phase})</span></button>`).join("")}
   </div>
   <div class="dlk-sql-grid mt">
    <div>
     <label class="small" style="font-weight:700;display:block;margin-bottom:.3rem">SQL Editor</label>
     <textarea id="dlkSqlBox" class="dlk-sql-area" rows="4" spellcheck="false">${esc(sqlInput)}</textarea>
     <div class="row mt" style="gap:.45rem">
      <button type="button" class="btn-p" id="dlkSqlRun">▶ Run Query</button>
      <button type="button" class="btn-outline" id="dlkSqlReset">Reset</button>
     </div>
     <div id="dlkSqlOut" class="mt">${resHTML}</div>
    </div>
    <div class="dlk-schema-col">
     <div class="olk-mem-box"><strong>📋 students</strong> <span class="small mut">(PK: sid)</span><div class="small mut" style="margin-top:.2rem">sid, name, dept, cgpa, batch (6 rows)</div></div>
     <div class="olk-mem-box"><strong>📚 courses</strong> <span class="small mut">(PK: cid)</span><div class="small mut" style="margin-top:.2rem">cid, title, credits, teacher (4 rows)</div></div>
     <div class="olk-mem-box"><strong>📝 enrollments</strong> <span class="small mut">(PK: eid, FK: sid, cid)</span><div class="small mut" style="margin-top:.2rem">eid, sid, cid, marks, grade (6 rows)</div></div>
     <div class="olk-mem-box small mut">💡 <strong>মুগ্ধ স্যারের ল্যাব টিপ:</strong> কোয়েরি লেখার অর্ডার মনে রাখো — <code>SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY</code>।</div>
    </div>
   </div>
  </div>`;
 }

 function renderNormalization(){
  const nc = NORM_CASES[normCaseIdx];
  const st = nc.stages[normStageIdx];
  return `<div class="card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem">
    <div><h3 style="margin:0">🧬 Normalization Stepper (UNF → 1NF → 2NF → 3NF/BCNF)</h3><p class="small mut" style="margin:.15rem 0 0">ধাপে ধাপে দেখো কীভাবে অ্যানোমালি দূর হয়ে ক্লিন রিলেশনাল টেবিল তৈরি হয়।</p></div>
    <select id="dlkNormSel" style="padding:.4rem .6rem;border-radius:10px;border:1px solid var(--bd);background:var(--bg);color:var(--fg)">
     ${NORM_CASES.map((c,i)=>`<option value="${i}" ${i===normCaseIdx?"selected":""}>${esc(c.title)}</option>`).join("")}
    </select>
   </div>
   <div class="row mt" style="gap:.4rem;flex-wrap:wrap">
    ${nc.stages.map((s,i)=>`<button type="button" class="${i===normStageIdx?"btn-p":"btn-outline"} small" data-nfstage="${i}">${esc(s.nf)}</button>`).join("")}
   </div>
   <div class="dlk-nf-banner mt">
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.4rem">
     <strong>${esc(st.nf)} — ${esc(st.badge)}</strong>
     <span class="small mut">Step ${normStageIdx+1} / ${nc.stages.length}</span>
    </div>
    <p style="margin:.4rem 0 .25rem">${esc(st.rule)}</p>
    <p class="small" style="margin:0"><strong>⚡ Anomaly / Status:</strong> ${esc(st.anomaly)}</p>
    <div class="row mt" style="gap:.35rem;flex-wrap:wrap">
     ${st.fds.map(fd=>`<span class="badge">${esc(fd)}</span>`).join("")}
    </div>
   </div>
   <div class="dlk-norm-tables mt">
    ${st.tables.map(t=>`
     <div class="olk-mem-box">
      <div class="row" style="justify-content:space-between;margin-bottom:.4rem"><strong>🗄️ ${esc(t.name)}</strong><span class="badge b-mid">PK: ${esc(t.pk)}</span></div>
      <div class="dlk-tbl-wrap"><table class="dlk-tbl"><thead><tr>${t.cols.map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
     </div>
    `).join("")}
   </div>
   <div class="row mt" style="gap:.45rem">
    <button type="button" class="btn-outline" id="dlkNfPrev" ${normStageIdx===0?"disabled":""}>◀ Prev NF</button>
    <button type="button" class="btn-p" id="dlkNfNext" ${normStageIdx===nc.stages.length-1?"disabled":""}>Next NF ▶</button>
   </div>
  </div>`;
 }

 function renderJoinExplorer(){
  const info = JOIN_MODES[joinMode];
  const rows = computeJoinRows(joinMode);
  return `<div class="card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem">
    <div><h3 style="margin:0">🔗 Visual JOIN &amp; Keys Explorer</h3><p class="small mut" style="margin:.15rem 0 0">INNER, LEFT, RIGHT ও FULL JOIN-এ কোন রো ম্যাচ করে আর কোথায় NULL আসে হাতে-কলমে দেখো।</p></div>
   </div>
   <div class="row mt" style="gap:.4rem;flex-wrap:wrap">
    ${Object.keys(JOIN_MODES).map(k=>`<button type="button" class="${joinMode===k?"btn-p":"btn-outline"} small" data-jmode="${k}">${k} JOIN</button>`).join("")}
   </div>
   <div class="olk-step-grid mt">
    <div>
     <div class="dlk-venn-card">
      <svg viewBox="0 0 260 120" style="width:100%;max-width:260px;display:block;margin:0 auto" aria-label="${esc(info.title)} Venn Diagram">
       <defs><clipPath id="dlkClipR"><circle cx="165" cy="60" r="46"/></clipPath></defs>
       <circle cx="95" cy="60" r="46" fill="${info.venn.left}" stroke="#4f46e5" stroke-width="2"/>
       <circle cx="165" cy="60" r="46" fill="${info.venn.right}" stroke="#10b981" stroke-width="2"/>
       <circle cx="95" cy="60" r="46" fill="${info.venn.mid}" clip-path="url(#dlkClipR)"/>
       <text x="68" y="64" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">students</text>
       <text x="192" y="64" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">enroll</text>
      </svg>
      <p class="small" style="margin:.5rem 0 0;text-align:center"><strong>${esc(info.title)}:</strong> ${esc(info.desc)}</p>
     </div>
     <pre class="olk-java-out mt">${esc(info.sql)}</pre>
    </div>
    <div>
     <div class="olk-mem-box">
      <strong>📊 Result Output (${rows.length} rows)</strong>
      <div class="dlk-tbl-wrap mt"><table class="dlk-tbl"><thead><tr><th>sid</th><th>name</th><th>cid</th><th>grade</th></tr></thead><tbody>
       ${rows.map(r=>`<tr class="${r.kind==="null"?"dlk-row-null":""}"><td>${esc(r.sid)}</td><td>${r.name==="NULL"?'<span class="dlk-null">NULL</span>':esc(r.name)}</td><td>${r.cid==="NULL"?'<span class="dlk-null">NULL</span>':esc(r.cid)}</td><td>${r.grade==="NULL"?'<span class="dlk-null">NULL</span>':esc(r.grade)}</td></tr>`).join("")}
      </tbody></table></div>
     </div>
     <div class="olk-mem-box mt small">
      <strong>🔑 Keys Quick Cheat-Sheet:</strong>
      <ul style="margin:.35rem 0 0;padding-left:1.1rem">
       <li><strong>Primary Key:</strong> Unique + NOT NULL (প্রতি টেবিলে ১টা)</li>
       <li><strong>Foreign Key:</strong> অন্য টেবিলের PK-কে রেফার করে (Referential Integrity)</li>
       <li><strong>Composite Key:</strong> একাধিক কলাম মিলে PK, যেমন <code>(sid, cid)</code></li>
       <li><strong>Candidate Key:</strong> মিনিমাল Super Key (সব ইউনিক আইডেন্টিফায়ার)</li>
      </ul>
     </div>
    </div>
   </div>
  </div>`;
 }

 function renderViva(){
  const v = VIVA[vivaIdx];
  return `<div class="card">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem">
    <div><h3 style="margin:0">⚔️ DBMS Lab Viva Boss Battle</h3><p class="small mut" style="margin:.15rem 0 0">মুগ্ধ স্যারের ভাইভায় ১০ সেকেন্ডে স্মার্ট উত্তর দেওয়ার প্র্যাকটিস।</p></div>
    <div class="row" style="gap:.4rem">
     <span class="badge ${v.phase==="Mid"?"b-mid":"b-final"}">${v.phase}</span>
     <span class="badge">✅ ${vivaScore.ok} · ❌ ${vivaScore.miss}</span>
     <span class="badge" id="dlkVivaTimer">⏱️ ${vivaSec}s</span>
    </div>
   </div>
   <div class="mt" style="padding:1rem;border-radius:12px;background:var(--bg2,rgba(99,102,241,.06));border:1px solid var(--bd)">
    <div class="small mut">Question ${vivaIdx+1} of ${VIVA.length}</div>
    <h3 style="margin:.35rem 0 0">${esc(v.q)}</h3>
   </div>
   ${vivaShown
    ? `<div class="olk-viva-ans mt"><strong>✅ Smart 10-Sec Answer:</strong><p style="margin:.35rem 0 0">${esc(v.a)}</p></div>
       <div class="row mt" style="gap:.45rem;flex-wrap:wrap">
        <button type="button" class="btn-p" id="dlkVivaOk">😎 পেরেছি (Next)</button>
        <button type="button" class="btn-outline" id="dlkVivaMiss">😵 ভুলে গেছি (Next)</button>
       </div>`
    : `<div class="row mt" style="gap:.45rem;flex-wrap:wrap">
        <button type="button" class="btn-p" id="dlkVivaReveal">উত্তর দেখো (Reveal Answer)</button>
        <button type="button" class="btn-outline" id="dlkVivaTimerBtn">⏱️ 10s Timer চালু করো</button>
       </div>`}
  </div>`;
 }

 window.dbmsLabKitHTML = function(){
  const tabs = [
   ["sql", "🧪 SQL Playground"],
   ["norm", "🧬 Normalization Stepper"],
   ["join", "🔗 Visual JOIN Explorer"],
   ["viva", "⚔️ Viva Boss Battle"]
  ];
  let inner = "";
  if(kitTab==="sql") inner = renderSqlPlayground();
  else if(kitTab==="norm") inner = renderNormalization();
  else if(kitTab==="join") inner = renderJoinExplorer();
  else inner = renderViva();

  return `<div class="dlk-wrap">
   <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:.5rem;margin-bottom:.75rem">
    <div><h2 style="margin:0">🗄️ DBMS Lab Interactive Kit (CSE-3114)</h2><p class="small mut" style="margin:.15rem 0 0">মুগ্ধ স্যারের ল্যাব এক্সাম ও ভাইভার জন্য লাইভ SQL Playground, Normalization Stepper ও JOIN ভিজুয়ালাইজার।</p></div>
   </div>
   <div class="hub-subbar">
    ${tabs.map(([id,lbl])=>`<button type="button" class="hub-tab ${kitTab===id?"active":""}" data-dlktab="${id}">${lbl}</button>`).join("")}
   </div>
   <div id="dlkBody">${inner}</div>
  </div>`;
 };

 window.bindDbmsLabKit = function(){
  clearVivaTimer();
  const root = document.querySelector(".dlk-wrap");
  if(!root) return;
  function rerender(){
   const host = document.getElementById("courseBody");
   if(host){ host.innerHTML = window.dbmsLabKitHTML(); window.bindDbmsLabKit(); }
  }
  root.querySelectorAll("[data-dlktab]").forEach(b=>b.onclick=()=>{ kitTab = b.dataset.dlktab; vivaShown = false; vivaSec = 10; rerender(); });

  // SQL Playground bindings
  if(kitTab === "sql"){
   root.querySelectorAll("[data-sqlpre]").forEach(b=>b.onclick=()=>{
    const idx = parseInt(b.dataset.sqlpre, 10)||0;
    sqlInput = SQL_PRESETS[idx].sql;
    sqlRes = runMiniSQL(sqlInput);
    rerender();
   });
   const runBtn = root.querySelector("#dlkSqlRun");
   const rstBtn = root.querySelector("#dlkSqlReset");
   const box = root.querySelector("#dlkSqlBox");
   if(runBtn && box) runBtn.onclick = ()=>{ sqlInput = box.value; sqlRes = runMiniSQL(sqlInput); rerender(); };
   if(rstBtn) rstBtn.onclick = ()=>{ sqlInput = SQL_PRESETS[0].sql; sqlRes = runMiniSQL(sqlInput); rerender(); };
   if(box) box.onkeydown = (e)=>{ if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){ e.preventDefault(); sqlInput = box.value; sqlRes = runMiniSQL(sqlInput); rerender(); } };
  }

  // Normalization bindings
  if(kitTab === "norm"){
   const sel = root.querySelector("#dlkNormSel");
   if(sel) sel.onchange = ()=>{ normCaseIdx = parseInt(sel.value, 10)||0; normStageIdx = 0; rerender(); };
   root.querySelectorAll("[data-nfstage]").forEach(b=>b.onclick=()=>{ normStageIdx = parseInt(b.dataset.nfstage, 10)||0; rerender(); });
   const np = root.querySelector("#dlkNfPrev"), nn = root.querySelector("#dlkNfNext");
   if(np) np.onclick = ()=>{ if(normStageIdx>0){ normStageIdx--; rerender(); } };
   if(nn) nn.onclick = ()=>{ if(normStageIdx<NORM_CASES[normCaseIdx].stages.length-1){ normStageIdx++; rerender(); } };
  }

  // JOIN bindings
  if(kitTab === "join"){
   root.querySelectorAll("[data-jmode]").forEach(b=>b.onclick=()=>{ joinMode = b.dataset.jmode; rerender(); });
  }

  // Viva bindings
  if(kitTab === "viva"){
   const rev = root.querySelector("#dlkVivaReveal");
   const tBtn = root.querySelector("#dlkVivaTimerBtn");
   const okBtn = root.querySelector("#dlkVivaOk");
   const mBtn = root.querySelector("#dlkVivaMiss");
   if(rev) rev.onclick = ()=>{ clearVivaTimer(); vivaShown = true; rerender(); };
   if(tBtn) tBtn.onclick = ()=>{
    clearVivaTimer();
    vivaSec = 10;
    const badge = root.querySelector("#dlkVivaTimer");
    if(badge) badge.textContent = "⏱️ 10s";
    vivaTimer = setInterval(()=>{
     vivaSec--;
     const b = document.querySelector("#dlkVivaTimer");
     if(b) b.textContent = vivaSec > 0 ? `⏱️ ${vivaSec}s` : "⏰ Time's up!";
     if(vivaSec <= 0){ clearVivaTimer(); }
    }, 1000);
   };
   if(okBtn) okBtn.onclick = ()=>{ vivaScore.ok++; vivaIdx = (vivaIdx+1)%VIVA.length; vivaShown = false; vivaSec = 10; rerender(); };
   if(mBtn) mBtn.onclick = ()=>{ vivaScore.miss++; vivaIdx = (vivaIdx+1)%VIVA.length; vivaShown = false; vivaSec = 10; rerender(); };
  }
 };
})();
