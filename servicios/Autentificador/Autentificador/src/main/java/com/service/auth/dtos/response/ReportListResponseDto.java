package com.service.auth.dtos.response;

import lombok.Data;
import java.util.List;

@Data
public class ReportListResponseDto {
    private Integer count;
    private String next;
    private String previous;
    private List<ReportResponseDto> results;
}

