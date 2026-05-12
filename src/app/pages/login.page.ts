import { Component } from '@angular/core';
import { LoginComponent } from '../features/login.component/login.component';

@Component({
  standalone: true,
  imports: [LoginComponent],
  template: `<app-login-component />`,
})
export default class LoginPage { }
