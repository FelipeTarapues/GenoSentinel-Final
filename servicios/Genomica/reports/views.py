"""
Views para la aplicación Reports
"""
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from .models import PatientVariantReport
from .serializers import (
    PatientVariantReportSerializer,
    PatientVariantReportCreateSerializer,
    PatientVariantReportUpdateSerializer
)
from core.services import ClinicaService


class PatientVariantReportViewSet(viewsets.ModelViewSet):
    """
    ViewSet para gestionar Reportes de Variantes del Paciente
    
    Endpoints mínimos:
    - GET /api/genomica/reports/ - Listar reportes
    - POST /api/genomica/reports/ - Crear reporte
    - GET /api/genomica/reports/{id}/ - Obtener reporte
    - PUT /api/genomica/reports/{id}/ - Actualizar reporte
    - DELETE /api/genomica/reports/{id}/ - Eliminar reporte
    """
    queryset = PatientVariantReport.objects.select_related('variant__gene').all()
    permission_classes = [AllowAny]  # Temporalmente desactivado para pruebas
    
    def get_serializer_class(self):
        if self.action == 'create':
            return PatientVariantReportCreateSerializer
        elif self.action in ['update', 'partial_update']:
            return PatientVariantReportUpdateSerializer
        return PatientVariantReportSerializer
    
    def create(self, request, *args, **kwargs):
        """
        Crea un nuevo reporte validando que el paciente exista en el microservicio de Clínica
        """
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        #Extrae los datos del request
        patient_id = serializer.validated_data.get('patient_id')
        token = request.headers.get('Authorization', '').replace('Bearer ', '')
        
        # Validar que el paciente existe en el microservicio de Clínica
        if not ClinicaService.validate_patient_exists(patient_id, token):
            return Response(
                {'error': f'Paciente con ID {patient_id} no encontrado en el sistema de Clínica'},
                status=status.HTTP_404_NOT_FOUND
            )
        
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            serializer.data, 
            status=status.HTTP_201_CREATED, 
            headers=headers
        )
    
    def update(self, request, *args, **kwargs):
        """
        Actualiza un reporte validando que el paciente exista en el microservicio de Clínica
        """
        partial = kwargs.pop('partial', False)
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=partial)
        serializer.is_valid(raise_exception=True)
        
        # Si se está cambiando el patient_id, validar que existe
        new_patient_id = serializer.validated_data.get('patient_id')
        if new_patient_id and new_patient_id != instance.patient_id:
            token = request.headers.get('Authorization', '').replace('Bearer ', '')
            if not ClinicaService.validate_patient_exists(new_patient_id, token):
                return Response(
                    {'error': f'Paciente con ID {new_patient_id} no encontrado en el sistema de Clínica'},
                    status=status.HTTP_404_NOT_FOUND
                )
        
        self.perform_update(serializer)
        return Response(serializer.data)
    
    def get_queryset(self):
        """
        Permite filtrar reportes por patient_id
        GET /api/genomica/reports/?patient_id=<uuid>
        """
        queryset = super().get_queryset()
        patient_id = self.request.query_params.get('patient_id')
        if patient_id:
            queryset = queryset.filter(patient_id=patient_id)
        return queryset
