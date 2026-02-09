package com.learnplatform.course.exception;

import com.learnplatform.common.exception.BizException;
import com.learnplatform.common.exception.CommonErrorCodes;
import com.learnplatform.common.web.ApiResponse;
import jakarta.validation.ConstraintViolationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.MessageSource;
import org.springframework.context.i18n.LocaleContextHolder;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.BindException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Locale;

@RestControllerAdvice
public class GlobalExceptionHandler {
    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);
    private final MessageSource messageSource;

    public GlobalExceptionHandler(MessageSource messageSource) {
        this.messageSource = messageSource;
    }

    @ExceptionHandler(BizException.class)
    public ResponseEntity<ApiResponse<Void>> handleBizException(BizException ex) {
        int normalizedCode = normalizeCode(ex.getCode());
        int httpStatus = ex.getHttpStatus() > 0 ? ex.getHttpStatus() : normalizeHttpStatus(ex.getCode());
        String message = resolveBizExceptionMessage(ex, normalizedCode);
        return ResponseEntity.status(httpStatus).body(ApiResponse.fail(normalizedCode, message));
    }

    @ExceptionHandler({MethodArgumentNotValidException.class, BindException.class, ConstraintViolationException.class})
    public ResponseEntity<ApiResponse<Void>> handleValidationException(Exception ex) {
        return ResponseEntity.status(CommonErrorCodes.INVALID_ARGUMENT.getHttpStatus())
                .body(ApiResponse.fail(CommonErrorCodes.INVALID_ARGUMENT.getCode(), resolveByKey(CommonErrorCodes.INVALID_ARGUMENT.getMessageKey(), null, "参数校验失败")));
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiResponse<Void>> handleHttpMessageNotReadableException(HttpMessageNotReadableException ex) {
        return ResponseEntity.status(CommonErrorCodes.MESSAGE_NOT_READABLE.getHttpStatus())
                .body(ApiResponse.fail(CommonErrorCodes.MESSAGE_NOT_READABLE.getCode(), resolveByKey(CommonErrorCodes.MESSAGE_NOT_READABLE.getMessageKey(), null, "请求体解析失败")));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse<Void>> handleException(Exception ex) {
        log.error("Unhandled exception", ex);
        return ResponseEntity.status(CommonErrorCodes.INTERNAL_ERROR.getHttpStatus())
                .body(ApiResponse.fail(CommonErrorCodes.INTERNAL_ERROR.getCode(), resolveByKey(CommonErrorCodes.INTERNAL_ERROR.getMessageKey(), null, "系统繁忙，请稍后再试")));
    }

    private String resolveBizExceptionMessage(BizException ex, int normalizedCode) {
        Locale locale = LocaleContextHolder.getLocale();
        if (ex.getMessageKey() != null) {
            return messageSource.getMessage(ex.getMessageKey(), ex.getMessageArgs(), ex.getMessage(), locale);
        }
        return ex.getMessage();
    }

    private String resolveByKey(String key, Object[] args, String defaultMessage) {
        Locale locale = LocaleContextHolder.getLocale();
        return messageSource.getMessage(key, args, defaultMessage, locale);
    }

    private int normalizeHttpStatus(int code) {
        if (code >= 100 && code < 600) {
            return code;
        }
        return 400;
    }

    private int normalizeCode(int code) {
        if (code >= 100 && code < 100000) {
            return 100000 + code;
        }
        return code;
    }
}
