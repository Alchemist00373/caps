// ../JavaScript/signUpHandler.js
import { registerUser } from "./auth.js";
import { saveUserProfile } from "./firestore.js";

const form = document.getElementById("SignUpForm");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("gmail").value.trim();
    const password = document.getElementById("password").value;

    // === VALIDATION ===
    if (!username || username.length < 5 || username.length > 20) {
      alert("Username must be between 3 and 20 characters.");
      return;
    }

    if (!email.includes("@") || !email.includes(".") || !email.includes("com") ) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters long.");
      return;
    }

    const strongPassword = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
    if (!strongPassword.test(password)) {
      alert("Password must include at least one number and one special character.");
      return;
    }

    // === REGISTER ===
    try {
      const cred = await registerUser(email, password);
      const uid = cred.user.uid;

      // Save user profile in Firestore
      await saveUserProfile(uid, username, email);

      alert("Registration successful!");
      window.location.href = "../HTML/login.html";
    } catch (error) {
      alert("Registration failed: " + error.message);
    }
  });
}
