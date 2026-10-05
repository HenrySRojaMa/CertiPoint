import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputComponent } from './components/inputs/input/input.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { SelectComponent } from './components/inputs/select/select.component';
import { DecimalInputDirective } from './directives/decimal-input.directive';
import { TextAreaComponent } from './components/inputs/text-area/text-area.component';
import { ImageFileComponent } from './components/inputs/image-file/image-file.component';
import { ModalHostComponent } from './components/modal-host/modal-host.component';
import { SearchUserComponent } from './components/search-user/search-user.component';
import { TableComponent } from './components/table/table.component';



@NgModule({
  declarations: [
    InputComponent,
    SelectComponent,
    DecimalInputDirective,
    TextAreaComponent,
    ImageFileComponent,
    ModalHostComponent,
    TableComponent,
    SearchUserComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
],
  exports: [
    InputComponent,
    SelectComponent,
    TextAreaComponent,
    ImageFileComponent,
    ModalHostComponent,
    TableComponent,
    SearchUserComponent,
  ]
})
export class SharedModule { }
