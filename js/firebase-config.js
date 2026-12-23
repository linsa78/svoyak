// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDsCgUkcBMmQUsdnQSFFVxDY0-jcWTlKak",
  authDomain: "svoyak-caadc.firebaseapp.com",
  databaseURL: "https://svoyak-caadc-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "svoyak-caadc",
  storageBucket: "svoyak-caadc.firebasestorage.app",
  messagingSenderId: "714194546864",
  appId: "1:714194546864:web:11219b84b5ff287e548b75",
  measurementId: "G-P5KGZXGP3K"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
