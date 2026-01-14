import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
    apiKey: "AIzaSyCAWyIcDcofJyVhpPjT2IT6rCpwD0iNUMU",
    authDomain: "smartissues-5b343.firebaseapp.com",
    projectId: "smartissues-5b343",
    storageBucket: "smartissues-5b343.firebasestorage.app",
    messagingSenderId: "78357043378",
    appId: "1:78357043378:web:8a5599af754664613291ab",
    measurementId: "G-RC6HBH8Q00"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;