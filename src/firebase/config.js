// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAkDpVlakkENjTuTAslEJfYgIBzhSiQCeI",
  authDomain: "vue-firebase-b6f54.firebaseapp.com",
  projectId: "vue-firebase-b6f54",
  storageBucket: "vue-firebase-b6f54.firebasestorage.app",
  messagingSenderId: "280961688695",
  appId: "1:280961688695:web:9b9c84ba433ba0f979d272",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db};