"""
Servicios para comunicación con otros microservicios
"""
import requests
from django.conf import settings
from typing import Dict, Optional


class ClinicaService:
    """
    Servicio para comunicarse con el Microservicio de Clínica
    """
    
    @staticmethod
    def get_patient(patient_id: str, token: str) -> Optional[Dict]:
        """
        Obtiene información de un paciente desde el microservicio de Clínica
        
        Args:
            patient_id: UUID del paciente
            token: Token JWT para autenticación
            
        Returns:
            Dict con información del paciente o None si no se encuentra
        """
        try:
            clinica_url = getattr(settings, 'CLINICA_SERVICE_URL', 'http://localhost:3000')
            url = f"{clinica_url}/api/patients/obtener/{patient_id}"
            
            headers = {
                'Authorization': f'Bearer {token}',
                'Content-Type': 'application/json'
            }
            
            response = requests.get(url, headers=headers, timeout=5)
            
            if response.status_code == 200:
                return response.json()
            elif response.status_code == 404:
                return None
            else:
                response.raise_for_status()
                
        except requests.exceptions.RequestException as e:
            print(f"Error al consultar microservicio de Clínica: {e}")
            return None
    
    @staticmethod
    def validate_patient_exists(patient_id: str, token: str) -> bool:
        """
        Valida si un paciente existe en el microservicio de Clínica
        
        Args:
            patient_id: UUID del paciente
            token: Token JWT para autenticación
            
        Returns:
            True si el paciente existe, False en caso contrario
        """
        patient = ClinicaService.get_patient(patient_id, token)
        return patient is not None

