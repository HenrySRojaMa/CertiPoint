import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputComponent } from './components/inputs/input/input.component';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { SelectComponent } from './components/inputs/select/select.component';
import { DecimalInputDirective } from './directives/decimal-input.directive';



@NgModule({
  declarations: [
    InputComponent,
    SelectComponent,
    DecimalInputDirective
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule
],
  exports: [
    InputComponent,
    SelectComponent
  ]
})
export class SharedModule { }
