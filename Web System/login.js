import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";
import { getFirestore, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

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

async function loginUser() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  try {
    await signInWithEmailAndPassword(auth, email, password);

    const q = query(collection(db, "users"), where("email", "==", email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      alert("User not found in Firestore!");
      return;
    }

    const userData = querySnapshot.docs[0].data();
    const role = userData.role;

    if (role === "teacher") {
      window.location.href = "teacher.html";
    } else if (role === "cashier") {
      window.location.href = "cashier.html";
    } else if (role === "registrar") {
      window.location.href = "registrar.html";
    }
  } catch (error) {
    alert("Login failed: " + error.message);
  }
}

document.getElementById("loginBtn").addEventListener("click", loginUser);
