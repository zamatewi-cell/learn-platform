package com.learnplatform.common.exception;

public class BizException extends RuntimeException {
    private final int code;
    private final int httpStatus;
    private final String messageKey;
    private final Object[] messageArgs;

    public BizException(int code, String message) {
        super(message);
        this.code = code;
        this.httpStatus = 0;
        this.messageKey = null;
        this.messageArgs = new Object[0];
    }

    public BizException(int httpStatus, int code, String message) {
        super(message);
        this.code = code;
        this.httpStatus = httpStatus;
        this.messageKey = null;
        this.messageArgs = new Object[0];
    }

    public BizException(ErrorCode errorCode, Object... messageArgs) {
        super(errorCode.getDefaultMessage());
        this.code = errorCode.getCode();
        this.httpStatus = errorCode.getHttpStatus();
        this.messageKey = errorCode.getMessageKey();
        this.messageArgs = messageArgs == null ? new Object[0] : messageArgs.clone();
    }

    public int getCode() {
        return code;
    }

    public int getHttpStatus() {
        return httpStatus;
    }

    public String getMessageKey() {
        return messageKey;
    }

    public Object[] getMessageArgs() {
        return messageArgs.clone();
    }
}
