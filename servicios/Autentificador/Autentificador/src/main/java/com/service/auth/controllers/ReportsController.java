package com.service.auth.controllers;

import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.PropertyNamingStrategies;
import com.service.auth.configuration.ServicesConfig;
import com.service.auth.dtos.request.ReportRequestDto;
import com.service.auth.dtos.response.ReportListResponseDto;
import com.service.auth.dtos.response.ReportResponseDto;
import com.service.auth.gateway.GatewayClient;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/gateway/genomics/reports")
public class ReportsController {

    private final GatewayClient gateway;
    private final ServicesConfig servicesConfig;
    private final ObjectMapper mapper;

    public ReportsController(GatewayClient gateway, ServicesConfig servicesConfig) {
        this.gateway = gateway;
        this.servicesConfig = servicesConfig;
        this.mapper = new ObjectMapper();
        this.mapper.setPropertyNamingStrategy(PropertyNamingStrategies.SNAKE_CASE);
        this.mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ReportListResponseDto> getAll(HttpServletRequest req) {
        ResponseEntity<String> resp = gateway.get(servicesConfig.getReportsUrl(), req);
        try {
            ReportListResponseDto data = mapper.readValue(
                    resp.getBody(),
                    ReportListResponseDto.class
            );
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear reportes", e);
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ReportResponseDto> getOne(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        ResponseEntity<String> resp = gateway.get(servicesConfig.getReportsUrl() + id + "/", req);
        try {
            ReportResponseDto data = mapper.readValue(resp.getBody(), ReportResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear reporte", e);
        }
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ReportResponseDto> create(
            @RequestBody ReportRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.post(servicesConfig.getReportsUrl(), json, req);
            ReportResponseDto data = mapper.readValue(resp.getBody(), ReportResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al crear reporte", e);
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ReportResponseDto> update(
            @PathVariable String id,
            @RequestBody ReportRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.put(servicesConfig.getReportsUrl() + id + "/", json, req);
            ReportResponseDto data = mapper.readValue(resp.getBody(), ReportResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al actualizar reporte", e);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> delete(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        return gateway.delete(servicesConfig.getReportsUrl() + id + "/", req);
    }
}
