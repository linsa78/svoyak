// Вставь сюда свой firebaseConfig из Firebase Console
// Project settings → Your apps → SDK setup and configuration

const firebaseConfig = {
  apiKey: "ВСТАВЬ_СВОЙ_API_KEY",
  authDomain: "твой-проект.firebaseapp.com",
  databaseURL: "https://твой-проект-default-rtdb.firebaseio.com",
  projectId: "твой-проект",
  storageBucket: "твой-проект.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:xxxxxxxx"
};

// Инициализация
firebase.initializeApp(firebaseConfig);
const db = firebase.database();
