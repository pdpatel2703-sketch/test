// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDI3TTEdLexoJMyfrkIwtgPVpJOG22HQSA",
  authDomain: "project-efab6.firebaseapp.com",
  projectId: "project-efab6",
  storageBucket: "project-efab6.firebasestorage.app",
  messagingSenderId: "240431526045",
  appId: "1:240431526045:web:7582a5e152515903162474"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);