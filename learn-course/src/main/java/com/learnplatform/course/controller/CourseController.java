package com.learnplatform.course.controller;

import com.baomidou.mybatisplus.core.metadata.IPage;
import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.learnplatform.common.web.ApiResponse;
import com.learnplatform.course.entity.Course;
import com.learnplatform.course.entity.Chapter;
import com.learnplatform.course.entity.Lesson;
import com.learnplatform.course.service.CourseService;
import com.learnplatform.course.service.ChapterService;
import com.learnplatform.course.service.LessonService;
import com.learnplatform.common.context.UserContext;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/courses")
public class CourseController {

    private final CourseService courseService;
    private final ChapterService chapterService;
    private final LessonService lessonService;

    public CourseController(CourseService courseService, ChapterService chapterService, LessonService lessonService) {
        this.courseService = courseService;
        this.chapterService = chapterService;
        this.lessonService = lessonService;
    }

    @GetMapping
    public ApiResponse<IPage<Course>> list(@RequestParam(defaultValue = "1") Integer page,
                                           @RequestParam(defaultValue = "10") Integer size) {
        return ApiResponse.ok(courseService.page(new Page<>(page, size)));
    }

    @GetMapping("/{id}")
    public ApiResponse<Course> get(@PathVariable Long id) {
        return ApiResponse.ok(courseService.getById(id));
    }

    @PostMapping
    public ApiResponse<Course> create(@RequestBody Course course) {
        course.setCreatedAt(LocalDateTime.now());
        course.setUpdatedAt(LocalDateTime.now());
        Long userId = UserContext.getUserId();
        if (userId == null) {
            throw new RuntimeException("Unauthorized");
        }
        course.setTeacherId(userId);
        courseService.save(course);
        return ApiResponse.ok(course);
    }

    @PutMapping("/{id}")
    public ApiResponse<Course> update(@PathVariable Long id, @RequestBody Course course) {
        if (course.getTitle() != null && course.getTitle().trim().isEmpty()) {
            return ApiResponse.fail(400, "课程标题不能为空");
        }

        boolean updated = courseService.update(
                Wrappers.<Course>lambdaUpdate()
                        .eq(Course::getId, id)
                        .set(course.getTitle() != null, Course::getTitle, course.getTitle())
                        .set(course.getSubtitle() != null, Course::getSubtitle, course.getSubtitle())
                        .set(course.getCover() != null, Course::getCover, course.getCover())
                        .set(course.getDescription() != null, Course::getDescription, course.getDescription())
                        .set(course.getPrice() != null, Course::getPrice, course.getPrice())
                        .set(course.getStatus() != null, Course::getStatus, course.getStatus())
                        .set(Course::getUpdatedAt, LocalDateTime.now())
        );
        if (!updated) {
            return ApiResponse.fail(404, "课程不存在");
        }
        return ApiResponse.ok(courseService.getById(id));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        List<Chapter> chapters = chapterService.list(Wrappers.<Chapter>lambdaQuery().eq(Chapter::getCourseId, id));
        List<Long> chapterIds = chapters.stream().map(Chapter::getId).collect(Collectors.toList());
        if (!chapterIds.isEmpty()) {
            lessonService.remove(Wrappers.<Lesson>lambdaQuery().in(Lesson::getChapterId, chapterIds));
        }
        chapterService.remove(Wrappers.<Chapter>lambdaQuery().eq(Chapter::getCourseId, id));
        courseService.removeById(id);
        return ApiResponse.ok();
    }
}
