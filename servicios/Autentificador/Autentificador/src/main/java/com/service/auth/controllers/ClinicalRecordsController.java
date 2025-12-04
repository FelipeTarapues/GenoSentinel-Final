package com.service.auth.controllers;

import com.service.auth.configuration.ServicesConfig;
import com.service.auth.gateway.GatewayClient;
import com.service.auth.dtos.request.ClinicalRecordRequestDto;
import com.service.auth.dtos.response.ClinicalRecordResponseDto;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import java.util.List;

@RestController
@RequestMapping("/gateway/clinical/records")
public class ClinicalRecordsController {

    private final GatewayClient gateway;
    private final ServicesConfig servicesConfig;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public ClinicalRecordsController(GatewayClient gateway, ServicesConfig servicesConfig) {
        this.gateway = gateway;
        this.servicesConfig = servicesConfig;
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<ClinicalRecordResponseDto>> getAll(HttpServletRequest req) {
        ResponseEntity<String> resp = gateway.get(
                servicesConfig.getClinicalRecordsUrl() + "/obtener-todos", req);
        try {
            List<ClinicalRecordResponseDto> data = objectMapper.readValue(
                    resp.getBody(),
                    new TypeReference<List<ClinicalRecordResponseDto>>() {}
            );
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear respuesta de registros clínicos");
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ClinicalRecordResponseDto> getOne(@PathVariable String id, HttpServletRequest req) {
        ResponseEntity<String> resp = gateway.get(
                servicesConfig.getClinicalRecordsUrl() + "/obtener/" + id, req);
        try {
            ClinicalRecordResponseDto data = objectMapper.readValue(resp.getBody(), ClinicalRecordResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear registro clínico");
        }
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ClinicalRecordResponseDto> create(@RequestBody ClinicalRecordRequestDto body, HttpServletRequest req) {
        try {
            String json = objectMapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.post(
                    servicesConfig.getClinicalRecordsUrl() + "/crear", json, req);
            ClinicalRecordResponseDto data = objectMapper.readValue(resp.getBody(), ClinicalRecordResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al crear registro clínico");
        }
    }

    @PatchMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ClinicalRecordResponseDto> update(@PathVariable String id, @RequestBody ClinicalRecordRequestDto body, HttpServletRequest req) {
        try {
            String json = objectMapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.patch(
                    servicesConfig.getClinicalRecordsUrl() + "/actualizar/" + id, json, req);
            ClinicalRecordResponseDto data = objectMapper.readValue(resp.getBody(), ClinicalRecordResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al actualizar registro clínico");
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> delete(@PathVariable String id, HttpServletRequest req) {
        return gateway.delete(servicesConfig.getClinicalRecordsUrl() + "/eliminar/" + id, req);
    }
}
