package com.service.auth.dtos.response;

import lombok.Data;
import java.util.Date;

@Data
public class TumorTypeResponseDto {
    private Integer id;
    private String name;
    private String systemAffected;
    private String description;
    private Date createdAt;
}
