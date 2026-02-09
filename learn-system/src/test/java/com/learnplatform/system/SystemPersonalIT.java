package com.learnplatform.system;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.GenericContainer;
import org.testcontainers.containers.MySQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.utility.DockerImageName;

import static org.assertj.core.api.Assertions.assertThat;

@Testcontainers
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class SystemPersonalIT {
    @Container
    static final MySQLContainer<?> mysql = new MySQLContainer<>(DockerImageName.parse("mysql:8.0"))
            .withDatabaseName("learn_platform")
            .withUsername("root")
            .withPassword("root");

    @Container
    static final GenericContainer<?> redis = new GenericContainer<>(DockerImageName.parse("redis:6.2-alpine"))
            .withExposedPorts(6379);

    @DynamicPropertySource
    static void dynamicProperties(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", mysql::getJdbcUrl);
        registry.add("spring.datasource.username", mysql::getUsername);
        registry.add("spring.datasource.password", mysql::getPassword);
        registry.add("spring.data.redis.host", redis::getHost);
        registry.add("spring.data.redis.port", () -> redis.getMappedPort(6379));
        registry.add("spring.sql.init.mode", () -> "always");
        registry.add("app.init-admin.enabled", () -> "true");
        registry.add("app.init-admin.username", () -> "admin");
        registry.add("app.init-admin.password", () -> "admin123456");
        registry.add("security.jwt.secret", () -> "learn-platform-personal-change-me-change-me-32bytes");
    }

    @Autowired
    private TestRestTemplate restTemplate;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void pingShouldReturnStandardApiResponse() throws Exception {
        ResponseEntity<String> response = restTemplate.getForEntity("/ping", String.class);
        assertThat(response.getStatusCode().value()).isEqualTo(200);
        JsonNode body = objectMapper.readTree(response.getBody());
        assertThat(body.get("code").asInt()).isEqualTo(0);
        assertThat(body.get("message").asText()).isEqualTo("ok");
        assertThat(body.get("data").asText()).isEqualTo("system pong");
    }

    @Test
    void loginShouldReturnBearerToken() throws Exception {
        String json = "{\"username\":\"admin\",\"password\":\"admin123456\"}";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        ResponseEntity<String> response = restTemplate.postForEntity("/auth/login", new HttpEntity<>(json, headers), String.class);
        assertThat(response.getStatusCode().value()).isEqualTo(200);

        JsonNode body = objectMapper.readTree(response.getBody());
        assertThat(body.get("code").asInt()).isEqualTo(0);
        assertThat(body.get("data").get("token").asText()).isNotBlank();
        assertThat(body.get("data").get("tokenType").asText()).isEqualToIgnoringCase("Bearer");
    }

    @Test
    void invalidPasswordShouldReturnLocalizedMessage() throws Exception {
        String json = "{\"username\":\"admin\",\"password\":\"wrong\"}";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set(HttpHeaders.ACCEPT_LANGUAGE, "ja-JP");

        ResponseEntity<String> response = restTemplate.exchange("/auth/login", HttpMethod.POST, new HttpEntity<>(json, headers), String.class);
        assertThat(response.getStatusCode().value()).isEqualTo(401);

        JsonNode body = objectMapper.readTree(response.getBody());
        assertThat(body.get("code").asInt()).isEqualTo(110401);
        assertThat(body.get("message").asText()).isEqualTo("ユーザー名またはパスワードが正しくありません");
    }
}

