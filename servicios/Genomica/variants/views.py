"""
Views para la aplicación Variants
"""
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import GeneticVariant
from .serializers import (
    GeneticVariantSerializer,
    GeneticVariantCreateSerializer,
    GeneticVariantUpdateSerializer
)


class GeneticVariantViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gestionar Variantes Genéticas
    
    Endpoints mínimos:
    - GET /api/genomica/variants/ - Listar variantes
    - POST /api/genomica/variants/ - Crear variante
    - GET /api/genomica/variants/{id}/ - Obtener variante
    - PUT /api/genomica/variants/{id}/ - Actualizar variante
    - DELETE /api/genomica/variants/{id}/ - Eliminar variante
    """
    queryset = GeneticVariant.objects.select_related('gene').all()
    permission_classes = [AllowAny]  # Temporalmente desactivado para pruebas
    
    def get_serializer_class(self):
        if self.action == 'create':
            return GeneticVariantCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return GeneticVariantUpdateSerializer
        return GeneticVariantSerializer
