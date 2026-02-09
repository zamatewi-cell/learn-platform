import request from '../utils/request';
import type { Course, Pagination } from '../types/course';

export const getCourses = (page = 1, size = 10) => {
  return request<Pagination<Course>>({
    url: '/course/courses',
    method: 'get',
    params: { page, size },
  });
};

export const getCourse = (id: number) => {
  return request<Course>({
    url: `/course/courses/${id}`,
    method: 'get',
  });
};

export const createCourse = (data: Partial<Course>) => {
  return request<Course>({
    url: '/course/courses',
    method: 'post',
    data,
  });
};

export const updateCourse = (id: number, data: Partial<Course>) => {
  return request<Course>({
    url: `/course/courses/${id}`,
    method: 'put',
    data,
  });
};

export const deleteCourse = (id: number) => {
  return request<void>({
    url: `/course/courses/${id}`,
    method: 'delete',
  });
};
