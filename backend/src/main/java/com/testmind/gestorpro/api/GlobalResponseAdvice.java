package com.testmind.gestorpro.api;

import org.springframework.core.MethodParameter;
import org.springframework.data.domain.Page;
import org.springframework.http.MediaType;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseBodyAdvice;

import java.util.HashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalResponseAdvice implements ResponseBodyAdvice<Object> {

    @Override
    public boolean supports(MethodParameter returnType, Class<? extends HttpMessageConverter<?>> converterType) {
        return true; // intercepta todas as respostas
    }

    @Override
    public Object beforeBodyWrite(Object body,
                                  MethodParameter returnType,
                                  MediaType mediaType,
                                  Class<? extends HttpMessageConverter<?>> converterType,
                                  ServerHttpRequest request,
                                  ServerHttpResponse response) {

        // 🔒 Ignora endpoints do Swagger, actuator e error
        String path = request.getURI().getPath();
        if (path.startsWith("/v3/api-docs") ||
                path.startsWith("/swagger-ui") ||
                path.startsWith("/swagger-resources") ||
                path.startsWith("/actuator") ||
                path.startsWith("/error")) {
            return body;
        }

        if (body == null || body instanceof ApiResponse<?>) {
            return body;
        }

        // 👇 se for uma página, extrai dados e metadados
        if (body instanceof Page<?> page) {
            Map<String, Object> meta = new HashMap<>();
            meta.put("page", page.getNumber());
            meta.put("size", page.getSize());
            meta.put("totalElements", page.getTotalElements());
            meta.put("totalPages", page.getTotalPages());
            meta.put("isFirst", page.isFirst());
            meta.put("isLast", page.isLast());

            return ApiResponse.success(page.getContent(), meta);
        }

        // Caso normal (lista ou objeto único)
        return ApiResponse.success(body);
    }
}
