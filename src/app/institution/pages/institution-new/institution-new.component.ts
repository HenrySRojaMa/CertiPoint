import { Component, OnDestroy, Type } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OpcionSelect } from 'src/app/shared/components/inputs/select/select.component';
import { SearchUserComponent } from 'src/app/shared/components/search-user/search-user.component';
import { CatalogItem } from 'src/app/shared/interfaces/systemResponses.interface';
import { InstitutionService } from 'src/app/shared/services/institution.service';
import { SystemService } from 'src/app/shared/services/system.service';
import { FormValidator } from 'src/app/shared/utils/form.validator';

@Component({
  selector: 'app-institution-new',
  templateUrl: './institution-new.component.html',
  styleUrls: ['./institution-new.component.css']
})
export class InstitutionNewComponent implements OnDestroy {

  institutionForm!: FormGroup;
  validator!: FormValidator;

  catalogs?: CatalogItem[];
  selectedCountry?: CatalogItem;
  selectedState?: CatalogItem;
  selectedCity?: CatalogItem;

  FLAG: Boolean = false;

  dataTable = {
    isUndeletable: true, data: [
      { idUser: 666, names: 'el señor', lastNames: 'de la noche' }
    ]
  };

  searchUserComponent: Type<SearchUserComponent> = SearchUserComponent;


  constructor(private fb: FormBuilder, private _system: SystemService, private _institution: InstitutionService) {
    _system.getSystemCatalogs({ selected: 'CTRY', startDepth: 2 }).subscribe(
      rsp => this.catalogs = rsp.data,
    );
    this.createForm();
    this.validator = new FormValidator(this.institutionForm);
  }

  get info() {
    return this.dataTable;
  }

  createForm() {
    this.institutionForm = this.fb.group({
      id: [0],
      idNumber: ['', Validators.required, Validators.minLength(10)],
      businessName: ['', [Validators.required]],
      overview: ['', [Validators.required]],
      formationDate: ['', [Validators.required]],
      ubication: ['', [Validators.required]],
      idCatCountry: [0, [Validators.required]],
      idCatState: [0, [Validators.required]],
      idCatCity: [0, [Validators.required]],
      contactNumber: ['', [Validators.required]],
      contactEmail: ['', [Validators.required, Validators.pattern("[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*@[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*[.][a-zA-Z]{2,5}")]],
      //logo: [{value: '', disabled: true}, [FormValidator.notNull]],
      logo: ['', [FormValidator.notNull]],
      iso: ['', [FormValidator.notNull]],
      menuColor: [''],
      backgroundColor: [''],
      inputColor: [''],
      textColor: [''],
      okButtonColor: [''],
      cancelButtonColor: [''],
    });
    this.institutionForm.reset();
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
    return (!!this.catalogs)
  }

  get textColorOptions(): OpcionSelect<string>[] {
    return [{ key: 'B', label: 'Black' }, { key: 'W', label: 'White' }];
  }

  onCountryChange() {
    const country: number | null = this.institutionForm.get('idCatCountry')?.value;
    this.selectedCountry = this.catalogs?.find(item => item.id == country);
    this.selectedState = undefined;
    this.selectedCity = undefined;
  }

  onStateChange() {
    const state: number | null = this.institutionForm.get('idCatState')?.value;
    this.selectedState = this.selectedCountry?.subItems.find(item => item.id == state);
    this.selectedCity = undefined;
  }

  onCityChange() {
    const city: number | null = this.institutionForm.get('idCatCity')?.value;
    this.selectedCity = this.selectedState?.subItems.find(item => item.id == city);
  }

  get BGColor() {
    return this._institution.getBackgroundStyle(this._institution.colors.backgroundColor);
  }

  get INPUTColor() {
    return this._institution.getBackgroundStyle(this._institution.colors.inputColor);
  }

  get NAVColor() {
    return this._institution.getBackgroundStyle(this._institution.colors.menuColor);
  }

  get OKColor() {
    return this._institution.getBackgroundStyle(this._institution.colors.okButtonColor);
  }

  get CANCELColor() {
    return this._institution.getBackgroundStyle(this._institution.colors.cancelButtonColor);
  }

  setMenuColor() {
    const menuColor = this.institutionForm.get('menuColor')?.value;
    this._institution.colors.menuColor = menuColor;
    this._institution.emitColor();
  }

  setBackgroundColorColor() {
    const backgroundColor = this.institutionForm.get('backgroundColor')?.value;
    this._institution.colors.backgroundColor = backgroundColor;
    this._institution.emitColor();
  }

  setInputColor() {
    const inputColor = this.institutionForm.get('inputColor')?.value;
    this._institution.colors.inputColor = inputColor;
    this._institution.emitColor();
  }

  setTxtColor() {
    const textColor = this.institutionForm.get('textColor')?.value;
    this._institution.colors.textColor = textColor;
    this._institution.emitColor();
  }

  setOkButtonColor() {
    const okButtonColor = this.institutionForm.get('okButtonColor')?.value;
    this._institution.colors.okButtonColor = okButtonColor;
    this._institution.emitColor();
  }

  setCancelButtonColor() {
    const cancelButtonColor = this.institutionForm.get('cancelButtonColor')?.value;
    this._institution.colors.cancelButtonColor = cancelButtonColor;
    this._institution.emitColor();
  }

  setLogo(logoUrl: string | null) {
    this._institution.logo = logoUrl;
    this._institution.emitColor();
  }

  setIso(isoUrl: string | null) {
    this._institution.iso = isoUrl;
    this._institution.emitColor();
  }

  ngOnDestroy(): void {
    this._institution.colors = {};
    this._institution.logo = null;
    this._institution.iso = null;
    this._institution.emitColor();
  }

  printForm() {
    this.validator.markAllAsTouched();
    this.dataTable = {
      isUndeletable: false, data: [
        { idUser: 999, names: 'elver', lastNames: 'gonzales' },
        { idUser: 888, names: 'all', lastNames: 'might' }
      ]
    };
  }

  show(value: any) {
    console.log(value);
  }

}
