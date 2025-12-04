"""
Admin configuration for Reports app
"""
from django.contrib import admin
from .models import PatientVariantReport


@admin.register(PatientVariantReport)
class PatientVariantReportAdmin(admin.ModelAdmin):
    list_display = ['id', 'patient_id', 'variant', 'detection_date', 'allele_frequency', 'created_at']
    list_filter = ['detection_date', 'created_at', 'sample_type']
    search_fields = ['patient_id', 'variant__gene__symbol']
    readonly_fields = ['id', 'created_at']
    raw_id_fields = ['variant']
