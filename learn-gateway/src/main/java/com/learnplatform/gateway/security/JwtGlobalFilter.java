package com.learnplatform.gateway.security;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.learnplatform.common.constant.HeaderConstants;
import com.learnplatform.common.web.ApiResponse;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.Ordered;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.Objects;

@Component
public class JwtGlobalFilter implements GlobalFilter, Ordered {
    private final JwtTokenService jwtTokenService;
    private final ObjectMapper objectMapper;

    public JwtGlobalFilter(JwtTokenService jwtTokenService, ObjectMapper objectMapper) {
        this.jwtTokenService = jwtTokenService;
        this.objectMapper = objectMapper;
    }

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        if (exchange.getRequest().getMethod() == HttpMethod.OPTIONS) {
            return chain.filter(exchange);
        }
        String path = exchange.getRequest().getURI().getPath();
        if (isWhitelisted(path)) {
            return chain.filter(exchange);
        }

        String authorization = exchange.getRequest().getHeaders().getFirst(HeaderConstants.AUTHORIZATION);
        if (authorization == null || !authorization.startsWith(HeaderConstants.BEARER_PREFIX)) {
            return unauthorized(exchange);
        }

        String token = authorization.substring(HeaderConstants.BEARER_PREFIX.length()).trim();
        if (token.isEmpty()) {
            return unauthorized(exchange);
        }

        GatewayAuthUser authUser = jwtTokenService.parse(token);
        if (authUser == null) {
            return unauthorized(exchange);
        }

        String roles = authUser.getRoles() == null ? "" : String.join(",",
                authUser.getRoles().stream()
                        .filter(Objects::nonNull)
                        .map(String::trim)
                        .filter(s -> !s.isEmpty())
                        .toList()
        );

        ServerWebExchange mutated = exchange.mutate()
                .request(exchange.getRequest().mutate()
                        .header(HeaderConstants.X_USER_ID, String.valueOf(authUser.getUserId()))
                        .header(HeaderConstants.X_USER_ROLES, roles)
                        .build())
                .build();
        return chain.filter(mutated);
    }

    @Override
    public int getOrder() {
        return -100;
    }

    private boolean isWhitelisted(String path) {
        return path.equals("/ping")
                || path.equals("/system/ping")
                || path.equals("/system/auth/login");
    }

    @SuppressWarnings("null")
    private Mono<Void> unauthorized(ServerWebExchange exchange) {
        String message = resolveUnauthorizedMessage(exchange.getRequest().getHeaders().getFirst(HttpHeaders.ACCEPT_LANGUAGE));
        ApiResponse<Void> body = ApiResponse.fail(100401, message);
        byte[] responseBytes;
        try {
            responseBytes = objectMapper.writeValueAsBytes(body);
        } catch (Exception e) {
            responseBytes = ("{\"code\":100401,\"message\":\"" + message + "\"}").getBytes(StandardCharsets.UTF_8);
        }
        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
        exchange.getResponse().getHeaders().setContentType(MediaType.APPLICATION_JSON);
        exchange.getResponse().getHeaders().set(HttpHeaders.CACHE_CONTROL, "no-store");
        return exchange.getResponse().writeWith(Mono.just(exchange.getResponse().bufferFactory().wrap(responseBytes)));
    }

    private String resolveUnauthorizedMessage(String acceptLanguage) {
        if (acceptLanguage == null) {
            return "未登录";
        }
        String lang = acceptLanguage.toLowerCase(Locale.ROOT);
        if (lang.startsWith("en")) {
            return "Unauthorized";
        }
        if (lang.startsWith("ja")) {
            return "未ログイン";
        }
        return "未登录";
    }
}
