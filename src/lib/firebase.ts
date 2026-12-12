import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, getDoc, getFirestore, serverTimestamp, setDoc } from "firebase/firestore";
import { useSyncExternalStore } from "react";
import { attachUser, detachUser, onProgressChange, type Progress } from "./progress";

const env = import.meta.env;
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};

/** Without Firebase keys the site still works, saving progress only in this browser. */
export const firebaseEnabled = Boolean(config.apiKey && config.projectId);

const app = firebaseEnabled ? initializeApp(config) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;

// ---------- auth state ----------
export type AuthState = { status: "loading" } | { status: "out" } | { status: "in"; user: User };

let authState: AuthState = firebaseEnabled ? { status: "loading" } : { status: "out" };
const listeners = new Set<() => void>();
const setAuth = (s: AuthState) => {
  authState = s;
  listeners.forEach((l) => l());
};

let pushTimer: ReturnType<typeof setTimeout> | undefined;
let currentUid: string | null = null;

if (auth && db) {
  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      currentUid = null;
      detachUser();
      setAuth({ status: "out" });
      return;
    }
    setAuth({ status: "loading" });
    let remote: Partial<Progress> | null = null;
    try {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) remote = snap.data() as Partial<Progress>;
    } catch (e) {
      console.warn("Could not load progress from Firebase", e);
    }
    currentUid = user.uid;
    attachUser(user.uid, remote, user.displayName ?? "");
    setAuth({ status: "in", user });
  });

  // push local changes to Firestore (debounced)
  onProgressChange((p) => {
    if (!currentUid) return;
    const uid = currentUid;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      setDoc(doc(db, "users", uid), { ...p, updatedAt: serverTimestamp() }).catch((e) =>
        console.warn("Could not save progress to Firebase", e),
      );
    }, 1500);
  });
}

export function useAuth(): AuthState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => authState,
  );
}

// ---------- actions ----------
export async function signUp(name: string, email: string, password: string) {
  const cred = await createUserWithEmailAndPassword(auth!, email, password);
  await updateProfile(cred.user, { displayName: name });
  // onAuthStateChanged may have fired before the name was set
  attachUser(cred.user.uid, null, name);
}

export const signIn = (email: string, password: string) => signInWithEmailAndPassword(auth!, email, password);
export const resetPassword = (email: string) => sendPasswordResetEmail(auth!, email);
export const logOut = () => signOut(auth!);

export function authErrorBn(e: unknown): string {
  const code = (e as { code?: string })?.code ?? "";
  const map: Record<string, string> = {
    "auth/invalid-email": "ইমেইলটা ঠিক নেই।",
    "auth/missing-email": "ইমেইল লেখো।",
    "auth/missing-password": "পাসওয়ার্ড লেখো।",
    "auth/weak-password": "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
    "auth/email-already-in-use": "এই ইমেইলে আগেই অ্যাকাউন্ট আছে। লগ ইন করো।",
    "auth/invalid-credential": "ইমেইল বা পাসওয়ার্ড ভুল।",
    "auth/wrong-password": "পাসওয়ার্ড ভুল।",
    "auth/user-not-found": "এই ইমেইলে কোনো অ্যাকাউন্ট নেই।",
    "auth/too-many-requests": "অনেকবার চেষ্টা হয়েছে। একটু পরে আবার চেষ্টা করো।",
    "auth/network-request-failed": "ইন্টারনেট কানেকশন দেখো।",
  };
  return map[code] ?? "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করো।";
}
