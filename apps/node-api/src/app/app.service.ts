import { Injectable } from '@nestjs/common';
import { LoggerFactory, LoggerConfig } from '@lidercap/node-logger';

@Injectable()
export class AppService {
  private logger = LoggerFactory.createLogger({
    level: 'info',
    format: 'text',
    timestamp: true
  });

  getData(): { message: string } {
    this.logger.info('AppService.getData() called');
    this.logger.debug('Returning greeting message');
    
    const data = { message: 'Hello API' };
    
    this.logger.info(`Returning data: ${JSON.stringify(data)}`);
    return data;
  }

  getHealth(): { status: string; timestamp: string } {
    this.logger.info('AppService.getHealth() called');
    
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString()
    };
    
    this.logger.debug(`Health check result: ${JSON.stringify(health)}`);
    return health;
  }
}
