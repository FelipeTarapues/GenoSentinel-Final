package com.service.auth.dtos.request;

import lombok.Data;

@Data
public class ClinicalRecordRequestDto {
    private String patientId;     // UUID
    private Integer tumorTypeId;
    private String diagnosisDate; // YYYY-MM-DD
    private String stage;
    private String treatmentProtocol; // optional
    private String notes;            // optional
}
