import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";


const firebaseConfig = {
  apiKey: "AIzaSyCeL9R2AsLMKEBfoR958W1NU_OQQD5w4eA",
  authDomain: "essen-store.firebaseapp.com",
  projectId: "essen-store",
  storageBucket: "essen-store.firebasestorage.app",
  messagingSenderId: "659514160346",
  appId: "1:659514160346:web:5ea6850e462b5d941ae1e3",
  measurementId: "G-BGY1V6STGC"

};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)