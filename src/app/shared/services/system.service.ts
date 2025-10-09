import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { MenuOptionsQuery, SystemCatalogParams } from '../interfaces/systemRequests.interface';
import { CatalogItem, Option, Response } from '../interfaces/systemResponses.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SystemService {

  private base: string = 'api/System/';

  idOpcion: number = 0;
  menu: Option[] = [];

  constructor(private _apiService: ApiService) {

  }

  getSystemCatalogs(params: SystemCatalogParams): Observable<Response<CatalogItem[]>> {
    return this._apiService.get<Response<CatalogItem[]>>(`${this.base}catalogs_list`, { params });
  }

  getSystemMenuList(query: MenuOptionsQuery) {
    return this._apiService.get<Response<Option[]>>(`${this.base}menu_list`, { params: query });
  }

}
