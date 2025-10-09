import { Component, Input } from '@angular/core';
import { Option } from '../../interfaces/systemResponses.interface';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent {
  @Input() options: Option[] = [];
  loggedIn: boolean = false;

  constructor(private _api: ApiService){
    if (_api.getSession()) this.loggedIn = true;
  }

  logout(){
    this._api.logout();
  }

}
