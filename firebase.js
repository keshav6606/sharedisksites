import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCYqOxWY3ZVGTM6CELrwqQ3BXz79fRqHEQ",
  authDomain: "blog-post-51fbc.firebaseapp.com",
  databaseURL: "https://blog-post-51fbc-default-rtdb.firebaseio.com",
  projectId: "blog-post-51fbc",
  storageBucket: "blog-post-51fbc.appspot.com",
  messagingSenderId: "195270065421",
  appId: "1:195270065421:web:ebcc8d5e75a3af3bb6c444",
  measurementId: "G-FHXLR9PQWQ"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);