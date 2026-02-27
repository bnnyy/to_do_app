// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAk26Q-AfCLlGlqaUgEvvYGtnmZtuRGsig",
  authDomain: "to-do-app-f2c86.firebaseapp.com",
  projectId: "to-do-app-f2c86",
  storageBucket: "to-do-app-f2c86.firebasestorage.app",
  messagingSenderId: "849698896620",
  appId: "1:849698896620:web:371fff6c60ba16ede983c9",
  measurementId: "G-QVM3TCG65V"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app); // Добавляем Firebase Storage

export { auth, db, storage };
