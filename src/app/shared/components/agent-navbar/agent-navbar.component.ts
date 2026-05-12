import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../../../core/services/localStorage/localStorage.service';
import { SidebarService } from '../../../core/services/sidebar/sidebar.service';

@Component({
  selector: 'app-agent-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-navbar.component.html'
})
export class AgentNavbarComponent {
  user = signal<any>(null);

  constructor(
    private localStorageService: LocalStorageService,
    public sidebarService: SidebarService
  ) {
    this.user.set(this.localStorageService.getUser());
  }

  toggleSidebar() {
    this.sidebarService.toggle();
  }
}
