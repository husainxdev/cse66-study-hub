/* Failtush5 — Optional Firebase Google Sign-In & Firestore Cloud Sync Config.
   1. Create a free Firebase project at https://console.firebase.google.com/
   2. Enable Authentication -> Sign-in method -> Google
   3. Enable Firestore Database (production mode) and paste the security rules
   4. Register a Web App (</>) and paste your 6 firebaseConfig values below.
   Leave apiKey empty ("") to stay in 100% local guest mode without any network calls. */
window.FAILTUSH_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
