// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBXfMcdtmN56JsQDCifP2I9M646NLpv2Sg",
  authDomain: "stock-marketing-a2d31.firebaseapp.com",
  projectId: "stock-marketing-a2d31",
  storageBucket: "stock-marketing-a2d31.firebasestorage.app",
  messagingSenderId: "145434893371",
  appId: "1:145434893371:web:55fb6213253a43a293901e",
  measurementId: "G-2P12P0QYND"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

export { app, analytics, auth, db, googleProvider };
