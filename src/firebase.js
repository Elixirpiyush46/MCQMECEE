import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBRE6CoycZheOqqc4kyWi-tSUg8EhQJ3Kk",
  authDomain: "mecee-study-hub.firebaseapp.com",
  projectId: "mecee-study-hub",
  storageBucket: "mecee-study-hub.firebasestorage.app",
  messagingSenderId: "698177304958",
  appId: "1:698177304958:web:ff5650e6dd469ea0669b2f",
  measurementId: "G-CJKS2HSSD7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);

// Configure account selection prompt on Google sign-in
googleProvider.setCustomParameters({ prompt: 'select_account' });

// Add your admin Firebase UID(s) and/or admin email(s)
export const ADMIN_UIDS = [];
export const ADMIN_EMAILS = [ 'piyushbaral7@gmail.com' ];

export function isAdminUser(user) {
  if (!user) return false;
  const uidMatch = ADMIN_UIDS.includes(user.uid);
  const emailMatch = user.email
    ? ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(user.email.toLowerCase())
    : false;
  return uidMatch || emailMatch;
}

export function signInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function signOutUser() {
  return signOut(auth);
}

export { onAuthStateChanged };