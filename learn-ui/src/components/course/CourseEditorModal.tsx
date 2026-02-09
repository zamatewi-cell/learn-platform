import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CyberInput from '../CyberInput';
import NeonButton from '../NeonButton';
import { useLanguage } from '../../contexts/LanguageContext';
import type { Course } from '../../types/course';
import CourseStructureEditor from './CourseStructureEditor';

type EditorMode = 'create' | 'edit';

interface CourseEditorModalProps {
  open: boolean;
  mode: EditorMode;
  course?: Course | null;
  onClose: () => void;
  onSubmit: (payload: Partial<Course>) => Promise<void>;
}

const CourseEditorModal: React.FC<CourseEditorModalProps> = ({ open, mode, course, onClose, onSubmit }) => {
  const { t } = useLanguage();

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [cover, setCover] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<string>('0');
  const [status, setStatus] = useState<Course['status']>('DRAFT');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showStructure, setShowStructure] = useState(false);

  const heading = useMemo(() => {
    if (mode === 'create') return t('courses.create');
    return t('courses.edit');
  }, [mode, t]);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setTitle(course?.title ?? '');
    setSubtitle(course?.subtitle ?? '');
    setCover(course?.cover ?? '');
    setDescription(course?.description ?? '');
    setPrice(course?.price != null ? String(course.price) : '0');
    setStatus(course?.status ?? 'DRAFT');
    setShowStructure(false);
  }, [open, course]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError(t('courses.error.title_required'));
      return;
    }

    const parsedPrice = Number(price);
    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setError(t('courses.error.price_invalid'));
      return;
    }

    setSaving(true);
    try {
      await onSubmit({
        title: title.trim(),
        subtitle: subtitle.trim() || undefined,
        cover: cover.trim() || undefined,
        description: description.trim() || undefined,
        price: parsedPrice,
        status,
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t('common.error'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative glass-panel border border-neon-cyan/30 w-full max-w-2xl overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-cyan to-neon-pink" />
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl md:text-2xl font-bold text-neon-cyan font-mono tracking-widest">
                  {heading}
                </h2>
                <NeonButton variant="pink" onClick={onClose} className="text-xs px-3 py-2">
                  {t('common.close')}
                </NeonButton>
              </div>

              {error ? (
                <div className="mb-6 border border-neon-pink/40 bg-black/40 text-neon-pink px-4 py-3 font-mono text-xs">
                  {error}
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="space-y-2">
                <CyberInput
                  label={t('courses.field.title')}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={t('courses.field.title')}
                />
                <CyberInput
                  label={t('courses.field.subtitle')}
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder={t('courses.field.subtitle')}
                />
                <CyberInput
                  label={t('courses.field.cover')}
                  value={cover}
                  onChange={(e) => setCover(e.target.value)}
                  placeholder={t('courses.field.cover')}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <CyberInput
                    label={t('courses.field.price')}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="0"
                    inputMode="decimal"
                  />
                  <div className="relative mb-6">
                    <label className="block mb-2 font-mono text-sm text-neon-cyan opacity-80 uppercase tracking-wider">
                      {t('courses.field.status')}
                    </label>
                    <select
                      className="w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300 font-mono"
                      value={status}
                      onChange={(e) => setStatus(e.target.value as Course['status'])}
                    >
                      <option value="DRAFT">{t('courses.status.draft')}</option>
                      <option value="PUBLISHED">{t('courses.status.published')}</option>
                    </select>
                  </div>
                </div>

                <div className="relative mb-6">
                  <label className="block mb-2 font-mono text-sm text-neon-cyan opacity-80 uppercase tracking-wider">
                    {t('courses.field.description')}
                  </label>
                  <textarea
                    className="w-full min-h-[120px] bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300 font-mono placeholder-gray-600"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={t('courses.field.description')}
                  />
                </div>

                <div className="flex gap-3 justify-end pt-2">
                  {mode === 'edit' && course?.id ? (
                    <NeonButton
                      variant="purple"
                      type="button"
                      onClick={() => setShowStructure((v) => !v)}
                      className="text-sm px-5 py-2 mr-auto"
                      disabled={saving}
                    >
                      {showStructure ? t('courses.structure.hide') : t('courses.structure.show')}
                    </NeonButton>
                  ) : null}
                  <NeonButton
                    variant="purple"
                    type="button"
                    onClick={onClose}
                    className="text-sm px-5 py-2"
                    disabled={saving}
                  >
                    {t('common.cancel')}
                  </NeonButton>
                  <NeonButton
                    variant="cyan"
                    type="submit"
                    className="text-sm px-5 py-2"
                    disabled={saving}
                  >
                    {saving ? t('common.loading') : t('common.save')}
                  </NeonButton>
                </div>
              </form>

              {mode === 'edit' && course?.id && showStructure ? (
                <CourseStructureEditor courseId={course.id} />
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

export default CourseEditorModal;
