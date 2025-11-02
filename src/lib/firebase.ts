import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';
// getDatabase and connectDatabaseEmulator are GONE

// Keys are loaded securely from .env
const firebaseConfig = {
  apiKey: process.env.REACT_APP_API_KEY,
  authDomain: process.env.REACT_APP_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_PROJECT_ID,
  storageBucket: process.env.REACT_APP_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_APP_ID,
  // databaseURL is GONE
};

// Initialize Firebase services
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const functions = getFunctions(app);
// rtdb is GONE

// Local emulator connection for Firestore and Functions (kept for dev environment)
if (process.env.NODE_ENV === 'development') {
    // We only need the Firestore connection if you're using the emulator suite
    // (We comment it out as it often causes local issues if not set up correctly)
    // connectFirestoreEmulator(db, 'localhost', 8080);
    console.log("Using live Firebase services in development mode (recommended).");
}

export { auth, db, functions }; // RTDB is GONE