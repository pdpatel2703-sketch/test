import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyAJDcPbhjasW5B8TbWFMIp7nitbsfVbFMY",
  authDomain: "hr-management-system-a1092.firebaseapp.com",
  projectId: "hr-management-system-a1092",
  storageBucket: "hr-management-system-a1092.appspot.com",
  messagingSenderId: "996625666925",
  appId: "1:996625666925:web:0ffbc4250fe2a1503dc064",
  measurementId: "G-CJPJ7G8MPV"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);    

