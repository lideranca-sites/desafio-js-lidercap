import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';

/**
 * Custom guard for NestJS applications
 */
@Injectable()
export class CustomGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    // Custom guard logic
    return true;
  }
}
