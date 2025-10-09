import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { OpcionSelect } from 'src/app/shared/components/inputs/select/select.component';
import { CatalogItem } from 'src/app/shared/interfaces/systemResponses.interface';
import { SystemService } from 'src/app/shared/services/system.service';
import { UserService } from 'src/app/shared/services/user.service';
import { FormValidator } from 'src/app/shared/utils/form.validator';
import { UserInformation } from '../../interfaces/userResponses.interface';
import { SetUserRquest } from '../../interfaces/userRequests.interface';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {

  register: boolean = false;

  registerForm!: FormGroup;
  validator!: FormValidator;

  user?: UserInformation;
  catalogs?: CatalogItem[];
  selectedCountry?: CatalogItem;
  selectedState?: CatalogItem;
  selectedCity?: CatalogItem;

  constructor(private _system: SystemService, private _user: UserService, private fb: FormBuilder, private router: Router) {
    this.register = this.router.url == '/register';

    _system.getSystemCatalogs({ selected: 'CTRY', startDepth: 2 }).subscribe(
      rsp => this.catalogs = rsp.data,
    );

    if (!this.register) {
      _user.getUser().subscribe(
        rsp => {
          this.user = rsp.data;
          this.registerForm.reset(this.user);
        }
      );
    }
    this.createForm();
    this.validator = new FormValidator(this.registerForm);
  }

  createForm() {
    this.registerForm = this.fb.group({
      idNumber: ['', [(this.register ? Validators.required : Validators.nullValidator), Validators.minLength(10)]],
      names: ['', [Validators.required]],
      lastNames: ['', [Validators.required]],
      dateBirth: [''],
      idCatCountry: [0, [Validators.required]],
      idCatState: [0, [Validators.required]],
      idCatCity: [0, [Validators.required]],
      phoneNumber: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.pattern("[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*@[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*[.][a-zA-Z]{2,5}")]],
      password: ['', [(this.register ? Validators.required : Validators.nullValidator), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])([A-Za-z\d$@$!%*?&]|[^ ]){12,}$/)]],
      password2: ['', [(this.register ? Validators.required : Validators.nullValidator), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])([A-Za-z\d$@$!%*?&]|[^ ]){12,}$/)]],
    },
      {
        validators: [
          FormValidator.input1Equalinput2('password', 'password2')
        ],
      }
    );
    this.registerForm.reset();
  }

  get countries(): OpcionSelect<number>[] {
    return (this.catalogs ?? []).map<OpcionSelect<number>>(x => { return { key: x.id, label: x.name } });
  }

  get states(): OpcionSelect<number>[] {
    return (this.selectedCountry?.subItems ?? []).map<OpcionSelect<number>>(x => { return { key: x.id, label: x.name } });
  }

  get cities(): OpcionSelect<number>[] {
    return (this.selectedState?.subItems ?? []).map<OpcionSelect<number>>(x => { return { key: x.id, label: x.name } });
  }

  get ready() {
    if (this.register) return (!!this.catalogs)
    else return (!!this.catalogs && !!this.user)
  }

  onCountryChange() {
    const country: number | null = this.registerForm.get('idCatCountry')?.value;
    this.selectedCountry = this.catalogs?.find(item => item.id == country);
    this.selectedState = undefined;
    this.selectedCity = undefined;
  }

  onStateChange() {
    const state: number | null = this.registerForm.get('idCatState')?.value;
    this.selectedState = this.selectedCountry?.subItems.find(item => item.id == state);
    this.selectedCity = undefined;
  }

  onCityChange() {
    const city: number | null = this.registerForm.get('idCatCity')?.value;
    this.selectedCity = this.selectedState?.subItems.find(item => item.id == city);
  }

  cleanPassword() {
    const value = this.registerForm.get('password')?.value;
    if (value == '') {
      this.registerForm.get('password')?.setValue(null);
      this.registerForm.get('password2')?.setValue(null);
    }
  }

  save() {
    if (this.registerForm.invalid) {
      this.validator.markAllAsTouched();
      return;
    }

    const user: SetUserRquest = this.registerForm.value;

    if (this.register) {
      this._user.registerUser(user).subscribe(rpta => this.router.navigateByUrl('/login'));
    } else {
      this._user.setUser(user).subscribe();
    }

  }

}
