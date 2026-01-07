import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database"; // 1. Add this
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  // ... your config details
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app); // This is Firestore
export const realDB = getDatabase(app); // 2. Add this export specifically