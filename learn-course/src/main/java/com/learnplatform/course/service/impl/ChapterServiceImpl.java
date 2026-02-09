package com.learnplatform.course.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.learnplatform.course.entity.Chapter;
import com.learnplatform.course.mapper.ChapterMapper;
import com.learnplatform.course.service.ChapterService;
import org.springframework.stereotype.Service;

@Service
public class ChapterServiceImpl extends ServiceImpl<ChapterMapper, Chapter> implements ChapterService {
}
