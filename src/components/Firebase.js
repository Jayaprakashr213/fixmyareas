import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "fixmyarea-925d6.firebaseapp.com",
  projectId: "fixmyarea-925d6",
  storageBucket: "fixmyarea-925d6.appspot.com",
  messagingSenderId: "586417384548",
  appId: "1:586417384548:web:75bc04e171a448b8ee4371",
  measurementId: "G-2FL536YR7Z"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
