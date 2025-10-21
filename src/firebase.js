
import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGv5mBE9jwU1vptEvxiszpg-I1GhSm4Ig",
  authDomain: "netflix-clone-5ffaa.firebaseapp.com",
  projectId: "netflix-clone-5ffaa",
  storageBucket: "netflix-clone-5ffaa.firebasestorage.app",
  messagingSenderId: "907485718354",
  appId: "1:907485718354:web:29fba4301d77731094fc8b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user=res.user;
    await addDoc(collection(db, "user"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });
    } catch (error) { 
        console.log(error);
        alert(error.message);
  }
}

const login = async (email, password) => {
    try {
        signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        alert(error.message);
    }   
}

const logout = ()=>{
    signOut(auth);
}
export { auth, db, signup, login, logout };