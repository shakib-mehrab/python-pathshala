import { useSyncExternalStore } from "react";
import { attachUser, detachUser, onProgressChange, type Progress } from "./progress";

export type User = { name: string; email: string };
export type AuthState =
  | { status: "loading" }
  | { status: "out" }
  | { status: "in"; user: User }
  /** server has no database configured: progress stays in this browser */
  | { status: "local" };

let state: AuthState = { status: "loading" };
const listeners = new Set<() => void>();
const set = (s: AuthState) => {
  state = s;
  listeners.forEach((l) => l());
};

export function useAuth(): AuthState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

class ApiError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(path, {
      method,
      credentials: "same-origin",
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("network");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error ?? `http_${res.status}`);
  return data as T;
}

type Session = { user: User; progress: Partial<Progress> | null };

function enter(s: Session) {
  attachUser(s.user.email, s.progress, s.user.name);
  set({ status: "in", user: s.user });
}

// check the session once on load
(async () => {
  try {
    enter(await api<Session>("/api/me"));
  } catch (e) {
    const code = (e as ApiError).code;
    set(code === "signed_out" ? { status: "out" } : { status: "local" });
  }
})();

// save progress to the server (debounced)
let timer: ReturnType<typeof setTimeout> | undefined;
onProgressChange((p) => {
  if (state.status !== "in") return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    api("/api/progress", "PUT", p).catch((e) => console.warn("Could not save progress", e));
  }, 1500);
});

export async function signUp(name: string, email: string, password: string) {
  enter(await api<Session>("/api/auth/signup", "POST", { name, email, password }));
}

export async function signIn(email: string, password: string) {
  enter(await api<Session>("/api/auth/login", "POST", { email, password }));
}

export async function logOut() {
  clearTimeout(timer);
  await api("/api/auth/logout", "POST").catch(() => {});
  detachUser();
  set({ status: "out" });
}

export function authErrorBn(e: unknown): string {
  const map: Record<string, string> = {
    missing_name: "তোমার নাম লেখো।",
    invalid_email: "ইমেইলটা ঠিক নেই।",
    weak_password: "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।",
    invalid_password: "পাসওয়ার্ডটা অনেক লম্বা।",
    email_in_use: "এই ইমেইলে আগেই অ্যাকাউন্ট আছে। লগ ইন করো।",
    invalid_credential: "ইমেইল বা পাসওয়ার্ড ভুল।",
    network: "ইন্টারনেট কানেকশন দেখো।",
  };
  return map[(e as ApiError)?.code] ?? "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করো।";
}
