import { Injectable, CanActivate } from '@nestjs/common';

/**
 * Custom guard for NestJS applications
 */
@Injectable()
export class CustomGuard implements CanActivate {
  canActivate(): boolean {
    // Custom guard logic
    return true;
  }
}
