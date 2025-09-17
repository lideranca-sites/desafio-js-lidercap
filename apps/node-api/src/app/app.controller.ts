import { Controller, Get, Logger } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(private readonly appService: AppService) {}

  @Get()
  getData() {
    this.logger.log('GET / - getData endpoint called');
    return this.appService.getData();
  }

  @Get('health')
  getHealth() {
    this.logger.log('GET /health - health check endpoint called');
    return this.appService.getHealth();
  }
}
