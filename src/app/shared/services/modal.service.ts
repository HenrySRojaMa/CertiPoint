import { Injectable, Type, ViewContainerRef } from '@angular/core';
import { ModalHostComponent } from '../components/modal-host/modal-host.component';
import { ModalInteractionComponent } from '../interfaces/modalInteractionComponent.interface';

@Injectable({
  providedIn: 'root'
})
export class ModalService {

  private viewContainerRef: ViewContainerRef | null = null;

  constructor() { }

  setRootViewContainerRef(vcr: ViewContainerRef) {
    this.viewContainerRef = vcr;
  }

  open<T>(component: Type<ModalInteractionComponent<T>>, inputs: Partial<ModalInteractionComponent<T>> = {}): Promise<T | null> {

    if (!this.viewContainerRef) throw new Error('Root ViewContainerRef not set.');
    if (!component) throw new Error('ModalInteractionComponent not set.'); //return Promise.resolve(null);
    const modalRef = this.viewContainerRef.createComponent(ModalHostComponent);
    const instance = modalRef.instance;
    return instance.loadChild<T>(component, inputs).finally(() => {
      modalRef.destroy();
    });
  }

}
