import { AbstractControl, FormArray, FormControl, FormGroup, ValidationErrors } from "@angular/forms";

export class FormValidator {

    form: FormGroup;

    constructor(form: FormGroup) {
        this.form = form
    }

    getFormArray(arrayName: string) {
        return this.form.get(arrayName) as FormArray;
    }

    getfieldTextError(fieldName: string, i: number | null = null) {
        let errors: ValidationErrors = {};
        if (!this.form) return null;
        if (i != null) {
            var item = this.getFormArray(fieldName);
            if (!item) return null;
            errors = item.controls[i]?.errors ?? {};
        }
        else {
            if (!this.form.controls[fieldName]) return null;
            errors = this.form.controls[fieldName]?.errors ?? {};
        }

        for (const key of Object.keys(errors)) {
            switch (key) {
                case 'pattern':
                    return 'Invalid input';
                case 'minlength':
                    return `${key} ${errors['minlength'].requiredLength}`;

                case 'min':
                    return `${key} ${errors['min'].min}`;
                default:
                    return key;
            }
        }
        return null;
    }

    isInvalidField(fieldName: string, i: number | null = null): boolean | null {
        if (!this.form) return null;
        if (i != null) {
            var item = this.getFormArray(fieldName);
            return (!!item.controls[i].errors && item.controls[i].touched);
        }
        else {
            return (!!this.form.controls[fieldName]?.errors && this.form.controls[fieldName].touched);
        }

    }

    getFormTextError() {
        if (!this.form) return null;
        for (const key of Object.keys(this.form.errors ?? {})) {
            return key;
        }
        return null;
    }

    isInvalidForm() {
        if (!this.form) return null;
        return !!this.form.errors && this.form.touched
    }

    markAllControlsAsTouched(control: AbstractControl) {
        if (control instanceof FormControl) {
            control.markAsTouched({ onlySelf: true });
        } else if (control instanceof FormGroup || control instanceof FormArray) {
            Object.values(control.controls).forEach(ctrl => this.markAllControlsAsTouched(ctrl));
        }
    }

    markAllAsTouched() {
        if (!this.form) return;
        this.markAllControlsAsTouched(this.form);
    }

    static input1Equalinput2(one: string, two: string) {
        return (formGroup: AbstractControl) => {
            const input = formGroup.get(one)?.value;
            const input2 = formGroup.get(two)?.value;
            return input === input2 ? null : { NotEqual: true };
        };
    }

    static notNull(control: AbstractControl): ValidationErrors | null {
        return control.value === null || control.value === undefined ? { required: true } : null;
    }

    static setFormControlSpan(span: (string | null)[]): string {
        let classes: string = 'col-span-full';
        if (span) {
            if (span.length == 1 && span[0]) classes += ' md:col-span-' + span[0];
            else {
                if (span[0]) classes += ' sm:col-span-' + span[0];
                if (span[1]) classes += ' md:col-span-' + span[1];
                if (span[2]) classes += ' lg:col-span-' + span[2];
            }
        }
        return classes;
    }
}
