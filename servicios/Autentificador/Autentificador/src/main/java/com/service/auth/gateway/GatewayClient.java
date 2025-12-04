//mapea las peticiones

package com.service.auth.gateway;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.*;
import org.springframework.http.client.HttpComponentsClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class GatewayClient {

    private final RestTemplate restTemplate;
    
    public GatewayClient() {
        // HttpComponentsClientHttpRequestFactory soporta PATCH correctamente
        this.restTemplate = new RestTemplate(new HttpComponentsClientHttpRequestFactory());
    }

    private HttpHeaders forwardHeaders(HttpServletRequest request) {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", request.getHeader("Authorization"));
        headers.setContentType(MediaType.APPLICATION_JSON);
        return headers;
    }

    public ResponseEntity<String> get(String url, HttpServletRequest request) {
        HttpEntity<String> entity = new HttpEntity<>(forwardHeaders(request));
        return restTemplate.exchange(url, HttpMethod.GET, entity, String.class);
    }

    public ResponseEntity<String> post(String url, String body, HttpServletRequest request) {
        HttpEntity<String> entity = new HttpEntity<>(body, forwardHeaders(request));
        return restTemplate.exchange(url, HttpMethod.POST, entity, String.class);
    }

    public ResponseEntity<String> put(String url, String body, HttpServletRequest request) {
        HttpEntity<String> entity = new HttpEntity<>(body, forwardHeaders(request));
        return restTemplate.exchange(url, HttpMethod.PUT, entity, String.class);
    }

    public ResponseEntity<String> delete(String url, HttpServletRequest request) {
        HttpEntity<String> entity = new HttpEntity<>(forwardHeaders(request));
        return restTemplate.exchange(url, HttpMethod.DELETE, entity, String.class);
    }

    public ResponseEntity<String> patch(String url, String body, HttpServletRequest request) {
        HttpEntity<String> entity = new HttpEntity<>(body, forwardHeaders(request));
        return restTemplate.exchange(url, HttpMethod.PATCH, entity, String.class);
    }
}
