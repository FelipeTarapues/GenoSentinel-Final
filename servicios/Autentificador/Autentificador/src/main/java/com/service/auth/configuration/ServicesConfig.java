package com.service.auth.configuration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ServicesConfig {

    @Value("${services.clinica.url}")
    private String clinicaUrl;

    @Value("${services.genomica.url}")
    private String genomicaUrl;

    public String getClinicaUrl() {
        return clinicaUrl;
    }

    public String getGenomicaUrl() {
        return genomicaUrl;
    }

    // URLs específicas para cada recurso
    public String getPatientsUrl() {
        return clinicaUrl + "/api/patients";
    }

    public String getTumorTypesUrl() {
        return clinicaUrl + "/api/tumor-types";
    }

    public String getClinicalRecordsUrl() {
        return clinicaUrl + "/api/clinical-records";
    }

    public String getGenesUrl() {
        return genomicaUrl + "/api/genomica/genes/";
    }

    public String getVariantsUrl() {
        return genomicaUrl + "/api/genomica/variants/";
    }

    public String getReportsUrl() {
        return genomicaUrl + "/api/genomica/reports/";
    }
}

