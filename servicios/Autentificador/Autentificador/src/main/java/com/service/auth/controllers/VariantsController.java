package com.service.auth.controllers;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import com.service.auth.configuration.ServicesConfig;
import com.service.auth.dtos.request.VariantRequestDto;
import com.service.auth.dtos.response.VariantListResponseDto;
import com.service.auth.dtos.response.VariantResponseDto;
import com.service.auth.gateway.GatewayClient;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/gateway/variants")
public class VariantsController {

    private final GatewayClient gateway;
    private final ServicesConfig servicesConfig;
    private final ObjectMapper mapper;

    public VariantsController(GatewayClient gateway, ServicesConfig servicesConfig) {
        this.gateway = gateway;
        this.servicesConfig = servicesConfig;
        this.mapper = new ObjectMapper();
        this.mapper.setPropertyNamingStrategy(PropertyNamingStrategies.SNAKE_CASE);
        this.mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<VariantListResponseDto> getAll(HttpServletRequest req) {
        ResponseEntity<String> resp = gateway.get(servicesConfig.getVariantsUrl(), req);
        try {
            VariantListResponseDto data = mapper.readValue(resp.getBody(), VariantListResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear variants", e);
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<VariantResponseDto> getOne(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        ResponseEntity<String> resp = gateway.get(servicesConfig.getVariantsUrl() + id + "/", req);
        try {
            VariantResponseDto data = mapper.readValue(resp.getBody(), VariantResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear variant individual", e);
        }
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> create(
            @RequestBody VariantRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            return gateway.post(servicesConfig.getVariantsUrl(), json, req);
        } catch (Exception e) {
            throw new RuntimeException("Error al crear variant", e);
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> update(
            @PathVariable String id,
            @RequestBody VariantRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            return gateway.put(servicesConfig.getVariantsUrl() + id + "/", json, req);
        } catch (Exception e) {
            throw new RuntimeException("Error al actualizar variant", e);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> delete(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        return gateway.delete(servicesConfig.getVariantsUrl() + id + "/", req);
    }
}
