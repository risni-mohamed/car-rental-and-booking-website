import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';       // Realtime Database (optional)
import { getFirestore } from 'firebase/firestore';     // Firestore
//import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyANY5MLorvxxPyYuKpxgC0EQYZUJxGtbx4",
  authDomain: "car-rental-99d01.firebaseapp.com",
  projectId: "car-rental-99d01",
  storageBucket: "car-rental-99d01.appspot.com",
  messagingSenderId: "652192293407",
  appId: "1:652192293407:web:efd1e4979f761052aaab2a",
  measurementId: "G-F0HXKEYG4H"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);         // db refers to Firestore
export const rtdb = getDatabase(app);        // Realtime DB
//export const storage = getStorage(app);
export { app };
