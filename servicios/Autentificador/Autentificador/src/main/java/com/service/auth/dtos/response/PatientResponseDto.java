package com.service.auth.dtos.response;

import lombok.Data;
import java.util.Date;

@Data
public class PatientResponseDto {
    private String id;
    private String fullName;
    private Integer age;
    private String gender;
    private String status;
    private Date createdAt;
    private Date updatedAt;
}
