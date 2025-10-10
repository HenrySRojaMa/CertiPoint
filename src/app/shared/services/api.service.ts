import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { catchError, Observable, of, Subject, switchMap, tap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Dialog, Response } from '../interfaces/systemResponses.interface';
import { LoggedInUser } from 'src/app/information/interfaces/userResponses.interface';
import { Router } from '@angular/router';

interface Options {
  body?: any;
  params?: any;
  error?: boolean;
  success?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private session!: LoggedInUser;
  private subject = new Subject<Dialog>();
  dialog = this.subject.asObservable();

  constructor(private http: HttpClient, private router: Router) {
    this.session = loadSession();
  }

  get<T>(url: string, options: Options = {}): Observable<T> {
    const { body = null, params = null, success = false, error = false } = options;
    return this.http.get<T>(`${environment.apiURL}${url}`, {
      headers: { 'Authorization': this.session.token ? `Bearer ${this.session.token}` : '' },
      params: this.objectToHttpParams(params),
      //withCredentials: true
    }).pipe(
      tap((rps: any) => {
        if (success) {
          this.emitDialog({ success: true, message: rps.message });
        }
      }),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          return this.handleRefreshToken(() => this.get<T>(url, options));
        }
        else {
          if (error) {
            this.emitDialog({ success: false, message: err.error.message ?? 'Unknown error' })
          }
        }
        return throwError(() => err);
      })
    );
  }

  post<T>(url: string, options: Options = {}): Observable<T> {
    const { body = null, params = null, success = false, error = false } = options;
    return this.http.post<T>(`${environment.apiURL}${url}`, body, {
      headers: { 'Authorization': this.session.token ? `Bearer ${this.session.token}` : '' },
      params: this.objectToHttpParams(params),
      //withCredentials: true
    }).pipe(
      tap((rps: any) => {
        if (success) {
          this.emitDialog({ success: true, message: rps.message });
        }
      }),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          return this.handleRefreshToken(() => this.post<T>(url, options));
        }
        else {
          if (error) {
            this.emitDialog({ success: false, message: err.error.message ?? 'Unknown error' })
          }
        }
        return throwError(() => err);
      })
    );
  }

  setSession(session: LoggedInUser) {
    this.session = session;
    localStorage.setItem('session', JSON.stringify(session));
  }

  getSession(): LoggedInUser | undefined {
    return this.session.token == '' ? undefined : this.session;
  }

  tokenChecker() {
    if (this.session.token) {
      return this.post(`api/System/token_checker`)
    }
    else {
      return of()
    }
  }

  logout() {
    localStorage.removeItem('session');
    loadSession();
    this.router.navigateByUrl('').then(() => { window.location.reload(); });
  }

  emitDialog(value: Dialog) {
    this.subject.next(value);
  }

  private handleRefreshToken<T>(retryRequest: () => Observable<T>): Observable<T> {
    return this.http.post<Response<LoggedInUser>>(`${environment.apiURL}api/System/token_refresh`, null, { withCredentials: true }).pipe(
      switchMap(response => {
        this.setSession(response.data);
        return retryRequest();
      }),
      catchError(() => {
        this.logout();
        return throwError(() => new Error('Session expired, please log in again.'));
      })
    );
  }

  private objectToHttpParams(obj: any): HttpParams {
    let params = new HttpParams();
    if (obj && typeof obj === 'object') {
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          const value = obj[key];
          if (value !== null && value !== undefined) {
            params = params.set(key, value);
          }
        }
      }
    }
    return params;
  }

}

const loadSession = (): LoggedInUser => {
  const session = localStorage.getItem('session');
  return session ? JSON.parse(session) : {
    id: 0,
    names: '',
    lastNames: '',
    token: ''
  };
}
