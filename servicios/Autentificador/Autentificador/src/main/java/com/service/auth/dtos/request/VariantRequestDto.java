package com.service.auth.dtos.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class VariantRequestDto {
    @JsonProperty("gene_id")
    private Integer geneId;
    
    private String chromosome;
    
    private Long position;
    
    @JsonProperty("reference_base")
    private String referenceBase;
    
    @JsonProperty("alternate_base")
    private String alternateBase;
    
    private String impact;
    
    @JsonProperty("clinical_significance")
    private String clinicalSignificance;
}
