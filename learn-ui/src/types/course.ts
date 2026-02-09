export interface Course {
  id: number;
  title: string;
  subtitle?: string;
  cover?: string;
  description?: string;
  price: number;
  status: 'DRAFT' | 'PUBLISHED';
  teacherId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination<T> {
  records: T[];
  total: number;
  size: number;
  current: number;
  pages: number;
}
