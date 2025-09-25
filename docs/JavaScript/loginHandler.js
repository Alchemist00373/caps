// ../JavaScript/loginHandler.js
import { loginUser } from "./auth.js";

const form = document.getElementById("SignInForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("getgmail").value;
    const password = document.getElementById("getpassword").value;

    try {
      await loginUser(email, password);
      alert("Login successful!");
      window.location.href = "../HTML/Home.html";
    } catch (error) {
      alert("Login failed: " + error.message);
    }
  });
}
