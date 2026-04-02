import { initializeApp, getApps, getApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"
const firebaseConfig = {
  apiKey: "AIzaSyCf08GChUfWbJ5BWQAx69XcF2NHIHpWjHw",
  authDomain: "famdemandmmxx.firebaseapp.com",
  projectId: "famdemandmmxx",
  storageBucket: "famdemandmmxx.appspot.com",
  messagingSenderId: "267395426634",
  appId: "1:267395426634:ios:a3e42824d35a2dbc2bb9b3",
};

// ✅ Prevent duplicate initialization
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp()

export const db = getFirestore(app)
export const auth = getAuth(app)
// VITE_FIREBASE_API_KEY=AIzaSyCf08GChUfWbJ5BWQAx69XcF2NHIHpWjHw
// VITE_FIREBASE_AUTH_DOMAIN=famdemandmmxx.firebaseapp.com
// VITE_FIREBASE_PROJECT_ID=famdemandmmxx
// VITE_FIREBASE_STORAGE_BUCKET=famdemandmmxx.appspot.com
// VITE_FIREBASE_MESSAGING_SENDER_ID=267395426634
// VITE_FIREBASE_APP_ID=1:267395426634:ios:a3e42824d35a2dbc2bb9b3
