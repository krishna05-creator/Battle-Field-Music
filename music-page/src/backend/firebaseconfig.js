
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
//Database services
import {getFirestore} from "firebase/firestore"
const firebaseConfig = {
  apiKey: "AIzaSyB2RA5WeKk443wPY7dJquVkgnW-jo22rt0",
  authDomain: "battlelol.firebaseapp.com",
  projectId: "battlelol",
  storageBucket: "battlelol.firebasestorage.app",
  messagingSenderId: "512292645200",
  appId: "1:512292645200:web:db8630142d784c83a8a455"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export let __AUTH = getAuth(firebaseApp);

export let __DB = getFirestore(firebaseApp);
 
export default firebaseApp;

