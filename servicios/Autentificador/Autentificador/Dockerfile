# ============================================
# DOCKERFILE - Autenticador/Gateway (Spring Boot)
# GenoSentinel - Sistema de Gestión Genómica
# ============================================

# === ETAPA 1: Build ===
FROM maven:3.9-eclipse-temurin-21-alpine AS builder

WORKDIR /app

# Copiar archivos de configuración de Maven
COPY pom.xml .

# Descargar dependencias (aprovecha cache de Docker)
RUN mvn dependency:go-offline -B

# Copiar código fuente
COPY src ./src

# Compilar la aplicación
RUN mvn clean package -DskipTests

# === ETAPA 2: Producción ===
FROM eclipse-temurin:21-jre-alpine AS production

# Metadatos de la imagen
LABEL maintainer="GenoSentinel Team"
LABEL description="Microservicio de Autenticación/Gateway - Spring Boot"
LABEL version="1.0.0"

# Crear usuario no-root por seguridad
RUN addgroup -g 1001 -S spring && \
    adduser -S spring -u 1001 -G spring

WORKDIR /app

# Copiar el JAR compilado desde la etapa de build
COPY --from=builder /app/target/*.jar app.jar

# Cambiar al usuario no-root
USER spring

# Puerto de la aplicación
EXPOSE 8080

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=60s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:8080/api/public/health || exit 1

# Comando de inicio
ENTRYPOINT ["java", "-jar", "app.jar"]
