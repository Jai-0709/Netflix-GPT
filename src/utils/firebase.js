// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: "netflix-gpt-d4042.firebaseapp.com",
  projectId: "netflix-gpt-d4042",
  storageBucket: "netflix-gpt-d4042.firebasestorage.app",
  messagingSenderId: "598781929768",
  appId: "1:598781929768:web:8b355a38e9063fabd5c81d",
  measurementId: "G-V4FRD0QJM5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
