# 🧬 GenoSentinel

Sistema modular, seguro y escalable para la gestión de información genómica y clínica de pacientes oncológicos.

## 📋 Descripción

GenoSentinel es un sistema de microservicios diseñado para Breaze Labs que permite:
- Gestionar información clínica de pacientes oncológicos
- Catalogar y consultar variantes genéticas
- Generar reportes de variantes por paciente
- Autenticación centralizada con JWT

## 🏗️ Arquitectura

El sistema está compuesto por 3 microservicios desacoplados:

| Microservicio | Tecnología | Puerto | Descripción |
|---------------|------------|--------|-------------|
| **Autenticador** | Spring Boot (Java 21) | 8080 | API Gateway + Autenticación JWT |
| **Clínica** | NestJS (TypeScript) | 3000 | Gestión de pacientes e historias clínicas |
| **Genómica** | Django (Python 3.11) | 8000 | Gestión de genes, variantes y reportes |

![Diagrama de Arquitectura](docs/diagrama-arquitectura.html)

## 🛠️ Tecnologías

- **Base de datos:** MySQL 8.0
- **ORMs:** JPA/Hibernate, TypeORM, Django ORM
- **Autenticación:** JWT (JSON Web Tokens)
- **Documentación:** Swagger/OpenAPI
- **Contenedores:** Docker + Docker Compose
- **Orquestación:** Kubernetes

## 📁 Estructura del Proyecto

```
servicios/
├── Autentificador/          # Microservicio Gateway (Spring Boot)
│   └── Autentificador/
│       ├── src/
│       ├── pom.xml
│       └── Dockerfile
├── Clinica/                 # Microservicio Clínica (NestJS)
│   └── Clinica/
│       └── clinical-service/
│           ├── src/
│           ├── package.json
│           └── Dockerfile
├── Genomica/                # Microservicio Genómica (Django)
│   ├── genes/
│   ├── variants/
│   ├── reports/
│   ├── requirements.txt
│   └── Dockerfile
├── k8s/                     # Manifiestos de Kubernetes
│   ├── namespace.yaml
│   ├── configmap.yaml
│   ├── secrets.yaml
│   ├── clinica-deployment.yaml
│   ├── genomica-deployment.yaml
│   └── autenticador-deployment.yaml
├── docs/                    # Documentación
│   ├── arquitectura.md
│   └── diagrama-arquitectura.html
└── docker-compose.yml
```

## 🚀 Instalación y Ejecución

### Requisitos previos
- Docker Desktop con Kubernetes habilitado
- MySQL 8.0 (local o en contenedor)
- Git

### Opción 1: Docker Compose (Desarrollo)

```bash
# Clonar el repositorio
git clone https://github.com/FelipeTarapues/GenoSentinel.git
cd GenoSentinel/servicios

# Iniciar todos los servicios
docker-compose up -d

# Verificar estado
docker-compose ps
```

### Opción 2: Kubernetes

```bash
# Ejecutar script de despliegue
.\k8s\deploy.ps1

# O manualmente:
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/clinica-deployment.yaml
kubectl apply -f k8s/genomica-deployment.yaml
kubectl apply -f k8s/autenticador-deployment.yaml

# Verificar pods
kubectl get pods -n genosentinel
```

## 📡 Endpoints

### Autenticador (Gateway) - Puerto 8080

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/register` | Registrar usuario |
| POST | `/api/auth/login` | Iniciar sesión (obtener JWT) |
| GET | `/api/public/health` | Health check |
| GET | `/gateway/patients` | Obtener pacientes (requiere JWT) |
| GET | `/gateway/genomics/genes` | Obtener genes (requiere JWT) |

### Clínica - Puerto 3000

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| CRUD | `/api/patients/*` | Gestión de pacientes |
| CRUD | `/api/tumor-types/*` | Tipos de tumor |
| CRUD | `/api/clinical-records/*` | Historias clínicas |
| GET | `/api/docs` | Swagger UI |

### Genómica - Puerto 8000

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| CRUD | `/api/genomica/genes/` | Gestión de genes |
| CRUD | `/api/genomica/variants/` | Variantes genéticas |
| CRUD | `/api/genomica/reports/` | Reportes de pacientes |
| GET | `/swagger/` | Swagger UI |

## 🔐 Autenticación

1. Registrar usuario:
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","email":"admin@test.com","password":"123456"}'
```

2. Obtener token:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"123456"}'
```

3. Usar token en peticiones:
```bash
curl http://localhost:8080/gateway/patients \
  -H "Authorization: Bearer <tu_token>"
```

## 📖 Documentación API

- **Clínica (Swagger):** http://localhost:3000/api/docs
- **Genómica (Swagger):** http://localhost:8000/swagger/
- **Diagrama de Arquitectura:** `docs/diagrama-arquitectura.html`

## 🧪 Probar el Sistema

1. Abrir Postman o usar curl
2. Registrar un usuario en `/api/auth/register`
3. Hacer login en `/api/auth/login` y copiar el token
4. Usar el token para acceder a `/gateway/patients`, `/gateway/genomics/genes`, etc.

## 👥 Equipo

- Desarrollado para Breaze Labs
- Proyecto Final - 6to Semestre

## 📄 Licencia

Este proyecto es de uso académico.

