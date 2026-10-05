import { Directive, EventEmitter, Input, OnDestroy, Output } from '@angular/core';

@Directive()
export abstract class ModalInteractionComponent<T> implements OnDestroy {

    @Input() item: T | null = null;
    @Output() close = new EventEmitter<T | null>();

    ngOnDestroy(): void {
        this.close.emit(null);
    }
}