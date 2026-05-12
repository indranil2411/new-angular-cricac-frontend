import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.component.html',
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
  `]
})
export class NavbarComponent {}
