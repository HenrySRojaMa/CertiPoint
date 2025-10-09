import { Component } from '@angular/core';
import { SystemService } from '../../services/system.service';
import { Option } from '../../interfaces/systemResponses.interface';

@Component({
  selector: 'app-principal-layout',
  templateUrl: './principal-layout.component.html',
  styleUrls: ['./principal-layout.component.css']
})
export class PrincipalLayoutComponent {

  rootMenu: Option[] = [];

  constructor(private _system: SystemService){
    _system.getSystemMenuList({}).subscribe(
      rsp=>{
        this.rootMenu = rsp.data;
      }
    );
  }

}
