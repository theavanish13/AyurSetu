import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  // Enable NestJS lifecycle shutdown hooks (SIGTERM, SIGINT)
  app.enableShutdownHooks();

  // Security headers & cookie parsing
  app.use(helmet());
  app.use(cookieParser());

  // CORS configuration
  app.enableCors({
    origin: [
      'http://localhost:3000', // Web portal
      'http://localhost:3001', // Admin portal
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'X-Organization-Id'],
  });

  // Global API Prefix
  const API_PREFIX = 'api/v1';
  app.setGlobalPrefix(API_PREFIX);

  // Global Validation & Exception Handling
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    })
  );
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  // Swagger Documentation Setup
  const config = new DocumentBuilder()
    .setTitle('AyurSetu API')
    .setDescription('AYUSH Regulatory Consultancy & Marketplace Backend Modular Monolith REST API')
    .setVersion('1.0')
    .addTag('Health', 'System and database health monitoring')
    .addTag('Auth', 'Identity, registration, and dual-token session management')
    .addTag('Payments & Escrow', 'Razorpay orders, T+3 seller escrow, and payouts')
    .addTag('Audit & Compliance', 'Forensic hash-chained audit ledger')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    customSiteTitle: 'AyurSetu API Documentation',
  });

  // Process-level error handling
  process.on('unhandledRejection', (reason: unknown) => {
    logger.error('Unhandled Promise Rejection encountered:', reason);
  });

  process.on('uncaughtException', (error: Error) => {
    logger.error('Uncaught Exception encountered:', error.stack || error.message);
  });

  const port = process.env.PORT || 4000;
  await app.listen(port);
  logger.log(`🚀 AyurSetu API running on http://localhost:${port}/${API_PREFIX}`);
  logger.log(`📖 Interactive API Documentation available at http://localhost:${port}/docs`);
}

bootstrap();
