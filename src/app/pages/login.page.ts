import { Component } from '@angular/core';
import { LoginComponent } from '../features/login.component/login.component';
import { RouteMeta } from '@analogjs/router';
import { NoAuthGuard } from '../core/guard/no-auth.guard';

export const routeMeta: RouteMeta = {
  canActivate: [NoAuthGuard]
};

@Component({
  standalone: true,
  imports: [LoginComponent],
  template: `<app-login-component />`,
})
export default class LoginPage { }
