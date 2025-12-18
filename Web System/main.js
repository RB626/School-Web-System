import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDZtGSfH-ugkWMeqtnrYy055cvugkJXbUM",
  authDomain: "web-system-14f40.firebaseapp.com",
  projectId: "web-system-14f40",
  storageBucket: "web-system-14f40.appspot.com",
  messagingSenderId: "537923893771",
  appId: "1:537923893771:web:02d7b91c2a85c6ad8ba50e",
  measurementId: "G-PR80FMWD7Y"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector("#loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        const userRef = doc(db, "users", user.uid);
        const snap = await getDoc(userRef);

        if (snap.exists()) {
          const role = snap.data().role;

          if (role === "Teacher") window.location.href = "teacher-dashboard.html";
          else if (role === "Registrar") window.location.href = "registrar-dashboard.html";
          else if (role === "Cashier") window.location.href = "cashier-dashboard.html";
          else window.location.href = "index.html";
        } else {
          alert("⚠️ No user data found.");
        }
      } catch (error) {
        alert("❌ Login failed: " + error.message);
        console.error(error);
      }
    });
  }

  onAuthStateChanged(auth, async (user) => {
    if (user) {
      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);

      if (snap.exists()) {
        const role = snap.data().role;

        if (role === "Teacher" && window.location.pathname.endsWith("index.html"))
          window.location.href = "teacher-dashboard.html";
        else if (role === "Registrar" && window.location.pathname.endsWith("index.html"))
          window.location.href = "registrar-dashboard.html";
        else if (role === "Cashier" && window.location.pathname.endsWith("index.html"))
          window.location.href = "cashier-dashboard.html";
      }
    }
  });

  const logoutButton = document.querySelector("#logoutBtn");
  if (logoutButton) {
    logoutButton.addEventListener("click", async () => {
      await signOut(auth);
      alert("👋 Logged out successfully!");
      window.location.href = "index.html";
    });
  }
});
