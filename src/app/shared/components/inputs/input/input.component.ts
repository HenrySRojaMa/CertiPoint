import { Component, EventEmitter, HostBinding, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { InstitutionService } from 'src/app/shared/services/institution.service';
import { FormValidator } from 'src/app/shared/utils/form.validator';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css']
})
export class InputComponent implements OnInit, OnChanges, OnDestroy {

  validator!: FormValidator;
  private suscription!: Subscription;

  @Input() type: string = 'text';
  @Input() text: string = '';
  @Input() setValue: string | null = null;
  @Input() bgColor?: string;
  @Input() disabled: boolean = false;

  @Input() form!: FormGroup;
  @Input() name!: string;
  @Input() i: number | null = null;

  @Input() min: string | null = null;
  @Input() max: string | null = null;
  @Input() step: string | null = null;
  @Input() minlength: string | null = null;
  @Input() maxlength: string | null = null;

  @Input() span!: (string | null)[];
  @HostBinding('class') classes = 'col-span-full';

  @Input() justNumber: boolean = false;

  @Output() sValue = new EventEmitter<string>();
  @Output() nValue = new EventEmitter<number | null>();

  constructor(private _institution: InstitutionService) {
    this.suscription = _institution.colorPalette.subscribe(color => {
      this.bgColor = color.inputColor
    });
  }

  ngOnInit(): void {
    this.validator = new FormValidator(this.form);
    this.classes = FormValidator.setFormControlSpan(this.span);

    if (this.form) {
      if (this.type == 'number' || this.type == 'range') {
        if (this.i != null) {
          this.validator.getFormArray(this.name).controls[this.i]?.valueChanges.subscribe(value => {
            const number = +value;
            if (value === '') this.validator.getFormArray(this.name).at(this.i!)?.setValue(null, { emitEvent: false });
            else if (!isNaN(number)) this.validator.getFormArray(this.name).at(this.i!)?.setValue(number, { emitEvent: false });
          });
        }
        else {
          this.form.get(this.name)!.valueChanges.subscribe(value => {
            const number = +value;
            if (value === '') this.form.get(this.name)?.setValue(null, { emitEvent: false });
            else if (!isNaN(number)) this.form.get(this.name)?.setValue(number, { emitEvent: false });
          });
        }
      }
      if (this.type == 'date') {
        if (this.i != null) {
          this.validator.getFormArray(this.name).controls[this.i]?.valueChanges.subscribe(value => {
            if (value) this.validator.getFormArray(this.name).at(this.i!)?.setValue(value.split('T')[0], { emitEvent: false });
            else this.validator.getFormArray(this.name).at(this.i!)?.setValue(null, { emitEvent: false });
          });
        }
        else {
          this.form.get(this.name)!.valueChanges.subscribe(value => {
            if (value) this.form.get(this.name)?.setValue(value.split('T')[0], { emitEvent: false });
            else this.form.get(this.name)?.setValue(null, { emitEvent: false });
          });
        }
      }
    }

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.form && changes['setValue'] && !(JSON.stringify(changes['setValue'].currentValue) === JSON.stringify(changes['setValue'].previousValue))) {
      if (this.type == 'date') this.setValue = (this.setValue + '').split('T')[0];
      this.sValue.emit(this.setValue + '');
      this.nValue.emit(this.setValue == '' ? null : +this.setValue!);
    }
  }

  handleInput(event: Event): void {
    const input = event.target as HTMLInputElement;

    //validation to clean just number text input form when a letter is entered
    if (this.i != null) {
      if (this.form && this.justNumber && input.value != this.validator.getFormArray(this.name).at(this.i!)?.value)
        this.validator.getFormArray(this.name).at(this.i!)?.setValue(input.value, { emitEvent: false });
    } else {
      if (this.form && this.justNumber && input.value != this.form.get(this.name)?.value)
        this.form.get(this.name)!.setValue(input.value, { emitEvent: false });
    }


    this.sValue.emit(input.value);
    this.nValue.emit(input.value == '' ? null : +input.value);

  }

  get BGColor() {
    return this._institution.getBackgroundStyle(this.bgColor);
  }

  ngOnDestroy(): void {
    this.suscription.unsubscribe();
  }

}
