/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { LoggerFactory } from '@lideranca-sites/node-logger';

async function bootstrap() {
  // Initialize custom logger
  const customLogger = LoggerFactory.createLogger({
    level: 'info',
    format: 'text',
    timestamp: true
  });

  customLogger.info('Starting Node.js API application');
  customLogger.debug('Initializing NestJS application');

  const app = await NestFactory.create(AppModule);
  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT || 3000;
  
  await app.listen(port);
  
  // Log with both NestJS and custom logger
  Logger.log(
    `🚀 Application is running on: http://localhost:${port}/${globalPrefix}`
  );
  
  customLogger.info(`🚀 Application is running on: http://localhost:${port}/${globalPrefix}`);
  customLogger.info('Node.js API application started successfully');
}

bootstrap();
