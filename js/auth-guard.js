import { auth } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const ADMIN_UID = "wqhx0GRypTVeeZdsJGPFn8gH58A3";

onAuthStateChanged(auth, async (user) => {
  if (!user || user.uid !== ADMIN_UID) {
    await signOut(auth);
    window.location.replace("login.html");
    return;
  }
  document.documentElement.classList.add("authenticated");
});

document.addEventListener("click", async (event) => {
  if (event.target.closest("#logoutButton")) {
    await signOut(auth);
    window.location.replace("login.html");
  }
});
