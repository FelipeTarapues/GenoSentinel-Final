import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar CORS
  app.enableCors();

  // Configurar prefijo global de API
  app.setGlobalPrefix('api');

  // Configurar validación global (DTOs)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Configuración de Swagger
  const config = new DocumentBuilder()
    .setTitle('GenoSentinel - Clinical Service API')
    .setDescription('API para gestión de información clínica de pacientes oncológicos')
    .setVersion('1.0')
    .addTag('patients', 'Gestión de pacientes')
    .addTag('tumor-types', 'Gestión de tipos de tumor')
    .addTag('clinical-records', 'Gestión de historias clínicas')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'GenoSentinel Clinical API',
    customCss: '.swagger-ui .topbar { display: none }',
  });

  const port = process.env.PORT || 3000;
  await app.listen(port);

  console.log(`Clinical Service is running on: http://localhost:${port}Swagger Documentation: http://localhost:${port}/api/docs`);
}

bootstrap();