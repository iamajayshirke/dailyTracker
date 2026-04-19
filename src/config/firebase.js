// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getFirestore, initializeFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// These values are found in your Firebase Console -> Project Settings
const firebaseConfig = {
  apiKey: "AIzaSyDGSBd0wDvMGxT5WvIGwBcsn_lUUQ7sJDM",
  authDomain: "daily-goals-tracker-78865.firebaseapp.com",
  projectId: "daily-goals-tracker-78865",
  storageBucket: "daily-goals-tracker-78865.firebasestorage.app",
  messagingSenderId: "883472787223",
  appId: "1:883472787223:web:f70ff54c828105b5dbb952",
  measurementId: "G-HTQLF5KNPV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true, // This forces a different connection type
  useFetchStreams: false,
});
export const googleProvider = new GoogleAuthProvider();

// Helper function for Google Login
export const signInWithGoogle = () => signInWithPopup(auth, googleProvider);
