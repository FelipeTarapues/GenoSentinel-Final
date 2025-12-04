# ============================================
# Script de despliegue - GenoSentinel en Kubernetes
# Ejecutar desde la carpeta raíz del proyecto (servicios/)
# ============================================

Write-Host "============================================" -ForegroundColor Cyan
Write-Host "   GenoSentinel - Despliegue en Kubernetes" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Paso 1: Construir imágenes Docker
Write-Host "[1/7] Construyendo imágenes Docker..." -ForegroundColor Yellow
docker build -t genosentinel/clinica:latest ./servicios/Clinica/Clinica/clinical-service
docker build -t genosentinel/genomica:latest ./servicios/Genomica
docker build -t genosentinel/autenticador:latest ./servicios/Autentificador/Autentificador
Write-Host "      Imágenes construidas!" -ForegroundColor Green

# Paso 2: Crear namespace
Write-Host "[2/7] Creando namespace..." -ForegroundColor Yellow
kubectl apply -f k8s/namespace.yaml
Write-Host "      Namespace creado!" -ForegroundColor Green

# Paso 3: Crear ConfigMap y Secrets
Write-Host "[3/7] Creando ConfigMap y Secrets..." -ForegroundColor Yellow
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secrets.yaml
Write-Host "      ConfigMap y Secrets creados!" -ForegroundColor Green

# Paso 4: Crear PersistentVolumes para MySQL
Write-Host "[4/7] Creando volúmenes persistentes..." -ForegroundColor Yellow
kubectl apply -f k8s/mysql-pv.yaml
Write-Host "      Volúmenes creados!" -ForegroundColor Green

# Paso 5: Desplegar MySQL
Write-Host "[5/7] Desplegando MySQL..." -ForegroundColor Yellow
kubectl apply -f k8s/mysql-deployment.yaml
Write-Host "      Esperando que MySQL esté listo (60s)..." -ForegroundColor Yellow
Start-Sleep -Seconds 60
Write-Host "      MySQL desplegado!" -ForegroundColor Green

# Paso 6: Desplegar microservicios
Write-Host "[6/7] Desplegando microservicios..." -ForegroundColor Yellow
kubectl apply -f k8s/clinica-deployment.yaml
Start-Sleep -Seconds 10
kubectl apply -f k8s/genomica-deployment.yaml
Start-Sleep -Seconds 10
kubectl apply -f k8s/autenticador-deployment.yaml
Write-Host "      Microservicios desplegados!" -ForegroundColor Green

# Paso 7: Verificar estado
Write-Host "[7/7] Verificando estado de los pods..." -ForegroundColor Yellow
Start-Sleep -Seconds 15
kubectl get pods -n genosentinel
kubectl get services -n genosentinel

Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "   Despliegue completado!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "URLs de acceso:" -ForegroundColor Magenta
Write-Host "  Gateway (Auth):  http://localhost:30080" -ForegroundColor White
Write-Host "  Health Check:    http://localhost:30080/api/public/health" -ForegroundColor White
Write-Host ""
Write-Host "Comandos útiles:" -ForegroundColor Yellow
Write-Host "  kubectl get pods -n genosentinel          # Ver pods"
Write-Host "  kubectl get services -n genosentinel      # Ver servicios"
Write-Host "  kubectl logs -n genosentinel <pod>        # Ver logs"
Write-Host "  kubectl describe pod <pod> -n genosentinel # Detalles de un pod"
Write-Host "  kubectl delete namespace genosentinel     # Eliminar todo"
Write-Host ""
