import { Component, EventEmitter, HostBinding, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormValidator } from 'src/app/shared/utils/form.validator';

export interface OpcionSelect<T> {
  key: T;
  label: string | number;
}

@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.css']
})
export class SelectComponent<T> implements OnInit, OnChanges {

  validator!: FormValidator;
  selectedValue: T | null = null;

  @Input() text: string = '';
  @Input() list: OpcionSelect<T>[] = [];
  @Input() setValue: T | null = null;

  @Input() form!: FormGroup;
  @Input() name!: string;
  @Input() i: number | null = null;

  @Input() span!: (string | null)[];
  @HostBinding('class') classes = 'col-span-full';

  @Output() value = new EventEmitter<T | null>();

  ngOnInit(): void {
    if (!this.validator) this.validator = new FormValidator(this.form);
    this.classes = FormValidator.setFormControlSpan(this.span);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['list'] && !(JSON.stringify(changes['list'].currentValue) === JSON.stringify(changes['list'].previousValue))) {
      
      if (!this.validator) this.validator = new FormValidator(this.form);

      if (this.form) {
        if (this.i != null) {
          this.selectedValue = this.validator.getFormArray(this.name).at(this.i!)?.value;
          if (!this.list.find(x => x.key == this.selectedValue)) {
            this.validator.getFormArray(this.name).at(this.i!)?.setValue(null, { emitEvent: false });
            this.selectedValue = null;
          }
        }
        else {
          this.selectedValue = this.form.get(this.name)?.value;
          if (!this.list.find(x => x.key == this.selectedValue)) {
            this.form.get(this.name)?.setValue(null, { emitEvent: false });
            this.selectedValue = null;
          }
        }
      }
      else {
        if (this.list.find(x => x.key == this.setValue)) this.selectedValue = this.setValue
        else this.selectedValue = null;
      }
      this.value.emit(this.selectedValue);
    }

    if (!this.form && changes['setValue'] && !(JSON.stringify(changes['setValue'].currentValue) === JSON.stringify(changes['setValue'].previousValue))) {
      if (this.list.find(x => x.key == this.setValue)) this.selectedValue = this.setValue
      else this.selectedValue = null;
      this.value.emit(this.selectedValue);
    }
  }

  onChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const selectedIndex = selectElement.selectedIndex;
    if (selectedIndex != 0) {
      this.value.emit(this.list[selectedIndex - 1].key);
    }
  }

}
