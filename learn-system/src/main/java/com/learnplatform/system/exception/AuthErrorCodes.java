package com.learnplatform.system.exception;

import com.learnplatform.common.exception.ErrorCode;

public enum AuthErrorCodes implements ErrorCode {
    INVALID_CREDENTIALS(110401, "error.110401", "Invalid username or password", 401),
    ACCOUNT_DISABLED(110403, "error.110403", "Account is disabled", 403);

    private final int code;
    private final String messageKey;
    private final String defaultMessage;
    private final int httpStatus;

    AuthErrorCodes(int code, String messageKey, String defaultMessage, int httpStatus) {
        this.code = code;
        this.messageKey = messageKey;
        this.defaultMessage = defaultMessage;
        this.httpStatus = httpStatus;
    }

    @Override
    public int getCode() {
        return code;
    }

    @Override
    public String getMessageKey() {
        return messageKey;
    }

    @Override
    public String getDefaultMessage() {
        return defaultMessage;
    }

    @Override
    public int getHttpStatus() {
        return httpStatus;
    }
}
