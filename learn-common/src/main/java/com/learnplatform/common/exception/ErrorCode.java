package com.learnplatform.common.exception;

public interface ErrorCode {
    int getCode();

    String getMessageKey();

    String getDefaultMessage();

    int getHttpStatus();
}
