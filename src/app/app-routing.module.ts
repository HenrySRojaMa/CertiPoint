import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrincipalLayoutComponent } from './shared/layouts/principal-layout/principal-layout.component';
import { HomeComponent } from './shared/pages/home/home.component';
import { LoginComponent } from './shared/pages/login/login.component';
import { loggedInGuard, loginGuard } from './shared/guards/login.guard';
import { UserComponent } from './information/pages/user/user.component';
import { InstitutionPrincipalComponent } from './institution/pages/institution-principal/institution-principal.component';
import { InstitutionNewComponent } from './institution/pages/institution-new/institution-new.component';

const routes: Routes = [
  {
    path: "login",
    canActivate: [loginGuard],
    component: LoginComponent
  },
  {
    path: "register",
    canActivate: [loginGuard],
    component: UserComponent
  },
  {
    path: "",
    component: PrincipalLayoutComponent,
    children: [
      {
        path: "",
        component: HomeComponent
      },
      {
        path: "information",
        loadChildren: () => import("./information/information.module").then(m => m.InformationModule),
        canActivate: [loggedInGuard]
      },
      {
        path: "institution",
        children: [
          {
            path: "",
            component: InstitutionPrincipalComponent,
          },
          {
            path: "new",
            component: InstitutionNewComponent
          }
        ]
      }
    ]
  },
  {
    path: "institution/:idNumber",
    loadChildren: () => import("./institution/institution.module").then(m => m.InstitutionModule),
  },
  {
    path: "**",
    redirectTo: ""
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
