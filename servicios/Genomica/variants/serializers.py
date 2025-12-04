"""
Serializers (DTOs) para la aplicación Variants
"""
from rest_framework import serializers
from .models import GeneticVariant
from genes.serializers import GeneSerializer
from genes.models import Gene


class GeneticVariantSerializer(serializers.ModelSerializer):
    """Serializer para el modelo GeneticVariant con información del gen"""
    gene = GeneSerializer(read_only=True)
    gene_id = serializers.IntegerField(write_only=True)
    
    class Meta:
        model = GeneticVariant
        fields = [
            'id', 'gene', 'gene_id', 'chromosome', 'position', 
            'reference_base', 'alternate_base', 'impact', 
            'clinical_significance', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class GeneticVariantCreateSerializer(serializers.ModelSerializer):
    """Serializer para crear un GeneticVariant"""
    gene_id = serializers.IntegerField()
    
    class Meta:
        model = GeneticVariant
        fields = [
            'gene_id', 'chromosome', 'position', 
            'reference_base', 'alternate_base', 'impact', 
            'clinical_significance'
        ]
    
    def validate_gene_id(self, value):
        """Validar que el gen existe"""
        if not Gene.objects.filter(id=value).exists():
            raise serializers.ValidationError(f"Gene con id {value} no existe. Verifica los IDs con GET /api/genomica/genes/")
        return value
    
    def create(self, validated_data):
        """Crear variante asignando el gen correctamente"""
        gene_id = validated_data.pop('gene_id')
        gene = Gene.objects.get(id=gene_id)
        validated_data['gene'] = gene
        return super().create(validated_data)


class GeneticVariantUpdateSerializer(serializers.ModelSerializer):
    """Serializer para actualizar un GeneticVariant"""
    gene_id = serializers.IntegerField()
    
    class Meta:
        model = GeneticVariant
        fields = [
            'gene_id', 'chromosome', 'position', 
            'reference_base', 'alternate_base', 'impact', 
            'clinical_significance'
        ]
    
    def update(self, instance, validated_data):
        """Actualizar variante asignando el gen correctamente"""
        gene_id = validated_data.pop('gene_id', None)
        if gene_id:
            gene = Gene.objects.get(id=gene_id)
            validated_data['gene'] = gene
        return super().update(instance, validated_data)

