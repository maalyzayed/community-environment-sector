import { auth } from "./firebase.js";

import {
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

const ADMIN_UID = "wqhx0GRypTVeeZdsJGPFn8gH58A3";

onAuthStateChanged(auth, async (user) => {

  console.log("AUTH STATE:", user);
  console.log("CURRENT UID:", user?.uid);
  console.log("EXPECTED UID:", ADMIN_UID);

  if (!user) {
    console.error("ERROR: No authenticated user");

    window.location.replace("login.html");
    return;
  }

  if (user.uid !== ADMIN_UID) {
    console.error("ERROR: UID mismatch");

    await signOut(auth);

    window.location.replace("login.html");
    return;
  }

  console.log("ADMIN VERIFIED SUCCESSFULLY");

  document.documentElement.classList.add("authenticated");

});

document.addEventListener("click", async (event) => {

  if (event.target.closest("#logoutButton")) {

    await signOut(auth);

    window.location.replace("login.html");

  }

});
