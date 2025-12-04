package com.service.auth.controllers;

import com.service.auth.configuration.ServicesConfig;
import com.service.auth.dtos.request.GeneRequestDto;
import com.service.auth.dtos.response.GeneResponseDto;
import com.service.auth.dtos.response.GeneListResponseDto;
import com.service.auth.gateway.GatewayClient;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/gateway/genomics/genes")
public class GenesController {

    private final GatewayClient gateway;
    private final ServicesConfig servicesConfig;
    private final ObjectMapper objectMapper;

    public GenesController(GatewayClient gateway, ServicesConfig servicesConfig) {
        this.gateway = gateway;
        this.servicesConfig = servicesConfig;
        this.objectMapper = new ObjectMapper();
        this.objectMapper.setPropertyNamingStrategy(PropertyNamingStrategies.SNAKE_CASE);
        this.objectMapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<GeneListResponseDto> getAll(HttpServletRequest req) {
        ResponseEntity<String> resp = gateway.get(servicesConfig.getGenesUrl(), req);
        try {
            GeneListResponseDto data = objectMapper.readValue(
                    resp.getBody(),
                    GeneListResponseDto.class
            );
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear la respuesta de genes", e);
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<GeneResponseDto> getOne(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        ResponseEntity<String> resp = gateway.get(servicesConfig.getGenesUrl() + id + "/", req);
        try {
            GeneResponseDto data = objectMapper.readValue(resp.getBody(), GeneResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear el gen individual", e);
        }
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<GeneResponseDto> create(
            @RequestBody GeneRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = objectMapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.post(servicesConfig.getGenesUrl(), json, req);
            GeneResponseDto data = objectMapper.readValue(resp.getBody(), GeneResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al crear gen", e);
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<GeneResponseDto> update(
            @PathVariable String id,
            @RequestBody GeneRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = objectMapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.put(servicesConfig.getGenesUrl() + id + "/", json, req);
            GeneResponseDto data = objectMapper.readValue(resp.getBody(), GeneResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al actualizar gen", e);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> delete(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        return gateway.delete(servicesConfig.getGenesUrl() + id + "/", req);
    }
}
