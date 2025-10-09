import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from './shared/services/api.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'CertiPoint';
  private suscription!: Subscription;
  success?: boolean;
  message?: string;
  show: number = 0;

  constructor(private _api: ApiService) { }

  async ngOnInit(): Promise<void> {
    await this._api.tokenChecker();
    this.suscription = this._api.dialog.subscribe(async value => {
      this.show++;
      this.success = value.success;
      this.message = value.message;
    });
  }

  ngOnDestroy(): void {
    this.suscription.unsubscribe();
  }

}
