# ============================================
# Dockerfile para Microservicio Clínica (NestJS)
# GenoSentinel - Breaze Labs
# ============================================

# -------- ETAPA 1: Build --------
FROM node:20-alpine AS builder

# Directorio de trabajo
WORKDIR /app

# Copiar archivos de dependencias primero (aprovecha cache de Docker)
COPY package*.json ./

# Instalar TODAS las dependencias (incluyendo devDependencies para compilar)
RUN npm ci

# Copiar código fuente
COPY . .

# Compilar TypeScript a JavaScript
RUN npm run build

# -------- ETAPA 2: Producción --------
FROM node:20-alpine AS production

# Etiquetas del contenedor
LABEL maintainer="GenoSentinel Team"
LABEL description="Microservicio de Clínica - Gestión de pacientes oncológicos"
LABEL version="1.0.0"

# Crear usuario no-root por seguridad
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nestjs -u 1001

# Directorio de trabajo
WORKDIR /app

# Copiar package.json para producción
COPY package*.json ./

# Instalar solo dependencias de producción
RUN npm ci --only=production && \
    npm cache clean --force

# Copiar archivos compilados desde la etapa de build
COPY --from=builder /app/dist ./dist

# Cambiar al usuario no-root
USER nestjs

# Variables de entorno por defecto
ENV NODE_ENV=production
ENV PORT=3000

# Puerto expuesto
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:3000/api/patients/obtener-todos || exit 1

# Comando de inicio
CMD ["node", "dist/main.js"]

