import { ArrowLeft, ArrowRight, BookOpen, Check, CircleHelp, Eye, FileCode2, Info, Lightbulb, Lock, Play, RotateCcw, Star, Target, Trophy } from "lucide-react";
import { ChapterIcon, PyBot } from "../components/Icons";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { allLessons, findLesson, XP_LESSON, XP_PROJECT } from "../content/course";
import type { Lesson, Quiz } from "../content/types";
import { completeLesson, isUnlocked, saveCode, useProgress } from "../lib/progress";
import { loadPython, runPython, type RunResult } from "../lib/python";
import { go } from "../lib/router";
import { Rich } from "../components/Rich";
import { CodeBlock } from "../components/CodeBlock";
import { CodeEditor } from "../components/CodeEditor";
import { Output, type OutputState } from "../components/Output";
import { TopBar } from "../components/TopBar";

export function LessonView({ id }: { id: string }) {
  const p = useProgress();
  const found = findLesson(id);
  if (!found) {
    go("");
    return null;
  }
  if (!isUnlocked(p, found.index)) {
    return (
      <div className="min-h-screen grid place-items-center p-6 text-center">
        <div className="card p-8 max-w-sm">
          <Lock className="size-12 mx-auto text-soft" />
          <p className="mt-3 text-lg font-semibold">আগের ধাপটা আগে শেষ করো!</p>
          <button className="btn-blue mt-5" onClick={() => go("")}><ArrowLeft className="size-4" /> ফিরে যাও</button>
        </div>
      </div>
    );
  }
  return <LessonInner key={id} id={id} />;
}

function LessonInner({ id }: { id: string }) {
  const p = useProgress();

  const { lesson, chapter, index } = findLesson(id)!;
  const isProject = chapter.kind === "project";
  const stepNo = chapter.lessons.indexOf(lesson) + 1;
  const next = allLessons[index + 1];
  const isLastOfProject = isProject && stepNo === chapter.lessons.length;

  const [code, setCode] = useState(() => p.code[lesson.id] ?? lesson.starter);
  const [out, setOut] = useState<OutputState>({ kind: "empty" });
  const [busy, setBusy] = useState(false);
  const [fails, setFails] = useState(0);
  const [hintsShown, setHintsShown] = useState(0);
  const [usedSolution, setUsedSolution] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);
  const [pyReady, setPyReady] = useState(false);

  useEffect(() => {
    loadPython().then(() => setPyReady(true)).catch(() => {});
  }, []);

  // autosave code
  useEffect(() => {
    const t = setTimeout(() => saveCode(lesson.id, code), 400);
    return () => clearTimeout(t);
  }, [code, lesson.id]);

  async function ensurePy() {
    if (!pyReady) setOut({ kind: "loading", text: "Python চালু হচ্ছে... (প্রথমবার একটু সময় লাগে)" });
    try {
      await loadPython();
      setPyReady(true);
      return true;
    } catch {
      setOut({ kind: "loading", text: "Python চালু হয়নি। ইন্টারনেট কানেকশন দেখো, তারপর আবার চেষ্টা করো।" });
      return false;
    }
  }

  async function onRun() {
    setBusy(true);
    if (await ensurePy()) {
      const result = await runPython(code);
      setOut({ kind: "run", result });
    }
    setBusy(false);
  }

  async function onCheck() {
    setBusy(true);
    if (!(await ensurePy())) return setBusy(false);
    let shown: RunResult | null = null;
    for (const t of lesson.tests) {
      const r = await runPython(code, { inputs: t.inputs ?? [], pre: t.pre, check: t.check });
      if (r.error?.type === "EOFError") {
        r.error = null;
        r.fail = `প্রোগ্রাম যতবার প্রশ্ন করার কথা, তার চেয়ে বেশি input() চাইছে।`;
      }
      if (r.error || r.fail) {
        shown = r;
        break;
      }
    }
    setBusy(false);
    if (shown) {
      setFails((f) => f + 1);
      setOut({ kind: "fail", result: shown, message: shown.fail ?? "" });
      setShake(true);
      setTimeout(() => setShake(false), 650);
      return;
    }
    const base = isProject ? XP_PROJECT : XP_LESSON;
    completeLesson(lesson.id, usedSolution ? Math.ceil(base / 2) : base);
    setOut({ kind: "pass" });
    setSuccess(true);
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 } });
  }

  function goNext() {
    if (isLastOfProject) go(`cert/${chapter.id}`);
    else if (next) go(`lesson/${next.lesson.id}`);
    else go("");
  }

  const canShowSolution = fails >= 2 || hintsShown >= lesson.hints.length;

  return (
    <div className="min-h-screen lg:h-screen flex flex-col">
      <TopBar
        left={
          <>
            <button onClick={() => go("")} className="btn-ghost !px-3 !py-2 !rounded-xl text-sm" title="হোমে ফেরো">
              <ArrowLeft className="size-4" /> হোম
            </button>
            <div className="min-w-0">
              <div className="text-xs text-soft font-semibold truncate flex items-center">
                <ChapterIcon name={chapter.icon} className="inline size-3.5 -mt-0.5 mr-1" />{chapter.title}
              </div>
              <div className="font-bold truncate">{lesson.title}</div>
            </div>
            <StepDots total={chapter.lessons.length} current={stepNo} doneIds={chapter.lessons.map((l) => !!p.done[l.id])} />
          </>
        }
      />

      <div className="flex-1 min-h-0 mx-auto w-full max-w-[1400px] grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-4 p-4">
        {/* LEFT: story + learn + task */}
        <div className="lg:overflow-y-auto lg:pr-2 space-y-4 pb-4">
          <StoryBubble text={lesson.story} />
          <LearnCard lesson={lesson} />
          {lesson.quiz && <QuizCard quiz={lesson.quiz} />}
          <TaskCard lesson={lesson} />
        </div>

        {/* RIGHT: editor + output */}
        <div className="flex flex-col gap-3 min-h-0 lg:h-full">
          <div className={`card overflow-hidden flex flex-col min-h-[300px] lg:min-h-0 lg:flex-[3] ${shake ? "shake" : ""}`}>
            <div className="flex items-center justify-between px-4 py-2 border-b-2 border-line bg-surface2">
              <span className="font-mono text-sm text-soft inline-flex items-center gap-1.5"><FileCode2 className="size-4" /> main.py</span>
              <button
                className="text-sm text-soft hover:text-ink cursor-pointer"
                onClick={() => {
                  if (confirm("কোড আবার শুরুর মতো করে দেবো?")) setCode(lesson.starter);
                }}
              >
                <RotateCcw className="inline size-3.5 -mt-0.5" /> আবার শুরু
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-auto">
              <CodeEditor value={code} onChange={setCode} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="btn-ghost" onClick={onRun} disabled={busy}><Play className="size-4" /> চালাও</button>
            <button className="btn-primary flex-1 sm:flex-none" onClick={onCheck} disabled={busy}>
              {busy ? "দেখছি..." : <><Check className="size-5" strokeWidth={3} /> জমা দাও</>}
            </button>
            <div className="flex-1" />
            {hintsShown < lesson.hints.length && (
              <button className="btn-ghost" onClick={() => setHintsShown((h) => h + 1)}><Lightbulb className="size-4" /> হিন্ট</button>
            )}
            {canShowSolution && (
              <button
                className="btn-ghost"
                onClick={() => {
                  if (confirm("উত্তর দেখলে এই ধাপে অর্ধেক পয়েন্ট পাবে। দেখবে?")) {
                    setCode(lesson.solution);
                    setUsedSolution(true);
                  }
                }}
              >
                <Eye className="size-4" /> উত্তর দেখাও
              </button>
            )}
          </div>

          {hintsShown > 0 && (
            <div className="rounded-2xl bg-sunbg border-2 border-sunline p-3 space-y-1.5 pop">
              {lesson.hints.slice(0, hintsShown).map((h, i) => (
                <div key={i} className="flex gap-2">
                  <Lightbulb className="size-4 mt-1 shrink-0 text-sunink" />
                  <span className="font-mono text-[15px] whitespace-pre-wrap">{h}</span>
                </div>
              ))}
            </div>
          )}

          <div className="min-h-[160px] lg:min-h-0 lg:flex-[2]">
            <Output state={out} />
          </div>
        </div>
      </div>

      {success && (
        <SuccessModal
          xp={usedSolution ? Math.ceil((isProject ? XP_PROJECT : XP_LESSON) / 2) : isProject ? XP_PROJECT : XP_LESSON}
          isLastOfProject={isLastOfProject}
          hasNext={!!next}
          onNext={goNext}
          onStay={() => setSuccess(false)}
        />
      )}
    </div>
  );
}

function StepDots({ total, current, doneIds }: { total: number; current: number; doneIds: boolean[] }) {
  return (
    <div className="hidden md:flex items-center gap-1.5 ml-2">
      {doneIds.map((d, i) => (
        <span
          key={i}
          className={`h-2.5 rounded-full transition-all ${i + 1 === current ? "w-7 bg-blue" : d ? "w-2.5 bg-mint" : "w-2.5 bg-line"}`}
        />
      ))}
      <span className="text-xs text-soft ml-1">{current}/{total}</span>
    </div>
  );
}

function StoryBubble({ text }: { text: string }) {
  return (
    <div className="flex gap-3 items-start pop">
      <PyBot className="size-14 shrink-0" float />
      <div className="relative rounded-3xl rounded-tl-md bg-blue text-white px-5 py-4 text-[17px] leading-relaxed shadow-[0_4px_0_var(--color-blue-dark)]">
        <Rich text={text} />
      </div>
    </div>
  );
}

function LearnCard({ lesson }: { lesson: Lesson }) {
  return (
    <section className="card p-5 space-y-4">
      <h3 className="font-bold text-soft text-sm tracking-wide"><span className="inline-flex items-center gap-1.5"><BookOpen className="size-4" /> শেখো</span></h3>
      {lesson.learn.map((b, i) => {
        if (b.t === "p") return <p key={i} className="leading-relaxed"><Rich text={b.text} /></p>;
        if (b.t === "code") return <CodeBlock key={i} code={b.code} run={b.run} />;
        if (b.t === "tip")
          return (
            <div key={i} className="rounded-2xl bg-mintbg border-2 border-mintline px-4 py-3 flex gap-2">
              <Info className="size-5 mt-0.5 shrink-0 text-mint-dark" />
              <span className="leading-relaxed"><Rich text={b.text} /></span>
            </div>
          );
        return (
          <ul key={i} className="space-y-2">
            {b.items.map((it, j) => (
              <li key={j} className="flex gap-2.5 leading-relaxed">
                <span className="mt-2.5 size-2 rounded-full bg-blue shrink-0" />
                <span><Rich text={it} /></span>
              </li>
            ))}
          </ul>
        );
      })}
    </section>
  );
}

function QuizCard({ quiz }: { quiz: Quiz }) {
  const [picked, setPicked] = useState<number | null>(null);
  const right = picked === quiz.answer;
  return (
    <section className="card p-5">
      <h3 className="font-bold text-soft text-sm tracking-wide mb-3"><span className="inline-flex items-center gap-1.5"><CircleHelp className="size-4" /> ছোট্ট প্রশ্ন</span></h3>
      <p className="font-semibold mb-3"><Rich text={quiz.q} /></p>
      <div className="grid gap-2">
        {quiz.options.map((o, i) => {
          const state =
            picked === null ? "" : i === quiz.answer && right ? "right" : i === picked ? "wrong" : "";
          return (
            <button
              key={i}
              disabled={right}
              onClick={() => setPicked(i)}
              className={`text-left rounded-2xl border-2 px-4 py-2.5 font-semibold transition cursor-pointer ${
                state === "right"
                  ? "bg-mint/10 border-mint text-mint-dark"
                  : state === "wrong"
                    ? "bg-coral/10 border-coral text-coral shake"
                    : "bg-surface border-line hover:border-blue"
              }`}
            >
              <span className="font-mono">{o}</span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <p className={`mt-3 pop ${right ? "text-mint-dark" : "text-coral"}`}>
          {right ? "ঠিক! " : "আবার ভাবো। "}
          {right && <Rich text={quiz.explain} />}
        </p>
      )}
    </section>
  );
}

function TaskCard({ lesson }: { lesson: Lesson }) {
  return (
    <section className="rounded-3xl border-2 border-sunline bg-sunbg p-5">
      <h3 className="font-bold text-sunink text-sm tracking-wide mb-3"><span className="inline-flex items-center gap-1.5"><Target className="size-4" /> তোমার কাজ</span></h3>
      <ol className="space-y-2.5">
        {lesson.task.map((t, i) => (
          <li key={i} className="flex gap-3 leading-relaxed">
            <span className="size-7 shrink-0 rounded-full bg-sun text-[#1f2340] font-bold grid place-items-center text-sm">
              {i + 1}
            </span>
            <span className="pt-0.5"><Rich text={t} /></span>
          </li>
        ))}
      </ol>
      <p className="text-sm text-sunink mt-4">লেখা শেষ হলে <b>জমা দাও</b> চাপো।</p>
    </section>
  );
}

function SuccessModal({
  xp,
  isLastOfProject,
  hasNext,
  onNext,
  onStay,
}: {
  xp: number;
  isLastOfProject: boolean;
  hasNext: boolean;
  onNext: () => void;
  onStay: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const cheers = ["দারুণ!", "অসাধারণ!", "সাবাশ!", "একদম ঠিক!", "তুমি তো জিনিয়াস!"];
  const [cheer] = useState(() => cheers[Math.floor(Math.random() * cheers.length)]);
  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm grid place-items-center p-4">
      <div className="card p-8 max-w-sm w-full text-center pop">
        {isLastOfProject ? <Trophy className="size-16 mx-auto text-sun" /> : <PyBot className="size-24 mx-auto" float />}
        <h2 className="text-3xl font-bold mt-3">{isLastOfProject ? "প্রজেক্ট শেষ!" : cheer}</h2>
        <div className="mt-3 inline-block rounded-full bg-sunbg text-sunink font-bold px-4 py-1.5">
          <Star className="inline size-4 -mt-1 fill-current" /> +{xp}
        </div>
        {isLastOfProject && <p className="text-soft mt-3">তুমি নিজে একটা পুরো প্রোগ্রাম বানিয়েছো!</p>}
        <div className="mt-6 grid gap-2">
          <button ref={ref} className="btn-primary text-lg" onClick={onNext}>
            {isLastOfProject ? "সার্টিফিকেট দেখো" : hasNext ? "পরের ধাপ" : "হোমে যাও"} <ArrowRight className="size-5" />
          </button>
          <button className="text-soft text-sm py-2 cursor-pointer hover:text-ink" onClick={onStay}>
            এখানেই থাকি
          </button>
        </div>
      </div>
    </div>
  );
}
