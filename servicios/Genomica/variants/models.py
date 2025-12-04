"""
Modelos para la aplicación Variants
"""
import uuid
from django.db import models
from genes.models import Gene


class GeneticVariant(models.Model):
    """
    Modelo para representar una Variante Genética (mutación específica)
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    gene = models.ForeignKey(
        Gene, 
        on_delete=models.CASCADE, 
        related_name='variants',
        db_index=True
    )
    chromosome = models.CharField(max_length=10)
    position = models.BigIntegerField()
    reference_base = models.CharField(max_length=500)
    alternate_base = models.CharField(max_length=500)
    impact = models.CharField(max_length=100, db_index=True)
    clinical_significance = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'genetic_variants'
        ordering = ['chromosome', 'position']
        indexes = [
            models.Index(fields=['gene']),
            models.Index(fields=['chromosome', 'position']),
            models.Index(fields=['impact']),
        ]
    
    def __str__(self):
        return f"{self.chromosome}:{self.position} {self.reference_base}>{self.alternate_base} ({self.gene.symbol})"
