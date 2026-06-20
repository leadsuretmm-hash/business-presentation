import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCzsHPycBP_fG8iNK99S5RRpRs9urTSlhA",
  authDomain: "businessos-ppt.firebaseapp.com",
  projectId: "businessos-ppt",
  storageBucket: "businessos-ppt.firebasestorage.app",
  messagingSenderId: "280838842246",
  appId: "1:280838842246:web:fb22b16613276436296e07",
  measurementId: "G-Z7HR6B5RXL"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
