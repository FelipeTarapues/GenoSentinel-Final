"""
Serializers (DTOs) para la aplicación Reports
"""
from rest_framework import serializers
from .models import PatientVariantReport
from variants.serializers import GeneticVariantSerializer
from variants.models import GeneticVariant


class PatientVariantReportSerializer(serializers.ModelSerializer):
    """Serializer para el modelo PatientVariantReport con información completa"""
    variant = GeneticVariantSerializer(read_only=True)
    variant_id = serializers.UUIDField(write_only=True)
    patient_id = serializers.CharField()
    
    class Meta:
        model = PatientVariantReport
        fields = [
            'id', 'patient_id', 'variant', 'variant_id', 
            'detection_date', 'allele_frequency', 'sample_type', 
            'notes', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class PatientVariantReportCreateSerializer(serializers.ModelSerializer):
    """Serializer para crear un PatientVariantReport"""
    variant_id = serializers.UUIDField()
    
    class Meta:
        model = PatientVariantReport
        fields = [
            'patient_id', 'variant_id', 'detection_date', 
            'allele_frequency', 'sample_type', 'notes'
        ]
    
    def create(self, validated_data):
        """Crear reporte asignando la variante correctamente"""
        variant_id = validated_data.pop('variant_id')
        variant = GeneticVariant.objects.get(id=variant_id)
        validated_data['variant'] = variant
        return super().create(validated_data)


class PatientVariantReportUpdateSerializer(serializers.ModelSerializer):
    """Serializer para actualizar un PatientVariantReport"""
    variant_id = serializers.UUIDField()
    
    class Meta:
        model = PatientVariantReport
        fields = [
            'patient_id', 'variant_id', 'detection_date', 
            'allele_frequency', 'sample_type', 'notes'
        ]
    
    def update(self, instance, validated_data):
        """Actualizar reporte asignando la variante correctamente"""
        variant_id = validated_data.pop('variant_id', None)
        if variant_id:
            variant = GeneticVariant.objects.get(id=variant_id)
            validated_data['variant'] = variant
        return super().update(instance, validated_data)

