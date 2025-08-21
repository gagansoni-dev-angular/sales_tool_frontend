import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { SnackbarService } from './snackbar.service';
import { GlobalConstants } from '../shared/global-constants';

@Injectable({
  providedIn: 'root'
})

export class HttpService {
  token: any;
  GlobalConstants = GlobalConstants;
  
  constructor(private http: HttpClient, private snackbar: SnackbarService) { }

  get(url: string, params?: any, headers?: any) {
    let request;
    if (headers) {
      request = this.http.get(environment.baseURL + url, { params: params, headers: headers });
    } else {
      request = this.http.get(environment.baseURL + url, { params: params });
    }
    return request.pipe(map(res => res), catchError(this.errorHandler.bind(this)));
  }

  post(url: string, data: any, headers?: any): Observable<any> {
    let request;
    if (headers) {
      request = this.http.post(environment.baseURL + url, data, { headers });
    } else {
      request = this.http.post(environment.baseURL + url, data);
    }
    return request.pipe(map(res => res), catchError(this.errorHandler.bind(this)));
  }

  put(url: string, data: any, headers?: any): Observable<any> {
    let request;
    if (headers) {
      request = this.http.put(environment.baseURL + url, data, { headers });
    } else {
      request = this.http.put(environment.baseURL + url, data);
    }
    return request.pipe(map(res => res), catchError(this.errorHandler.bind(this)));
  }

  delete(url: string, headers?: any): Observable<any> {
    let request;
    if (headers) {
      request = this.http.delete(environment.baseURL + url, { headers });
    } else {
      request = this.http.delete(environment.baseURL + url);
    }
    return request.pipe(map(res => res), catchError(this.errorHandler.bind(this)));
  }

  private errorHandler(error: any) {
    const err = error.error;
    if (err.statusCode == 401) {
      this.snackbar.openSnackBar(GlobalConstants.USER_IS_UNAUTHORIZED)
    }
    if (err.statusCode == 403) {
      this.snackbar.openSnackBar(GlobalConstants.SESSION_EXPIRED + ' ' + GlobalConstants.LOGIN_AGAIN)
    }
    if (err.isTrusted) {
      this.snackbar.openSnackBar(GlobalConstants.CONNECT_TO_INTERNET)
    }
    return throwError(error);
  }

}
