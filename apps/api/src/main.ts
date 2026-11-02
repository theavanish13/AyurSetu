import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import helmet from 'helmet';
import * as cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { AppConfigService } from './config';
import { AllExceptionsFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { createGlobalValidationPipe } from './common/pipes';
import { setupSwagger } from './swagger';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const configService = app.get(AppConfigService);
  const appConfig = configService.app;

  // Enable NestJS lifecycle shutdown hooks (SIGTERM, SIGINT)
  app.enableShutdownHooks();

  // Security headers & cookie parsing
  app.use(helmet());
  app.use(cookieParser());

  // CORS configuration
  app.enableCors({
    origin: appConfig.corsOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'X-Organization-Id',
      // Sent on every request by @ayursetu/utils createApiClient
      'X-Client-Platform',
      'X-Client-Version',
      'X-Client-Timestamp',
      'X-Correlation-Id',
      'X-User-Id',
    ],
    exposedHeaders: ['X-Correlation-Id'],
  });

  // Global API Prefix
  app.setGlobalPrefix(appConfig.apiPrefix);

  // Global Validation & Exception Handling
  app.useGlobalPipes(createGlobalValidationPipe());
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  // Setup OpenAPI Swagger Documentation & Endpoints (AYU-BE-011)
  setupSwagger(app, {
    docsPath: 'api/docs',
    appName: appConfig.appName,
  });

  // Process-level error handling
  process.on('unhandledRejection', (reason: unknown) => {
    logger.error('Unhandled Promise Rejection encountered:', reason);
  });

  process.on('uncaughtException', (error: Error) => {
    logger.error(
      'Uncaught Exception encountered:',
      error.stack || error.message,
    );
  });

  const port = appConfig.port;
  await app.listen(port);
  logger.log(
    `🚀 ${appConfig.appName} running on http://localhost:${port}/${appConfig.apiPrefix}`,
  );
  logger.log(
    `📖 Interactive API Documentation available at http://localhost:${port}/api/docs (raw spec at /api/docs-json)`,
  );
}

bootstrap();
