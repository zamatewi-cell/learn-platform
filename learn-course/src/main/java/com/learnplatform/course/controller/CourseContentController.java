package com.learnplatform.course.controller;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.learnplatform.common.exception.BizException;
import com.learnplatform.common.web.ApiResponse;
import com.learnplatform.course.entity.Chapter;
import com.learnplatform.course.entity.Course;
import com.learnplatform.course.entity.Lesson;
import com.learnplatform.course.service.ChapterService;
import com.learnplatform.course.service.CourseService;
import com.learnplatform.course.service.LessonService;
import com.learnplatform.course.vo.ChapterWithLessonsView;
import com.learnplatform.course.vo.CourseStructureView;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

@RestController
public class CourseContentController {
    private final CourseService courseService;
    private final ChapterService chapterService;
    private final LessonService lessonService;

    public CourseContentController(CourseService courseService, ChapterService chapterService, LessonService lessonService) {
        this.courseService = courseService;
        this.chapterService = chapterService;
        this.lessonService = lessonService;
    }

    @GetMapping("/courses/{courseId}/chapters")
    public ApiResponse<List<Chapter>> listChapters(@PathVariable Long courseId) {
        List<Chapter> chapters = chapterService.list(
                Wrappers.<Chapter>lambdaQuery()
                        .eq(Chapter::getCourseId, courseId)
                        .orderByAsc(Chapter::getSortOrder, Chapter::getId)
        );
        return ApiResponse.ok(chapters);
    }

    @PostMapping("/courses/{courseId}/chapters")
    public ApiResponse<Chapter> createChapter(@PathVariable Long courseId, @RequestBody Chapter chapter) {
        if (chapter.getTitle() == null || chapter.getTitle().trim().isEmpty()) {
            throw new BizException(400, "章节标题不能为空");
        }
        chapter.setId(null);
        chapter.setCourseId(courseId);
        if (chapter.getSortOrder() == null) {
            chapter.setSortOrder(0);
        }
        chapter.setCreatedAt(LocalDateTime.now());
        chapter.setUpdatedAt(LocalDateTime.now());
        chapterService.save(chapter);
        return ApiResponse.ok(chapter);
    }

    @PutMapping("/chapters/{chapterId}")
    public ApiResponse<Chapter> updateChapter(@PathVariable Long chapterId, @RequestBody Chapter chapter) {
        if (chapter.getTitle() != null && chapter.getTitle().trim().isEmpty()) {
            throw new BizException(400, "章节标题不能为空");
        }

        boolean updated = chapterService.update(
                Wrappers.<Chapter>lambdaUpdate()
                        .eq(Chapter::getId, chapterId)
                        .set(chapter.getTitle() != null, Chapter::getTitle, chapter.getTitle())
                        .set(chapter.getSortOrder() != null, Chapter::getSortOrder, chapter.getSortOrder())
                        .set(Chapter::getUpdatedAt, LocalDateTime.now())
        );
        if (!updated) {
            throw new BizException(404, "章节不存在");
        }
        return ApiResponse.ok(chapterService.getById(chapterId));
    }

    @DeleteMapping("/chapters/{chapterId}")
    public ApiResponse<Void> deleteChapter(@PathVariable Long chapterId) {
        lessonService.remove(Wrappers.<Lesson>lambdaQuery().eq(Lesson::getChapterId, chapterId));
        chapterService.removeById(chapterId);
        return ApiResponse.ok();
    }

    @GetMapping("/chapters/{chapterId}/lessons")
    public ApiResponse<List<Lesson>> listLessons(@PathVariable Long chapterId) {
        List<Lesson> lessons = lessonService.list(
                Wrappers.<Lesson>lambdaQuery()
                        .eq(Lesson::getChapterId, chapterId)
                        .orderByAsc(Lesson::getSortOrder, Lesson::getId)
        );
        return ApiResponse.ok(lessons);
    }

    @PostMapping("/chapters/{chapterId}/lessons")
    public ApiResponse<Lesson> createLesson(@PathVariable Long chapterId, @RequestBody Lesson lesson) {
        if (lesson.getTitle() == null || lesson.getTitle().trim().isEmpty()) {
            throw new BizException(400, "课时标题不能为空");
        }
        if (lesson.getType() == null || lesson.getType().trim().isEmpty()) {
            throw new BizException(400, "课时类型不能为空");
        }
        lesson.setId(null);
        lesson.setChapterId(chapterId);
        if (lesson.getSortOrder() == null) {
            lesson.setSortOrder(0);
        }
        lesson.setCreatedAt(LocalDateTime.now());
        lesson.setUpdatedAt(LocalDateTime.now());
        lessonService.save(lesson);
        return ApiResponse.ok(lesson);
    }

    @PutMapping("/lessons/{lessonId}")
    public ApiResponse<Lesson> updateLesson(@PathVariable Long lessonId, @RequestBody Lesson lesson) {
        if (lesson.getTitle() != null && lesson.getTitle().trim().isEmpty()) {
            throw new BizException(400, "课时标题不能为空");
        }
        if (lesson.getType() != null && lesson.getType().trim().isEmpty()) {
            throw new BizException(400, "课时类型不能为空");
        }

        boolean updated = lessonService.update(
                Wrappers.<Lesson>lambdaUpdate()
                        .eq(Lesson::getId, lessonId)
                        .set(lesson.getTitle() != null, Lesson::getTitle, lesson.getTitle())
                        .set(lesson.getType() != null, Lesson::getType, lesson.getType())
                        .set(lesson.getVideoUrl() != null, Lesson::getVideoUrl, lesson.getVideoUrl())
                        .set(lesson.getContent() != null, Lesson::getContent, lesson.getContent())
                        .set(lesson.getDuration() != null, Lesson::getDuration, lesson.getDuration())
                        .set(lesson.getSortOrder() != null, Lesson::getSortOrder, lesson.getSortOrder())
                        .set(Lesson::getUpdatedAt, LocalDateTime.now())
        );
        if (!updated) {
            throw new BizException(404, "课时不存在");
        }
        return ApiResponse.ok(lessonService.getById(lessonId));
    }

    @DeleteMapping("/lessons/{lessonId}")
    public ApiResponse<Void> deleteLesson(@PathVariable Long lessonId) {
        lessonService.removeById(lessonId);
        return ApiResponse.ok();
    }

    @GetMapping("/courses/{courseId}/structure")
    public ApiResponse<CourseStructureView> getStructure(@PathVariable Long courseId) {
        Course course = courseService.getById(courseId);
        if (course == null) {
            throw new BizException(404, "课程不存在");
        }

        List<Chapter> chapters = chapterService.list(
                Wrappers.<Chapter>lambdaQuery()
                        .eq(Chapter::getCourseId, courseId)
                        .orderByAsc(Chapter::getSortOrder, Chapter::getId)
        );
        List<Long> chapterIds = chapters.stream().map(Chapter::getId).filter(Objects::nonNull).collect(Collectors.toList());

        List<Lesson> allLessons;
        if (!chapterIds.isEmpty()) {
            allLessons = lessonService.list(
                    Wrappers.<Lesson>lambdaQuery()
                            .in(Lesson::getChapterId, chapterIds)
                            .orderByAsc(Lesson::getSortOrder, Lesson::getId)
            );
        } else {
            allLessons = new ArrayList<>();
        }
        final List<Lesson> finalAllLessons = allLessons;

        List<ChapterWithLessonsView> resultChapters = chapters.stream()
                .map(ch -> {
                    List<Lesson> lessons = finalAllLessons.stream()
                            .filter(ls -> Objects.equals(ls.getChapterId(), ch.getId()))
                            .collect(Collectors.toList());
                    return new ChapterWithLessonsView(ch, lessons);
                })
                .collect(Collectors.toList());

        return ApiResponse.ok(new CourseStructureView(course, resultChapters));
    }
}
