import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InstitutionRoutingModule } from './institution-routing.module';
import { InstitutionInformationComponent } from './pages/institution-information/institution-information.component';
import { InstitutionLayoutComponent } from './layouts/institution-layout/institution-layout.component';
import { InstitutionNewComponent } from './pages/institution-new/institution-new.component';
import { InstitutionPrincipalComponent } from './pages/institution-principal/institution-principal.component';
import { SharedModule } from '../shared/shared.module';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    InstitutionLayoutComponent,
    InstitutionInformationComponent,
    InstitutionNewComponent,
    InstitutionPrincipalComponent
  ],
  imports: [
    CommonModule,
    InstitutionRoutingModule,
    SharedModule,
    FormsModule
  ]
})
export class InstitutionModule { }
