"""
Custom exceptions for the Genómica microservice
"""
from rest_framework.exceptions import APIException
from rest_framework import status


class PatientNotFoundError(APIException):
    """Exception raised when a patient is not found in the Clínica microservice"""
    status_code = status.HTTP_404_NOT_FOUND
    default_detail = 'Paciente no encontrado en el sistema de Clínica'
    default_code = 'patient_not_found'


class MicroserviceConnectionError(APIException):
    """Exception raised when there's an error connecting to another microservice"""
    status_code = status.HTTP_503_SERVICE_UNAVAILABLE
    default_detail = 'Error al conectar con el microservicio'
    default_code = 'microservice_connection_error'

