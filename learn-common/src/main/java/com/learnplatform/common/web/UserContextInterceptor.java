package com.learnplatform.common.web;

import com.learnplatform.common.constant.HeaderConstants;
import com.learnplatform.common.context.UserContext;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.servlet.HandlerInterceptor;

import java.util.Arrays;
import java.util.List;

public class UserContextInterceptor implements HandlerInterceptor {

    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        String userIdStr = request.getHeader(HeaderConstants.X_USER_ID);
        if (userIdStr != null) {
            try {
                UserContext.setUserId(Long.parseLong(userIdStr));
            } catch (NumberFormatException e) {
                // Ignore invalid format
            }
        }

        String rolesStr = request.getHeader(HeaderConstants.X_USER_ROLES);
        if (rolesStr != null && !rolesStr.isEmpty()) {
            List<String> roles = Arrays.asList(rolesStr.split(","));
            UserContext.setRoles(roles);
        }

        return true;
    }

    @Override
    public void afterCompletion(HttpServletRequest request, HttpServletResponse response, Object handler, Exception ex) {
        UserContext.clear();
    }
}
