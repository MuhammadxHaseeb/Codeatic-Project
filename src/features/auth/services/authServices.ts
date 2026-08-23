import {
    createUserWithEmailAndPassword,
    signOut as fbSignOut,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    type User as FirebaseUser,
} from "firebase/auth";
import {
    doc,
    getDoc,
    serverTimestamp,
    setDoc,
    type FieldValue,
} from "firebase/firestore";

import { auth, db } from "../../../config/firebase";
import type {
    AuthError,
    AuthErrorCode,
    AuthProvider,
    NewUserDocument,
    User,
} from "../models/User";

/* ---------- error mapping (rule 5: codes stop here) ---------- */

const CODE_MAP: Record<string, AuthErrorCode> = {
  "auth/email-already-in-use": "email_already_in_use",
  "auth/invalid-email": "invalid_email",
  "auth/weak-password": "weak_password",
  "auth/wrong-password": "wrong_password",
  "auth/invalid-credential": "wrong_password",
  "auth/user-not-found": "user_not_found",
  "auth/too-many-requests": "too_many_requests",
  "auth/network-request-failed": "network_failed",
};

const MESSAGES: Record<AuthErrorCode, string> = {
  email_already_in_use: "That email already has an account.",
  invalid_email: "Enter a valid email address.",
  weak_password: "Use at least 8 characters.",
  wrong_password: "That email and password do not match.",
  user_not_found: "That email and password do not match.",
  too_many_requests: "Too many attempts. Try again in a few minutes.",
  network_failed: "No connection. Check your network and try again.",
  cancelled: "Sign-in was cancelled.",
  unknown: "Something went wrong. Please try again.",
};

function toAuthError(e: unknown): AuthError {
  const raw = typeof e === "object" && e && "code" in e ? String(e.code) : "";
  const code = CODE_MAP[raw] ?? "unknown";
  return { code, message: MESSAGES[code] };
}

/* ---------- mapping Firebase's user onto ours ---------- */

function toUser(
  fb: FirebaseUser,
  provider: AuthProvider,
  entitlement: "free" | "paid" = "free",
): User {
  return {
    uid: fb.uid,
    email: fb.email,
    provider,
    createdAt: Date.now(),
    entitlement,
  };
}

/* ---------- public API ---------- */

export async function signUpWithEmail(
  email: string,
  password: string,
): Promise<User> {
  try {
    const cred = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password,
    );
    const user = toUser(cred.user, "password");
    await writeUserDocument(user);
    return user;
  } catch (e) {
    throw toAuthError(e);
  }
}

export async function signInWithEmail(
  email: string,
  password: string,
): Promise<User> {
  try {
    const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
    return await fetchUser(cred.user);
  } catch (e) {
    throw toAuthError(e);
  }
}

export async function sendReset(email: string): Promise<void> {
  try {
    await sendPasswordResetEmail(auth, email.trim());
  } catch (e) {
    const err = toAuthError(e);
    if (err.code === "user_not_found" || err.code === "invalid_email") return;
    throw err;
  }
}

export async function signOut(): Promise<void> {
  try {
    await fbSignOut(auth);
  } catch (e) {
    throw toAuthError(e);
  }
}

/* ---------- Firestore user document ---------- */

async function writeUserDocument(user: User): Promise<void> {
  const { uid, ...rest } = user;
  const payload: Omit<NewUserDocument, "createdAt"> & {
    createdAt: FieldValue;
  } = {
    ...rest,
    createdAt: serverTimestamp(),
  };
  await setDoc(doc(db, "users", uid), payload, { merge: true });
}

async function fetchUser(fb: FirebaseUser): Promise<User> {
  const snap = await getDoc(doc(db, "users", fb.uid));
  if (!snap.exists()) {
    const user = toUser(fb, "password");
    await writeUserDocument(user);
    return user;
  }
  const d = snap.data();
  return {
    uid: fb.uid,
    email: fb.email,
    provider: (d.provider ?? "password") as AuthProvider,
    createdAt: d.createdAt?.toMillis?.() ?? Date.now(),
    entitlement: d.entitlement === "paid" ? "paid" : "free",
  };
}
