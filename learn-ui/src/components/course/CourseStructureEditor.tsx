import React, { useCallback, useEffect, useState } from 'react';
import NeonButton from '../NeonButton';
import CyberInput from '../CyberInput';
import { useLanguage } from '../../contexts/LanguageContext';
import { ChevronDown, ChevronRight, ArrowUp, ArrowDown } from 'lucide-react';
import {
  createChapter,
  createLesson,
  deleteChapter,
  deleteLesson,
  getCourseStructure,
  updateChapter,
  updateLesson,
} from '../../services/courseContentService';
import type { ChapterWithLessons, LessonType } from '../../types/courseContent';

interface CourseStructureEditorProps {
  courseId: number;
}

type LessonDraft = {
  title: string;
  type: LessonType;
  videoUrl: string;
  content: string;
  duration: string;
};

const CourseStructureEditor: React.FC<CourseStructureEditorProps> = ({ courseId }) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [chapters, setChapters] = useState<ChapterWithLessons[]>([]);
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [expandedChapters, setExpandedChapters] = useState<Set<number>>(new Set());
  const [editingChapterId, setEditingChapterId] = useState<number | null>(null);
  const [editingChapterTitle, setEditingChapterTitle] = useState('');
  const [addingLessonChapterId, setAddingLessonChapterId] = useState<number | null>(null);
  const [newLessonDraft, setNewLessonDraft] = useState<LessonDraft>({
    title: '',
    type: 'VIDEO',
    videoUrl: '',
    content: '',
    duration: '',
  });
  const [editingLessonId, setEditingLessonId] = useState<number | null>(null);
  const [editingLessonDraft, setEditingLessonDraft] = useState<LessonDraft>({
    title: '',
    type: 'VIDEO',
    videoUrl: '',
    content: '',
    duration: '',
  });

  const inputClassName =
    'w-full bg-black/50 border border-gray-700 text-white px-4 py-3 focus:outline-none focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan transition-all duration-300 font-mono placeholder-gray-600';

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getCourseStructure(courseId);
      const nextChapters = res.chapters || [];
      setChapters(nextChapters);
      setEditingChapterId(null);
      setAddingLessonChapterId(null);
      setEditingLessonId(null);
      setExpandedChapters((prev) => {
        const ids = new Set(nextChapters.map((c) => c.chapter.id));
        if (prev.size === 0) {
          return new Set(ids);
        }
        const next = new Set<number>();
        prev.forEach((id) => {
          if (ids.has(id)) next.add(id);
        });
        return next;
      });
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleAddChapter = async () => {
    const title = newChapterTitle.trim();
    if (!title) return;
    setLoading(true);
    try {
      await createChapter(courseId, { title });
      setNewChapterTitle('');
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const handleStartEditChapter = (chapterId: number, currentTitle: string) => {
    setEditingChapterId(chapterId);
    setEditingChapterTitle(currentTitle);
  };

  const handleCancelEditChapter = () => {
    setEditingChapterId(null);
    setEditingChapterTitle('');
  };

  const handleSaveEditChapter = async () => {
    if (!editingChapterId) return;
    const title = editingChapterTitle.trim();
    if (!title) return;
    setLoading(true);
    try {
      await updateChapter(editingChapterId, { title });
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteChapter = async (chapterId: number) => {
    if (!window.confirm(t('courses.structure.confirm.delete_chapter'))) return;
    setLoading(true);
    try {
      await deleteChapter(chapterId);
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddLesson = (chapterId: number) => {
    setAddingLessonChapterId(chapterId);
    setNewLessonDraft({
      title: '',
      type: 'VIDEO',
      videoUrl: '',
      content: '',
      duration: '',
    });
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      next.add(chapterId);
      return next;
    });
  };

  const handleCancelAddLesson = () => {
    setAddingLessonChapterId(null);
  };

  const handleSaveAddLesson = async () => {
    if (!addingLessonChapterId) return;
    const title = newLessonDraft.title.trim();
    if (!title) return;

    const duration = newLessonDraft.duration.trim();
    const durationNumber = duration ? Number(duration) : undefined;
    const normalizedDuration = durationNumber == null || Number.isNaN(durationNumber) ? undefined : durationNumber;

    setLoading(true);
    try {
      await createLesson(addingLessonChapterId, {
        title,
        type: newLessonDraft.type,
        videoUrl: newLessonDraft.type === 'VIDEO' ? newLessonDraft.videoUrl.trim() || undefined : '',
        content: newLessonDraft.type === 'TEXT' ? newLessonDraft.content.trim() || undefined : '',
        duration: normalizedDuration,
      });
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const handleStartEditLesson = (chapterId: number, lesson: { id: number; title: string; type: LessonType; videoUrl?: string; content?: string; duration?: number }) => {
    setEditingLessonId(lesson.id);
    setEditingLessonDraft({
      title: lesson.title ?? '',
      type: lesson.type ?? 'VIDEO',
      videoUrl: lesson.videoUrl ?? '',
      content: lesson.content ?? '',
      duration: lesson.duration != null ? String(lesson.duration) : '',
    });
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      next.add(chapterId);
      return next;
    });
  };

  const handleCancelEditLesson = () => {
    setEditingLessonId(null);
  };

  const handleSaveEditLesson = async () => {
    if (!editingLessonId) return;
    const title = editingLessonDraft.title.trim();
    if (!title) return;

    const duration = editingLessonDraft.duration.trim();
    const durationNumber = duration ? Number(duration) : undefined;
    const normalizedDuration = durationNumber == null || Number.isNaN(durationNumber) ? undefined : durationNumber;

    setLoading(true);
    try {
      await updateLesson(editingLessonId, {
        title,
        type: editingLessonDraft.type,
        videoUrl: editingLessonDraft.type === 'VIDEO' ? editingLessonDraft.videoUrl : '',
        content: editingLessonDraft.type === 'TEXT' ? editingLessonDraft.content : '',
        duration: normalizedDuration,
      });
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLesson = async (lessonId: number) => {
    if (!window.confirm(t('courses.structure.confirm.delete_lesson'))) return;
    setLoading(true);
    try {
      await deleteLesson(lessonId);
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const toggleChapter = (chapterId: number) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapterId)) next.delete(chapterId);
      else next.add(chapterId);
      return next;
    });
  };

  const reindexChapters = async (next: ChapterWithLessons[]) => {
    for (let i = 0; i < next.length; i += 1) {
      const id = next[i].chapter.id;
      await updateChapter(id, { sortOrder: i });
    }
  };

  const reindexLessons = async (chapterId: number, nextLessonIds: number[]) => {
    for (let i = 0; i < nextLessonIds.length; i += 1) {
      await updateLesson(nextLessonIds[i], { sortOrder: i });
    }
    await refresh();
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      next.add(chapterId);
      return next;
    });
  };

  const handleMoveChapter = async (chapterId: number, direction: 'up' | 'down') => {
    const idx = chapters.findIndex((c) => c.chapter.id === chapterId);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= chapters.length) return;

    setLoading(true);
    try {
      const next = [...chapters];
      const tmp = next[idx];
      next[idx] = next[targetIdx];
      next[targetIdx] = tmp;
      setChapters(next);
      await reindexChapters(next);
      await refresh();
    } finally {
      setLoading(false);
    }
  };

  const handleMoveLesson = async (chapterId: number, lessonId: number, direction: 'up' | 'down') => {
    const chapterIdx = chapters.findIndex((c) => c.chapter.id === chapterId);
    if (chapterIdx === -1) return;
    const lessonIds = chapters[chapterIdx].lessons.map((l) => l.id);
    const idx = lessonIds.indexOf(lessonId);
    if (idx === -1) return;
    const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= lessonIds.length) return;

    setLoading(true);
    try {
      const nextLessonIds = [...lessonIds];
      const tmp = nextLessonIds[idx];
      nextLessonIds[idx] = nextLessonIds[targetIdx];
      nextLessonIds[targetIdx] = tmp;
      await reindexLessons(chapterId, nextLessonIds);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='mt-8 border border-neon-cyan/20 bg-black/30 p-4 md:p-6'>
      <div className='flex items-center justify-between mb-4'>
        <h3 className='text-neon-cyan font-mono tracking-widest'>{t('courses.structure.title')}</h3>
        <NeonButton variant='purple' onClick={refresh} disabled={loading} className='text-xs px-3 py-2'>
          {t('courses.structure.refresh')}
        </NeonButton>
      </div>

      <div className='flex gap-3 items-end'>
        <div className='flex-1'>
          <CyberInput
            label={t('courses.structure.new_chapter')}
            value={newChapterTitle}
            onChange={(e) => setNewChapterTitle(e.target.value)}
            placeholder={t('courses.structure.new_chapter_placeholder')}
          />
        </div>
        <NeonButton variant='cyan' onClick={handleAddChapter} disabled={loading || !newChapterTitle.trim()} className='h-[46px] text-sm px-5'>
          {t('courses.structure.add_chapter')}
        </NeonButton>
      </div>

      <div className='mt-6 space-y-4'>
        {chapters.length === 0 ? (
          <div className='text-gray-500 font-mono text-xs'>{t('courses.structure.empty')}</div>
        ) : null}

        {chapters.map(({ chapter, lessons }) => (
          <div key={chapter.id} className='border border-gray-800 bg-black/40 p-4'>
            <div className='flex items-center justify-between gap-3'>
              <div className='flex items-center gap-3 min-w-0'>
                <button
                  type='button'
                  onClick={() => toggleChapter(chapter.id)}
                  className='text-neon-cyan/80 hover:text-neon-cyan transition-colors'
                  aria-label={expandedChapters.has(chapter.id) ? t('courses.structure.collapse') : t('courses.structure.expand')}
                  disabled={loading}
                >
                  {expandedChapters.has(chapter.id) ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                </button>
                {editingChapterId === chapter.id ? (
                  <input
                    className={`${inputClassName} py-2 px-3 text-sm`}
                    value={editingChapterTitle}
                    onChange={(e) => setEditingChapterTitle(e.target.value)}
                    placeholder={t('courses.structure.chapter_title')}
                    disabled={loading}
                  />
                ) : (
                  <div className='text-neon-cyan font-mono truncate'>{chapter.title}</div>
                )}
                <div className='text-gray-500 font-mono text-xs'>#{chapter.id}</div>
              </div>
              <div className='flex gap-2'>
                <NeonButton
                  variant='purple'
                  className='text-xs px-2 py-2'
                  onClick={() => handleMoveChapter(chapter.id, 'up')}
                  disabled={loading}
                  title={t('courses.structure.move_up')}
                >
                  <ArrowUp size={16} />
                </NeonButton>
                <NeonButton
                  variant='purple'
                  className='text-xs px-2 py-2'
                  onClick={() => handleMoveChapter(chapter.id, 'down')}
                  disabled={loading}
                  title={t('courses.structure.move_down')}
                >
                  <ArrowDown size={16} />
                </NeonButton>
                <NeonButton
                  variant='cyan'
                  className='text-xs px-3 py-2'
                  onClick={() => handleOpenAddLesson(chapter.id)}
                  disabled={loading}
                >
                  {t('courses.structure.add_lesson')}
                </NeonButton>
                {editingChapterId === chapter.id ? (
                  <>
                    <NeonButton
                      variant='cyan'
                      className='text-xs px-3 py-2'
                      onClick={handleSaveEditChapter}
                      disabled={loading || !editingChapterTitle.trim()}
                    >
                      {t('common.save')}
                    </NeonButton>
                    <NeonButton
                      variant='purple'
                      className='text-xs px-3 py-2'
                      onClick={handleCancelEditChapter}
                      disabled={loading}
                    >
                      {t('common.cancel')}
                    </NeonButton>
                  </>
                ) : (
                  <NeonButton
                    variant='purple'
                    className='text-xs px-3 py-2'
                    onClick={() => handleStartEditChapter(chapter.id, chapter.title)}
                    disabled={loading}
                  >
                    {t('courses.structure.edit')}
                  </NeonButton>
                )}
                <NeonButton
                  variant='pink'
                  className='text-xs px-3 py-2'
                  onClick={() => handleDeleteChapter(chapter.id)}
                  disabled={loading}
                >
                  {t('courses.structure.delete')}
                </NeonButton>
              </div>
            </div>

            {expandedChapters.has(chapter.id) ? (
              <div className='mt-4 space-y-2'>
                {addingLessonChapterId === chapter.id ? (
                  <div className='border border-gray-900 bg-black/60 p-4'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                      <div>
                        <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.lesson_title')}</div>
                        <input
                          className={`${inputClassName} py-2 px-3 text-sm`}
                          value={newLessonDraft.title}
                          onChange={(e) => setNewLessonDraft((prev) => ({ ...prev, title: e.target.value }))}
                          placeholder={t('courses.structure.lesson_title')}
                          disabled={loading}
                        />
                      </div>
                      <div>
                        <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.lesson_type_label')}</div>
                        <select
                          className={`${inputClassName} py-2 px-3 text-sm`}
                          value={newLessonDraft.type}
                          onChange={(e) =>
                            setNewLessonDraft((prev) => ({ ...prev, type: e.target.value as LessonType }))
                          }
                          disabled={loading}
                        >
                          <option value='VIDEO'>{t('courses.lesson.type.video')}</option>
                          <option value='TEXT'>{t('courses.lesson.type.text')}</option>
                        </select>
                      </div>
                    </div>

                    <div className='mt-4'>
                      {newLessonDraft.type === 'VIDEO' ? (
                        <>
                          <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.video_url')}</div>
                          <input
                            className={`${inputClassName} py-2 px-3 text-sm`}
                            value={newLessonDraft.videoUrl}
                            onChange={(e) => setNewLessonDraft((prev) => ({ ...prev, videoUrl: e.target.value }))}
                            placeholder='https://...'
                            disabled={loading}
                          />
                        </>
                      ) : (
                        <>
                          <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.text_content')}</div>
                          <textarea
                            className={`${inputClassName} py-2 px-3 text-sm min-h-[96px]`}
                            value={newLessonDraft.content}
                            onChange={(e) => setNewLessonDraft((prev) => ({ ...prev, content: e.target.value }))}
                            placeholder={t('courses.structure.text_content_placeholder')}
                            disabled={loading}
                          />
                        </>
                      )}
                    </div>

                    <div className='mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-end'>
                      <div>
                        <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.duration')}</div>
                        <input
                          className={`${inputClassName} py-2 px-3 text-sm`}
                          value={newLessonDraft.duration}
                          onChange={(e) => setNewLessonDraft((prev) => ({ ...prev, duration: e.target.value }))}
                          placeholder='0'
                          inputMode='numeric'
                          disabled={loading}
                        />
                      </div>
                      <div className='flex gap-2 justify-end'>
                        <NeonButton
                          variant='purple'
                          className='text-xs px-3 py-2'
                          onClick={handleCancelAddLesson}
                          disabled={loading}
                        >
                          {t('common.cancel')}
                        </NeonButton>
                        <NeonButton
                          variant='cyan'
                          className='text-xs px-3 py-2'
                          onClick={handleSaveAddLesson}
                          disabled={loading || !newLessonDraft.title.trim()}
                        >
                          {t('common.save')}
                        </NeonButton>
                      </div>
                    </div>
                  </div>
                ) : null}

                {lessons.length === 0 ? (
                  <div className='text-gray-600 font-mono text-xs'>{t('courses.structure.no_lessons')}</div>
                ) : null}
                {lessons.map((lesson) => (
                  <div key={lesson.id} className='border border-gray-900 bg-black/60 px-3 py-3'>
                    {editingLessonId === lesson.id ? (
                      <div className='space-y-4'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                          <div>
                            <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.lesson_title')}</div>
                            <input
                              className={`${inputClassName} py-2 px-3 text-sm`}
                              value={editingLessonDraft.title}
                              onChange={(e) => setEditingLessonDraft((prev) => ({ ...prev, title: e.target.value }))}
                              placeholder={t('courses.structure.lesson_title')}
                              disabled={loading}
                            />
                          </div>
                          <div>
                            <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.lesson_type_label')}</div>
                            <select
                              className={`${inputClassName} py-2 px-3 text-sm`}
                              value={editingLessonDraft.type}
                              onChange={(e) =>
                                setEditingLessonDraft((prev) => ({ ...prev, type: e.target.value as LessonType }))
                              }
                              disabled={loading}
                            >
                              <option value='VIDEO'>{t('courses.lesson.type.video')}</option>
                              <option value='TEXT'>{t('courses.lesson.type.text')}</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          {editingLessonDraft.type === 'VIDEO' ? (
                            <>
                              <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.video_url')}</div>
                              <input
                                className={`${inputClassName} py-2 px-3 text-sm`}
                                value={editingLessonDraft.videoUrl}
                                onChange={(e) => setEditingLessonDraft((prev) => ({ ...prev, videoUrl: e.target.value }))}
                                placeholder='https://...'
                                disabled={loading}
                              />
                            </>
                          ) : (
                            <>
                              <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.text_content')}</div>
                              <textarea
                                className={`${inputClassName} py-2 px-3 text-sm min-h-[96px]`}
                                value={editingLessonDraft.content}
                                onChange={(e) => setEditingLessonDraft((prev) => ({ ...prev, content: e.target.value }))}
                                placeholder={t('courses.structure.text_content_placeholder')}
                                disabled={loading}
                              />
                            </>
                          )}
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 items-end'>
                          <div>
                            <div className='text-neon-cyan font-mono text-xs mb-2'>{t('courses.structure.duration')}</div>
                            <input
                              className={`${inputClassName} py-2 px-3 text-sm`}
                              value={editingLessonDraft.duration}
                              onChange={(e) => setEditingLessonDraft((prev) => ({ ...prev, duration: e.target.value }))}
                              placeholder='0'
                              inputMode='numeric'
                              disabled={loading}
                            />
                          </div>
                          <div className='flex gap-2 justify-end'>
                            <NeonButton
                              variant='purple'
                              className='text-xs px-3 py-2'
                              onClick={handleCancelEditLesson}
                              disabled={loading}
                            >
                              {t('common.cancel')}
                            </NeonButton>
                            <NeonButton
                              variant='cyan'
                              className='text-xs px-3 py-2'
                              onClick={handleSaveEditLesson}
                              disabled={loading || !editingLessonDraft.title.trim()}
                            >
                              {t('common.save')}
                            </NeonButton>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className='flex items-center justify-between gap-3'>
                        <div className='min-w-0'>
                          <div className='text-gray-200 font-mono text-sm truncate'>{lesson.title}</div>
                          <div className='text-gray-500 font-mono text-xs'>
                            {t('courses.structure.lesson_type')} {lesson.type}
                          </div>
                        </div>
                        <div className='flex gap-2'>
                          <NeonButton
                            variant='purple'
                            className='text-xs px-2 py-2'
                            onClick={() => handleMoveLesson(chapter.id, lesson.id, 'up')}
                            disabled={loading}
                            title={t('courses.structure.move_up')}
                          >
                            <ArrowUp size={16} />
                          </NeonButton>
                          <NeonButton
                            variant='purple'
                            className='text-xs px-2 py-2'
                            onClick={() => handleMoveLesson(chapter.id, lesson.id, 'down')}
                            disabled={loading}
                            title={t('courses.structure.move_down')}
                          >
                            <ArrowDown size={16} />
                          </NeonButton>
                          <NeonButton
                            variant='purple'
                            className='text-xs px-3 py-2'
                            onClick={() => handleStartEditLesson(chapter.id, lesson)}
                            disabled={loading}
                          >
                            {t('courses.structure.edit')}
                          </NeonButton>
                          <NeonButton
                            variant='pink'
                            className='text-xs px-3 py-2'
                            onClick={() => handleDeleteLesson(lesson.id)}
                            disabled={loading}
                          >
                            {t('courses.structure.delete')}
                          </NeonButton>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseStructureEditor;
