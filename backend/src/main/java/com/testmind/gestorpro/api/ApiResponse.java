package com.testmind.gestorpro.api;

import com.fasterxml.jackson.annotation.JsonInclude;
import java.time.Instant;
import java.util.Map;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse<T> {
    private Instant timestamp;
    private String status;
    private T data;
    private String message;
    private Map<String, Object> meta; // 👈 metadados (page, size, total, etc.)


    public ApiResponse() {
        this.timestamp = Instant.now();
    }

    public ApiResponse(String status, T data, String message) {
        this.timestamp = Instant.now();
        this.status = status;
        this.data = data;
        this.message = message;
    }

    public ApiResponse(String status, T data, String message, Map<String, Object> meta) {
        this(status, data, message);
        this.meta = meta;
    }

    public static <T> ApiResponse<T> success(T data) {
        return new ApiResponse<>("ok", data, null);
    }

    public static <T> ApiResponse<T> success(T data, Map<String, Object> meta) {
        return new ApiResponse<>("ok", data, null, meta);
    }

    public static <T> ApiResponse<T> success(T data, String message) {
        return new ApiResponse<>("ok", data, message);
    }

    public static <T> ApiResponse<T> error(String message) {
        return new ApiResponse<>("error", null, message);
    }

    // Getters e Setters
    public Instant getTimestamp() { return timestamp; }
    public String getStatus() { return status; }
    public T getData() { return data; }
    public String getMessage() { return message; }
    public Map<String, Object> getMeta() { return meta; }

    public void setTimestamp(Instant timestamp) { this.timestamp = timestamp; }
    public void setStatus(String status) { this.status = status; }
    public void setData(T data) { this.data = data; }
    public void setMessage(String message) { this.message = message; }
    public void setMeta(Map<String, Object> meta) { this.meta = meta; }
}
