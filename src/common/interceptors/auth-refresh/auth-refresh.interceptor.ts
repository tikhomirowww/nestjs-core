import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { Observable, throwError, catchError, switchMap } from 'rxjs';
import { AuthService } from 'src/auth/providers/auth.service';
import { Reflector } from '@nestjs/core';
import { AuthType } from 'src/auth/enums/enum-type';
import { AUTH_TYPE_KEY } from 'src/auth/constants/auth.constants';

@Injectable()
export class AuthRefreshInterceptor implements NestInterceptor {
  constructor(
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const response = context.switchToHttp().getResponse();

    // Skip refresh logic for auth endpoints (sign-in, refresh-tokens, sign-out)
    const isAuthEndpoint = request.url.includes('/auth/');
    if (isAuthEndpoint) {
      return next.handle();
    }

    // Check if the endpoint requires authentication
    const authTypes = this.reflector.getAllAndOverride(AUTH_TYPE_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // If no auth required, proceed normally
    if (!authTypes || authTypes.includes(AuthType.None)) {
      return next.handle();
    }

    return next.handle().pipe(
      catchError((error) => {
        // If it's a 401 Unauthorized, try to refresh tokens
        if (error instanceof HttpException && error.getStatus() === HttpStatus.UNAUTHORIZED) {
          return this.handleTokenRefresh(request, response, context, next);
        }

        // For other errors, re-throw
        return throwError(() => error);
      }),
    );
  }

  private handleTokenRefresh(
    request: any,
    response: any,
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {
    // Try to refresh tokens using the refresh token from cookies
    return new Observable((observer) => {
      this.authService
        .refreshTokens(request, response)
        .then(() => {
          // If refresh succeeds, retry the original request
          // This is a simplified approach - in production you might want to clone the request
          observer.next(null);
          observer.complete();
        })
        .catch((refreshError) => {
          // If refresh fails, return the original 401 error
          observer.error(refreshError);
        });
    }).pipe(
      switchMap(() => {
        // After successful token refresh, retry the original request
        // Note: This is a basic implementation. For production, consider:
        // 1. Cloning the original request
        // 2. Using a more sophisticated retry mechanism
        return next.handle();
      }),
    );
  }
}
