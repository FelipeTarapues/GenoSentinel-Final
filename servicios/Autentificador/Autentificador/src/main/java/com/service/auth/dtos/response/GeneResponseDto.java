package com.service.auth.dtos.response;

import lombok.Data;

@Data
public class GeneResponseDto {
    private Integer id;
    private String symbol;
    private String full_name;  // Debe llamarse igual que Django
    private String function_summary;
    private String chromosome;
    private String created_at;
}
