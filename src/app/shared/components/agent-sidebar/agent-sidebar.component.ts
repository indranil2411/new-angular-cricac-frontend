import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-agent-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-sidebar.component.html'
})
export class AgentSidebarComponent {
  activeMenu = signal<string | null>('');

  isMailOpen = () => this.activeMenu() === 'mail';
  isEnquiryOpen = () => this.activeMenu() === 'enquiry';
  isAddonOpen = () => this.activeMenu() === 'addon';
  isFinanceOpen = () => this.activeMenu() === 'finance';
  isOtherOpen = () => this.activeMenu() === 'other';
  isChatOpen = () => this.activeMenu() === 'chat';

  constructor(public router: Router) { }

  toggleMenu(menu: string) {
    this.activeMenu.update(current => current === menu ? null : menu);
    if (menu === 'chat') {
      this.router.navigate(['/chat']);
    }
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  goToApplicationHistory() {
    this.router.navigate(['/application-history']);
  }
}
