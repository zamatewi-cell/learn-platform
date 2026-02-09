import React, { useEffect, useState, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { getCourses, deleteCourse, createCourse, updateCourse } from '../services/courseService';
import type { Course } from '../types/course';
import CourseCard from '../components/course/CourseCard';
import NeonButton from '../components/NeonButton';
import { Plus, RefreshCw } from 'lucide-react';
import CourseEditorModal from '../components/course/CourseEditorModal';

const CoursesPage: React.FC = () => {
  const { t } = useLanguage();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 8;
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorMode, setEditorMode] = useState<'create' | 'edit'>('create');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCourses(page, pageSize);
      setCourses(res.records);
      setTotal(res.total);
    } catch (error) {
      console.error('Failed to fetch courses', error);
      // In a real app, use a toast notification
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const handleDelete = async (id: number) => {
    if (window.confirm(t('courses.confirm.delete'))) {
      try {
        await deleteCourse(id);
        fetchCourses();
      } catch (error) {
        console.error('Failed to delete course', error);
      }
    }
  };

  const handleEdit = (id: number) => {
    const found = courses.find((c) => c.id === id) || null;
    setSelectedCourse(found);
    setEditorMode('edit');
    setEditorOpen(true);
  };

  const handleCreate = () => {
    setSelectedCourse(null);
    setEditorMode('create');
    setEditorOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neon-cyan neon-text">{t('nav.courses')}</h1>
        <div className="flex gap-4">
          <NeonButton variant="purple" onClick={fetchCourses} disabled={loading}>
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          </NeonButton>
          <NeonButton variant="cyan" onClick={handleCreate}>
            <div className="flex items-center gap-2">
              <Plus size={18} />
              <span>{t('courses.create')}</span>
            </div>
          </NeonButton>
        </div>
      </div>

      {/* Content */}
      {loading && courses.length === 0 ? (
        <div className="text-center py-20 text-neon-cyan animate-pulse">
          {t('courses.loading')}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>

          {courses.length === 0 && !loading && (
            <div className="text-center py-20 text-gray-500">
              {t('courses.empty')}
            </div>
          )}

          {/* Pagination */}
          {total > pageSize && (
            <div className="flex justify-center mt-8 gap-4">
               <NeonButton 
                 variant="purple" 
                 disabled={page === 1} 
                 onClick={() => setPage((p) => Math.max(1, p - 1))}
               >
                 {t('common.previous')}
               </NeonButton>
               <span className="flex items-center text-neon-cyan font-mono">
                 {t('common.page')} {page} / {Math.ceil(total / pageSize)}
               </span>
               <NeonButton 
                 variant="purple" 
                 disabled={page >= Math.ceil(total / pageSize)} 
                 onClick={() => setPage((p) => p + 1)}
               >
                 {t('common.next')}
               </NeonButton>
            </div>
          )}
        </>
      )}

      <CourseEditorModal
        open={editorOpen}
        mode={editorMode}
        course={selectedCourse}
        onClose={() => setEditorOpen(false)}
        onSubmit={async (payload) => {
          if (editorMode === 'edit' && selectedCourse) {
            await updateCourse(selectedCourse.id, payload);
          } else {
            await createCourse(payload);
          }
          await fetchCourses();
        }}
      />
    </div>
  );
};

export default CoursesPage;
