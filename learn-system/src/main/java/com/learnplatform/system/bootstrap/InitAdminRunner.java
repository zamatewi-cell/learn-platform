package com.learnplatform.system.bootstrap;

import com.baomidou.mybatisplus.core.toolkit.Wrappers;
import com.learnplatform.system.config.InitAdminProperties;
import com.learnplatform.system.entity.SysUser;
import com.learnplatform.system.mapper.SysUserMapper;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class InitAdminRunner implements ApplicationRunner {
    private final InitAdminProperties initAdminProperties;
    private final SysUserMapper sysUserMapper;
    private final PasswordEncoder passwordEncoder;

    public InitAdminRunner(InitAdminProperties initAdminProperties, SysUserMapper sysUserMapper, PasswordEncoder passwordEncoder) {
        this.initAdminProperties = initAdminProperties;
        this.sysUserMapper = sysUserMapper;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (!initAdminProperties.isEnabled()) {
            return;
        }
        String username = initAdminProperties.getUsername();
        String password = initAdminProperties.getPassword();
        if (username == null || username.isBlank() || password == null || password.isBlank()) {
            return;
        }
        Long count = sysUserMapper.selectCount(Wrappers.<SysUser>lambdaQuery().eq(SysUser::getUsername, username));
        if (count != null && count > 0) {
            return;
        }
        SysUser user = new SysUser();
        user.setUsername(username.trim());
        user.setPassword(passwordEncoder.encode(password));
        user.setUserType(3);
        user.setStatus(1);
        sysUserMapper.insert(user);
    }
}

