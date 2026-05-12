import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agent-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-sidebar.component.html'
})
export class AgentSidebarComponent {
  activeMenu = signal<string | null>('mail');

  isMailOpen = () => this.activeMenu() === 'mail';
  isEnquiryOpen = () => this.activeMenu() === 'enquiry';
  isAddonOpen = () => this.activeMenu() === 'addon';
  isFinanceOpen = () => this.activeMenu() === 'finance';
  isOtherOpen = () => this.activeMenu() === 'other';

  toggleMenu(menu: string) {
    this.activeMenu.update(current => current === menu ? null : menu);
  }
}
