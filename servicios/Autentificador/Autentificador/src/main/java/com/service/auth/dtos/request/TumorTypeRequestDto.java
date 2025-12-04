package com.service.auth.dtos.request;

import lombok.Data;

@Data
public class TumorTypeRequestDto {
    private String name;
    private String systemAffected;
    private String description; // optional
}
