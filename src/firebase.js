// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Config gerado pelo Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyC2cm9yZR7_XbZlQg_RPZR3ovCHFApYzBY",
  authDomain: "sistema-licencas.firebaseapp.com",
  projectId: "sistema-licencas",
  storageBucket: "sistema-licencas.appspot.com",
  messagingSenderId: "956589931849",
  appId: "1:956589931849:web:127bf4b476338af195ae98",
  measurementId: "G-C3LWKRE8FK"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Conecta Firestore
export const db = getFirestore(app);
