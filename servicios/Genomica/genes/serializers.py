"""
Serializers (DTOs) para la aplicación Genes
"""
from rest_framework import serializers
from .models import Gene


class GeneSerializer(serializers.ModelSerializer):
    """Serializer para el modelo Gene"""
    
    class Meta:
        model = Gene
        fields = ['id', 'symbol', 'full_name', 'function_summary', 'chromosome', 'created_at']
        read_only_fields = ['id', 'created_at']


class GeneCreateSerializer(serializers.ModelSerializer):
    """Serializer para crear un Gene"""
    
    class Meta:
        model = Gene
        fields = ['symbol', 'full_name', 'function_summary', 'chromosome']


class GeneUpdateSerializer(serializers.ModelSerializer):
    """Serializer para actualizar un Gene"""
    
    class Meta:
        model = Gene
        fields = ['symbol', 'full_name', 'function_summary', 'chromosome']

