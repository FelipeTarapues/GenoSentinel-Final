package com.service.auth.controllers;

import com.service.auth.configuration.ServicesConfig;
import com.service.auth.dtos.request.PatientRequestDto;
import com.service.auth.dtos.response.PatientResponseDto;
import com.service.auth.gateway.GatewayClient;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;
import java.util.List;

@RestController
@RequestMapping("/gateway/patients")
public class PatientsController {

    private final GatewayClient gateway;
    private final ServicesConfig servicesConfig;
    private final ObjectMapper mapper = new ObjectMapper();

    public PatientsController(GatewayClient gateway, ServicesConfig servicesConfig) {
        this.gateway = gateway;
        this.servicesConfig = servicesConfig;
    }

    @GetMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<PatientResponseDto>> getAll(HttpServletRequest req) {
        ResponseEntity<String> resp = gateway.get(
                servicesConfig.getPatientsUrl() + "/obtener-todos", req);
        try {
            List<PatientResponseDto> data = mapper.readValue(
                    resp.getBody(),
                    new TypeReference<List<PatientResponseDto>>() {}
            );
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear pacientes", e);
        }
    }

    @GetMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<PatientResponseDto> getOne(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        ResponseEntity<String> resp = gateway.get(
                servicesConfig.getPatientsUrl() + "/obtener/" + id, req);
        try {
            PatientResponseDto data = mapper.readValue(resp.getBody(), PatientResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al parsear paciente", e);
        }
    }

    @PostMapping
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<PatientResponseDto> create(
            @RequestBody PatientRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.post(
                    servicesConfig.getPatientsUrl() + "/crear", json, req);
            PatientResponseDto data = mapper.readValue(resp.getBody(), PatientResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al crear paciente", e);
        }
    }

    @PatchMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<PatientResponseDto> update(
            @PathVariable String id,
            @RequestBody PatientRequestDto body,
            HttpServletRequest req
    ) {
        try {
            String json = mapper.writeValueAsString(body);
            ResponseEntity<String> resp = gateway.patch(
                    servicesConfig.getPatientsUrl() + "/actualizar/" + id, json, req);
            PatientResponseDto data = mapper.readValue(resp.getBody(), PatientResponseDto.class);
            return ResponseEntity.status(resp.getStatusCode()).body(data);
        } catch (Exception e) {
            throw new RuntimeException("Error al actualizar paciente", e);
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<String> delete(
            @PathVariable String id,
            HttpServletRequest req
    ) {
        return gateway.delete(servicesConfig.getPatientsUrl() + "/eliminar/" + id, req);
    }
}
