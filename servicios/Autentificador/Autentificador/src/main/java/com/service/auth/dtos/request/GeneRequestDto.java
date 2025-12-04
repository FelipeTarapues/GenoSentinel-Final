package com.service.auth.dtos.request;

import lombok.Data;

@Data
public class GeneRequestDto {
    private String symbol;
    private String full_name;
    private String function_summary;
    private String chromosome;
}
