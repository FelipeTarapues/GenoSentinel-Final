# ============================================
# Dockerfile para Microservicio Genómica (Django)
# GenoSentinel - Breaze Labs
# ============================================

# Imagen base de Python
FROM python:3.11-slim

# Etiquetas del contenedor
LABEL maintainer="GenoSentinel Team"
LABEL description="Microservicio de Genómica - Gestión de variantes genéticas"
LABEL version="1.0.0"

# Variables de entorno para Python
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Variables de entorno de la aplicación
ENV DJANGO_SETTINGS_MODULE=config.settings
ENV PORT=8000

# Instalar dependencias del sistema necesarias para MySQL
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    default-libmysqlclient-dev \
    pkg-config \
    && rm -rf /var/lib/apt/lists/*

# Crear usuario no-root por seguridad
RUN groupadd -r django && useradd -r -g django django

# Directorio de trabajo
WORKDIR /app

# Copiar archivo de dependencias primero (aprovecha cache)
COPY requirements.txt .

# Instalar dependencias de Python
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt && \
    pip install --no-cache-dir gunicorn cryptography

# Copiar código fuente
COPY . .

# Crear directorio para archivos estáticos
RUN mkdir -p /app/staticfiles

# Recolectar archivos estáticos
RUN python manage.py collectstatic --noinput --clear 2>/dev/null || true

# Cambiar permisos y usuario
RUN chown -R django:django /app
USER django

# Puerto expuesto
EXPOSE 8000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=10s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/api/genomica/genes/')" || exit 1

# Comando de inicio con Gunicorn (servidor WSGI de producción)
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "3", "--timeout", "120", "config.wsgi:application"]

