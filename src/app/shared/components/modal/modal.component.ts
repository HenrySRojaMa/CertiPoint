import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css']
})
export class ModalComponent implements OnChanges {
  
  @Input() show: number = 0;
  @Input() success?: boolean = true;
  @Input() message?: string = 'Press ESC key or click outside to close';
  @Output() closed = new EventEmitter<boolean>();
  
  @ViewChild('modal') modalRef!: ElementRef<HTMLDialogElement>;
  
  ngOnChanges(changes: SimpleChanges): void {
    this.modalRef?.nativeElement.showModal();
  }
  
}
