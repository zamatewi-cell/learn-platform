package com.learnplatform.system.controller;

import com.learnplatform.common.web.ApiResponse;
import com.learnplatform.system.dto.LoginRequest;
import com.learnplatform.system.dto.LoginResponse;
import com.learnplatform.system.dto.MeResponse;
import com.learnplatform.system.security.AuthUser;
import com.learnplatform.system.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ApiResponse<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        return ApiResponse.ok(authService.login(request.getUsername(), request.getPassword()));
    }

    @GetMapping("/me")
    public ApiResponse<MeResponse> me(Authentication authentication) {
        Object principal = authentication != null ? authentication.getPrincipal() : null;
        if (principal instanceof AuthUser authUser) {
            return ApiResponse.ok(new MeResponse(authUser.getUserId(), authUser.getUsername(), authUser.getRoles()));
        }
        return ApiResponse.ok(new MeResponse(null, null, null));
    }
}

