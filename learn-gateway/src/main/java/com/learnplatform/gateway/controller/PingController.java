package com.learnplatform.gateway.controller;

import com.learnplatform.common.web.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PingController {
    @GetMapping("/ping")
    public ApiResponse<String> ping() {
        return ApiResponse.ok("gateway pong");
    }
}
