"""
Modelos para la aplicación Genes
"""
from django.db import models


class Gene(models.Model):
    """
    Modelo para representar un Gen de Interés Oncológico
    """
    symbol = models.CharField(max_length=50, unique=True, db_index=True)
    full_name = models.CharField(max_length=500)
    function_summary = models.TextField(blank=True, null=True)
    chromosome = models.CharField(max_length=10, blank=True, null=True, db_index=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'genes'
        ordering = ['symbol']
        indexes = [
            models.Index(fields=['symbol']),
            models.Index(fields=['chromosome']),
        ]
    
    def __str__(self):
        return f"{self.symbol} - {self.full_name}"
