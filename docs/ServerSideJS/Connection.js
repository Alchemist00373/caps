// ../firebasesrc/firebaseConfig.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDk4vGXwPsWzR0SLzs-qxpsen3Ukzb0oUk",
  authDomain: "thousands-shore.firebaseapp.com",
  projectId: "thousands-shore",
  storageBucket: "thousands-shore.firebasestorage.app",
  messagingSenderId: "692828584348",
  appId: "1:692828584348:web:deb793b3b30992536d3059",
  measurementId: "G-HB89ZEE82P"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
