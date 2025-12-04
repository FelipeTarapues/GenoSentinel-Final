package com.service.auth.dtos.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class ReportResponseDto {
    private String id;
    
    @JsonProperty("patient_id")
    private String patientId;
    
    private Object variant;
    
    @JsonProperty("detection_date")
    private String detectionDate;
    
    @JsonProperty("allele_frequency")
    private Double alleleFrequency;
    
    @JsonProperty("sample_type")
    private String sampleType;
    
    private String notes;
    
    @JsonProperty("created_at")
    private String createdAt;
}
