import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean {

    const request = context.switchToHttp().getRequest();
    console.log('ALL HEADERS:', request.headers);
    const token = request.headers['authorization'];
    if (token === 'mysecrettoken') {
      return true;
    }
    return false;
  }
}
