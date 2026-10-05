import { Injectable } from '@angular/core';
import { Observable, Subject, tap } from 'rxjs';
import { ApiService } from './api.service';
import { SetInstitutionRequest } from 'src/app/institution/interfaces/institutionRequests.interface';
import { Response } from '../interfaces/systemResponses.interface';
import { GetInstitutionResponse } from 'src/app/institution/interfaces/institutionResponses.interface';

interface Colors {
  menuColor?: string,
  backgroundColor?: string,
  inputColor?: string,
  textColor?: string,
  okButtonColor?: string,
  cancelButtonColor?: string,
}

@Injectable({
  providedIn: 'root'
})
export class InstitutionService {

  colors: Colors = {};
  iso?: string | null;
  logo?: string | null;
  private subject = new Subject<Colors>();
  colorPalette = this.subject.asObservable();

  constructor(private _api: ApiService) { }

  private base: string = 'api/Institution';

  setInstitution(request: SetInstitutionRequest): Observable<Response<number>> {
    return this._api.post<Response<number>>(this.base, { body: request, success: true, error: true });
  }

  getInstitution(id: number): Observable<Response<GetInstitutionResponse>> {
    return this._api.get<Response<GetInstitutionResponse>>(this.base, { params: { id: id }, error: true }).pipe(
      tap(rps => {
        this.colors = {
          menuColor: rps.data.menuColor,
          backgroundColor: rps.data.backgroundColor,
          inputColor: rps.data.inputColor,
          textColor: rps.data.textColor,
          okButtonColor: rps.data.okButtonColor,
          cancelButtonColor: rps.data.cancelButtonColor,
        }
        this.iso = rps.data.iso;
        this.logo = rps.data.logo;
      })
    );
  }

  emitColor() {
    this.subject.next(this.colors);
  }

  getBackgroundStyle(bgColor: string | undefined | null) {
    if (bgColor) {
      const rgb = this.hexToRgb(bgColor);
      return rgb ? `background-color: rgb(${rgb});` : '';
    }
    return null
  }

  hexToRgb(hex: string): string | null {
    hex = hex.replace(/^#/, '');

    if (!/^([0-9A-Fa-f]{6})$/.test(hex)) return null;

    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);

    return `${r},${g},${b}`;
  }
}
