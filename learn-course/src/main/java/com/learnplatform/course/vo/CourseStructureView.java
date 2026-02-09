package com.learnplatform.course.vo;

import com.learnplatform.course.entity.Course;

import java.util.List;

public class CourseStructureView {
    private Course course;
    private List<ChapterWithLessonsView> chapters;

    public CourseStructureView() {
    }

    public CourseStructureView(Course course, List<ChapterWithLessonsView> chapters) {
        this.course = course;
        this.chapters = chapters;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }

    public List<ChapterWithLessonsView> getChapters() {
        return chapters;
    }

    public void setChapters(List<ChapterWithLessonsView> chapters) {
        this.chapters = chapters;
    }
}
