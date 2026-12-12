import { Flame, Moon, Star, Sun } from "lucide-react";
import type { ReactNode } from "react";
import { streakNow, totalXp, useProgress } from "../lib/progress";
import { toggleTheme, useDark } from "../lib/theme";

export function ThemeToggle() {
  const dark = useDark();
  return (
    <button
      onClick={toggleTheme}
      title={dark ? "আলো মোড" : "অন্ধকার মোড"}
      className="size-9 rounded-full grid place-items-center bg-surface2 hover:brightness-95 cursor-pointer text-ink"
    >
      {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
}

export function Stats() {
  const p = useProgress();
  return (
    <div className="flex items-center gap-2 text-[15px] font-bold">
      <span className="inline-flex items-center gap-1 rounded-full bg-firebg text-[#e8701a] px-3 py-1" title="টানা কয়দিন শিখছো">
        <Flame className="size-4" /> {streakNow(p)}
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-sunbg text-sunink px-3 py-1" title="তোমার পয়েন্ট">
        <Star className="size-4 fill-current" /> {totalXp(p)}
      </span>
    </div>
  );
}

export function TopBar({ left, right }: { left: ReactNode; right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 bg-paper/90 backdrop-blur border-b-2 border-line">
      <div className="mx-auto max-w-[1400px] px-4 h-16 flex items-center justify-between gap-3">
        <div className="min-w-0 flex items-center gap-3">{left}</div>
        <div className="flex items-center gap-2 shrink-0">
          <Stats />
          <ThemeToggle />
          {right}
        </div>
      </div>
    </header>
  );
}
