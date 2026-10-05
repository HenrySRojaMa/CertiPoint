import { Component, EventEmitter, HostBinding, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { InstitutionService } from 'src/app/shared/services/institution.service';
import { FormValidator } from 'src/app/shared/utils/form.validator';

@Component({
  selector: 'app-text-area',
  templateUrl: './text-area.component.html',
  styleUrls: ['./text-area.component.css']
})
export class TextAreaComponent implements OnInit, OnDestroy {

  validator!: FormValidator;
  private suscription!: Subscription;

  @Input() text: string = '';
  @Input() setValue: string | null = null;
  @Input() bgColor?: string;
  @Input() height: number | null = null;

  @Input() form!: FormGroup;
  @Input() name!: string;
  @Input() i: number | null = null;

  @Input() minlength: string | null = null;
  @Input() maxlength: string | null = null;

  @Input() span!: (string | null)[];
  @HostBinding('class') classes = 'col-span-full';

  @Output() value = new EventEmitter<string>();

  constructor(private _institution: InstitutionService) {
    this.suscription = _institution.colorPalette.subscribe(color => {
      this.bgColor = color.inputColor
    });
  }

  ngOnInit(): void {
    this.validator = new FormValidator(this.form);
    this.classes = FormValidator.setFormControlSpan(this.span);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!this.form && changes['setValue'] && !(JSON.stringify(changes['setValue'].currentValue) === JSON.stringify(changes['setValue'].previousValue))) {
      this.value.emit(this.setValue + '');
    }
  }

  handleInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;

    this.value.emit(textarea.value);

  }

  get BGColor() {
    const bgStyle = this._institution.getBackgroundStyle(this.bgColor);
    var base = `resize:none;${this.height ? 'height:' + this.height + 'vh;' : ''}`
    if (bgStyle) base += bgStyle;
    return base
  }

  ngOnDestroy(): void {
    this.suscription.unsubscribe();
  }

}
