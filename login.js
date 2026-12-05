import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const button = document.getElementById("loginButton");

onAuthStateChanged(auth, (user) => {
  if (user) window.location.replace("dashboard.html");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.textContent = "";
  button.disabled = true;
  button.textContent = "جارٍ التحقق...";
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.href = "dashboard.html";
  } catch (error) {
    const messages = {
      "auth/invalid-credential": "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      "auth/user-not-found": "لا يوجد حساب بهذا البريد الإلكتروني.",
      "auth/wrong-password": "كلمة المرور غير صحيحة.",
      "auth/too-many-requests": "تم إيقاف المحاولات مؤقتًا. حاول مرة أخرى لاحقًا."
    };
    message.textContent = messages[error.code] || "تعذر تسجيل الدخول. تأكد من البيانات وحاول مرة أخرى.";
    button.disabled = false;
    button.textContent = "تسجيل الدخول";
  }
});
