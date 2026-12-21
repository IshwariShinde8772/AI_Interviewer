// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "prep-ai-4616e.firebaseapp.com",
  projectId: "prep-ai-4616e",
  storageBucket: "prep-ai-4616e.firebasestorage.app",
  messagingSenderId: "1036835626936",
  appId: "1:1036835626936:web:206728541c64c7935fb94d"
};


const app = initializeApp(firebaseConfig);

const auth=getAuth(app);

const provider= new GoogleAuthProvider()

export {auth,provider}