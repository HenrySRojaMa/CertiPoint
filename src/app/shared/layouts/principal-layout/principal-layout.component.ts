import { Component, OnInit } from '@angular/core';
import { SystemService } from '../../services/system.service';
import { Option } from '../../interfaces/systemResponses.interface';
import { Subscription } from 'rxjs';
import { InstitutionService } from '../../services/institution.service';

@Component({
  selector: 'app-principal-layout',
  templateUrl: './principal-layout.component.html',
  styleUrls: ['./principal-layout.component.css']
})
export class PrincipalLayoutComponent implements OnInit {

  rootMenu: Option[] = [];
  iso?: string | null;
  logo?: string | null;
  private suscription!: Subscription;
  bgColor?: string;
  txtColor?: string;

  constructor(private _system: SystemService, private _institution: InstitutionService) {
    _system.getSystemMenuList({}).subscribe(
      rsp => {
        this.rootMenu = rsp.data;
      }
    );
  }

  ngOnInit(): void {
    this.suscription = this._institution.colorPalette.subscribe(colors => {
      this.bgColor = colors.menuColor;
      this.txtColor = undefined;
      if (colors.textColor) {
        this.txtColor = colors.textColor == 'W' ? 'dark' : 'light';
      }
      this.logo = this._institution.logo;
      this.iso = this._institution.iso;

    })
  }

}
