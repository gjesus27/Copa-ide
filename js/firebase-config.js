// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

export const firebaseConfig = {
  apiKey: "AIzaSyD0T_VsKDBhQ8mjgZUFh_5TI6eU8vTA5Uo",
  authDomain: "copa-ide.firebaseapp.com",
  projectId: "copa-ide",
  storageBucket: "copa-ide.firebasestorage.app",
  messagingSenderId: "369356782602",
  appId: "1:369356782602:web:6edfa81ef5f42f4da733f3"
};

export const app = initializeApp(firebaseConfig);
