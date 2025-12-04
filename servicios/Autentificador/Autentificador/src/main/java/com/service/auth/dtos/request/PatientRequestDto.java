package com.service.auth.dtos.request;

import lombok.Data;

@Data
public class PatientRequestDto {
    private String firstName;
    private String lastName;
    private String birthDate; // YYYY-MM-DD
    private String gender;    // M, F, Other
    private String status;    // Optional
}
