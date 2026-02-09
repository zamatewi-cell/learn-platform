package com.learnplatform.common.web;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class ApiResponseTest {
    @Test
    void failShouldNormalizeLegacy3DigitCodeTo6DigitCode() {
        ApiResponse<Void> response = ApiResponse.fail(400, "bad request");
        assertThat(response.getCode()).isEqualTo(100400);
        assertThat(response.getMessage()).isEqualTo("bad request");
    }

    @Test
    void failShouldKeep6DigitCodeAsIs() {
        ApiResponse<Void> response = ApiResponse.fail(110401, "Invalid username or password");
        assertThat(response.getCode()).isEqualTo(110401);
    }
}
