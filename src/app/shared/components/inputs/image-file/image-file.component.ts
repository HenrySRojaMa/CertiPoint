import { Component, EventEmitter, HostBinding, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormValidator } from 'src/app/shared/utils/form.validator';
import { ViewChild, ElementRef } from '@angular/core';
import { InstitutionService } from 'src/app/shared/services/institution.service';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-image-file',
  templateUrl: './image-file.component.html',
  styleUrls: ['./image-file.component.css']
})
export class ImageFileComponent implements OnInit {

  validator!: FormValidator;
  private suscription!: Subscription;
  selectedFile: File | null = null;
  urlFile: string | null = null;

  @Input() text: string = '';
  @Input() bgColor?: string;
  @Input() formFile: boolean = false;
  @Input() disabled: boolean = false;


  @Input() form!: FormGroup;
  @Input() name!: string;
  @Input() i: number | null = null;

  @Output() file = new EventEmitter<File | null>();
  @Output() b64 = new EventEmitter<string | null>();
  @Output() url = new EventEmitter<string | null>();

  @Input() span!: (string | null)[];
  @HostBinding('class') classes = 'col-span-full';

  constructor(private _institution: InstitutionService) {
    this.suscription = _institution.colorPalette.subscribe(color => {
      this.bgColor = color.inputColor
    });
  }

  ngOnInit(): void {
    this.validator = new FormValidator(this.form);
    this.classes = FormValidator.setFormControlSpan(this.span);
    if (this.form) {
      const newFile = new File([""], "", {});
      if (this.i != null) {
        this.urlFile = this.validator.getFormArray(this.name).at(this.i!)?.value;
        this.disabled = this.validator.getFormArray(this.name).at(this.i!)?.disabled;
        if (this.formFile) this.validator.getFormArray(this.name).at(this.i!)?.setValue(this.urlFile ? newFile : null, { emitEvent: false });
        else this.validator.getFormArray(this.name).at(this.i!)?.setValue(this.urlFile ? '' : null, { emitEvent: false });
      } else {
        this.urlFile = this.form.get(this.name)?.value;
        this.disabled = this.form.get(this.name)?.disabled ?? false;
        if (this.formFile) this.form.get(this.name)!.setValue(this.urlFile ? newFile : null, { emitEvent: false });
        else this.form.get(this.name)!.setValue(this.urlFile ? '' : null, { emitEvent: false });
      }
    }

  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        this.urlFile = reader.result as string;

        const b64 = this.urlFile?.split(',')[1];
        this.url.emit(this.urlFile);
        this.b64.emit(b64);
        this.file.emit(this.selectedFile);
        if (this.form) {
          if (this.i != null) {
            this.validator.getFormArray(this.name).at(this.i!)?.setValue(this.formFile ? this.selectedFile : b64, { emitEvent: false });
          } else {
            this.form.get(this.name)!.setValue(this.formFile ? this.selectedFile : b64, { emitEvent: false });
          }
        }
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  get BGColor() {
    return this._institution.getBackgroundStyle(this.bgColor);
  }

  clearFile(): void {
    if(this.disabled) return;
    this.selectedFile = null;
    this.urlFile = null;
    this.url.emit(null);
    this.b64.emit(null);
    this.file.emit(null);
    if (this.form) {
      if (this.i != null) {
        this.validator.getFormArray(this.name).at(this.i!)?.setValue(null, { emitEvent: false });
      } else {
        this.form.get(this.name)!.setValue(null, { emitEvent: false });
      }
    }
    this.markAsTaouched();
  }

  markAsTaouched() {
    if (this.form) {
      if (this.i != null) {
        this.validator.markAllControlsAsTouched(this.validator.getFormArray(this.name).at(this.i!));
      } else {
        this.validator.markAllControlsAsTouched(this.form.get(this.name)!);
      }
    }
  }
}
