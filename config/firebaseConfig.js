import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence, getAuth } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyC4qhuZ461-o1KZG3ZRcitGRBZCEK4IrkE",
  authDomain: "dine-time-app-ce4a1.firebaseapp.com",
  projectId: "dine-time-app-ce4a1",
  storageBucket: "dine-time-app-ce4a1.appspot.com",
  messagingSenderId: "1046085309785",
  appId: "1:1046085309785:web:7a984e3834714badb7a848",
  measurementId: "G-KQ9VN11QLB",
};

// Check if Firebase app is already initialized
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firestore
const db = getFirestore(app);

// Initialize Auth with AsyncStorage persistence, but only once
let auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch (error) {
  if (error.code === "auth/already-initialized") {
    auth = getAuth(app);
  } else {
    throw error;
  }
}

export { app, auth, db };
