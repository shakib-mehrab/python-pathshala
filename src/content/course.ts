import { ch1, ch2, ch3, ch4 } from "./basics";
import { ch5, ch6, ch7, ch8 } from "./more";
import { p1, p2, p3, p4 } from "./projects";
import type { Chapter, Lesson } from "./types";

export const course: Chapter[] = [ch1, ch2, ch3, p1, ch4, p2, ch5, ch6, ch7, p3, ch8, p4];

export type FlatLesson = { lesson: Lesson; chapter: Chapter; index: number };

export const allLessons: FlatLesson[] = course.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({ lesson, chapter, index: 0 })),
).map((x, index) => ({ ...x, index }));

export function findLesson(id: string): FlatLesson | undefined {
  return allLessons.find((x) => x.lesson.id === id);
}

export const XP_LESSON = 10;
export const XP_PROJECT = 20;
