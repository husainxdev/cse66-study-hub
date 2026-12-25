/* Failtush5 — Optional Firebase Google Sign-In + Firestore Cloud Sync.
   Zero-friction guest mode when unconfigured or signed out; automatic debounced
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
    "sem5hub_v1_flashcards"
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
        try {
          localStorage.setItem(k, JSON.stringify(data[k]));
        } catch (_) {}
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

  async function signIn() {
    if (!cfg()) {
      notify("Cloud Sync এখনো কনফিগার করা হয়নি (firebase-config.js-এ config বসাও)।");
      return;
    }
    try {
      await ensureFirebase();
      const provider = new firebaseMods.authMod.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await firebaseMods.authMod.signInWithPopup(auth, provider);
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
        console.error("[FailtushSync] signIn error:", err);
        notify("Sign-in failed: " + (err.code || "check authorized domains"));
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

  function renderAuthUI() {
    const slot = document.getElementById("phAuthWrap");
    if (!slot) return;
    const isConfigured = !!cfg();

    if (!currentUser) {
      slot.innerHTML = `<button type="button" id="phSignInBtn" class="ph-auth-btn" title="${isConfigured ? "Sign in with Google to sync progress across devices" : "Optional Google Cloud Sync (add firebase-config.js to activate)"}">
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.53 5.53 0 0 1-2.4 3.63v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.89z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.94-2.91l-3.88-3.02c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.11A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.28 14.26A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.26V6.63H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.37l3.99-3.11z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.99 3.11c.95-2.85 3.6-4.97 6.72-4.97z"/></svg>
        <span>Sign in</span>
      </button>`;
      const btn = document.getElementById("phSignInBtn");
      if (btn) btn.onclick = signIn;
      return;
    }

    const name = currentUser.displayName || "Student";
    const email = currentUser.email || "";
    const photo = currentUser.photoURL || "";
    const initial = escHtml(name.trim().charAt(0).toUpperCase() || "S");
    const avatar = photo
      ? `<img src="${escHtml(photo)}" alt="${escHtml(name)}" referrerpolicy="no-referrer">`
      : `<span>${initial}</span>`;

    slot.innerHTML = `<div class="ph-auth-menu-wrap">
      <button type="button" id="phAuthAvBtn" class="ph-auth-av" aria-haspopup="true" aria-expanded="false" title="${escHtml(name)} (${escHtml(lastSyncText)})">${avatar}<i class="ph-auth-dot" aria-hidden="true"></i></button>
      <div id="phAuthPop" class="ph-auth-pop">
        <div class="ph-auth-user">
          <strong>${escHtml(name)}</strong>
          <span>${escHtml(email)}</span>
          <small class="ph-auth-status">${escHtml(lastSyncText)}</small>
        </div>
        <button type="button" id="phSyncNowBtn" class="ph-auth-act">Sync Now</button>
        <button type="button" id="phSignOutBtn" class="ph-auth-act ph-auth-danger">Sign Out</button>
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
    const syncBtn = document.getElementById("phSyncNowBtn");
    if (syncBtn) syncBtn.onclick = () => pushNow(true);
    const outBtn = document.getElementById("phSignOutBtn");
    if (outBtn) outBtn.onclick = signOutUser;
  }

  document.addEventListener("click", (e) => {
    const pop = document.getElementById("phAuthPop");
    const wrap = document.getElementById("phAuthWrap");
    if (pop && pop.classList.contains("is-open") && wrap && !wrap.contains(e.target)) {
      pop.classList.remove("is-open");
      const avBtn = document.getElementById("phAuthAvBtn");
      if (avBtn) avBtn.setAttribute("aria-expanded", "false");
    }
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

  window.FailtushSync = { schedulePush, pushNow, signIn, signOut: signOutUser };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
