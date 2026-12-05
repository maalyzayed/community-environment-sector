// Firebase connection for Community & Environment Sector
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7o38KNUitWGriIme1Smr0WQDReIjOfSo",
  authDomain: "community-environment-sector.firebaseapp.com",
  projectId: "community-environment-sector",
  storageBucket: "community-environment-sector.firebasestorage.app",
  messagingSenderId: "14475143817",
  appId: "1:14475143817:web:9603fdb67e775c33563458",
  measurementId: "G-QHRJKK9BPP"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
