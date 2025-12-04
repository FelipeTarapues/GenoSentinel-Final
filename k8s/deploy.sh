#!/bin/bash
# ============================================
# Script de despliegue de GenoSentinel en Kubernetes
# ============================================

set -e  # Detener en caso de error

echo "🚀 Desplegando GenoSentinel en Kubernetes..."

# Construir imágenes Docker
echo "🐳 Construyendo imágenes Docker..."
docker build -t genosentinel/clinica:latest ./servicios/Clinica/Clinica/clinical-service
docker build -t genosentinel/genomica:latest ./servicios/Genomica
docker build -t genosentinel/autenticador:latest ./servicios/Autentificador/Autentificador

# Crear namespace
echo "📦 Creando namespace..."
kubectl apply -f k8s/namespace.yaml

# Crear secrets y configmaps
echo "🔐 Creando secrets y configmaps..."
kubectl apply -f k8s/secrets.yaml
kubectl apply -f k8s/configmap.yaml

# Crear volumen persistente para MySQL
echo "💾 Creando volumen persistente..."
kubectl apply -f k8s/mysql-pv.yaml

# Desplegar MySQL
echo "🗄️ Desplegando MySQL..."
kubectl apply -f k8s/mysql-deployment.yaml

# Esperar a que MySQL esté listo
echo "⏳ Esperando a que MySQL esté listo..."
kubectl wait --for=condition=ready pod -l app=mysql -n genosentinel --timeout=120s

# Desplegar microservicios
echo "🏥 Desplegando Clínica..."
kubectl apply -f k8s/clinica-deployment.yaml

echo "🧬 Desplegando Genómica..."
kubectl apply -f k8s/genomica-deployment.yaml

echo "🔑 Desplegando Autenticador/Gateway..."
kubectl apply -f k8s/autenticador-deployment.yaml

# Esperar a que todos los pods estén listos
echo "⏳ Esperando a que todos los pods estén listos..."
kubectl wait --for=condition=ready pod -l app=clinica -n genosentinel --timeout=120s
kubectl wait --for=condition=ready pod -l app=genomica -n genosentinel --timeout=120s
kubectl wait --for=condition=ready pod -l app=autenticador -n genosentinel --timeout=180s

echo ""
echo "✅ ¡Despliegue completado!"
echo ""
echo "📊 Estado de los pods:"
kubectl get pods -n genosentinel

echo ""
echo "🌐 Servicios:"
kubectl get services -n genosentinel

echo ""
echo "🔗 Accede al Gateway en: http://localhost:30080"
echo "   - Health: http://localhost:30080/api/public/health"
echo "   - Login: POST http://localhost:30080/api/auth/login"

