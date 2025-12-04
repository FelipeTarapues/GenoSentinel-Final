package com.service.auth.dtos.response;

import lombok.Data;
import java.util.List;

@Data
public class GeneListResponseDto {
    private int count;
    private String next;
    private String previous;
    private List<GeneResponseDto> results;
}
