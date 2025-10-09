import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBgkWlD8uO1UneoC625ffKOTMk0mvto9Bo",
  authDomain: "final-saavedra-federico.firebaseapp.com",
  projectId: "final-saavedra-federico",
  storageBucket: "final-saavedra-federico.firebasestorage.app",
  messagingSenderId: "367943578273",
  appId: "1:367943578273:web:2c1ca3893faf76493976e0"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);