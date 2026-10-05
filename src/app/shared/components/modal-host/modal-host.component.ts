import { AfterViewInit, Component, ComponentRef, ElementRef, Type, ViewChild, ViewContainerRef } from '@angular/core';
import { ModalInteractionComponent } from '../../interfaces/modalInteractionComponent.interface';

@Component({
  selector: 'app-modal-host',
  templateUrl: './modal-host.component.html',
  styleUrls: ['./modal-host.component.css']
})
export class ModalHostComponent implements AfterViewInit {

  compRef!: ComponentRef<ModalInteractionComponent<any>>;
  @ViewChild('modal') modalRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('container', { read: ViewContainerRef, static: true }) container!: ViewContainerRef;

  ngAfterViewInit(): void {
    this.modalRef?.nativeElement.showModal();
  }

  async loadChild<T>(component: Type<ModalInteractionComponent<T>>, inputs: Partial<ModalInteractionComponent<T>>): Promise<T | null> {

    const compRef: ComponentRef<ModalInteractionComponent<T>> = this.container.createComponent(component);

    this.compRef = compRef;

    // Passing inputs to the child component
    Object.assign(compRef.instance, inputs);

    // Wait for the child to issue a result
    return new Promise((resolve) => {
      compRef.instance.close.subscribe(result => {
        resolve(result);
      });
    });
  }

  onClose() {
    this.compRef.destroy();
  }

}
