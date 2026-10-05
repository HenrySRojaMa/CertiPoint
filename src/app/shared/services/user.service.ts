import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Response } from '../interfaces/systemResponses.interface';
import { LoggedInUser, UserByIdNumber, UserInformation } from 'src/app/information/interfaces/userResponses.interface';
import { Observable, tap } from 'rxjs';
import { LoginRequest, SetUserRquest } from 'src/app/information/interfaces/userRequests.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private base: string = 'api/User';

  constructor(private _apiService: ApiService) { }

  login(request: LoginRequest): Observable<Response<LoggedInUser>> {
    return this._apiService.post<Response<LoggedInUser>>(`${this.base}/login`, { body: request, error: true }).pipe(
      tap(rps => this._apiService.setSession(rps.data))
    );
  }

  registerUser(request: SetUserRquest): Observable<Response<number>> {
    return this._apiService.post<Response<number>>(`${this.base}/register`, { body: request, success: true, error: true });
  }

  setUser(request: SetUserRquest): Observable<Response<number>> {
    return this._apiService.post<Response<number>>(this.base, { body: request, success: true, error: true });
  }

  getUser(): Observable<Response<UserInformation>> {
    return this._apiService.get<Response<UserInformation>>(this.base);
  }

  getUserByIdNumber(idNumber: string): Observable<Response<UserByIdNumber>> {
    return this._apiService.get<Response<UserByIdNumber>>(`${this.base}/by_id_number`, { params: { idNumber: idNumber }, error: true });
  }

}
