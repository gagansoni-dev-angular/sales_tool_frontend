import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { throwError,catchError } from 'rxjs';
import { CommonService } from './common.service';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const service = inject(CommonService);
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if ( error.status === 403 ) {
        // Token expired
        service.logout();
        service.sessionExpiredMsg();
      }
      if ( error.status === 401 ) {
        service.unauthorizedMsg();
      }
      return throwError(error);
    }));
};
