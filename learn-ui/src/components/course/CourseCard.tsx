import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, DollarSign, Clock } from 'lucide-react';
import type { Course } from '../../types/course';
import NeonButton from '../NeonButton';
import { useLanguage } from '../../contexts/LanguageContext';

interface CourseCardProps {
  course: Course;
  onEdit?: (id: number) => void;
  onDelete?: (id: number) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onEdit, onDelete }) => {
  const { t } = useLanguage();

  const statusText = course.status === 'PUBLISHED' ? t('courses.status.published') : t('courses.status.draft');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: '0 0 15px rgba(6, 182, 212, 0.5)' }}
      className="bg-black/80 border border-neon-cyan/30 rounded-lg overflow-hidden backdrop-blur-sm relative group"
    >
      {/* Cover Image */}
      <div className="h-48 w-full bg-gray-900 relative overflow-hidden">
        {course.cover ? (
          <img src={course.cover} alt={course.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neon-cyan/50">
            <BookOpen size={48} />
          </div>
        )}
        {/* Status Badge */}
        <div className="absolute top-2 right-2">
          <span
            className={`px-2 py-1 text-xs font-bold border ${
              course.status === 'PUBLISHED'
                ? 'border-neon-green text-neon-green bg-black/50'
                : 'border-neon-pink text-neon-pink bg-black/50'
            } rounded`}
          >
            {statusText}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-xl font-bold text-neon-cyan truncate mb-1">{course.title}</h3>
        <p className="text-gray-400 text-sm truncate mb-4">{course.subtitle || t('courses.no_subtitle')}</p>

        <div className="flex justify-between items-center text-sm text-gray-300 mb-4">
          <div className="flex items-center gap-1">
            <DollarSign size={14} className="text-neon-pink" />
            <span className="text-neon-pink font-bold">{course.price.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-neon-purple" />
            <span>{new Date(course.updatedAt).toLocaleDateString()}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-2">
          <NeonButton
            variant="cyan"
            className="flex-1 text-xs py-2 px-2"
            onClick={() => onEdit?.(course.id)}
          >
            {t('courses.edit')}
          </NeonButton>
          <NeonButton
            variant="pink"
            className="flex-1 text-xs py-2 px-2"
            onClick={() => onDelete?.(course.id)}
          >
            {t('courses.delete')}
          </NeonButton>
        </div>
      </div>

      {/* Grid effect overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
    </motion.div>
  );
};

export default CourseCard;
