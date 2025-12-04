# GenoSentinel - Microservicio Genómica (Django)

Microservicio de Genómica para el sistema GenoSentinel. Gestiona información genómica y variantes genéticas de pacientes oncológicos.

## Descripción

Este microservicio es parte de la arquitectura de microservicios de GenoSentinel y se encarga de:
- Gestión de Genes de Interés Oncológico
- Gestión de Variantes Genéticas (mutaciones)
- Gestión de Reportes de Variantes del Paciente
- Integración con el Microservicio de Clínica para validación de pacientes

## Tecnologías

- **Django 5.2.8**: Framework web
- **Django REST Framework**: API REST
- **MySQL**: Base de datos
- **drf-yasg**: Documentación Swagger/OpenAPI
- **python-dotenv**: Gestión de variables de entorno

## Requisitos

- Python 3.8 o superior
- MySQL 8.0 o superior
- pip (gestor de paquetes de Python)

## Instalación

1. **Crear un entorno virtual (recomendado):**
   ```bash
   python -m venv venv
   ```

2. **Activar el entorno virtual:**
   - Windows (PowerShell):
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - Windows (CMD):
     ```cmd
     venv\Scripts\activate.bat
     ```
   - Linux/Mac:
     ```bash
     source venv/bin/activate
     ```

3. **Instalar dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configurar variables de entorno:**
   - Copiar `env.example` a `.env`
   - Configurar las variables según tu entorno:
     ```env
     SECRET_KEY=your-secret-key-here
     DEBUG=True
     ALLOWED_HOSTS=localhost,127.0.0.1
     DB_NAME=genosentinel
     DB_USER=root
     DB_PASSWORD=your-password
     DB_HOST=localhost
     DB_PORT=3306
     CLINICA_SERVICE_URL=http://localhost:3000
     AUTH_SERVICE_URL=http://localhost:8080
     ```

5. **Crear la base de datos MySQL:**
   - Ejecutar el script SQL proporcionado para crear la base de datos `genosentinel`

6. **Aplicar migraciones:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. **Crear un superusuario (opcional):**
   ```bash
   python manage.py createsuperuser
   ```

## Ejecutar el servidor de desarrollo

```bash
python manage.py runserver
```

El servidor estará disponible en `http://127.0.0.1:8000/`

## Documentación de la API

Una vez que el servidor esté ejecutándose, puedes acceder a la documentación Swagger en:
- **Swagger UI**: `http://127.0.0.1:8000/swagger/`
- **ReDoc**: `http://127.0.0.1:8000/redoc/`
- **JSON Schema**: `http://127.0.0.1:8000/swagger.json`

## Estructura del proyecto

```
Genomica/
├── config/                  # Configuración del proyecto Django
│   ├── __init__.py
│   ├── settings.py          # Configuración del proyecto (MySQL, DRF, Swagger)
│   ├── urls.py              # URLs principales y Swagger
│   ├── wsgi.py              # WSGI config
│   └── asgi.py              # ASGI config
├── core/                    # Aplicación core (servicios compartidos)
│   ├── services.py          # Servicio para comunicación con Microservicio Clínica
│   ├── exceptions.py        # Excepciones personalizadas
│   └── ...
├── genes/                   # Aplicación de Genes
│   ├── models.py            # Modelo Gene
│   ├── serializers.py       # DTOs para Genes
│   ├── views.py             # ViewSets para Genes
│   ├── urls.py              # URLs de Genes
│   └── admin.py             # Configuración de admin
├── variants/                # Aplicación de Variantes Genéticas
│   ├── models.py            # Modelo GeneticVariant
│   ├── serializers.py       # DTOs para Variantes
│   ├── views.py             # ViewSets para Variantes
│   ├── urls.py              # URLs de Variantes
│   └── admin.py             # Configuración de admin
├── reports/                 # Aplicación de Reportes
│   ├── models.py            # Modelo PatientVariantReport
│   ├── serializers.py       # DTOs para Reportes
│   ├── views.py             # ViewSets para Reportes
│   ├── urls.py              # URLs de Reportes
│   └── admin.py             # Configuración de admin
├── manage.py                # Script de administración de Django
├── requirements.txt         # Dependencias del proyecto
├── env.example              # Ejemplo de variables de entorno
└── README.md                # Este archivo
```

## Endpoints principales (12 mínimos requeridos)

### Genes (4 operaciones básicas)
- `GET /api/genomica/genes/` - Listar todos los genes
- `POST /api/genomica/genes/` - Crear un nuevo gen
- `GET /api/genomica/genes/{id}/` - Obtener un gen específico
- `PUT /api/genomica/genes/{id}/` - Actualizar un gen
- `DELETE /api/genomica/genes/{id}/` - Eliminar un gen

### Variantes Genéticas (4 operaciones básicas)
- `GET /api/genomica/variants/` - Listar todas las variantes
- `POST /api/genomica/variants/` - Crear una nueva variante
- `GET /api/genomica/variants/{id}/` - Obtener una variante específica
- `PUT /api/genomica/variants/{id}/` - Actualizar una variante
- `DELETE /api/genomica/variants/{id}/` - Eliminar una variante

### Reportes de Variantes del Paciente (4 operaciones básicas)
- `GET /api/genomica/reports/` - Listar todos los reportes
- `POST /api/genomica/reports/` - Crear un nuevo reporte (valida paciente en Clínica)
- `GET /api/genomica/reports/{id}/` - Obtener un reporte específico
- `PUT /api/genomica/reports/{id}/` - Actualizar un reporte
- `DELETE /api/genomica/reports/{id}/` - Eliminar un reporte

**Total: 12 operaciones básicas (15 endpoints HTTP generados por DRF)**

## Autenticación

Todas las peticiones deben incluir un token JWT en el header:
```
Authorization: Bearer <token>
```

El token se obtiene del Microservicio de Autenticación (Spring Boot).

## Integración con otros microservicios

### Microservicio de Clínica
- El servicio `ClinicaService` en `core/services.py` permite validar y obtener información de pacientes
- Al crear un reporte, se valida automáticamente que el paciente exista en el microservicio de Clínica

## Documentación

- [Documentación oficial de Django](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [drf-yasg (Swagger)](https://drf-yasg.readthedocs.io/)

