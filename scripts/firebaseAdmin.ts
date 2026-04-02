import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCf08GChUfWbJ5BWQAx69XcF2NHIHpWjHw",
  authDomain: "famdemandmmxx.firebaseapp.com",
  projectId: "famdemandmmxx",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
