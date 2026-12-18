import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyBdpzMDx6ksCh55Gd7C8KB2R3-RU3vUjNU",
    authDomain: "virtuosa-store-page-d5a07.firebaseapp.com",
    projectId: "virtuosa-store-page-d5a07",
    storageBucket: "virtuosa-store-page-d5a07.firebasestorage.app",
    messagingSenderId: "325476097545",
    appId: "1:325476097545:web:10346a6b5b2779efeb62d8",
    measurementId: "G-HN1FCNWFVG"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);