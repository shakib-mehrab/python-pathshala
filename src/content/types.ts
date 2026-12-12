export type ChapterIcon =
  | "terminal" | "box" | "branch" | "repeat" | "list" | "puzzle" | "book" | "sparkles"
  | "calculator" | "target" | "card" | "wallet";

export type Block =
  | { t: "p"; text: string }
  | { t: "code"; code: string; run?: boolean }
  | { t: "tip"; text: string }
  | { t: "list"; items: string[] };

export type Quiz = { q: string; options: string[]; answer: number; explain: string };

export type Test = {
  /** answers fed to input(), in order */
  inputs?: string[];
  /** python run before the student's code (e.g. to fix random numbers) */
  pre?: string;
  /** python asserts; can use _out, _lines, _code and the student's variables */
  check: string;
};

export type Lesson = {
  id: string;
  title: string;
  story: string;
  learn: Block[];
  quiz?: Quiz;
  task: string[];
  starter: string;
  solution: string;
  hints: string[];
  tests: Test[];
};

export type Chapter = {
  id: string;
  kind: "learn" | "project";
  icon: ChapterIcon;
  title: string;
  desc: string;
  lessons: Lesson[];
  /** for projects: what goes on the certificate / LinkedIn post */
  project?: { name: string; nameEn: string; skills: string[]; skillsEn: string[] };
};

/** Tagged template: removes the common indent so code can be written indented. */
export function py(strings: TemplateStringsArray, ...vals: unknown[]): string {
  const raw = String.raw(strings, ...vals);
  const lines = raw.replace(/^\n/, "").replace(/\n\s*$/, "").split("\n");
  const indent = Math.min(
    ...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)![0].length),
  );
  return lines.map((l) => l.slice(indent)).join("\n");
}
