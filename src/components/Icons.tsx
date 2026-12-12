import {
  BookOpen,
  Box,
  Calculator,
  GitBranch,
  List,
  Puzzle,
  Repeat,
  Sparkles,
  Target,
  Terminal,
  Wallet,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import pybot from "../assets/pybot.svg";
import type { ChapterIcon as ChapterIconName } from "../content/types";

export const PYBOT_SRC = pybot;

/** PyBot, the course mascot. */
export function PyBot({ className = "size-12", float }: { className?: string; float?: boolean }) {
  return (
    <img
      src={pybot}
      alt="পাইবট"
      draggable={false}
      className={`${className} select-none ${float ? "bob" : ""}`}
    />
  );
}

const map: Record<ChapterIconName, LucideIcon> = {
  terminal: Terminal,
  box: Box,
  branch: GitBranch,
  repeat: Repeat,
  list: List,
  puzzle: Puzzle,
  book: BookOpen,
  sparkles: Sparkles,
  calculator: Calculator,
  target: Target,
  card: GraduationCap,
  wallet: Wallet,
};

export function ChapterIcon({ name, className = "size-6" }: { name: ChapterIconName; className?: string }) {
  const I = map[name];
  return <I className={className} strokeWidth={2.2} />;
}
