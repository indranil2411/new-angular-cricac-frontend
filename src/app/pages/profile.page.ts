import { Component } from '@angular/core';
import { ProfileComponent } from '../features/profile/profile.component';

@Component({
  standalone: true,
  imports: [ProfileComponent],
  template: `<app-profile></app-profile>`,
})
export default class ProfilePage {}
