// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDRpQTXUfj4kGyQmjLuBlXFRZydGxycT2k",
  authDomain: "club-future-millionaire.firebaseapp.com",
  projectId: "club-future-millionaire",
  storageBucket: "club-future-millionaire.firebasestorage.app",
  messagingSenderId: "954302879514",
  appId: "1:954302879514:web:f104057a630ad4662c7ea3",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
