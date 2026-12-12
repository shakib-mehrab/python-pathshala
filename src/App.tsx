import { useEffect } from "react";
import { useProgress } from "./lib/progress";
import { loadPython } from "./lib/python";
import { useRoute } from "./lib/router";
import { firebaseEnabled, useAuth } from "./lib/firebase";
import "./lib/theme";
import { AuthScreen, Splash, Welcome } from "./screens/Welcome";
import { Home } from "./screens/Home";
import { LessonView } from "./screens/LessonView";
import { Certificate } from "./screens/Certificate";
import { SelfTest } from "./screens/SelfTest";

export function App() {
  const p = useProgress();
  const route = useRoute();
  const auth = useAuth();

  // start loading Python early so the first "run" is fast
  useEffect(() => {
    loadPython().catch(() => {});
  }, []);

  if (route.page === "selftest") return <SelfTest />;
  if (firebaseEnabled) {
    if (auth.status === "loading") return <Splash />;
    if (auth.status === "out") return <AuthScreen />;
  }
  if (!p.name) return <Welcome />;
  if (route.page === "lesson") return <LessonView id={route.id} />;
  if (route.page === "cert") return <Certificate id={route.id} />;
  return <Home />;
}
