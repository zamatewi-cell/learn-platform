package com.learnplatform.course.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.learnplatform.course.entity.Course;
import com.learnplatform.course.mapper.CourseMapper;
import com.learnplatform.course.service.CourseService;
import org.springframework.stereotype.Service;

@Service
public class CourseServiceImpl extends ServiceImpl<CourseMapper, Course> implements CourseService {
}
