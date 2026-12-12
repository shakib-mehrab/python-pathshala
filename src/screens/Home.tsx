import { ArrowRight, Award, Check, CircleCheck, Lock, LogOut, Wrench } from "lucide-react";
import { ChapterIcon, PyBot } from "../components/Icons";
import { allLessons, course } from "../content/course";
import type { Chapter } from "../content/types";
import { isUnlocked, nextLessonIndex, useProgress, type Progress } from "../lib/progress";
import { go } from "../lib/router";
import { TopBar } from "../components/TopBar";
import { logOut, useAuth } from "../lib/auth";

const indexOf = (id: string) => allLessons.findIndex((x) => x.lesson.id === id);

export function Home() {
  const p = useProgress();
  const auth = useAuth();
  const doneCount = allLessons.filter((x) => p.done[x.lesson.id]).length;
  const next = allLessons[nextLessonIndex(p)];
  const allDone = doneCount === allLessons.length;
  const pct = Math.round((doneCount / allLessons.length) * 100);

  return (
    <div className="min-h-screen pb-20">
      <TopBar
        left={
          <div className="flex items-center gap-2 font-bold text-xl">
            <PyBot className="size-9" /> পাইথন পাঠশালা
          </div>
        }
        right={
          auth.status === "in" && (
            <button
              onClick={() => confirm("বের হয়ে যাবে?") && logOut()}
              title="লগ আউট"
              className="size-9 rounded-full grid place-items-center bg-surface2 text-soft hover:text-ink cursor-pointer"
            >
              <LogOut className="size-4.5" />
            </button>
          )
        }
      />

      <main className="mx-auto max-w-3xl px-4 pt-6">
        {/* Continue card */}
        <section className="card p-6 flex flex-col sm:flex-row items-center gap-5">
          <PyBot className="size-20 shrink-0" float />
          <div className="flex-1 w-full text-center sm:text-left">
            <div className="text-soft">হাই {p.name}!</div>
            <div className="text-xl font-bold mt-0.5">
              {allDone ? "তুমি পুরো কোর্স শেষ করেছো!" : doneCount === 0 ? "চলো প্রথম লেসন শুরু করি" : `পরেরটা: ${next.lesson.title}`}
            </div>
            <div className="mt-3 h-3 rounded-full bg-line overflow-hidden">
              <div className="h-full bg-mint rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
            <div className="text-sm text-soft mt-1">{doneCount} / {allLessons.length} ধাপ শেষ</div>
          </div>
          {!allDone && (
            <button className="btn-primary text-lg shrink-0" onClick={() => go(`lesson/${next.lesson.id}`)}>
              {doneCount === 0 ? "শুরু করো" : "চালিয়ে যাও"} <ArrowRight className="size-5" />
            </button>
          )}
        </section>

        {/* Path */}
        <div className="mt-8 space-y-5">
          {course.map((ch, ci) => (
            <ChapterCard key={ch.id} ch={ch} num={ci} p={p} />
          ))}
        </div>
      </main>
    </div>
  );
}

function ChapterCard({ ch, p }: { ch: Chapter; num: number; p: Progress }) {
  const done = ch.lessons.filter((l) => p.done[l.id]).length;
  const complete = done === ch.lessons.length;
  const locked = !isUnlocked(p, indexOf(ch.lessons[0].id));
  const isProject = ch.kind === "project";

  return (
    <section
      className={`rounded-3xl border-2 p-5 transition ${
        isProject
          ? "bg-gradient-to-br from-sunbg to-sunbg2 border-sunline"
          : "bg-surface border-line"
      } ${locked ? "opacity-60" : ""}`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`size-14 shrink-0 rounded-2xl grid place-items-center text-3xl ${
            isProject ? "bg-surface/70 text-sunink" : "bg-tint text-blue"
          }`}
        >
          {locked ? <Lock className="size-6" /> : <ChapterIcon name={ch.icon} className="size-7" />}
        </div>
        <div className="flex-1 min-w-0">
          {isProject && <div className="text-xs font-bold text-sunink tracking-wide"><Wrench className="inline size-3.5 -mt-0.5" /> প্রজেক্ট</div>}
          <h2 className="text-lg font-bold leading-snug">{ch.title}</h2>
          <p className="text-soft text-[15px] leading-snug">{ch.desc}</p>
        </div>
        <div className="text-sm font-bold text-soft shrink-0">
          {complete ? <CircleCheck className="size-7 text-mint" /> : `${done}/${ch.lessons.length}`}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {ch.lessons.map((l, i) => {
          const idx = indexOf(l.id);
          const isDone = !!p.done[l.id];
          const open = isUnlocked(p, idx);
          return (
            <button
              key={l.id}
              disabled={!open}
              onClick={() => go(`lesson/${l.id}`)}
              title={l.title}
              className={`flex items-center gap-2 rounded-2xl px-3.5 py-2 text-[15px] font-semibold border-2 transition cursor-pointer disabled:cursor-not-allowed ${
                isDone
                  ? "bg-mint/10 border-mint/40 text-mint-dark"
                  : open
                    ? "bg-blue text-white border-blue shadow-[0_3px_0_var(--color-blue-dark)] hover:brightness-105"
                    : "bg-surface2 border-transparent text-soft/60"
              }`}
            >
              <span>{isDone ? <Check className="size-4" strokeWidth={3} /> : open ? i + 1 : <Lock className="size-3.5" />}</span>
              <span className="max-w-[220px] truncate">{l.title}</span>
            </button>
          );
        })}
      </div>

      {isProject && complete && (
        <button className="btn-blue mt-4 w-full sm:w-auto" onClick={() => go(`cert/${ch.id}`)}>
          <Award className="size-5" /> সার্টিফিকেট নাও আর শেয়ার করো
        </button>
      )}
    </section>
  );
}
