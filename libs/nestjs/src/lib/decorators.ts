/**
 * Custom decorators for NestJS applications
 */

export function CustomDecorator() {
  return function (target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    // Custom decorator implementation
    console.log('Custom decorator applied to:', propertyKey);
  };
}
