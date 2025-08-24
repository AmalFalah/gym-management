import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCW3brbjkETtTrjZOap6aijibllzCbWriw",
  authDomain: "gym-management-system-f3414.firebaseapp.com",
  projectId: "gym-management-system-f3414",
  storageBucket: "gym-management-system-f3414.firebasestorage.app",
  messagingSenderId: "231218270616",
  appId: "1:231218270616:web:faa72558bc3e0e79ed9bed",
  measurementId: "G-S4VR896GFN"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
