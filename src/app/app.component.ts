import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from './shared/services/api.service';
import { finalize, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'CertiPoint';
  checked: boolean = false;
  private suscription!: Subscription;
  success?: boolean;
  message?: string;
  show: number = 0;

  constructor(private _api: ApiService) { }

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

  ngOnDestroy(): void {
    this.suscription.unsubscribe();
  }

}
