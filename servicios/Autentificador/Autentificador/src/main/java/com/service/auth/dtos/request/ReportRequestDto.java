package com.service.auth.dtos.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class ReportRequestDto {
    @JsonProperty("patient_id")
    private String patientId;
    
    @JsonProperty("variant_id")
    private String variantId;
    
    @JsonProperty("detection_date")
    private String detectionDate;
    
    @JsonProperty("allele_frequency")
    private Double alleleFrequency;
    
    @JsonProperty("sample_type")
    private String sampleType;
    
    private String notes;
}
