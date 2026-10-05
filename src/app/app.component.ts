import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild, ViewContainerRef } from '@angular/core';
import { ApiService } from './shared/services/api.service';
import { finalize, Subscription } from 'rxjs';
import { ModalService } from './shared/services/modal.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy, AfterViewInit {
  title = 'CertiPoint';
  checked: boolean = false;
  private suscription!: Subscription;
  @ViewChild('modalContainer', { read: ViewContainerRef }) vcr!: ViewContainerRef;
  success?: boolean;
  message?: string;
  show: number = 0;

  constructor(private _api: ApiService, private modalService: ModalService) { }

  ngOnInit(): void {
    this._api.tokenChecker().pipe(
      finalize(() => this.checked = true)
    ).subscribe();
    this.suscription = this._api.dialog.subscribe(value => {
      this.show++;
      this.success = value.success;
      this.message = value.message;
    });
  }

  ngAfterViewInit(): void {
    this.modalService.setRootViewContainerRef(this.vcr);
  }

  ngOnDestroy(): void {
    this.suscription.unsubscribe();
  }

}
