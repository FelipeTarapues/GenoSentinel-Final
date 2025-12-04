"""
Views para la aplicación Genes
"""
from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from .models import Gene
from .serializers import (
    GeneSerializer,
    GeneCreateSerializer,
    GeneUpdateSerializer
)


class GeneViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gestionar Genes de Interés Oncológico
    
    Endpoints mínimos:
    - GET /api/genomica/genes/ - Listar genes
    - POST /api/genomica/genes/ - Crear gen
    - GET /api/genomica/genes/{id}/ - Obtener gen
    - PUT /api/genomica/genes/{id}/ - Actualizar gen
    - DELETE /api/genomica/genes/{id}/ - Eliminar gen
    """
    queryset = Gene.objects.all()
    permission_classes = [AllowAny]  # Temporalmente desactivado para pruebas
    
    def get_serializer_class(self):
        if self.action == 'create':
            return GeneCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return GeneUpdateSerializer
        return GeneSerializer
