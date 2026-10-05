import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InstitutionLayoutComponent } from './layouts/institution-layout/institution-layout.component';
import { InstitutionInformationComponent } from './pages/institution-information/institution-information.component';

const routes: Routes = [
  {
    path: "",
    component: InstitutionLayoutComponent,
    children: [
      {
        path: "",
        component: InstitutionInformationComponent
      },
      {
        path: "**",
        redirectTo: ""
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InstitutionRoutingModule { }
