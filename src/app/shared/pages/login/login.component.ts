import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { LoginRequest } from 'src/app/information/interfaces/userRequests.interface';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  auth: LoginRequest = {
    idNumber: "",
    password: ""
  };

  constructor(private _user: UserService, private router: Router) { }

  login(loginForm: NgForm) {

    if (loginForm.invalid) {
      Object.values(loginForm.controls).forEach(control => {
        control.markAsTouched();
      });
      return;
    }

    this._user.login(this.auth).subscribe(
      rsp => this.router.navigateByUrl('')
    );
  }

}
