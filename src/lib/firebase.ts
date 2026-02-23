import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBL0_ZjolbCHTDgGbsthj5ElZk6Gt9SfkI",
  authDomain: "survey-405ed.firebaseapp.com",
  projectId: "survey-405ed",
  storageBucket: "survey-405ed.firebasestorage.app",
  messagingSenderId: "664656201134",
  appId: "1:664656201134:web:8f3d8cdb7d7708d0bcb43f",
  measurementId: "G-7B28R3PF53"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
