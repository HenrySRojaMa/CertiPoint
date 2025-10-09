import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appDecimalInput]'
})
export class DecimalInputDirective {

  @Input('appDecimalInput') isEnabled: boolean = false;
  @Input() iType: string = 'text';

  @HostListener('input', ['$event']) onInputChange(event: InputEvent) {

    if (!(this.isEnabled || this.iType == 'number' || this.iType == 'range')) return;
    const input = event.target as HTMLInputElement;
    const value = input.value;

    if (this.isEnabled) input.value = value.replace(/\D/g, '');
    else {
      if (!(value.length == 1 && value === '-')) {
        if (isNaN(+(value))) input.value = value.replace(/\D/g, '');
        else input.value = value != '' ? +(value) + "" : '';
      }
    }

  }

}
