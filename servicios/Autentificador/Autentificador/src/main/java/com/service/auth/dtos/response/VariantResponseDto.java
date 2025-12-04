package com.service.auth.dtos.response;

import lombok.Data;

@Data
public class VariantResponseDto {
    private String id;
    private GeneSummaryDto gene;
    private String chromosome;
    private long position;
    private String reference_base;
    private String alternate_base;
    private String impact;
    private String clinical_significance;
    private String created_at;
}

