package com.service.auth.dtos.response;

import lombok.Data;
import java.util.Date;

@Data
public class ClinicalRecordResponseDto {
    private String id;
    private String patientId;
    private String patientName;
    private Integer tumorTypeId;
    private String tumorTypeName;
    private String diagnosisDate;
    private String stage;
    private String treatmentProtocol;
    private String notes;
    private Date createdAt;
    private Date updatedAt;
}
