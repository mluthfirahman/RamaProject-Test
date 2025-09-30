// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCpPEt0L4RqA4js5DSbK98DFH1JKkx21Ls",
  authDomain: "rama-project-test.firebaseapp.com",
  projectId: "rama-project-test",
  storageBucket: "rama-project-test.firebasestorage.app",
  messagingSenderId: "919781061459",
  appId: "1:919781061459:web:4ac4f7244d067b4bfae7a6",
  measurementId: "G-ZJJTV2MJ55"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);