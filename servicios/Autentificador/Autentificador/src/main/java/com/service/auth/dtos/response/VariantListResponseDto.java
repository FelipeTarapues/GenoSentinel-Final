package com.service.auth.dtos.response;

import lombok.Data;
import java.util.List;

@Data
public class VariantListResponseDto {
    private int count;
    private String next;
    private String previous;
    private List<VariantResponseDto> results;
}

