package com.service.auth.controllers;

import com.service.auth.configuration.ServicesConfig;
import com.service.auth.dtos.request.TumorTypeRequestDto;
import com.service.auth.dtos.response.TumorTypeResponseDto;
import com.service.auth.gateway.GatewayClient;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/gateway/tumor-types")
public class TumorTypeController {

    private final GatewayClient gateway;
    private final ServicesConfig servicesConfig;
    private final ObjectMapper mapper = new ObjectMapper();

    public TumorTypeController(GatewayClient gateway, ServicesConfig servicesConfig) {
        this.gateway = gateway;
        this.servicesConfig = servicesConfig;
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<TumorTypeResponseDto>> getAll(HttpServletRequest req) {
        ResponseEntity<String> resp = gateway.get(
                servicesConfig.getTumorTypesUrl() + "/obtener-todos", req);
        try {
            List<TumorTypeResponseDto> data = mapper.readValue(
                    resp.getBody(),
                    new TypeReference<List<TumorTypeResponseDto>>() {}
            );
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear tumor types", e);
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<TumorTypeResponseDto> getOne(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        ResponseEntity<String> resp = gateway.get(
                servicesConfig.getTumorTypesUrl() + "/obtener/" + id, req);
        try {
            TumorTypeResponseDto data = mapper.readValue(resp.getBody(), TumorTypeResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear tumor type", e);
        }
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<TumorTypeResponseDto> create(
            @RequestBody TumorTypeRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.post(
                    servicesConfig.getTumorTypesUrl() + "/crear", json, req);
            TumorTypeResponseDto data = mapper.readValue(resp.getBody(), TumorTypeResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al crear tumor type", e);
        }
    }

    @PatchMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<TumorTypeResponseDto> update(
            @PathVariable String id,
            @RequestBody TumorTypeRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.patch(
                    servicesConfig.getTumorTypesUrl() + "/actualizar/" + id, json, req);
            TumorTypeResponseDto data = mapper.readValue(resp.getBody(), TumorTypeResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al actualizar tumor type", e);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> delete(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        return gateway.delete(servicesConfig.getTumorTypesUrl() + "/eliminar/" + id, req);
    }
}
