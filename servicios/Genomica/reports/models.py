"""
Modelos para la aplicación Reports
"""
import uuid
from django.db import models
from variants.models import GeneticVariant


class PatientVariantReport(models.Model):
    """
    Modelo para representar un Reporte de Variantes del Paciente
    (Librería de mutaciones encontradas en un paciente)
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    patient_id = models.CharField(max_length=36, db_index=True)  # UUID del paciente en microservicio Clínica
    variant = models.ForeignKey(
        GeneticVariant,
        on_delete=models.CASCADE,
        related_name='patient_reports',
        db_index=True
    )
    detection_date = models.DateField(db_index=True)
    allele_frequency = models.DecimalField(max_digits=5, decimal_places=4)
    sample_type = models.CharField(max_length=100, blank=True, null=True)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'patient_variant_reports'
        ordering = ['-detection_date']
        indexes = [
            models.Index(fields=['patient_id']),
            models.Index(fields=['variant']),
            models.Index(fields=['detection_date']),
        ]
    
    def __str__(self):
        return f"Reporte {self.id} - Paciente: {self.patient_id} - Variante: {self.variant}"
