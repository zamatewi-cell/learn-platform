import request from '../utils/request';
import type { Chapter, CourseStructure, Lesson, LessonType } from '../types/courseContent';

export const getCourseStructure = (courseId: number) => {
  return request<CourseStructure>({
    url: `/course/courses/${courseId}/structure`,
    method: 'get',
  });
};

export const listChapters = (courseId: number) => {
  return request<Chapter[]>({
    url: `/course/courses/${courseId}/chapters`,
    method: 'get',
  });
};

export const createChapter = (courseId: number, payload: Pick<Chapter, 'title'> & Partial<Pick<Chapter, 'sortOrder'>>) => {
  return request<Chapter>({
    url: `/course/courses/${courseId}/chapters`,
    method: 'post',
    data: payload,
  });
};

export const updateChapter = (chapterId: number, payload: Partial<Pick<Chapter, 'title' | 'sortOrder'>>) => {
  return request<Chapter>({
    url: `/course/chapters/${chapterId}`,
    method: 'put',
    data: payload,
  });
};

export const deleteChapter = (chapterId: number) => {
  return request<void>({
    url: `/course/chapters/${chapterId}`,
    method: 'delete',
  });
};

export const listLessons = (chapterId: number) => {
  return request<Lesson[]>({
    url: `/course/chapters/${chapterId}/lessons`,
    method: 'get',
  });
};

export const createLesson = (
  chapterId: number,
  payload: {
    title: string;
    type: LessonType;
    videoUrl?: string;
    content?: string;
    duration?: number;
    sortOrder?: number;
  }
) => {
  return request<Lesson>({
    url: `/course/chapters/${chapterId}/lessons`,
    method: 'post',
    data: payload,
  });
};

export const updateLesson = (
  lessonId: number,
  payload: Partial<Pick<Lesson, 'title' | 'type' | 'videoUrl' | 'content' | 'duration' | 'sortOrder'>>
) => {
  return request<Lesson>({
    url: `/course/lessons/${lessonId}`,
    method: 'put',
    data: payload,
  });
};

export const deleteLesson = (lessonId: number) => {
  return request<void>({
    url: `/course/lessons/${lessonId}`,
    method: 'delete',
  });
};

