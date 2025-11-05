import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAlzZD3Ih98ICPaYz5SPHhp0lpTJAcAERY",
  authDomain: "discipletrack-2646a.firebaseapp.com",
  projectId: "discipletrack-2646a",
  storageBucket: "discipletrack-2646a.firebasestorage.app",
  messagingSenderId: "130603069105",
  appId: "1:130603069105:web:8625f374ee7118348b3c90"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
