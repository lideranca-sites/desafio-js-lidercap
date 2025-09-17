/**
 * Custom decorators for NestJS applications
 */

export function CustomDecorator() {
  return function (target: unknown, propertyKey: string) {
    // Custom decorator implementation
    console.log('Custom decorator applied to:', propertyKey);
  };
}
