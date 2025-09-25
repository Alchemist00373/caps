// ../JavaScript/authState.js
import { auth } from "../ServerSideJS/Connection.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { logoutUser } from "./auth.js";

const authButtons = document.querySelector(".auth-buttons");

onAuthStateChanged(auth, (user) => {
  if (user) {
    if (authButtons) {
      authButtons.innerHTML = `<button id="logoutBtn"><b>Logout</b></button>`;
      document.getElementById("logoutBtn").addEventListener("click", async () => {
        await logoutUser();
      });
    }
  } else {
    if (authButtons) {
      authButtons.innerHTML = `
        <a href="../HTML/login.html"><button><b>Sign in</b></button></a>
        <a href="../HTML/sign-up.html"><button><b>Sign up</b></button></a>
      `;
    }
  }
});
