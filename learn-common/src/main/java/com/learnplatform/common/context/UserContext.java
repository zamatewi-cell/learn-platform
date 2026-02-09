package com.learnplatform.common.context;

import java.util.Collections;
import java.util.List;

public class UserContext {
    private static final ThreadLocal<Long> USER_ID = new ThreadLocal<>();
    private static final ThreadLocal<List<String>> ROLES = new ThreadLocal<>();

    public static void setUserId(Long userId) {
        USER_ID.set(userId);
    }

    public static Long getUserId() {
        return USER_ID.get();
    }

    public static void setRoles(List<String> roles) {
        ROLES.set(roles);
    }

    public static List<String> getRoles() {
        List<String> list = ROLES.get();
        return list == null ? Collections.emptyList() : list;
    }

    public static void clear() {
        USER_ID.remove();
        ROLES.remove();
    }
}
