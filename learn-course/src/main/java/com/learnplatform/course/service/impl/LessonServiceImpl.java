package com.learnplatform.course.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.learnplatform.course.entity.Lesson;
import com.learnplatform.course.mapper.LessonMapper;
import com.learnplatform.course.service.LessonService;
import org.springframework.stereotype.Service;

@Service
public class LessonServiceImpl extends ServiceImpl<LessonMapper, Lesson> implements LessonService {
}
