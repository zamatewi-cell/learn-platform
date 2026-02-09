package com.learnplatform.system.service;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.learnplatform.common.exception.BizException;
import com.learnplatform.system.exception.AuthErrorCodes;
import com.learnplatform.system.config.JwtProperties;
import com.learnplatform.system.dto.LoginResponse;
import com.learnplatform.system.entity.SysUser;
import com.learnplatform.system.mapper.SysUserMapper;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AuthService {
    private final SysUserMapper sysUserMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final JwtProperties jwtProperties;

    public AuthService(SysUserMapper sysUserMapper, PasswordEncoder passwordEncoder, JwtService jwtService, JwtProperties jwtProperties) {
        this.sysUserMapper = sysUserMapper;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.jwtProperties = jwtProperties;
    }

    public LoginResponse login(String username, String password) {
        SysUser user = sysUserMapper.selectOne(Wrappers.<SysUser>lambdaQuery()
                .eq(SysUser::getUsername, username)
                .last("limit 1"));
        if (user == null) {
            throw new BizException(AuthErrorCodes.INVALID_CREDENTIALS);
        }
        if (user.getStatus() != null && user.getStatus() == 0) {
            throw new BizException(AuthErrorCodes.ACCOUNT_DISABLED);
        }
        if (user.getPassword() == null || !passwordEncoder.matches(password, user.getPassword())) {
            throw new BizException(AuthErrorCodes.INVALID_CREDENTIALS);
        }
        List<String> roles = rolesFromUserType(user.getUserType());
        String token = jwtService.createToken(user.getId(), user.getUsername(), roles);
        return new LoginResponse(token, "Bearer", jwtProperties.getExpirationSeconds());
    }

    private static List<String> rolesFromUserType(Integer userType) {
        if (userType != null && userType == 3) {
            return List.of("ADMIN");
        }
        if (userType != null && userType == 2) {
            return List.of("TEACHER");
        }
        return List.of("STUDENT");
    }
}
