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
    "sem5_hw_cp_v1",
    "sem5_hw_custom_v1",
    "sem5hub_v1_classRoutine",
    "sem5hub_v1_routineRev",
    "sem5hub_v1_topicNotes",
    "sem5hub_v1_bookmarks",
    "sem5hub_v1_marks",
    "sem5hub_v1_flashcards",
    "sem5hub_v1_profile",
    "sem5hub_v1_examDate"
  ];
  const MERGE_OBJECT_KEYS = new Set([
    "sem5hub_v1_topicStatus",
    "sem5hub_v1_bookmarks",
    "sem5hub_v1_topicNotes",
    "sem5hub_v1_marks",
    "sem5hub_v1_flashcards",
    "sem5hub_v1_assessChecks",
    "sem5_hw_cp_v1"
  ]);
  const LOCAL_TS_KEY = "sem5hub_v1_updatedAt";
  const SDK_VER = "10.14.1";

  let auth = null;
  let db = null;
  let currentUser = null;
  let authReady = false;
  let userHasAccess = false;
  let pushTimer = null;
  let liveUnsub = null;
  let liveUid = null;
  let isApplyingRemote = false;
  let lastPushedTs = 0;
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

  function mergeTopicStatus(lv, cv, cloudNewer) {
    const out = cloudNewer ? { ...lv, ...cv } : { ...cv, ...lv };
    const keys = new Set([...Object.keys(lv), ...Object.keys(cv)]);
    for (const key of keys) {
      const a = lv[key];
      const b = cv[key];
      if (!a || !b || typeof a !== "object" || typeof b !== "object") continue;
      const aTs = Number(a.updatedAt || a.ts || 0);
      const bTs = Number(b.updatedAt || b.ts || 0);
      if (aTs || bTs) out[key] = bTs >= aTs ? b : a;
    }
    return out;
  }

  const LATEST_ROUTINE_REV = "spring2027-updated-v3";

  function mergePayloads(localP, cloudP) {
    const merged = {};
    const lData = (localP && localP.data) || {};
    const cData = (cloudP && cloudP.data) || {};
    const lTs = Number(localP?.updatedAt || 0);
    const cTs = Number(cloudP?.updatedAt || 0);
    const cloudNewer = cTs >= lTs;
    const cloudRoutineStale = cData["sem5hub_v1_routineRev"] !== LATEST_ROUTINE_REV;

    for (const k of SYNC_KEYS) {
      const lv = lData[k];
      const cv = cData[k];
      if (k === "sem5hub_v1_routineRev") {
        merged[k] = LATEST_ROUTINE_REV;
        continue;
      }
      if (k === "sem5hub_v1_classRoutine" && cloudRoutineStale) {
        const sec = ((cData["sem5hub_v1_profile"] && cData["sem5hub_v1_profile"].section) || (lData["sem5hub_v1_profile"] && lData["sem5hub_v1_profile"].section) || "H").toUpperCase();
        const fresh = window.BATCH66_SECTIONS && window.BATCH66_SECTIONS[sec] ? window.BATCH66_SECTIONS[sec].routine : lv;
        if (fresh !== undefined) merged[k] = JSON.parse(JSON.stringify(fresh));
        continue;
      }
      if (lv === undefined && cv === undefined) continue;
      if (lv === undefined) { merged[k] = cv; continue; }
      if (cv === undefined) { merged[k] = lv; continue; }

      if (k === "sem5hub_v1_topicStatus" && lv && cv && typeof lv === "object" && typeof cv === "object" && !Array.isArray(lv) && !Array.isArray(cv)) {
        merged[k] = mergeTopicStatus(lv, cv, cloudNewer);
      } else if (MERGE_OBJECT_KEYS.has(k) && lv && cv && typeof lv === "object" && typeof cv === "object" && !Array.isArray(lv) && !Array.isArray(cv)) {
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

  function rerenderPreservingScroll() {
    if (typeof window.render === "function") {
      const _prevY = window.scrollY;
      window.render();
      if (_prevY > 0) {
        try { window.scrollTo({ top: _prevY, left: 0, behavior: "instant" }); } catch (_) { window.scrollTo(0, _prevY); }
      }
    }
    if (window.FailtushReminders && typeof window.FailtushReminders.refreshBadge === "function") {
      try { window.FailtushReminders.refreshBadge(); } catch (_) {}
    }
  }

  function detachLiveSync() {
    if (typeof liveUnsub === "function") {
      try { liveUnsub(); } catch (_) {}
    }
    liveUnsub = null;
    liveUid = null;
  }

  function attachLiveSync(user) {
    if (!user || !user.uid || !db || !firebaseMods || !firebaseMods.fsMod || typeof firebaseMods.fsMod.onSnapshot !== "function" || !navigator.onLine) return;
    if (liveUnsub && liveUid === user.uid) return;
    detachLiveSync();
    liveUid = user.uid;
    try {
      liveUnsub = firebaseMods.fsMod.onSnapshot(userDocRef(user.uid), (snap) => {
        if (snap.metadata && snap.metadata.hasPendingWrites) return;
        if (!snap.exists()) return;
        const cloudP = snap.data() || {};
        const cloudTs = Number(cloudP.updatedAt || 0);
        if (cloudTs && cloudTs === lastPushedTs) return;
        const localP = readLocalPayload();
        const merged = mergePayloads(localP, cloudP);
        const localChanged = JSON.stringify(merged) !== JSON.stringify(localP.data || {});
        if (localChanged) {
          isApplyingRemote = true;
          try {
            writeLocalData(merged, Math.max(cloudTs, Number(localP.updatedAt || 0), Date.now()));
          } finally {
            isApplyingRemote = false;
          }
          rerenderPreservingScroll();
        } else if (cloudTs > Number(localP.updatedAt || 0)) {
          try { localStorage.setItem(LOCAL_TS_KEY, String(cloudTs)); } catch (_) {}
        }
        lastSyncText = "Live · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        renderAuthUI();
      }, (err) => {
        console.warn("[FailtushSync] live listener error:", err && err.message ? err.message : err);
        lastSyncText = navigator.onLine ? "Sync paused (rules)" : "Offline mode";
        renderAuthUI();
      });
    } catch (err) {
      console.warn("[FailtushSync] attachLiveSync failed:", err && err.message ? err.message : err);
    }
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
        const localChanged = JSON.stringify(merged) !== JSON.stringify(localP.data || {});
        const cloudChanged = JSON.stringify(merged) !== JSON.stringify((cloudP && cloudP.data) || {});
        if (localChanged) {
          isApplyingRemote = true;
          try { writeLocalData(merged, Math.max(now, Number(cloudP?.updatedAt || 0))); } finally { isApplyingRemote = false; }
        }
        if (cloudChanged) {
          lastPushedTs = now;
          await firebaseMods.fsMod.setDoc(ref, { updatedAt: now, data: merged }, { merge: true });
        }
        if (localChanged) rerenderPreservingScroll();
      } else {
        lastPushedTs = now;
        await firebaseMods.fsMod.setDoc(ref, { updatedAt: now, data: localP.data });
      }
      lastSyncText = "Live · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      renderAuthUI();
      attachLiveSync(user);
      upsertAdminProfile(user, "Signed In", "Cloud sync completed", true);
      trackActivity("Sign In", "Synced progress on login", true);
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
      lastPushedTs = now;
      try { localStorage.setItem(LOCAL_TS_KEY, String(now)); } catch (_) {}
      const payload = readLocalPayload();
      await firebaseMods.fsMod.setDoc(userDocRef(currentUser.uid), {
        updatedAt: now,
        data: payload.data
      }, { merge: true });
      lastSyncText = (liveUnsub ? "Live · " : "Synced ") + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      renderAuthUI();
      upsertAdminProfile(currentUser, "Progress Synced", showToast ? "Manual sync" : "Auto sync", false);
      if (showToast) notify("Cloud progress synced!");
    } catch (err) {
      console.error("[FailtushSync] pushNow error:", err);
      lastSyncText = "Sync failed — will retry";
      renderAuthUI();
      if (showToast) notify("Sync failed. Check internet or Firestore rules.");
    }
  }

  function schedulePush() {
    if (isApplyingRemote) return;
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
          </div>
          <div class="ph-am-field">
            <label class="ph-am-lbl" for="phAmSection">Batch 66 Section (Auto-loads your routine)</label>
            <select id="phAmSection" class="ph-am-sel">
              ${["A","B","C","D","E","F","G","H"].map((s) => `<option value="${s}" ${s === "H" ? "selected" : ""}>Section ${s}</option>`).join("")}
            </select>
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

  const AUTH_ILLUS_HTML = `<img class="ph-ap-svg" src="assets/auth-illustration.svg?v=147" alt="Failtush5 Study Hub Cloud Sync" width="520" height="440">`;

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
    const eyeIc = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`;
    const eyeOffIc = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a21.8 21.8 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a21.8 21.8 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

    if (currentUser) {
      const uName = currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "Student");
      container.innerHTML = `<section class="ph-ap-shell"><div class="ph-ap-grid">
        <div class="ph-ap-visual">${AUTH_ILLUS_HTML}</div>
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
      <div class="ph-ap-visual">${AUTH_ILLUS_HTML}</div>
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
        <div class="ph-ap-foot">
          ${isReset
            ? `<button type="button" class="ph-ap-switch" id="phBackIn">← Back to Login</button>`
            : (isUp
                ? `<span>Already have an account?</span> <button type="button" class="ph-ap-switch" id="phSwitchIn">Login now</button>`
                : `<span>Don't have an account?</span> <button type="button" class="ph-ap-switch" id="phSwitchUp">Register now</button>`)}
        </div>
        ${!isReset ? `
          <div class="ph-ap-or"><span>or</span></div>
          <button type="button" class="ph-ap-google" id="phGoogleBtn">${gSvg}<span>Continue with Google</span></button>
        ` : ""}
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
        const secVal = (document.getElementById("phAmSection")?.value || "H").toUpperCase();
        const cred = await firebaseMods.authMod.createUserWithEmailAndPassword(auth, email, pass);
        if (cred && cred.user && name) {
          try { await firebaseMods.authMod.updateProfile(cred.user, { displayName: name }); } catch (_) {}
          currentUser = cred.user;
          renderAuthUI();
        }
        if (window.FailtushReminders) {
          window.FailtushReminders.setUserSection(secVal, true);
          window.FailtushReminders.renderBellUI();
        } else {
          try {
            const p = JSON.parse(localStorage.getItem("sem5hub_v1_profile") || "{}");
            p.section = secVal;
            localStorage.setItem("sem5hub_v1_profile", JSON.stringify(p));
          } catch (_) {}
        }
        schedulePush();
        closeAuthModal();
        if (location.hash.startsWith("#auth") && typeof window.navigate === "function") window.navigate("classroutine");
        notify(`Account created! Section ${secVal} routine auto-loaded.`);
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

  const OFFLINE_AUTH_KEY = "sem5hub_v1_offline_auth";
  function saveOfflineAuth(user, accessOk) {
    if (!user || !user.uid || !user.email) return;
    try {
      localStorage.setItem(OFFLINE_AUTH_KEY, JSON.stringify({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || "",
        photoURL: user.photoURL || "",
        hasAccess: !!accessOk,
        savedAt: Date.now()
      }));
    } catch (_) {}
  }
  function clearOfflineAuth() {
    try { localStorage.removeItem(OFFLINE_AUTH_KEY); } catch (_) {}
  }
  function hydrateOfflineAuth() {
    try {
      const raw = localStorage.getItem(OFFLINE_AUTH_KEY);
      if (!raw) return false;
      const s = JSON.parse(raw);
      if (!s || !s.uid || !s.email) return false;
      currentUser = {
        uid: s.uid,
        email: s.email,
        displayName: s.displayName || "",
        photoURL: s.photoURL || "",
        _offline: true
      };
      const em = normEmail(s.email);
      const accLocal = localStorage.getItem("sem5hub_v1_acc_" + em);
      userHasAccess = !!(s.hasAccess || accLocal === "1" || isAdminUser(currentUser));
      authReady = true;
      lastSyncText = navigator.onLine ? "Connecting…" : "Offline mode";
      return true;
    } catch (_) { return false; }
  }

  async function signOutUser() {
    const em = currentUser && currentUser.email ? normEmail(currentUser.email) : "";
    clearOfflineAuth();
    if (em) {
      try { localStorage.removeItem("sem5hub_v1_acc_" + em); sessionStorage.removeItem("sem5hub_v1_acc_" + em); } catch (_) {}
    }
    userHasAccess = false;
    try {
      if (auth && firebaseMods && navigator.onLine) {
        await firebaseMods.authMod.signOut(auth);
      }
    } catch (err) {
      console.error("[FailtushSync] signOut error:", err);
    }
    currentUser = null;
    lastSyncText = "Signed out";
    renderAuthUI();
    notify("Signed out (local progress kept safely on this device).");
    if (typeof window.render === "function") window.render();
  }

  function readJSON(k, fallback) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? fallback; } catch (_) { return fallback; }
  }

  function computeHwPending() {
    const D = (typeof DATA !== "undefined" ? DATA : window.DATA) || null;
    const cpMap = readJSON("sem5_hw_cp_v1", {});
    const customHw = readJSON("sem5_hw_custom_v1", []);
    let pending = 0;
    if (!currentUser && D && Array.isArray(D.courses) && D.assessSuggest) {
      for (const c of D.courses) {
        const list = D.assessSuggest[c.id] || [];
        for (let i = 0; i < list.length; i++) {
          if (!cpMap[c.id + "_" + i]) pending++;
        }
      }
    }
    if (Array.isArray(customHw)) {
      for (const item of customHw) {
        if (item && !item.done) pending++;
      }
    }
    return pending;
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
    const D = (typeof DATA !== "undefined" ? DATA : window.DATA) || null;
    const totalTopics = (D && Array.isArray(D.topics) && D.topics.length) || 224;
    const hwPending = computeHwPending();
    return { done, learning, bmCount, noteCount, mockCount, xp, totalTopics, hwPending };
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
    } else if (mode === "settings") {
      const curSec = (prof.section || (window.FailtushReminders ? window.FailtushReminders.getUserSection() : "H")).toUpperCase();
      const examDate = localStorage.getItem("sem5hub_v1_examDate") || "";
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const perm = window.FailtushPush ? window.FailtushPush.getPermission() : ("Notification" in window ? Notification.permission : "unsupported");
      const iosNeed = window.FailtushPush && window.FailtushPush.isIOSNeedsInstall ? window.FailtushPush.isIOSNeedsInstall() : false;
      const permLabel = iosNeed ? "Add to Home Screen (iOS)" : (perm === "granted" ? "Active" : (perm === "denied" ? "Blocked in browser" : (perm === "unsupported" ? "Not supported" : "Off")));
      bodyHtml = `
        <div class="ph-am-head"><h3>Settings</h3><p>Section, Exam Target, Theme, Notifications ও Cloud Backup এক জায়গায়।</p></div>
        <div class="ph-set-wrap">
          <div class="ph-set-sec">
            <div class="ph-set-title">Academic Profile</div>
            <div class="ph-am-field">
              <label class="ph-am-lbl" for="phSetSecSel">Batch 66 Section (Auto-loads Routine)</label>
              <select id="phSetSecSel" class="ph-am-sel">
                ${["A","B","C","D","E","F","G","H"].map((s) => `<option value="${s}" ${curSec === s ? "selected" : ""}>Section ${s}</option>`).join("")}
              </select>
            </div>
            <div class="ph-am-field">
              <label class="ph-am-lbl" for="phSetSidIn">LU Student ID</label>
              <input type="text" id="phSetSidIn" class="ph-set-in" value="${escHtml(prof.studentId || "")}" placeholder="e.g. 0182320012101001">
            </div>
            <div class="ph-am-field">
              <label class="ph-am-lbl" for="phSetExamIn">Target Exam Date (Countdown &amp; Daily Goal)</label>
              <input type="date" id="phSetExamIn" class="ph-set-in" value="${escHtml(examDate)}">
            </div>
            <button type="button" id="phSetSaveBtn" class="ph-am-submit ph-set-save">Save Changes</button>
          </div>

          <div class="ph-set-sec">
            <div class="ph-set-title">Appearance</div>
            <div class="ph-set-row">
              <div><strong>Theme Mode</strong><span>${isDark ? "Dark mode active" : "Light mode active"}</span></div>
              <button type="button" id="phSetThemeBtn" class="ph-set-btn">${isDark ? "Switch to Light" : "Switch to Dark"}</button>
            </div>
          </div>

          <div class="ph-set-sec">
            <div class="ph-set-title">Notifications &amp; Reminders</div>
            <div class="ph-set-row">
              <div><strong>Class &amp; HW Alerts</strong><span id="phSetPermTxt">${escHtml(permLabel)}</span></div>
              <div class="ph-set-btns">
                <button type="button" id="phSetNotifBtn" class="ph-set-btn">${perm === "granted" ? "Test Alert" : "Enable Alerts"}</button>
              </div>
            </div>
          </div>

          <div class="ph-set-sec">
            <div class="ph-set-title">Cloud Sync &amp; Data</div>
            <div class="ph-set-row">
              <div><strong>Sync Status</strong><span>${escHtml(lastSyncText)}</span></div>
              <button type="button" id="phSetSyncBtn" class="ph-set-btn">Sync Now</button>
            </div>
            <div class="ph-set-grid">
              <button type="button" id="phSetExportBtn" class="ph-set-btn">Export Backup (JSON)</button>
              <button type="button" id="phSetRefreshBtn" class="ph-set-btn">Refresh App Cache</button>
            </div>
          </div>
        </div>`;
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
          <label class="ph-am-lbl" for="phSectionSel">Batch 66 Section (Auto-loads Routine)</label>
          <select id="phSectionSel" class="ph-am-sel">
            ${["A","B","C","D","E","F","G","H"].map((s) => `<option value="${s}" ${(prof.section || (window.FailtushReminders ? window.FailtushReminders.getUserSection() : "H")) === s ? "selected" : ""}>Section ${s}</option>`).join("")}
          </select>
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
        const sec = (document.getElementById("phSectionSel")?.value || prof.section || "H").toUpperCase();
        const prevSec = (prof.section || (window.FailtushReminders ? window.FailtushReminders.getUserSection() : "H")).toUpperCase();
        try { localStorage.setItem("sem5hub_v1_profile", JSON.stringify({ ...prof, studentId: sid, section: sec })); } catch (_) {}
        if (window.FailtushReminders && sec !== prevSec) {
          window.FailtushReminders.setUserSection(sec, true);
        }
        schedulePush();
        renderAuthUI();
        if (window.FailtushReminders) window.FailtushReminders.renderBellUI();
        if (typeof window.render === "function") window.render();
        notify(`Profile saved! Section ${sec} routine active.`);
        closeAuthModal();
      };
    }

    const setSaveBtn = document.getElementById("phSetSaveBtn");
    if (setSaveBtn) {
      setSaveBtn.onclick = () => {
        const sid = (document.getElementById("phSetSidIn")?.value || "").trim();
        const sec = (document.getElementById("phSetSecSel")?.value || prof.section || "H").toUpperCase();
        const exam = (document.getElementById("phSetExamIn")?.value || "").trim();
        const prevSec = (prof.section || (window.FailtushReminders ? window.FailtushReminders.getUserSection() : "H")).toUpperCase();
        try { localStorage.setItem("sem5hub_v1_profile", JSON.stringify({ ...prof, studentId: sid, section: sec })); } catch (_) {}
        try {
          if (exam) localStorage.setItem("sem5hub_v1_examDate", exam);
          else localStorage.removeItem("sem5hub_v1_examDate");
        } catch (_) {}
        if (window.FailtushReminders && sec !== prevSec) {
          window.FailtushReminders.setUserSection(sec, true);
        }
        schedulePush();
        renderAuthUI();
        if (window.FailtushReminders) window.FailtushReminders.renderBellUI();
        if (window.FailtushSmart && typeof window.FailtushSmart.refresh === "function") window.FailtushSmart.refresh();
        if (typeof window.render === "function") window.render();
        notify(`Settings saved! Section ${sec} active.`);
        closeAuthModal();
      };
    }
    const setThemeBtn = document.getElementById("phSetThemeBtn");
    if (setThemeBtn) {
      setThemeBtn.onclick = () => {
        if (typeof window.toggleFailtushTheme === "function") window.toggleFailtushTheme();
        else {
          const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
          document.documentElement.setAttribute("data-theme", next);
          try { localStorage.setItem("sem5hub_v1_theme", next); } catch (_) {}
        }
        openProfileModal("settings");
      };
    }
    const setNotifBtn = document.getElementById("phSetNotifBtn");
    if (setNotifBtn) {
      setNotifBtn.onclick = async () => {
        if (!window.FailtushPush) {
          notify("Notification helper load hoyni — page refresh dao.");
          return;
        }
        const curPerm = window.FailtushPush.getPermission();
        if (curPerm === "granted") {
          try { localStorage.setItem("sem5hub_v1_reminders_pref", JSON.stringify({ enabled: true })); } catch (_) {}
          if (window.FailtushReminders && typeof window.FailtushReminders.refreshBadge === "function") window.FailtushReminders.refreshBadge();
          await window.FailtushPush.sendTestLocal("Failtush", `Section ${prof.section || "H"} — reminders working!`, "./#classroutine");
          notify("Test notification pathano hoyeche!");
        } else {
          const res = await window.FailtushPush.subscribe();
          if (res && res.ok) {
            try { localStorage.setItem("sem5hub_v1_reminders_pref", JSON.stringify({ enabled: true })); } catch (_) {}
            if (window.FailtushReminders && typeof window.FailtushReminders.checkAndFireNotifications === "function") window.FailtushReminders.checkAndFireNotifications();
            await window.FailtushPush.sendTestLocal("Failtush Alerts Enabled", "Class & homework reminders active!", "./#classroutine");
            notify("Notifications enabled!");
          } else if (res && res.reason === "denied") {
            notify("Browser settings theke Notification allow koro.");
          }
          openProfileModal("settings");
        }
      };
    }
    const setSyncBtn = document.getElementById("phSetSyncBtn");
    if (setSyncBtn) {
      setSyncBtn.onclick = async () => {
        await pushNow(true);
        openProfileModal("settings");
      };
    }
    const setExportBtn = document.getElementById("phSetExportBtn");
    if (setExportBtn) {
      setExportBtn.onclick = () => {
        try {
          const dump = {};
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && (k.startsWith("sem5hub_") || k.startsWith("sem5_"))) {
              dump[k] = localStorage.getItem(k);
            }
          }
          const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), data: dump }, null, 2)], { type: "application/json" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = `failtush-backup-${new Date().toISOString().slice(0, 10)}.json`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 1500);
          notify("Backup JSON downloaded!");
        } catch (_) {
          notify("Backup download failed.");
        }
      };
    }
    const setRefreshBtn = document.getElementById("phSetRefreshBtn");
    if (setRefreshBtn) {
      setRefreshBtn.onclick = async () => {
        notify("Clearing cache & reloading latest version…");
        try {
          if ("serviceWorker" in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            await Promise.all(regs.map((r) => r.unregister()));
          }
          if ("caches" in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
          }
        } catch (_) {}
        location.reload();
      };
    }
  }

  function closeMobileNavMenu() {
    const sb = document.getElementById("sideNav");
    const mt = document.getElementById("mobNavToggle");
    if (sb) sb.classList.remove("mob-open");
    if (mt) mt.setAttribute("aria-expanded", "false");
  }

  function renderMobMenuTop(avatarHtml, name) {
    const mobTop = document.getElementById("mobMenuTop");
    if (!mobTop) return;
    const sec = (window.FailtushRoutine && window.FailtushRoutine.getUserSection) ? window.FailtushRoutine.getUserSection() : "A";
    const pillText = sec ? `CSE-66 · Sec ${escHtml(sec)}` : "CSE-66 · S5";
    if (!currentUser) {
      mobTop.innerHTML = `
        <div class="ph-mob-guest-acts">
          <button type="button" id="mobSignInBtn" class="ph-auth-btn">Login</button>
          <button type="button" id="mobSignUpBtn" class="ph-auth-btn ph-auth-btn-reg">Register</button>
        </div>
        <button type="button" id="mobMenuSecPill" class="ph-mob-sec-pill">${pillText}</button>`;
      const mIn = document.getElementById("mobSignInBtn");
      if (mIn) mIn.onclick = () => { closeMobileNavMenu(); openAuthModal("login"); };
      const mUp = document.getElementById("mobSignUpBtn");
      if (mUp) mUp.onclick = () => { closeMobileNavMenu(); openAuthModal("register"); };
    } else {
      mobTop.innerHTML = `
        <button type="button" id="mobMenuAvBtn" class="ph-mob-av" aria-haspopup="true" aria-expanded="false" title="${escHtml(name)}">${avatarHtml}</button>
        <button type="button" id="mobMenuSecPill" class="ph-mob-sec-pill">${pillText}</button>`;
      const mAv = document.getElementById("mobMenuAvBtn");
      if (mAv) {
        mAv.onclick = (e) => {
          e.stopPropagation();
          const pop = document.getElementById("phAuthPop");
          if (!pop) return;
          const willOpen = !pop.classList.contains("is-open");
          if (willOpen && typeof window.closeAllHeaderPops === "function") window.closeAllHeaderPops("auth");
          const open = pop.classList.toggle("is-open");
          mAv.setAttribute("aria-expanded", String(open));
        };
      }
    }
    const pill = document.getElementById("mobMenuSecPill");
    if (pill) pill.onclick = () => { closeMobileNavMenu(); closeAuthPop(); if (typeof window.navigate === "function") window.navigate("classroutine"); };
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
      renderMobMenuTop("", "");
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

    const bmIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>`;
    const anIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 14v4"/><path d="M12 10v8"/><path d="M17 6v12"/></svg>`;
    const bkIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`;
    const hwIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`;
    const stIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg>`;
    const adIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    const loIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;
    const adminFlag = isAdminUser(currentUser);
    const isDarkNow = document.documentElement.getAttribute("data-theme") === "dark";
    const thIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>`;
    const rfIc = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>`;

    slot.innerHTML = `<div class="ph-auth-menu-wrap">
      ${adminFlag ? `<button type="button" id="phNavAdminBtn" class="ph-nav-admin-btn" title="Open Admin Panel">${adIc}<span>Admin</span></button>` : ""}
      <button type="button" id="phAuthAvBtn" class="ph-auth-av" aria-haspopup="true" aria-expanded="false" title="${escHtml(name)} (${escHtml(lastSyncText)})">${avatar}<i class="ph-auth-dot" aria-hidden="true"></i></button>
      <div id="phAuthPop" class="ph-auth-pop">
        <div class="ph-prof-head ph-prof-head-side">
          <div class="ph-prof-top-row">
            <div class="ph-prof-av-lg">${avatar}</div>
            <div class="ph-prof-meta">
              <strong class="ph-prof-name">${escHtml(name)}</strong>
              <span class="ph-prof-sid">${escHtml(sidText)}</span>
            </div>
          </div>
          <button type="button" id="phViewProfBtn" class="ph-prof-cta">View Profile</button>
        </div>
        <div class="ph-prof-menu">
          ${adminFlag ? `<button type="button" id="phMenuAdmin" class="ph-prof-row ph-prof-admin">${adIc}<span>Admin Panel</span><em class="ph-prof-cnt">ADMIN</em></button>` : ""}
          <button type="button" id="phMenuTheme" class="ph-prof-row">${thIc}<span id="phMenuThemeLbl">${isDarkNow ? "Light Mode" : "Dark Mode"}</span></button>
          <button type="button" id="phMenuRefresh" class="ph-prof-row pwa-only">${rfIc}<span>Refresh App</span></button>
          <button type="button" id="phMenuBm" class="ph-prof-row">${bmIc}<span>Bookmark</span>${stats.bmCount ? `<em class="ph-prof-cnt">${stats.bmCount}</em>` : ""}</button>
          <button type="button" id="phMenuAn" class="ph-prof-row">${anIc}<span>Student Analytics</span></button>
          <button type="button" id="phMenuBook" class="ph-prof-row">${bkIc}<span>Reading Book</span></button>
          <button type="button" id="phMenuHw" class="ph-prof-row">${hwIc}<span>Class Homework</span>${stats.hwPending ? `<em class="ph-prof-cnt">${stats.hwPending}</em>` : ""}</button>
          <button type="button" id="phMenuSettings" class="ph-prof-row">${stIc}<span>Settings</span></button>
          <button type="button" id="phSignOutBtn" class="ph-prof-row ph-prof-out">${loIc}<span>Logout</span></button>
        </div>
      </div>
    </div>`;

    const navAdmBtn = document.getElementById("phNavAdminBtn");
    if (navAdmBtn) navAdmBtn.onclick = () => {
      closeAuthPop(); closeMobileNavMenu();
      if (typeof window.navigate === "function") window.navigate("admin");
      else location.hash = "#admin";
    };
    const avBtn = document.getElementById("phAuthAvBtn");
    const pop = document.getElementById("phAuthPop");
    if (avBtn && pop) {
      avBtn.onclick = (e) => {
        e.stopPropagation();
        const willOpen = !pop.classList.contains("is-open");
        if (willOpen && typeof window.closeAllHeaderPops === "function") window.closeAllHeaderPops("auth");
        const open = pop.classList.toggle("is-open");
        avBtn.setAttribute("aria-expanded", String(open));
      };
    }
    const vpBtn = document.getElementById("phViewProfBtn");
    if (vpBtn) vpBtn.onclick = () => { closeMobileNavMenu(); openProfileModal("profile"); };
    const admBtn = document.getElementById("phMenuAdmin");
    if (admBtn) admBtn.onclick = () => {
      closeAuthPop(); closeMobileNavMenu();
      if (typeof window.navigate === "function") window.navigate("admin");
      else location.hash = "#admin";
    };
    const thBtn = document.getElementById("phMenuTheme");
    if (thBtn) thBtn.onclick = () => {
      if (typeof window.toggleFailtushTheme === "function") window.toggleFailtushTheme();
      else {
        const nxt = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", nxt);
        try { localStorage.setItem("sem5hub_v1_theme", nxt); } catch (_) {}
      }
      const lbl = document.getElementById("phMenuThemeLbl");
      if (lbl) lbl.textContent = document.documentElement.getAttribute("data-theme") === "dark" ? "Light Mode" : "Dark Mode";
    };
    const rfBtn = document.getElementById("phMenuRefresh");
    if (rfBtn) rfBtn.onclick = () => {
      closeAuthPop(); closeMobileNavMenu();
      if (typeof window.refreshFailtushApp === "function") window.refreshFailtushApp();
      else location.reload();
    };
    const bmBtn = document.getElementById("phMenuBm");
    if (bmBtn) bmBtn.onclick = () => {
      closeAuthPop(); closeMobileNavMenu();
      if (typeof window.navigate === "function") window.navigate("bookmarks");
      else location.hash = "#bookmarks";
    };
    const anBtn = document.getElementById("phMenuAn");
    if (anBtn) anBtn.onclick = () => {
      closeAuthPop(); closeMobileNavMenu();
      if (typeof window.navigate === "function") window.navigate("analytics");
      else location.hash = "#analytics";
    };
    const bkBtn = document.getElementById("phMenuBook");
    if (bkBtn) bkBtn.onclick = () => {
      closeAuthPop(); closeMobileNavMenu();
      const lastTid = readJSON("sem5hub_v1_lastTopic", "oop_1");
      if (typeof window.openTopic === "function") window.openTopic(typeof lastTid === "string" && lastTid ? lastTid : "oop_1");
    };
    const hwBtn = document.getElementById("phMenuHw");
    if (hwBtn) hwBtn.onclick = () => {
      closeAuthPop(); closeMobileNavMenu();
      if (typeof window.navigate === "function") window.navigate("homework");
      else location.hash = "#homework";
    };
    const setBtn = document.getElementById("phMenuSettings");
    if (setBtn) setBtn.onclick = () => { closeMobileNavMenu(); openProfileModal("settings"); };
    const outBtn = document.getElementById("phSignOutBtn");
    if (outBtn) outBtn.onclick = () => { closeMobileNavMenu(); signOutUser(); };
    renderMobMenuTop(avatar, name);
  }

  /* ===== v150: Admin Telemetry & Live Admin Panel (#admin) ===== */
  let lastTrackKey = "";
  let lastTrackAt = 0;

  function normEmail(e) {
    return String(e || "").trim().toLowerCase();
  }

  function isAdminUser(user) {
    if (!user || !user.email) return false;
    const list = (window.FAILTUSH_ADMIN_EMAILS || []).map((e) => normEmail(e));
    return list.includes(normEmail(user.email));
  }

  function hasFullAccess() {
    return isAdminUser(currentUser) || !!userHasAccess;
  }

  async function checkUserAccess(user) {
    if (!user || !user.email) { userHasAccess = false; return false; }
    if (isAdminUser(user)) { userHasAccess = true; return true; }
    const em = normEmail(user.email);
    const cacheKey = "sem5hub_v1_acc_" + em;
    try {
      if (localStorage.getItem(cacheKey) === "1" || sessionStorage.getItem(cacheKey) === "1") userHasAccess = true;
    } catch (_) {}
    try {
      if (!db || !firebaseMods || !navigator.onLine) return userHasAccess;
      const snap = await firebaseMods.fsMod.getDoc(firebaseMods.fsMod.doc(db, "allowed_users", em));
      const ok = snap.exists() && snap.data().active !== false;
      userHasAccess = ok;
      try {
        sessionStorage.setItem(cacheKey, ok ? "1" : "0");
        localStorage.setItem(cacheKey, ok ? "1" : "0");
      } catch (_) {}
      return ok;
    } catch (_) {
      return userHasAccess;
    }
  }

  function fmtRelTime(ms) {
    if (!ms) return "—";
    const diff = Math.max(0, Date.now() - Number(ms));
    if (diff < 60000) return "Just now";
    if (diff < 3600000) return Math.floor(diff / 60000) + "m ago";
    if (diff < 86400000) return Math.floor(diff / 3600000) + "h ago";
    return new Date(Number(ms)).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  async function upsertAdminProfile(user, actionLabel, detailText, isNewLogin) {
    if (!user || !db || !firebaseMods) return;
    try {
      const stats = computeStats();
      const prof = readJSON("sem5hub_v1_profile", {});
      const lastTid = readJSON("sem5hub_v1_lastTopic", "");
      const prov = (user.providerData && user.providerData[0] && user.providerData[0].providerId) || "password";
      const ref = firebaseMods.fsMod.doc(db, "admin_users", user.uid);
      const now = Date.now();
      const payload = {
        uid: user.uid,
        name: user.displayName || (user.email ? user.email.split("@")[0] : "Student"),
        email: user.email || "",
        photoURL: user.photoURL || "",
        studentId: prof.studentId || "",
        section: String(prof.section || "").trim().toUpperCase(),
        provider: prov.includes("google") ? "Google" : "Email",
        lastSeenAt: now,
        lastAction: actionLabel + (detailText ? " · " + detailText : ""),
        doneTopics: stats.done,
        totalTopics: stats.totalTopics,
        xp: stats.xp,
        bookmarksCount: stats.bmCount,
        notesCount: stats.noteCount,
        mocksCount: stats.mockCount,
        lastTopic: typeof lastTid === "string" ? lastTid : ""
      };
      if (isNewLogin) {
        payload.loginCount = firebaseMods.fsMod.increment(1);
        payload.lastLoginAt = now;
      }
      await firebaseMods.fsMod.setDoc(ref, payload, { merge: true });
    } catch (_) { /* silent until Firestore admin rules are published */ }
  }

  async function trackActivity(action, detail, force) {
    if (!currentUser || !db || !firebaseMods) return;
    const key = action + "|" + (detail || "");
    const now = Date.now();
    if (!force && key === lastTrackKey && now - lastTrackAt < 8000) return;
    lastTrackKey = key;
    lastTrackAt = now;
    try {
      const prof = readJSON("sem5hub_v1_profile", {});
      const colRef = firebaseMods.fsMod.collection(db, "admin_logs");
      await firebaseMods.fsMod.addDoc(colRef, {
        uid: currentUser.uid,
        name: currentUser.displayName || (currentUser.email ? currentUser.email.split("@")[0] : "Student"),
        email: currentUser.email || "",
        section: String(prof.section || "").trim().toUpperCase(),
        action: String(action || "Activity"),
        detail: String(detail || "").slice(0, 140),
        ts: now
      });
      upsertAdminProfile(currentUser, action, detail, false);
    } catch (_) { /* silent */ }
  }

  const ADMIN_RULES_SNIPPET = [
    "rules_version = '2';",
    "service cloud.firestore {",
    "  match /databases/{database}/documents {",
    "    function isAdmin() {",
    "      return request.auth != null && request.auth.token.email in [",
    "        'hussainahmed7p@gmail.com',",
    "        'fabssain@gmail.com'",
    "      ];",
    "    }",
    "    match /users/{uid}/{document=**} {",
    "      allow read, write: if request.auth != null && request.auth.uid == uid;",
    "    }",
    "    match /allowed_users/{email} {",
    "      allow read: if isAdmin() || (request.auth != null && request.auth.token.email.lower() == email);",
    "      allow write: if isAdmin();",
    "    }",
    "    match /admin_users/{uid} {",
    "      allow write: if request.auth != null && request.auth.uid == uid;",
    "      allow read: if isAdmin();",
    "    }",
    "    match /admin_logs/{logId} {",
    "      allow create: if request.auth != null && request.resource.data.uid == request.auth.uid;",
    "      allow read: if isAdmin();",
    "    }",
    "  }",
    "}"
  ].join("\n");

  async function renderAdminPage(container) {
    if (!container) return;
    if (!cfg()) {
      container.innerHTML = `<section class="adm-shell"><div class="adm-lock"><h2>Firebase Not Configured</h2><p>firebase-config.js-এ Firebase config বসাও।</p></div></section>`;
      return;
    }
    if (!currentUser) {
      container.innerHTML = `<section class="adm-shell"><div class="adm-lock"><h2>Admin Panel</h2><p>Admin Panel দেখতে তোমার Admin অ্যাকাউন্ট দিয়ে লগইন করো।</p><button type="button" class="ph-ap-submit adm-cta" id="admSignInBtn">Login as Admin</button></div></section>`;
      const b = document.getElementById("admSignInBtn");
      if (b) b.onclick = () => openAuthModal("login");
      return;
    }
    if (!isAdminUser(currentUser)) {
      container.innerHTML = `<section class="adm-shell"><div class="adm-lock"><h2>Admin Access Only</h2><p>তুমি <strong>${escHtml(currentUser.email || "")}</strong> হিসেবে লগইন আছো। এই পেজটি শুধু অনুমোদিত Admin-এর জন্য।</p><button type="button" class="ph-ap-submit adm-cta" id="admBackHome">Back to Home</button></div></section>`;
      const b = document.getElementById("admBackHome");
      if (b) b.onclick = () => { if (typeof window.navigate === "function") window.navigate("home"); };
      return;
    }

    container.innerHTML = `<section class="adm-shell"><div class="adm-head"><div><h1>Failtush5 Admin Panel</h1><p>লাইভ ইউজার লগইন, সেকশন ট্র্যাকিং ও ১-ক্লিক অ্যাক্সেস কন্ট্রোল</p></div><div class="adm-acts"><input type="search" id="admSearch" class="adm-search" placeholder="Search name, email, ID, section…"><button type="button" id="admRefresh" class="adm-btn">↻ Refresh</button></div></div><div id="admBody" class="adm-loading">Loading live Firebase data…</div></section>`;

    const loadData = async () => {
      const body = document.getElementById("admBody");
      if (!body) return;
      body.innerHTML = `<div class="adm-loading">Loading live Firebase data…</div>`;
      try {
        await ensureFirebase();
        const fs = firebaseMods.fsMod;
        const [uSnap, lSnap, aSnap] = await Promise.all([
          fs.getDocs(fs.query(fs.collection(db, "admin_users"), fs.orderBy("lastSeenAt", "desc"), fs.limit(200))),
          fs.getDocs(fs.query(fs.collection(db, "admin_logs"), fs.orderBy("ts", "desc"), fs.limit(100))),
          fs.getDocs(fs.collection(db, "allowed_users")).catch(() => null)
        ]);
        const users = [];
        uSnap.forEach((doc) => users.push({ id: doc.id, ...doc.data() }));
        const logs = [];
        lSnap.forEach((doc) => logs.push({ id: doc.id, ...doc.data() }));
        let allowedMap = new Map();
        let allowRuleMissing = !aSnap;
        if (aSnap) {
          aSnap.forEach((d) => {
            const data = d.data() || {};
            if (data.active !== false) allowedMap.set(normEmail(d.id), { email: normEmail(d.id), ...data });
          });
        }

        let secFilter = "ALL";
        let accFilter = "ALL";
        const SECTIONS_LIST = ["A", "B", "C", "D", "E", "F", "G", "H"];
        const normSec = (s) => {
          const v = String(s || "").trim().toUpperCase();
          return SECTIONS_LIST.includes(v) ? v : "";
        };
        const secBadge = (s) => {
          const v = normSec(s);
          return v
            ? `<span class="adm-sec-badge adm-sec-${v.toLowerCase()}">Sec ${v}</span>`
            : `<span class="adm-sec-badge is-unset">Unset</span>`;
        };

        const grantEmail = async (rawEmail, noteText) => {
          const em = normEmail(rawEmail);
          if (!em || !em.includes("@")) { notify("সঠিক ইমেইল অ্যাড্রেস দাও।"); return false; }
          try {
            await fs.setDoc(fs.doc(db, "allowed_users", em), {
              email: em,
              active: true,
              note: String(noteText || "").trim().slice(0, 80),
              addedBy: currentUser.email || "",
              addedAt: Date.now()
            });
            allowedMap.set(em, { email: em, active: true, note: String(noteText || "").trim(), addedAt: Date.now() });
            allowRuleMissing = false;
            notify(`Access granted: ${em}`);
            draw(document.getElementById("admSearch")?.value || "");
            return true;
          } catch (e) {
            console.error("[FailtushAdmin] grant error:", e);
            notify("Permission denied — Firestore Rules-এ allowed_users যোগ করে Publish করো।");
            return false;
          }
        };

        const revokeEmail = async (rawEmail) => {
          const em = normEmail(rawEmail);
          if (!em) return false;
          try {
            await fs.deleteDoc(fs.doc(db, "allowed_users", em));
            allowedMap.delete(em);
            notify(`Access revoked: ${em}`);
            draw(document.getElementById("admSearch")?.value || "");
            return true;
          } catch (e) {
            console.error("[FailtushAdmin] revoke error:", e);
            notify("Revoke করতে সমস্যা হয়েছে — Firestore Rules চেক করো।");
            return false;
          }
        };

        const draw = (qStr) => {
          const q = (qStr || "").trim().toLowerCase();
          const secCounts = { UNSET: 0 };
          SECTIONS_LIST.forEach((s) => { secCounts[s] = 0; });
          let adminCount = 0, allowedCount = 0, lockedCount = 0;
          users.forEach((u) => {
            const s = normSec(u.section);
            if (s) secCounts[s]++; else secCounts.UNSET++;
            const uEm = normEmail(u.email);
            if (isAdminUser({ email: uEm })) adminCount++;
            else if (allowedMap.has(uEm)) allowedCount++;
            else lockedCount++;
          });

          const fUsers = users.filter((u) => {
            const s = normSec(u.section);
            if (secFilter !== "ALL") {
              if (secFilter === "UNSET" ? s : s !== secFilter) return false;
            }
            const uEm = normEmail(u.email);
            const uIsAdmin = isAdminUser({ email: uEm });
            const uAllowed = allowedMap.has(uEm);
            if (accFilter === "LOCKED" && (uIsAdmin || uAllowed)) return false;
            if (accFilter === "ALLOWED" && (uIsAdmin || !uAllowed)) return false;
            if (accFilter === "ADMIN" && !uIsAdmin) return false;
            if (q) {
              const hay = [u.name, u.email, u.studentId, s ? "sec " + s + " section " + s : "unset", u.lastAction].join(" ").toLowerCase();
              if (!hay.includes(q)) return false;
            }
            return true;
          });

          const fLogs = logs.filter((l) => {
            const s = normSec(l.section);
            if (secFilter !== "ALL") {
              if (secFilter === "UNSET" ? s : s !== secFilter) return false;
            }
            if (q) {
              const hay = [l.name, l.email, s ? "sec " + s : "", l.action, l.detail].join(" ").toLowerCase();
              if (!hay.includes(q)) return false;
            }
            return true;
          });

          const allowedArr = Array.from(allowedMap.values()).sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
          const fAllowed = q ? allowedArr.filter((a) => [a.email, a.note].join(" ").toLowerCase().includes(q)) : allowedArr;
          const dayAgo = Date.now() - 86400000;
          const active24 = users.filter((u) => (u.lastSeenAt || 0) >= dayAgo).length;

          const secPillsHtml = [
            `<button type="button" class="adm-fpill ${secFilter === "ALL" ? "is-active" : ""}" data-sec-filter="ALL">All <b>${users.length}</b></button>`,
            ...SECTIONS_LIST.map((s) => `<button type="button" class="adm-fpill ${secFilter === s ? "is-active" : ""} ${secCounts[s] === 0 ? "is-zero" : ""}" data-sec-filter="${s}">Sec ${s} <b>${secCounts[s]}</b></button>`),
            secCounts.UNSET > 0 ? `<button type="button" class="adm-fpill ${secFilter === "UNSET" ? "is-active" : ""}" data-sec-filter="UNSET">Unset <b>${secCounts.UNSET}</b></button>` : ""
          ].join("");

          const accPillsHtml = [
            `<button type="button" class="adm-fpill ${accFilter === "ALL" ? "is-active" : ""}" data-acc-filter="ALL">All <b>${users.length}</b></button>`,
            `<button type="button" class="adm-fpill ${accFilter === "LOCKED" ? "is-active" : ""} ${lockedCount > 0 ? "is-warn" : "is-zero"}" data-acc-filter="LOCKED">Locked <b>${lockedCount}</b></button>`,
            `<button type="button" class="adm-fpill ${accFilter === "ALLOWED" ? "is-active" : ""}" data-acc-filter="ALLOWED">Allowed <b>${allowedCount}</b></button>`,
            `<button type="button" class="adm-fpill ${accFilter === "ADMIN" ? "is-active" : ""}" data-acc-filter="ADMIN">Admin <b>${adminCount}</b></button>`
          ].join("");

          const allowRows = fAllowed.length ? fAllowed.map((a) => `<div class="adm-allow-row">
            <div class="adm-allow-info"><strong>${escHtml(a.email)}</strong>${a.note ? `<span class="adm-sub"> · ${escHtml(a.note)}</span>` : ""}<div class="adm-sub">Added ${escHtml(fmtRelTime(a.addedAt))}</div></div>
            <button type="button" class="adm-btn-sm adm-btn-danger" data-revoke-email="${escHtml(a.email)}">Revoke</button>
          </div>`).join("") : `<div class="adm-empty">এখনো কোনো ইমেইল অ্যাপ্রুভ করা হয়নি — উপরে ইমেইল লিখে Grant Access দাও।</div>`;

          const userRows = fUsers.length ? fUsers.map((u) => {
            const pct = u.totalTopics ? Math.round(((u.doneTopics || 0) / u.totalTopics) * 100) : 0;
            const av = u.photoURL ? `<img src="${escHtml(u.photoURL)}" alt="" referrerpolicy="no-referrer">` : `<span>${escHtml((u.name || "S").charAt(0).toUpperCase())}</span>`;
            const uEm = normEmail(u.email);
            const uIsAdmin = isAdminUser({ email: uEm });
            const uAllowed = allowedMap.has(uEm);
            const accCell = uIsAdmin
              ? `<span class="adm-pill is-ok">Admin</span>`
              : `<label class="adm-switch" title="${uAllowed ? "Click to lock access" : "Click to grant access"}"><input type="checkbox" ${uAllowed ? "checked" : ""} data-toggle-email="${escHtml(uEm)}" data-toggle-note="${escHtml(u.name || "")}" ${!uEm ? "disabled" : ""}><span class="adm-switch-track"><i></i></span><span class="adm-switch-lbl ${uAllowed ? "is-on" : "is-off"}">${uAllowed ? "Allowed" : "Locked"}</span></label>`;
            return `<tr class="${!uIsAdmin && !uAllowed ? "is-locked-row" : ""}">
              <td data-label="Student"><div class="adm-u"><div class="adm-av">${av}</div><div><div class="adm-u-name-row"><strong>${escHtml(u.name || "Student")}</strong>${secBadge(u.section)}</div><div class="adm-sub">${escHtml(u.email || "")}${u.studentId ? " · ID: " + escHtml(u.studentId) : ""}</div></div></div></td>
              <td data-label="Access">${accCell}</td>
              <td data-label="Method"><span class="adm-pill ${u.provider === "Google" ? "is-g" : "is-e"}">${escHtml(u.provider || "Email")}</span></td>
              <td data-label="Progress"><div class="adm-prog"><span>${u.doneTopics || 0}/${u.totalTopics || 224} (${pct}%)</span><i class="adm-bar"><b style="width:${pct}%"></b></i></div></td>
              <td data-label="Logins"><strong>${u.loginCount || 1}</strong>×<div class="adm-sub">${escHtml(fmtRelTime(u.lastSeenAt))}</div></td>
              <td data-label="Last Action" class="adm-act-cell">${escHtml(u.lastAction || "—")}</td>
            </tr>`;
          }).join("") : `<tr><td colspan="6" class="adm-empty">এই ফিল্টারে কোনো ইউজার পাওয়া যায়নি।</td></tr>`;

          const logRows = fLogs.length ? fLogs.map((l) => `<div class="adm-log-row">
            <div class="adm-log-l"><span class="adm-log-act">${escHtml(l.action || "Activity")}</span><strong>${escHtml(l.name || "Student")}</strong>${normSec(l.section) ? secBadge(l.section) : ""}<span class="adm-sub">(${escHtml(l.email || "")})</span></div>
            <div class="adm-log-r"><span class="adm-log-det">${escHtml(l.detail || "")}</span><time>${escHtml(fmtRelTime(l.ts))}</time></div>
          </div>`).join("") : `<div class="adm-empty">কোনো অ্যাক্টিভিটি লগ এখনো নেই।</div>`;

          body.innerHTML = `
            <div class="adm-kpis">
              <div class="adm-kpi"><strong>${users.length}</strong><span>Total Users</span></div>
              <div class="adm-kpi"><strong>${allowedMap.size}</strong><span>Approved Emails</span></div>
              <div class="adm-kpi ${lockedCount > 0 ? "is-warn" : ""}"><strong>${lockedCount}</strong><span>Locked / Pending</span></div>
              <div class="adm-kpi"><strong>${active24}</strong><span>Active (24h)</span></div>
            </div>
            <div class="adm-card">
              <div class="adm-card-h"><h2>Registered &amp; Active Users (${fUsers.length})</h2><div class="adm-acc-strip">${accPillsHtml}</div></div>
              <div class="adm-sec-strip">${secPillsHtml}</div>
              <div class="adm-table-wrap"><table class="adm-table"><thead><tr><th>Student &amp; Section</th><th>Access</th><th>Method</th><th>Progress</th><th>Logins / Seen</th><th>Last Action</th></tr></thead><tbody>${userRows}</tbody></table></div>
            </div>
            <div class="adm-card">
              <div class="adm-card-h"><h2>Email Access Control (${allowedMap.size})</h2><button type="button" class="adm-btn-sm" id="admToggleRules">Firestore Rules</button></div>
              <div id="admRulesBox" class="adm-rules-box ${allowRuleMissing ? "" : "hide"}">
                <p class="adm-sub" style="margin:0 0 8px">Firebase Console → Firestore Database → Rules-এ নিচের Rules পেস্ট করে Publish করো (একবার করলেই হবে):</p>
                <pre class="adm-rules-pre">${escHtml(ADMIN_RULES_SNIPPET)}</pre>
                <button type="button" class="adm-btn" id="admCopyRulesInline">Copy Firestore Rules</button>
              </div>
              <form id="admAllowForm" class="adm-allow-form">
                <input type="email" id="admAllowEmail" class="adm-search" placeholder="student@gmail.com" required>
                <input type="text" id="admAllowNote" class="adm-search" placeholder="Name / Note (optional)">
                <button type="submit" class="adm-btn">+ Grant Access</button>
              </form>
              <div class="adm-allow-list">${allowRows}</div>
            </div>
            <div class="adm-card">
              <div class="adm-card-h"><h2>Live Activity Log (${fLogs.length})</h2></div>
              <div class="adm-logs">${logRows}</div>
            </div>`;

          const allowForm = document.getElementById("admAllowForm");
          if (allowForm) allowForm.onsubmit = async (ev) => {
            ev.preventDefault();
            const emIn = document.getElementById("admAllowEmail");
            const ntIn = document.getElementById("admAllowNote");
            await grantEmail(emIn ? emIn.value : "", ntIn ? ntIn.value : "");
          };
          const togRules = document.getElementById("admToggleRules");
          const rulesBox = document.getElementById("admRulesBox");
          if (togRules && rulesBox) togRules.onclick = () => rulesBox.classList.toggle("hide");
          const cpInline = document.getElementById("admCopyRulesInline");
          if (cpInline) cpInline.onclick = () => {
            try { navigator.clipboard.writeText(ADMIN_RULES_SNIPPET); notify("Firestore Rules copied!"); } catch (_) {}
          };
          body.querySelectorAll("[data-sec-filter]").forEach((b) => {
            b.onclick = () => { secFilter = b.dataset.secFilter; draw(document.getElementById("admSearch")?.value || ""); };
          });
          body.querySelectorAll("[data-acc-filter]").forEach((b) => {
            b.onclick = () => { accFilter = b.dataset.accFilter; draw(document.getElementById("admSearch")?.value || ""); };
          });
          body.querySelectorAll("[data-toggle-email]").forEach((inp) => {
            inp.onchange = async () => {
              const em = inp.dataset.toggleEmail;
              const note = inp.dataset.toggleNote || "";
              const wantOn = inp.checked;
              inp.disabled = true;
              const ok = wantOn ? await grantEmail(em, note) : await revokeEmail(em);
              if (!ok) { inp.checked = !wantOn; inp.disabled = false; }
            };
          });
          body.querySelectorAll("[data-revoke-email]").forEach((b) => {
            b.onclick = () => revokeEmail(b.dataset.revokeEmail);
          });
        };

        draw(document.getElementById("admSearch")?.value || "");
        const sIn = document.getElementById("admSearch");
        if (sIn) sIn.oninput = () => draw(sIn.value);
      } catch (err) {
        console.error("[FailtushAdmin] load error:", err);
        const isPerm = err && (err.code === "permission-denied" || String(err.message || "").includes("permission"));
        body.innerHTML = `<div class="adm-card adm-err-card">
          <h2>${isPerm ? "Firestore Admin Rules Publish করতে হবে" : "Data Load করতে সমস্যা হয়েছে"}</h2>
          <p>${isPerm ? "Firebase Console → Firestore Database → Rules ট্যাবে নিচের Rules পেস্ট করে Publish করো, তারপর Refresh দাও:" : escHtml(err && err.message ? err.message : "Unknown error")}</p>
          <pre class="adm-rules-pre">${escHtml(ADMIN_RULES_SNIPPET)}</pre>
          <button type="button" class="adm-btn" id="admCopyRules">Copy Firestore Rules</button>
        </div>`;
        const cp = document.getElementById("admCopyRules");
        if (cp) cp.onclick = () => {
          try { navigator.clipboard.writeText(ADMIN_RULES_SNIPPET); notify("Firestore Rules copied!"); } catch (_) {}
        };
      }
    };

    const rf = document.getElementById("admRefresh");
    if (rf) rf.onclick = loadData;
    loadData();
  }

  document.addEventListener("click", (e) => {
    const pop = document.getElementById("phAuthPop");
    const wrap = document.getElementById("phAuthWrap");
    const mobAv = document.getElementById("mobMenuAvBtn");
    if (pop && pop.classList.contains("is-open") && wrap && !wrap.contains(e.target) && (!mobAv || !mobAv.contains(e.target))) {
      closeAuthPop();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeAuthModal(); closeAuthPop(); }
  });

  let fbBound = false;
  async function connectFirebaseLive() {
    if (fbBound || !cfg() || !navigator.onLine) return;
    try {
      await ensureFirebase();
      fbBound = true;
      firebaseMods.authMod.onAuthStateChanged(auth, async (user) => {
        const wasReady = authReady;
        const prevUid = currentUser ? currentUser.uid : null;
        const prevAccess = hasFullAccess();
        if (user) {
          currentUser = user;
          await checkUserAccess(currentUser);
          saveOfflineAuth(currentUser, hasFullAccess());
        } else if (navigator.onLine) {
          detachLiveSync();
          currentUser = null;
          userHasAccess = false;
          clearOfflineAuth();
        }
        authReady = true;
        renderAuthUI();
        if (user) syncOnLogin(user);
        const nextUid = currentUser ? currentUser.uid : null;
        const nextAccess = hasFullAccess();
        const h = location.hash || "";
        const waitingAuth = !!document.querySelector("#app .ph-lg-inline");
        const needsAuthView = /^#(admin|analytics|bookmarks|topic|blogpost|blog|course)(\/|$)/.test(h);
        const shouldRerender = (prevUid !== nextUid && needsAuthView) || (prevAccess !== nextAccess && needsAuthView) || (!wasReady && (waitingAuth || (!!nextUid && needsAuthView)));
        if (shouldRerender && typeof window.render === "function") {
          const _prevY = window.scrollY;
          window.render();
          if (_prevY > 0) {
            try { window.scrollTo({ top: _prevY, left: 0, behavior: "instant" }); } catch (_) { window.scrollTo(0, _prevY); }
          }
        }
      });
    } catch (err) {
      authReady = true;
      if (currentUser) lastSyncText = "Offline mode";
      renderAuthUI();
      console.warn("[FailtushSync] offline/init fallback:", err && err.message ? err.message : err);
      if (/^#(admin|analytics|bookmarks|topic|blogpost)(\/|$)/.test(location.hash || "") && typeof window.render === "function") window.render();
    }
  }

  window.addEventListener("offline", () => {
    if (currentUser) {
      lastSyncText = "Offline mode";
      renderAuthUI();
    }
    notify("Offline mode — login & shob notes/blog/MCQ/routine offline-e cholbe!");
  });
  window.addEventListener("online", () => {
    if (currentUser) {
      lastSyncText = "Syncing…";
      renderAuthUI();
    }
    notify("Back online — cloud sync chalu hochhe…");
    if (!fbBound) connectFirebaseLive();
    else if (currentUser && !currentUser._offline) {
      pushNow(false);
      attachLiveSync(currentUser);
    }
  });

  async function init() {
    const hydrated = hydrateOfflineAuth();
    renderAuthUI();
    if (hydrated && /^#(admin|analytics|bookmarks|topic|blogpost|blog|course)(\/|$)/.test(location.hash || "") && typeof window.render === "function") {
      try { window.render(); } catch (_) {}
    }
    if (!cfg()) {
      authReady = true;
      if (/^#(admin|analytics|bookmarks|topic|blogpost)(\/|$)/.test(location.hash || "") && typeof window.render === "function") window.render();
      return;
    }
    if (!navigator.onLine) {
      authReady = true;
      if (currentUser) lastSyncText = "Offline mode";
      renderAuthUI();
      return;
    }
    await connectFirebaseLive();
  }

  /* ===== v237: Cross-Platform Web Push Helper (Android, iOS 16.4+ PWA & Desktop) ===== */
  function urlBase64ToUint8Array(base64String) {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
    const rawData = atob(base64);
    const outputArray = new Uint8Array(rawData.length);
    for (let i = 0; i < rawData.length; i++) outputArray[i] = rawData.charCodeAt(i);
    return outputArray;
  }

  function isIOSNeedsInstall() {
    const ua = (navigator.userAgent || "").toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(ua);
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    return isIOS && !isStandalone;
  }

  async function savePushSubscription(sub) {
    if (!sub || !currentUser || !db || !firebaseMods || !firebaseMods.fsMod) return false;
    try {
      const json = typeof sub.toJSON === "function" ? sub.toJSON() : {};
      const key = (json.endpoint || "").slice(-24).replace(/[^a-zA-Z0-9_-]/g, "") || "default";
      const ref = firebaseMods.fsMod.doc(db, "users", currentUser.uid, "devices", key);
      await firebaseMods.fsMod.setDoc(ref, {
        endpoint: json.endpoint || "",
        keys: json.keys || {},
        ua: (navigator.userAgent || "").slice(0, 180),
        platform: /iphone|ipad|ipod/i.test(navigator.userAgent || "") ? "ios" : (/android/i.test(navigator.userAgent || "") ? "android" : "web"),
        updatedAt: Date.now()
      }, { merge: true });
      return true;
    } catch (err) {
      console.warn("[FailtushPush] save subscription failed:", err && err.message ? err.message : err);
      return false;
    }
  }

  window.FailtushPush = {
    isSupported: () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window,
    isIOSNeedsInstall,
    getPermission: () => ("Notification" in window ? Notification.permission : "unsupported"),
    async subscribe(vapidPublicKey) {
      if (isIOSNeedsInstall()) {
        notify("iPhone-e Push Notification pete Share → Add to Home Screen koro age.");
        return { ok: false, reason: "ios-install-required" };
      }
      if (!("serviceWorker" in navigator && "Notification" in window)) {
        return { ok: false, reason: "unsupported" };
      }
      const perm = await Notification.requestPermission();
      if (perm !== "granted") return { ok: false, reason: perm };
      const reg = await navigator.serviceWorker.ready;
      const key = vapidPublicKey || (cfg() && cfg().vapidKey) || "";
      if (!key || !("PushManager" in window)) {
        return { ok: true, localOnly: true, reason: "no-vapid-key" };
      }
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(key)
      });
      const saved = await savePushSubscription(sub);
      return { ok: true, subscription: sub, saved };
    },
    async sendTestLocal(title, body, url) {
      if (!("Notification" in window) || Notification.permission !== "granted") return false;
      const reg = await navigator.serviceWorker.ready;
      await reg.showNotification(title || "Failtush", {
        body: body || "Notifications active on this device!",
        icon: "./assets/icon-192.png",
        badge: "./assets/icon-192.png",
        tag: "failtush-test",
        data: { url: url || "./#classroutine" }
      });
      return true;
    }
  };

  window.FailtushSync = { schedulePush, pushNow, renderAuthPage, renderAdminPage, trackActivity, getUser: () => currentUser, isLoggedIn: () => !!currentUser, isAdmin: () => isAdminUser(currentUser), isLive: () => !!liveUnsub, hasAccess: () => hasFullAccess(), isAuthReady: () => authReady, signIn: () => openAuthModal("login"), signUp: () => openAuthModal("register"), signOut: signOutUser };
  if (/^#(auth|admin)(\/|$)/.test(location.hash || "") && typeof window.render === "function") {
    try { window.render(); } catch (_) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
