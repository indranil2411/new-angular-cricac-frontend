import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../../../core/services/localStorage/localStorage.service';
import { SidebarService } from '../../../core/services/sidebar/sidebar.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agent-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-navbar.component.html'
})
export class AgentNavbarComponent {
  user = signal<any>(null);
  isProfileOpen = signal(false);
  isHelpOpen = signal(false);

  constructor(
    private localStorageService: LocalStorageService,
    public sidebarService: SidebarService,
    private router: Router
  ) {
    this.user.set(this.localStorageService.getUser());
  }

  toggleSidebar() {
    this.sidebarService.toggle();
  }

  toggleProfile() {
    this.isProfileOpen.update(v => !v);
    if (this.isProfileOpen()) this.isHelpOpen.set(false);
  }

  toggleHelp() {
    this.isHelpOpen.update(v => !v);
    if (this.isHelpOpen()) this.isProfileOpen.set(false);
  }

  goToProfile() {
    this.isProfileOpen.set(false);
    this.router.navigate(['/profile']);
  }

  logout() {
    this.localStorageService.clearAll();
    this.router.navigate(['/']);
  }
}
