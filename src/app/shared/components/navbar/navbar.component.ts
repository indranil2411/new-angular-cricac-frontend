import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styles: [`
    :host {
      display: block;
      width: 100%;
      position: sticky;
      top: 0;
      z-index: 50;
    }

    .mobile-menu-enter {
      animation: slideIn 0.3s ease-out forwards;
    }

    @keyframes slideIn {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
  `]
})
export class NavbarComponent {
  isMobileMenuOpen = signal(false);

  bookAnAppointmentUrl = "https://bookings.cloud.microsoft/book/CrizacLimited1@crizac.co.uk/?ismsaljsauthenabled=true";

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(open => !open);
  }
}
