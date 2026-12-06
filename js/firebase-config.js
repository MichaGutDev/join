import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDAqnr6mSmKGQra2q0gsnpc07SK0P_mCPQ",
    authDomain: "join-23832.firebaseapp.com",
    databaseURL: "https://join-23832-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "join-23832",
    storageBucket: "join-23832.firebasestorage.app",
    messagingSenderId: "974579400544",
    appId: "1:974579400544:web:53828121ebf48ac09f6805"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);