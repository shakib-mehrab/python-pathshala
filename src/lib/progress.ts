import { useSyncExternalStore } from "react";
import { allLessons } from "../content/course";

export type Progress = {
  name: string;
  /** name in English, for the certificate */
  nameEn: string;
  done: Record<string, { xp: number; at: number }>;
  code: Record<string, string>;
  streak: { count: number; last: string };
};

const BASE_KEY = "python-pathshala-v1";
const empty: Progress = { name: "", nameEn: "", done: {}, code: {}, streak: { count: 0, last: "" } };

let key = BASE_KEY;
let state: Progress = load(key);
const listeners = new Set<() => void>();
const changeHooks = new Set<(p: Progress) => void>();

function load(k: string): Progress {
  try {
    const raw = localStorage.getItem(k);
    if (raw) return { ...empty, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { ...empty };
}

function save(next: Progress, notifyRemote = true) {
  state = next;
  localStorage.setItem(key, JSON.stringify(state));
  listeners.forEach((l) => l());
  if (notifyRemote) changeHooks.forEach((h) => h(state));
}

/** Combine progress saved on this device with progress saved online. */
function merge(a: Progress, b: Partial<Progress> | null): Progress {
  if (!b) return a;
  const done = { ...(b.done ?? {}) };
  for (const [id, d] of Object.entries(a.done)) {
    const o = done[id];
    done[id] = o ? { xp: Math.max(o.xp, d.xp), at: Math.min(o.at, d.at) } : d;
  }
  const bs = b.streak ?? empty.streak;
  return {
    name: b.name || a.name,
    nameEn: b.nameEn || a.nameEn,
    done,
    code: { ...a.code, ...(b.code ?? {}) },
    streak: bs.last >= a.streak.last ? bs : a.streak,
  };
}

/** Called when a student logs in. */
export function attachUser(uid: string, remote: Partial<Progress> | null, displayName: string) {
  key = `${BASE_KEY}-${uid}`;
  const merged = merge(load(key), remote);
  if (!merged.name && displayName) merged.name = displayName;
  save(merged);
}

/** Called when a student logs out. */
export function detachUser() {
  key = BASE_KEY;
  save({ ...empty }, false);
}

export function onProgressChange(fn: (p: Progress) => void) {
  changeHooks.add(fn);
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

export function getProgress() {
  return state;
}

export function setName(name: string) {
  save({ ...state, name });
}

export function setNameEn(nameEn: string) {
  save({ ...state, nameEn });
}

export function saveCode(id: string, code: string) {
  if (state.code[id] === code) return;
  save({ ...state, code: { ...state.code, [id]: code } });
}

const today = () => new Date().toISOString().slice(0, 10);

export function completeLesson(id: string, xp: number) {
  const d = today();
  let { count, last } = state.streak;
  if (last !== d) {
    const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    count = last === y ? count + 1 : 1;
    last = d;
  }
  const prev = state.done[id];
  save({
    ...state,
    done: { ...state.done, [id]: { xp: Math.max(prev?.xp ?? 0, xp), at: prev?.at ?? Date.now() } },
    streak: { count, last },
  });
}

export function totalXp(p: Progress) {
  return Object.values(p.done).reduce((s, d) => s + d.xp, 0);
}

export function streakNow(p: Progress) {
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  return p.streak.last === today() || p.streak.last === y ? p.streak.count : 0;
}

const unlockAll = new URLSearchParams(location.search).has("unlock");

export function isUnlocked(p: Progress, index: number) {
  if (unlockAll || index === 0) return true;
  return !!p.done[allLessons[index - 1].lesson.id];
}

export function nextLessonIndex(p: Progress) {
  const i = allLessons.findIndex((x) => !p.done[x.lesson.id]);
  return i === -1 ? allLessons.length - 1 : i;
}
