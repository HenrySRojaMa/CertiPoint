import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PrincipalLayoutComponent } from './shared/layouts/principal-layout/principal-layout.component';
import { HomeComponent } from './shared/pages/home/home.component';
import { LoginComponent } from './shared/pages/login/login.component';
import { loggedInGuard, loginGuard } from './shared/guards/login.guard';
import { UserComponent } from './information/pages/user/user.component';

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
        loadChildren: ()=>import("./information/information.module").then(m => m.InformationModule),
        canActivate: [loggedInGuard]
      },
      {
        path: "**",
        redirectTo: ""
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
