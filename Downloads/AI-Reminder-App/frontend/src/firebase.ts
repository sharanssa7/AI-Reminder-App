import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDHPzEVDaGEC-_aW6JciDi5Pvh-XURpvEM",
  authDomain: "ai-reminder-app-3dbbc.firebaseapp.com",
  databaseURL:
    "https://ai-reminder-app-3dbbc-default-rtdb.firebaseio.com",
  projectId: "ai-reminder-app-3dbbc",
  storageBucket:
    "ai-reminder-app-3dbbc.firebasestorage.app",
  messagingSenderId: "470302108496",
  appId:
    "1:470302108496:web:5b95e822b018509e469a55",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);