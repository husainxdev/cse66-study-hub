/* Failtush5 — Optional Firebase Auth (Google + Email/Password Sign Up, Sign In, Password Reset)
   + Firestore Cloud Sync. Zero-friction guest mode when signed out; automatic debounced
   cross-device sync of all sem5hub_v1_* progress keys when signed in. */
(function () {
  "use strict";

  const SYNC_KEYS = [
    "sem5hub_v1_topicStatus",
    "sem5hub_v1_logs",
    "sem5hub_v1_mistakes",
    "sem5hub_v1_planner",
    "sem5hub_v1_routine",
    "sem5hub_v1_targets",
    "sem5hub_v1_lastTopic",
    "sem5hub_v1_results",
    "sem5hub_v1_assessChecks",
    "sem5hub_v1_homework",
    "sem5hub_v1_classRoutine",
    "sem5hub_v1_topicNotes",
    "sem5hub_v1_bookmarks",
    "sem5hub_v1_marks",
    "sem5hub_v1_flashcards",
    "sem5hub_v1_profile"
  ];
  const MERGE_OBJECT_KEYS = new Set([
    "sem5hub_v1_topicStatus",
    "sem5hub_v1_bookmarks",
    "sem5hub_v1_topicNotes",
    "sem5hub_v1_marks",
    "sem5hub_v1_flashcards",
    "sem5hub_v1_assessChecks"
  ]);
  const LOCAL_TS_KEY = "sem5hub_v1_updatedAt";
  const SDK_VER = "10.14.1";

  let auth = null;
  let db = null;
  let currentUser = null;
  let pushTimer = null;
  let lastSyncText = "Not synced yet";
  let firebaseMods = null;
  let modalMode = "signin"; // "signin" | "signup" | "reset"

  function cfg() {
    const c = window.FAILTUSH_FIREBASE_CONFIG || {};
    return c && c.apiKey && c.projectId && c.authDomain ? c : null;
  }

  function escHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function notify(msg) {
    if (typeof window.toast === "function") window.toast(msg);
  }

  function friendlyAuthError(err) {
    const code = (err && err.code) || "";
    if (code === "auth/invalid-email") return "সঠিক ইমেইল অ্যাড্রেস দাও।";
    if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential")
      return "ইমেইল বা পাসওয়ার্ড সঠিক নয়।";
    if (code === "auth/email-already-in-use") return "এই ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে — Sign In করো।";
    if (code === "auth/weak-password") return "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।";
    if (code === "auth/too-many-requests") return "অনেকবার চেষ্টা হয়েছে — কিছুক্ষণ পর আবার চেষ্টা করো।";
    if (code === "auth/operation-not-allowed") return "Firebase Console → Authentication → Sign-in method থেকে Email/Password চালু করো।";
    if (code === "auth/unauthorized-domain") return "Firebase Authorized domains-এ এই ডোমেইন যোগ করা নেই।";
    if (code === "auth/network-request-failed") return "ইন্টারনেট কানেকশন চেক করো।";
    return err && err.message ? err.message.replace(/^Firebase:\s*/i, "") : "লগইন করতে সমস্যা হয়েছে।";
  }

  function readLocalPayload() {
    const data = {};
    for (const k of SYNC_KEYS) {
      try {
        const raw = localStorage.getItem(k);
        if (raw !== null) data[k] = JSON.parse(raw);
      } catch (_) {}
    }
    return {
      updatedAt: Number(localStorage.getItem(LOCAL_TS_KEY) || Date.now()),
      data
    };
  }

  function writeLocalData(data, updatedAt) {
    for (const k of SYNC_KEYS) {
      if (Object.prototype.hasOwnProperty.call(data, k)) {
        try { localStorage.setItem(k, JSON.stringify(data[k])); } catch (_) {}
      }
    }
    if (updatedAt) {
      try { localStorage.setItem(LOCAL_TS_KEY, String(updatedAt)); } catch (_) {}
    }
  }

  function mergePayloads(localP, cloudP) {
    const merged = {};
    const lData = (localP && localP.data) || {};
    const cData = (cloudP && cloudP.data) || {};
    const cloudNewer = (cloudP?.updatedAt || 0) >= (localP?.updatedAt || 0);

    for (const k of SYNC_KEYS) {
      const lv = lData[k];
      const cv = cData[k];
      if (lv === undefined && cv === undefined) continue;
      if (lv === undefined) { merged[k] = cv; continue; }
      if (cv === undefined) { merged[k] = lv; continue; }

      if (MERGE_OBJECT_KEYS.has(k) && lv && cv && typeof lv === "object" && typeof cv === "object" && !Array.isArray(lv) && !Array.isArray(cv)) {
        merged[k] = cloudNewer ? { ...lv, ...cv } : { ...cv, ...lv };
      } else {
        merged[k] = cloudNewer ? cv : lv;
      }
    }
    return merged;
  }

  async function ensureFirebase() {
    const c = cfg();
    if (!c) return false;
    if (auth && db) return true;

    const base = `https://www.gstatic.com/firebasejs/${SDK_VER}`;
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${base}/firebase-app.js`),
      import(`${base}/firebase-auth.js`),
      import(`${base}/firebase-firestore.js`)
    ]);
    firebaseMods = { appMod, authMod, fsMod };
    const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(c);
    auth = authMod.getAuth(app);
    db = fsMod.getFirestore(app);
    return true;
  }

  function userDocRef(uid) {
    return firebaseMods.fsMod.doc(db, "users", uid, "failtush5", "state");
  }

  async function syncOnLogin(user) {
    if (!user || !db) return;
    lastSyncText = "Syncing…";
    renderAuthUI();
    try {
      const ref = userDocRef(user.uid);
      const snap = await firebaseMods.fsMod.getDoc(ref);
      const localP = readLocalPayload();
      const now = Date.now();

      if (snap.exists()) {
        const cloudP = snap.data();
        const merged = mergePayloads(localP, cloudP);
        writeLocalData(merged, now);
        await firebaseMods.fsMod.setDoc(ref, { updatedAt: now, data: merged }, { merge: true });
        if (typeof window.render === "function") window.render();
      } else {
        await firebaseMods.fsMod.setDoc(ref, { updatedAt: now, data: localP.data });
      }
      lastSyncText = "Synced " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      renderAuthUI();
    } catch (err) {
      console.error("[FailtushSync] syncOnLogin error:", err);
      lastSyncText = "Sync paused (offline/rules)";
      renderAuthUI();
    }
  }

  async function pushNow(showToast) {
    if (!currentUser || !db) return;
    lastSyncText = "Syncing…";
    renderAuthUI();
    try {
      const now = Date.now();
      try { localStorage.setItem(LOCAL_TS_KEY, String(now)); } catch (_) {}
      const payload = readLocalPayload();
      await firebaseMods.fsMod.setDoc(userDocRef(currentUser.uid), {
        updatedAt: now,
        data: payload.data
      }, { merge: true });
      lastSyncText = "Synced " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      renderAuthUI();
      if (showToast) notify("Cloud progress synced!");
    } catch (err) {
      console.error("[FailtushSync] pushNow error:", err);
      lastSyncText = "Sync failed — will retry";
      renderAuthUI();
      if (showToast) notify("Sync failed. Check internet or Firestore rules.");
    }
  }

  function schedulePush() {
    try { localStorage.setItem(LOCAL_TS_KEY, String(Date.now())); } catch (_) {}
    if (!currentUser || !db) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => { pushNow(false); }, 1500);
  }

  function setModalMsg(text, isOk) {
    const el = document.getElementById("phAuthMsg");
    if (!el) return;
    el.textContent = text || "";
    el.className = "ph-auth-msg" + (text ? (isOk ? " is-ok" : " is-err") : "");
  }

  function closeAuthModal() {
    const ov = document.getElementById("phAuthModal");
    if (ov) ov.remove();
  }

  function renderAuthModalBody() {
    const box = document.getElementById("phAuthCard");
    if (!box) return;
    const isUp = modalMode === "signup";
    const isReset = modalMode === "reset";
    const gSvg = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.11A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.28 14.26A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.26V6.63H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.37l3.99-3.11z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.99 3.11c.95-2.85 3.6-4.97 6.72-4.97z"/></svg>`;
    const userIc = `<svg class="ph-am-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`;
    const mailIc = `<svg class="ph-am-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
    const lockIc = `<svg class="ph-am-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
    const eyeIc = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const eyeOffIc = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a21.8 21.8 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

    box.innerHTML = `
      <button type="button" class="ph-am-close" aria-label="Close" id="phAmClose">×</button>
      <div class="ph-am-brand">
        <span class="ph-am-logo">F5</span>
        <span class="ph-am-badge">CSE-66 · Cloud Sync</span>
      </div>
      <div class="ph-am-head">
        <h3>${isReset ? "Reset your password" : (isUp ? "Create your account" : "Welcome back")}</h3>
        <p>${isReset ? "তোমার ইমেইলে পাসওয়ার্ড রিসেট লিংক পাঠানো হবে।" : "সব ডিভাইসে প্রোগ্রেস, নোট ও বুকমার্ক অটো সিঙ্ক রাখো।"}</p>
      </div>
      ${!isReset ? `
        <div class="ph-am-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${!isUp}" class="ph-am-tab ${!isUp ? "active" : ""}" id="phTabIn">Sign In</button>
          <button type="button" role="tab" aria-selected="${isUp}" class="ph-am-tab ${isUp ? "active" : ""}" id="phTabUp">Sign Up</button>
        </div>
        <button type="button" class="ph-am-google" id="phGoogleBtn">${gSvg}<span>Continue with Google</span></button>
        <div class="ph-am-sep"><span>or continue with email</span></div>
      ` : ""}
      <form id="phAuthForm" class="ph-am-form" novalidate>
        ${isUp ? `
          <div class="ph-am-field">
            <label class="ph-am-lbl" for="phAmName">Full name</label>
            <div class="ph-am-inwrap">${userIc}<input type="text" id="phAmName" autocomplete="name" placeholder="e.g. Hussain Ahmed" required></div>
          </div>` : ""}
        <div class="ph-am-field">
          <label class="ph-am-lbl" for="phAmEmail">Email address</label>
          <div class="ph-am-inwrap">${mailIc}<input type="email" id="phAmEmail" autocomplete="email" placeholder="you@example.com" required></div>
        </div>
        ${!isReset ? `
          <div class="ph-am-field">
            <div class="ph-am-lblrow">
              <label class="ph-am-lbl" for="phAmPass">Password</label>
              ${!isUp ? `<button type="button" class="ph-am-link ph-am-forgot" id="phGoReset">Forgot password?</button>` : ""}
            </div>
            <div class="ph-am-inwrap">${lockIc}<input type="password" id="phAmPass" autocomplete="${isUp ? "new-password" : "current-password"}" placeholder="${isUp ? "Minimum 6 characters" : "Enter your password"}" minlength="6" required><button type="button" class="ph-am-eye" id="phAmEye" aria-label="Show password" title="Show password">${eyeIc}</button></div>
          </div>` : ""}
        <div id="phAuthMsg" class="ph-auth-msg" aria-live="polite"></div>
        <button type="submit" class="ph-am-submit" id="phAmSubmit">${isReset ? "Send Reset Link" : (isUp ? "Create Account" : "Sign In")}</button>
      </form>
      <div class="ph-am-foot">
        ${isReset
          ? `<button type="button" class="ph-am-link" id="phBackIn">← Back to Sign In</button>`
          : (isUp
              ? `<span>Already have an account?</span> <button type="button" class="ph-am-link" id="phSwitchIn">Sign in</button>`
              : `<span>Don't have an account?</span> <button type="button" class="ph-am-link" id="phSwitchUp">Sign up</button>`)}
      </div>
      <div class="ph-am-note">Secured by Google Firebase · লগইন ছাড়াও গেস্ট মোডে পড়া যাবে</div>`;

    const closeBtn = document.getElementById("phAmClose");
    if (closeBtn) closeBtn.onclick = closeAuthModal;
    const tIn = document.getElementById("phTabIn");
    if (tIn) tIn.onclick = () => { modalMode = "signin"; renderAuthModalBody(); };
    const tUp = document.getElementById("phTabUp");
    if (tUp) tUp.onclick = () => { modalMode = "signup"; renderAuthModalBody(); };
    const swIn = document.getElementById("phSwitchIn");
    if (swIn) swIn.onclick = () => { modalMode = "signin"; renderAuthModalBody(); };
    const swUp = document.getElementById("phSwitchUp");
    if (swUp) swUp.onclick = () => { modalMode = "signup"; renderAuthModalBody(); };
    const gBtn = document.getElementById("phGoogleBtn");
    if (gBtn) gBtn.onclick = signInGoogle;
    const goRes = document.getElementById("phGoReset");
    if (goRes) goRes.onclick = () => { modalMode = "reset"; renderAuthModalBody(); };
    const bkIn = document.getElementById("phBackIn");
    if (bkIn) bkIn.onclick = () => { modalMode = "signin"; renderAuthModalBody(); };

    const eyeBtn = document.getElementById("phAmEye");
    const passIn = document.getElementById("phAmPass");
    if (eyeBtn && passIn) {
      eyeBtn.onclick = () => {
        const show = passIn.type === "password";
        passIn.type = show ? "text" : "password";
        eyeBtn.innerHTML = show ? eyeOffIc : eyeIc;
        eyeBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      };
    }

    const form = document.getElementById("phAuthForm");
    if (form) form.onsubmit = handleEmailSubmit;
    const firstInput = box.querySelector("input");
    if (firstInput) setTimeout(() => firstInput.focus(), 40);
  }

  const AUTH_ILLUS_SVG = `<svg class="ph-ap-svg" viewBox="0 0 460 400" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="230" cy="352" rx="172" ry="24" fill="#eef2ff"/>
    <g opacity="0.55">
      <path d="M68 112 L134 74 L134 198 L68 236 Z" fill="#f8fafc" stroke="#dbe4f3" stroke-width="2"/>
      <line x1="101" y1="93" x2="101" y2="217" stroke="#dbe4f3" stroke-width="1.6"/>
      <line x1="68" y1="174" x2="134" y2="136" stroke="#dbe4f3" stroke-width="1.6"/>
      <path d="M332 96 L382 125 L382 215 L332 186 Z" fill="#f8fafc" stroke="#dbe4f3" stroke-width="2"/>
      <path d="M342 114 L372 131 L372 192 L342 175 Z" fill="#eef2ff"/>
      <path d="M312 246 L392 292 L392 332 L312 286 Z" fill="#f1f5f9" stroke="#dbe4f3" stroke-width="1.5"/>
      <path d="M312 246 L340 230 L420 276 L392 292 Z" fill="#f8fafc" stroke="#dbe4f3" stroke-width="1.5"/>
    </g>
    <g>
      <path d="M86 306 C86 306 72 266 64 246 C76 254 88 274 92 294 Z" fill="#3b82f6"/>
      <path d="M94 302 C94 302 88 242 94 214 C104 234 106 266 102 296 Z" fill="#2563eb"/>
      <path d="M102 304 C102 304 118 258 130 242 C126 264 116 286 108 304 Z" fill="#60a5fa"/>
      <path d="M74 298 L120 298 L112 346 C110 351 84 351 82 346 Z" fill="#bfdbfe"/>
      <ellipse cx="97" cy="298" rx="23" ry="7" fill="#93c5fd"/>
    </g>
    <g>
      <path d="M142 104 L232 52 C240 47 248 52 248 61 L248 286 C248 295 241 305 232 310 L142 362 C134 367 126 362 126 353 L126 128 C126 119 133 109 142 104 Z" fill="#1e293b"/>
      <path d="M134 108 L224 56 C230 53 236 56 236 63 L236 282 C236 289 230 297 224 301 L134 353 C128 356 122 353 122 346 L122 127 C122 120 128 112 134 108 Z" fill="#334155"/>
    </g>
    <g>
      <path d="M164 118 L254 66 C260 63 266 66 266 73 L266 292 C266 299 260 307 254 311 L164 363 C158 366 152 363 152 356 L152 137 C152 130 158 122 164 118 Z" fill="#ffffff" stroke="#3b82f6" stroke-width="2"/>
      <ellipse cx="210" cy="130" rx="16" ry="21" transform="skewY(-30)" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.6"/>
      <circle cx="210" cy="130" r="5" fill="#93c5fd"/>
      <text x="210" y="169" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a" transform="skewY(-30) translate(0 121)">Sign in</text>
      <path d="M168 206 L250 159 L250 177 L168 224 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
      <path d="M168 242 L250 195 L250 213 L168 260 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.2"/>
      <path d="M168 278 L250 231 L250 251 L168 298 Z" fill="#2563eb"/>
      <line x1="188" y1="277" x2="230" y2="253" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="174" y1="322" x2="244" y2="282" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
      <line x1="184" y1="332" x2="234" y2="303" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
    </g>
    <g>
      <path d="M280 96 L354 54 C359 51 364 54 364 60 L364 84 C364 90 359 97 354 100 L332 112 L322 128 L316 121 L280 142 C275 145 270 142 270 136 L270 112 C270 106 275 99 280 96 Z" fill="#60a5fa"/>
      <circle cx="292" cy="112" r="2.4" fill="#ffffff"/>
      <circle cx="301" cy="107" r="2.4" fill="#ffffff"/>
      <circle cx="310" cy="102" r="2.4" fill="#ffffff"/>
      <circle cx="319" cy="97" r="2.4" fill="#ffffff"/>
      <circle cx="328" cy="92" r="2.4" fill="#ffffff"/>
      <circle cx="337" cy="87" r="2.4" fill="#ffffff"/>
      <circle cx="346" cy="82" r="2.4" fill="#ffffff"/>
    </g>
    <g>
      <line x1="316" y1="276" x2="302" y2="352" stroke="#475569" stroke-width="2.2"/>
      <line x1="344" y1="276" x2="356" y2="352" stroke="#475569" stroke-width="2.2"/>
      <line x1="330" y1="280" x2="330" y2="356" stroke="#64748b" stroke-width="2"/>
      <ellipse cx="330" cy="270" rx="26" ry="10" fill="#2563eb"/>
      <path d="M294 252 C294 236 322 234 344 242 C356 247 356 266 338 270 L306 276 L296 322 L282 320 L284 268 C284 258 288 254 294 252 Z" fill="#475569"/>
      <path d="M318 264 L328 312 L314 316 L304 270 Z" fill="#334155"/>
      <ellipse cx="284" cy="326" rx="11" ry="5.5" fill="#1e293b"/>
      <ellipse cx="322" cy="318" rx="9" ry="5" fill="#1e293b"/>
      <path d="M312 184 C324 176 346 178 354 190 L364 238 C350 246 326 246 310 238 Z" fill="#334155"/>
      <path d="M316 188 L296 222 L310 228 L324 202 Z" fill="#c27d5b"/>
      <path d="M348 192 L364 226 L342 224 L334 208 Z" fill="#c27d5b"/>
      <rect x="278" y="200" width="24" height="32" rx="3" transform="rotate(-14 278 200)" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/>
      <circle cx="332" cy="158" r="16" fill="#c27d5b"/>
      <path d="M316 154 C316 138 346 136 350 154 C354 164 352 178 344 184 C344 172 342 162 332 160 C324 159 318 162 316 154 Z" fill="#1e293b"/>
      <path d="M318 150 C324 142 340 142 347 152 L344 158 C338 150 326 150 320 156 Z" fill="#2563eb"/>
    </g>
  </svg>`;

  function normalizeAuthMode(mode) {
    if (mode === "register" || mode === "signup") return "signup";
    if (mode === "reset" || mode === "forgot") return "reset";
    return "signin";
  }

  function openAuthModal(mode) {
    if (!cfg()) {
      notify("Cloud Sync এখনো কনফিগার করা হয়নি (firebase-config.js-এ config বসাও)।");
      return;
    }
    const norm = normalizeAuthMode(mode);
    const routeArg = norm === "signup" ? "register" : (norm === "reset" ? "reset" : "login");
    closeAuthPop();
    closeAuthModal();
    if (typeof window.navigate === "function") {
      window.navigate("auth", routeArg);
    } else {
      location.hash = "#auth/" + routeArg;
    }
  }

  function renderAuthPage(container, modeArg) {
    if (!container) return;
    modalMode = normalizeAuthMode(modeArg);
    const isUp = modalMode === "signup";
    const isReset = modalMode === "reset";
    const savedEmail = (() => { try { return localStorage.getItem("sem5hub_v1_rem_email") || ""; } catch (_) { return ""; } })();
    const gSvg = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.11A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.28 14.26A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.26V6.63H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.37l3.99-3.11z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.99 3.11c.95-2.85 3.6-4.97 6.72-4.97z"/></svg>`;
    const eyeIc = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const eyeOffIc = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a21.8 21.8 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

    if (currentUser) {
      const uName = currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "Student");
      container.innerHTML = `<section class="ph-ap-shell"><div class="ph-ap-grid">
        <div class="ph-ap-visual">${AUTH_ILLUS_SVG}</div>
        <div class="ph-ap-card">
          <h1 class="ph-ap-title">Already Signed In</h1>
          <p class="ph-ap-sub">তুমি <strong>${escHtml(uName)}</strong> হিসেবে লগইন করা আছো। সব প্রোগ্রেস অটো সিঙ্ক হচ্ছে।</p>
          <button type="button" class="ph-ap-submit" id="phApGoHome">Go to Dashboard</button>
        </div>
      </div></section>`;
      const gh = document.getElementById("phApGoHome");
      if (gh) gh.onclick = () => { if (typeof window.navigate === "function") window.navigate("home"); };
      return;
    }

    container.innerHTML = `<section class="ph-ap-shell"><div class="ph-ap-grid">
      <div class="ph-ap-visual">${AUTH_ILLUS_SVG}</div>
      <div class="ph-ap-card">
        <h1 class="ph-ap-title">${isReset ? "Reset Password" : (isUp ? "Create Account" : "Welcome Back")}</h1>
        ${isReset ? `<p class="ph-ap-sub">তোমার ইমেইল দাও — পাসওয়ার্ড রিসেট লিংক পাঠিয়ে দেওয়া হবে।</p>` : ""}
        <form id="phAuthForm" class="ph-ap-form" novalidate>
          ${isUp ? `<div class="ph-ap-inwrap"><input type="text" id="phAmName" autocomplete="name" placeholder="Full Name" required></div>` : ""}
          <div class="ph-ap-inwrap"><input type="email" id="phAmEmail" autocomplete="email" placeholder="Email" value="${escHtml(savedEmail)}" required></div>
          ${!isReset ? `
            <div class="ph-ap-inwrap ph-ap-passwrap">
              <input type="password" id="phAmPass" autocomplete="${isUp ? "new-password" : "current-password"}" placeholder="${isUp ? "Password (min 6 characters)" : "Password"}" minlength="6" required>
              <button type="button" class="ph-ap-eye" id="phAmEye" aria-label="Show password" title="Show password">${eyeIc}</button>
            </div>` : ""}
          ${!isUp && !isReset ? `
            <div class="ph-ap-opts">
              <label class="ph-ap-rem"><input type="checkbox" id="phApRem" ${savedEmail ? "checked" : ""}><span>Remember Me</span></label>
              <button type="button" class="ph-ap-forgot" id="phGoReset">Forgot password?</button>
            </div>` : ""}
          <div id="phAuthMsg" class="ph-auth-msg" aria-live="polite"></div>
          <button type="submit" class="ph-ap-submit" id="phAmSubmit">${isReset ? "Send Reset Link" : (isUp ? "Register" : "Log in")}</button>
        </form>
        ${!isReset ? `
          <div class="ph-ap-or"><span>or</span></div>
          <button type="button" class="ph-ap-google" id="phGoogleBtn">${gSvg}<span>Continue with Google</span></button>
        ` : ""}
        <div class="ph-ap-foot">
          ${isReset
            ? `<button type="button" class="ph-ap-switch" id="phBackIn">← Back to Login</button>`
            : (isUp
                ? `<span>Already have an account?</span> <button type="button" class="ph-ap-switch" id="phSwitchIn">Login now</button>`
                : `<span>Don't have an account?</span> <button type="button" class="ph-ap-switch" id="phSwitchUp">Register now</button>`)}
        </div>
      </div>
    </div></section>`;

    const goMode = (m) => { if (typeof window.navigate === "function") window.navigate("auth", m); else renderAuthPage(container, m); };
    const swIn = document.getElementById("phSwitchIn");
    if (swIn) swIn.onclick = () => goMode("login");
    const swUp = document.getElementById("phSwitchUp");
    if (swUp) swUp.onclick = () => goMode("register");
    const goRes = document.getElementById("phGoReset");
    if (goRes) goRes.onclick = () => goMode("reset");
    const bkIn = document.getElementById("phBackIn");
    if (bkIn) bkIn.onclick = () => goMode("login");
    const gBtn = document.getElementById("phGoogleBtn");
    if (gBtn) gBtn.onclick = signInGoogle;

    const eyeBtn = document.getElementById("phAmEye");
    const passIn = document.getElementById("phAmPass");
    if (eyeBtn && passIn) {
      eyeBtn.onclick = () => {
        const show = passIn.type === "password";
        passIn.type = show ? "text" : "password";
        eyeBtn.innerHTML = show ? eyeOffIc : eyeIc;
        eyeBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      };
    }

    const form = document.getElementById("phAuthForm");
    if (form) form.onsubmit = handleEmailSubmit;
  }

  async function handleEmailSubmit(e) {
    e.preventDefault();
    const email = (document.getElementById("phAmEmail")?.value || "").trim();
    const pass = document.getElementById("phAmPass")?.value || "";
    const name = (document.getElementById("phAmName")?.value || "").trim();
    const subBtn = document.getElementById("phAmSubmit");

    if (!email || !email.includes("@")) {
      setModalMsg("সঠিক ইমেইল অ্যাড্রেস দাও।", false);
      return;
    }
    if (modalMode !== "reset" && pass.length < 6) {
      setModalMsg("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।", false);
      return;
    }
    if (modalMode === "signup" && !name) {
      setModalMsg("তোমার নাম লিখো।", false);
      return;
    }

    if (subBtn) subBtn.disabled = true;
    setModalMsg("অপেক্ষা করো…", true);
    try {
      await ensureFirebase();
      if (modalMode === "reset") {
        await firebaseMods.authMod.sendPasswordResetEmail(auth, email);
        setModalMsg("রিসেট লিংক পাঠানো হয়েছে! ইনবক্স বা Spam ফোল্ডার চেক করো।", true);
        if (subBtn) subBtn.disabled = false;
        return;
      }
      const remEl = document.getElementById("phApRem");
      if (remEl) {
        try {
          if (remEl.checked) localStorage.setItem("sem5hub_v1_rem_email", email);
          else localStorage.removeItem("sem5hub_v1_rem_email");
        } catch (_) {}
      }
      if (modalMode === "signup") {
        const cred = await firebaseMods.authMod.createUserWithEmailAndPassword(auth, email, pass);
        if (cred && cred.user && name) {
          try { await firebaseMods.authMod.updateProfile(cred.user, { displayName: name }); } catch (_) {}
          currentUser = cred.user;
          renderAuthUI();
        }
        closeAuthModal();
        if (location.hash.startsWith("#auth") && typeof window.navigate === "function") window.navigate("home");
        notify("Account created! Cloud sync চালু হয়েছে।");
      } else {
        await firebaseMods.authMod.signInWithEmailAndPassword(auth, email, pass);
        closeAuthModal();
        if (location.hash.startsWith("#auth") && typeof window.navigate === "function") window.navigate("home");
        notify("Signed in! প্রোগ্রেস সিঙ্ক হচ্ছে…");
      }
    } catch (err) {
      console.error("[FailtushSync] email auth error:", err);
      setModalMsg(friendlyAuthError(err), false);
      if (subBtn) subBtn.disabled = false;
    }
  }

  async function signInGoogle() {
    if (!cfg()) {
      notify("Cloud Sync এখনো কনফিগার করা হয়নি।");
      return;
    }
    setModalMsg("Google পপআপ খুলছে…", true);
    try {
      await ensureFirebase();
      const provider = new firebaseMods.authMod.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await firebaseMods.authMod.signInWithPopup(auth, provider);
      closeAuthModal();
      if (location.hash.startsWith("#auth") && typeof window.navigate === "function") window.navigate("home");
      notify("Signed in with Google — syncing progress!");
    } catch (err) {
      if (err && err.code === "auth/popup-blocked") {
        try {
          const provider = new firebaseMods.authMod.GoogleAuthProvider();
          await firebaseMods.authMod.signInWithRedirect(auth, provider);
          return;
        } catch (_) {}
      }
      if (err && err.code !== "auth/popup-closed-by-user") {
        console.error("[FailtushSync] signInGoogle error:", err);
        setModalMsg(friendlyAuthError(err), false);
      } else {
        setModalMsg("", false);
      }
    }
  }

  async function signOutUser() {
    if (!auth || !firebaseMods) return;
    try {
      await firebaseMods.authMod.signOut(auth);
      currentUser = null;
      lastSyncText = "Signed out";
      renderAuthUI();
      notify("Signed out (local progress kept safely on this device).");
    } catch (err) {
      console.error("[FailtushSync] signOut error:", err);
    }
  }

  function readJSON(k, fallback) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; } catch (_) { return fallback; }
  }

  function computeStats() {
    const ts = readJSON("sem5hub_v1_topicStatus", {});
    const bm = readJSON("sem5hub_v1_bookmarks", {});
    const notes = readJSON("sem5hub_v1_topicNotes", {});
    const res = readJSON("sem5hub_v1_results", []);
    const vals = Object.values(ts || {});
    const done = vals.filter((v) => v && (v.status === "Revised" || v.status === "Practiced")).length;
    const learning = vals.filter((v) => v && v.status === "Learning").length;
    const bmCount = Object.keys(bm || {}).filter((k) => bm[k]).length;
    const noteCount = Object.keys(notes || {}).filter((k) => notes[k]).length;
    const mockCount = Array.isArray(res) ? res.length : 0;
    const xp = done * 10 + learning * 3 + bmCount * 2 + noteCount * 5 + mockCount * 20;
    const totalTopics = (window.DATA && Array.isArray(window.DATA.topics) && window.DATA.topics.length) || 224;
    return { done, learning, bmCount, noteCount, mockCount, xp, totalTopics };
  }

  function closeAuthPop() {
    const pop = document.getElementById("phAuthPop");
    if (pop) pop.classList.remove("is-open");
    const avBtn = document.getElementById("phAuthAvBtn");
    if (avBtn) avBtn.setAttribute("aria-expanded", "false");
  }

  function openProfileModal(tab) {
    closeAuthPop();
    closeAuthModal();
    const mode = tab || "profile";
    const ov = document.createElement("div");
    ov.id = "phAuthModal";
    ov.className = "ph-am-overlay";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    const stats = computeStats();
    const prof = readJSON("sem5hub_v1_profile", {});
    const name = (currentUser && (currentUser.displayName || (currentUser.email || "").split("@")[0])) || "Student";
    const email = (currentUser && currentUser.email) || "";
    const photo = (currentUser && currentUser.photoURL) || "";
    const initial = escHtml(name.trim().charAt(0).toUpperCase() || "S");
    const avatar = photo ? `<img src="${escHtml(photo)}" alt="${escHtml(name)}" referrerpolicy="no-referrer">` : `<span>${initial}</span>`;

    let bodyHtml = "";
    if (mode === "bookmarks") {
      const bm = readJSON("sem5hub_v1_bookmarks", {});
      const topics = (window.DATA && window.DATA.topics) || [];
      const list = topics.filter((t) => bm[t.id]);
      bodyHtml = `
        <div class="ph-am-head"><h3>Saved Bookmarks (${list.length})</h3><p>পরীক্ষার আগে দ্রুত রিভিশনের জন্য সেভ করা টপিকগুলো।</p></div>
        <div class="ph-pm-list">
          ${list.length ? list.map((t) => {
            const c = window.DATA && window.DATA.courses && window.DATA.courses.find((x) => x.id === t.course);
            return `<button type="button" class="ph-pm-item" data-open-topic="${escHtml(t.id)}"><strong>${escHtml(t.shortTitle)}</strong><span>${escHtml(c ? c.code : t.course)} · ${escHtml(t.phase || "")}</span></button>`;
          }).join("") : `<div class="ph-pm-empty">এখনো কোনো টপিক বুকমার্ক করা হয়নি। যেকোনো Reading Note-এ ★ আইকনে ক্লিক করে বুকমার্ক করো।</div>`}
        </div>`;
    } else if (mode === "analytics") {
      const pct = Math.round((stats.done / stats.totalTopics) * 100);
      const courses = (window.DATA && window.DATA.courses) || [];
      const tsMap = readJSON("sem5hub_v1_topicStatus", {});
      const rows = courses.map((c) => {
        const ct = ((window.DATA && window.DATA.topics) || []).filter((t) => t.course === c.id);
        const cd = ct.filter((t) => tsMap[t.id] && (tsMap[t.id].status === "Revised" || tsMap[t.id].status === "Practiced")).length;
        const cp = ct.length ? Math.round((cd / ct.length) * 100) : 0;
        return `<div class="ph-pm-bar-row"><span class="ph-pm-code">${escHtml(c.code)}</span><span class="ph-pm-track"><i style="width:${cp}%"></i></span><span class="ph-pm-pct">${cd}/${ct.length}</span></div>`;
      }).join("");
      bodyHtml = `
        <div class="ph-am-head"><h3>Student Analytics</h3><p>CSE-66 · Semester 5 — তোমার মোট পড়াশোনার স্ট্যাটাস।</p></div>
        <div class="ph-pm-kpis">
          <div class="ph-pm-kpi"><strong>${stats.xp}</strong><span>Study XP</span></div>
          <div class="ph-pm-kpi"><strong>${stats.done}/${stats.totalTopics}</strong><span>Completed (${pct}%)</span></div>
          <div class="ph-pm-kpi"><strong>${stats.bmCount}</strong><span>Bookmarks</span></div>
        </div>
        <div class="ph-pm-bars">${rows}</div>`;
    } else {
      bodyHtml = `
        <div class="ph-pm-hero">
          <div class="ph-pm-av-lg">${avatar}</div>
          <div class="ph-pm-xp"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="#2563eb" d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path fill="#60a5fa" d="M12 2v10l9-5-9-5z"/><path fill="#93c5fd" d="M12 12 3 7v10l9 5V12z"/></svg><span>${stats.xp} XP</span></div>
          <h3>${escHtml(name)}</h3>
          <p>${escHtml(email)}</p>
        </div>
        <div class="ph-pm-kpis">
          <div class="ph-pm-kpi"><strong>${stats.done}/${stats.totalTopics}</strong><span>Topics Done</span></div>
          <div class="ph-pm-kpi"><strong>${stats.bmCount}</strong><span>Bookmarks</span></div>
          <div class="ph-pm-kpi"><strong>${stats.noteCount}</strong><span>Margin Notes</span></div>
        </div>
        <div class="ph-am-field">
          <label class="ph-am-lbl" for="phStudentIdIn">LU Student ID (Optional)</label>
          <div class="ph-pm-idrow">
            <input type="text" id="phStudentIdIn" value="${escHtml(prof.studentId || "")}" placeholder="e.g. 0182320012101001">
            <button type="button" id="phSaveIdBtn" class="ph-am-submit ph-pm-save">Save</button>
          </div>
        </div>
        <div class="ph-am-note">Cloud Status: <strong>${escHtml(lastSyncText)}</strong></div>`;
    }

    ov.innerHTML = `<div id="phAuthCard" class="ph-am-card"><button type="button" class="ph-am-close" aria-label="Close" id="phAmClose">×</button>${bodyHtml}</div>`;
    ov.onclick = (e) => { if (e.target === ov) closeAuthModal(); };
    document.body.appendChild(ov);

    const cl = document.getElementById("phAmClose");
    if (cl) cl.onclick = closeAuthModal;
    ov.querySelectorAll("[data-open-topic]").forEach((b) => {
      b.onclick = () => { closeAuthModal(); if (typeof window.openTopic === "function") window.openTopic(b.getAttribute("data-open-topic")); };
    });
    const saveIdBtn = document.getElementById("phSaveIdBtn");
    if (saveIdBtn) {
      saveIdBtn.onclick = () => {
        const sid = (document.getElementById("phStudentIdIn")?.value || "").trim();
        try { localStorage.setItem("sem5hub_v1_profile", JSON.stringify({ ...prof, studentId: sid })); } catch (_) {}
        schedulePush();
        renderAuthUI();
        notify("Student ID saved & syncing!");
        closeAuthModal();
      };
    }
  }

  function renderAuthUI() {
    const slot = document.getElementById("phAuthWrap");
    if (!slot) return;
    const isConfigured = !!cfg();

    if (!currentUser) {
      slot.innerHTML = `<div class="ph-auth-pair">
        <button type="button" id="phSignInBtn" class="ph-auth-btn" title="${isConfigured ? "Login to sync progress across devices" : "Optional Cloud Sync"}">Login</button>
        <button type="button" id="phSignUpBtn" class="ph-auth-btn ph-auth-btn-reg" title="${isConfigured ? "Create a free account" : "Optional Cloud Sync"}">Register</button>
      </div>`;
      const btnIn = document.getElementById("phSignInBtn");
      if (btnIn) btnIn.onclick = () => openAuthModal("login");
      const btnUp = document.getElementById("phSignUpBtn");
      if (btnUp) btnUp.onclick = () => openAuthModal("register");
      return;
    }

    const name = currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "Student");
    const photo = currentUser.photoURL || "";
    const initial = escHtml(name.trim().charAt(0).toUpperCase() || "S");
    const avatar = photo
      ? `<img src="${escHtml(photo)}" alt="${escHtml(name)}" referrerpolicy="no-referrer">`
      : `<span>${initial}</span>`;
    const stats = computeStats();
    const prof = readJSON("sem5hub_v1_profile", {});
    const sidText = prof.studentId ? `Student ID: ${prof.studentId}` : "CSE-66 · Semester 5";

    const gemIc = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#2563eb" d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path fill="#60a5fa" d="M12 2v10l9-5-9-5z"/><path fill="#93c5fd" d="M12 12 3 7v10l9 5V12z"/></svg>`;
    const bmIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`;
    const anIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 14v4"/><path d="M12 10v8"/><path d="M17 6v12"/></svg>`;
    const bkIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    const syIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><polyline points="3 21 3 16 8 16"/><polyline points="21 3 21 8 16 8"/></svg>`;
    const loIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;

    slot.innerHTML = `<div class="ph-auth-menu-wrap">
      <button type="button" id="phAuthAvBtn" class="ph-auth-av" aria-haspopup="true" aria-expanded="false" title="${escHtml(name)} (${escHtml(lastSyncText)})">${avatar}<i class="ph-auth-dot" aria-hidden="true"></i></button>
      <div id="phAuthPop" class="ph-auth-pop">
        <div class="ph-prof-head">
          <div class="ph-prof-av-lg">${avatar}</div>
          <div class="ph-prof-xp" title="Study XP from completed topics, notes & mocks">${gemIc}<span>${stats.xp}</span></div>
          <strong class="ph-prof-name">${escHtml(name)}</strong>
          <span class="ph-prof-sid">${escHtml(sidText)}</span>
          <button type="button" id="phViewProfBtn" class="ph-prof-cta">View Profile</button>
        </div>
        <div class="ph-prof-menu">
          <button type="button" id="phMenuBm" class="ph-prof-row">${bmIc}<span>Bookmark</span>${stats.bmCount ? `<em class="ph-prof-cnt">${stats.bmCount}</em>` : ""}</button>
          <button type="button" id="phMenuAn" class="ph-prof-row">${anIc}<span>Student Analytics</span></button>
          <button type="button" id="phMenuBook" class="ph-prof-row">${bkIc}<span>Reading Book</span></button>
          <button type="button" id="phSyncNowBtn" class="ph-prof-row">${syIc}<span>Cloud Sync</span><small class="ph-prof-sync">${escHtml(lastSyncText.replace(/^Synced\s*/i, ""))}</small></button>
          <button type="button" id="phSignOutBtn" class="ph-prof-row ph-prof-out">${loIc}<span>Logout</span></button>
        </div>
      </div>
    </div>`;

    const avBtn = document.getElementById("phAuthAvBtn");
    const pop = document.getElementById("phAuthPop");
    if (avBtn && pop) {
      avBtn.onclick = (e) => {
        e.stopPropagation();
        const open = pop.classList.toggle("is-open");
        avBtn.setAttribute("aria-expanded", String(open));
      };
    }
    const vpBtn = document.getElementById("phViewProfBtn");
    if (vpBtn) vpBtn.onclick = () => openProfileModal("profile");
    const bmBtn = document.getElementById("phMenuBm");
    if (bmBtn) bmBtn.onclick = () => openProfileModal("bookmarks");
    const anBtn = document.getElementById("phMenuAn");
    if (anBtn) anBtn.onclick = () => openProfileModal("analytics");
    const bkBtn = document.getElementById("phMenuBook");
    if (bkBtn) bkBtn.onclick = () => {
      closeAuthPop();
      const lastTid = readJSON("sem5hub_v1_lastTopic", "oop_1");
      if (typeof window.openTopic === "function") window.openTopic(typeof lastTid === "string" && lastTid ? lastTid : "oop_1");
    };
    const syncBtn = document.getElementById("phSyncNowBtn");
    if (syncBtn) syncBtn.onclick = () => pushNow(true);
    const outBtn = document.getElementById("phSignOutBtn");
    if (outBtn) outBtn.onclick = signOutUser;
  }

  document.addEventListener("click", (e) => {
    const pop = document.getElementById("phAuthPop");
    const wrap = document.getElementById("phAuthWrap");
    if (pop && pop.classList.contains("is-open") && wrap && !wrap.contains(e.target)) {
      closeAuthPop();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeAuthModal(); closeAuthPop(); }
  });

  async function init() {
    renderAuthUI();
    if (!cfg()) return;
    try {
      await ensureFirebase();
      firebaseMods.authMod.onAuthStateChanged(auth, (user) => {
        currentUser = user || null;
        renderAuthUI();
        if (user) syncOnLogin(user);
      });
    } catch (err) {
      console.error("[FailtushSync] init error:", err);
    }
  }

  window.FailtushSync = { schedulePush, pushNow, renderAuthPage, signIn: () => openAuthModal("login"), signUp: () => openAuthModal("register"), signOut: signOutUser };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
