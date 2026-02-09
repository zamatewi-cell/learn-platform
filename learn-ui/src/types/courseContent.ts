import type { Course } from './course';

export interface Chapter {
  id: number;
  courseId: number;
  title: string;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type LessonType = 'VIDEO' | 'TEXT';

export interface Lesson {
  id: number;
  chapterId: number;
  title: string;
  type: LessonType;
  videoUrl?: string;
  content?: string;
  duration?: number;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface ChapterWithLessons {
  chapter: Chapter;
  lessons: Lesson[];
}

export interface CourseStructure {
  course: Course;
  chapters: ChapterWithLessons[];
}
