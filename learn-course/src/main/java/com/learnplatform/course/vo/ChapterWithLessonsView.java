package com.learnplatform.course.vo;

import com.learnplatform.course.entity.Chapter;
import com.learnplatform.course.entity.Lesson;

import java.util.List;

public class ChapterWithLessonsView {
    private Chapter chapter;
    private List<Lesson> lessons;

    public ChapterWithLessonsView() {
    }

    public ChapterWithLessonsView(Chapter chapter, List<Lesson> lessons) {
        this.chapter = chapter;
        this.lessons = lessons;
    }

    public Chapter getChapter() {
        return chapter;
    }

    public void setChapter(Chapter chapter) {
        this.chapter = chapter;
    }

    public List<Lesson> getLessons() {
        return lessons;
    }

    public void setLessons(List<Lesson> lessons) {
        this.lessons = lessons;
    }
}
