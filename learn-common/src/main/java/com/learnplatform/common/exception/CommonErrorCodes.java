package com.learnplatform.common.exception;

public enum CommonErrorCodes implements ErrorCode {
    INVALID_ARGUMENT(100400, "error.100400", "Invalid argument", 400),
    UNAUTHORIZED(100401, "error.100401", "Unauthorized", 401),
    FORBIDDEN(100403, "error.100403", "Forbidden", 403),
    NOT_FOUND(100404, "error.100404", "Not found", 404),
    MESSAGE_NOT_READABLE(100422, "error.100422", "Request body is not readable", 400),
    INTERNAL_ERROR(100500, "error.100500", "Internal server error", 500);

    private final int code;
    private final String messageKey;
    private final String defaultMessage;
    private final int httpStatus;

    CommonErrorCodes(int code, String messageKey, String defaultMessage, int httpStatus) {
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
