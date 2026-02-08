import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';



 const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY|| "AIzaSyAhMvWPMNtFLHBkkeMeBCfTrpuNMfmoKjw",
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMKEY|| "clone-zalo-84305.firebaseapp.com",
    projectId: import.meta.env.VITE_FIREBASE_PROJECTKEY|| "clone-zalo-84305",
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKEY|| "clone-zalo-84305.appspot.com",
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDERKEY|| "952252942284",
    appId: import.meta.env.VITE_FIREBASE_APPKEY|| "1:952252942284:web:37adfbcc3c743eaea47f69",
    measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENTKEY|| "G-RLV8SCGZJG",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

