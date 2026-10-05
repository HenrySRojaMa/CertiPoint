import { Component, Input } from '@angular/core';
import { Option } from '../../interfaces/systemResponses.interface';
import { ApiService } from '../../services/api.service';
import { InstitutionService } from '../../services/institution.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  @Input() options: Option[] = [];
  @Input() bgColor?: string;
  @Input() logoUrl?: string | null;
  @Input() isoUrl?: string | null;
  logo: string = '../../../../assets/logo.png';
  iso: string = '../../../../assets/iso.png';
  loggedIn: boolean = false;

  constructor(private _api: ApiService, private _institution: InstitutionService) {
    if (_api.getSession()) this.loggedIn = true;
  }

  logout() {
    this._api.logout();
  }

  get BGColor() {
    return this._institution.getBackgroundStyle(this.bgColor);
  }

}
