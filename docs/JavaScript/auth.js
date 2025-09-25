// ../JavaScript/auth.js
import { auth } from "../ServerSideJS/Connection.js";
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Register new user
export async function registerUser(email, password) {
  return createUserWithEmailAndPassword(auth, email, password);
}

// Login existing user
export async function loginUser(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Logout
export async function logoutUser() {
  return signOut(auth);
}
