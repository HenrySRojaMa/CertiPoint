import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ApiService } from '../services/api.service';

export const loginGuard: CanActivateFn = (route, state) => {
  const _api = inject(ApiService);
  const router = inject(Router);
  return _api.getSession() == undefined ? true : router.createUrlTree(['']);
};

export const loggedInGuard: CanActivateFn = (route, state) => {
  const _api = inject(ApiService);
  const router = inject(Router);
  return _api.getSession() != undefined ? true : router.createUrlTree(['']);
};