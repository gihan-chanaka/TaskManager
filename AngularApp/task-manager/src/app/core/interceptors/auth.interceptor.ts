import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authSvc: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this.authSvc.getAuthHeader();

    if (!token) {
      return next.handle(req);
    }

    const cloned = req.clone({
      setHeaders: { Authorization: `Basic ${token}` }
    });

    return next.handle(cloned);
  }
}