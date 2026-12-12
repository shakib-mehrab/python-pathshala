import { ArrowRight } from "lucide-react";
import { PyBot } from "../components/Icons";
import { useState } from "react";
import { setName } from "../lib/progress";
import { authErrorBn, signIn, signUp } from "../lib/auth";
import { ThemeToggle } from "../components/TopBar";

const input =
  "w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-lg outline-none focus:border-blue";

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="card p-8 sm:p-10 max-w-md w-full text-center pop">
        <PyBot className="size-24 mx-auto" float />
        <h1 className="text-3xl font-bold mt-4">পাইথন পাঠশালা</h1>
        <p className="text-soft mt-2 text-lg">আমি পাইবট। চলো একসাথে Python শিখি!</p>
        {children}
      </div>
    </div>
  );
}

/** Used when Firebase is not set up: just asks for a name. */
export function Welcome() {
  const [name, setN] = useState("");
  return (
    <Shell>
      <form
        className="mt-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (name.trim()) setName(name.trim());
        }}
      >
        <label className="block text-left font-semibold mb-2">তোমার নাম কী?</label>
        <input autoFocus value={name} onChange={(e) => setN(e.target.value)} placeholder="যেমন: রাফি" className={input} />
        <button className="btn-primary w-full mt-5 text-lg" disabled={!name.trim()}>
          শুরু করি <ArrowRight className="size-5" />
        </button>
      </form>
    </Shell>
  );
}

/** Log in / sign up with email and password. */
export function AuthScreen() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setN] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (mode === "up" && !name.trim()) return setError("তোমার নাম লেখো।");
    setBusy(true);
    try {
      if (mode === "up") await signUp(name.trim(), email.trim(), password);
      else await signIn(email.trim(), password);
    } catch (err) {
      setError(authErrorBn(err));
    }
    setBusy(false);
  }

  return (
    <Shell>
      <div className="mt-7 grid grid-cols-2 rounded-2xl bg-surface2 p-1 font-semibold">
        {(["in", "up"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => {
              setMode(m);
              setError("");
                      }}
            className={`rounded-xl py-2 cursor-pointer transition ${mode === m ? "bg-surface shadow text-ink" : "text-soft"}`}
          >
            {m === "in" ? "লগ ইন" : "নতুন অ্যাকাউন্ট"}
          </button>
        ))}
      </div>

      <form className="mt-5 space-y-3 text-left" onSubmit={submit}>
        {mode === "up" && (
          <input value={name} onChange={(e) => setN(e.target.value)} placeholder="তোমার নাম" className={input} autoComplete="name" />
        )}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ইমেইল"
          className={input}
          autoComplete="email"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={mode === "up" ? "পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)" : "পাসওয়ার্ড"}
          className={input}
          autoComplete={mode === "up" ? "new-password" : "current-password"}
        />
        {error && <p className="text-coral font-semibold">{error}</p>}
        <button className="btn-primary w-full text-lg" disabled={busy}>
          {busy ? "একটু দাঁড়াও..." : mode === "up" ? "অ্যাকাউন্ট খুলি" : "ঢুকি"}
        </button>
      </form>
    </Shell>
  );
}

export function Splash() {
  return (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <PyBot className="size-20 mx-auto" float />
        <p className="text-soft mt-3 animate-pulse">লোড হচ্ছে...</p>
      </div>
    </div>
  );
}
