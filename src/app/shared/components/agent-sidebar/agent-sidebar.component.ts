import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agent-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './agent-sidebar.component.html'
})
export class AgentSidebarComponent {
  isMailOpen = signal(true);
  isEnquiryOpen = signal(false);
  isAddonOpen = signal(false);
  isFinanceOpen = signal(false);
  isOtherOpen = signal(false);

  toggleMenu(menu: string) {
    if (menu === 'mail') this.isMailOpen.update(v => !v);
    if (menu === 'enquiry') this.isEnquiryOpen.update(v => !v);
    if (menu === 'addon') this.isAddonOpen.update(v => !v);
    if (menu === 'finance') this.isFinanceOpen.update(v => !v);
    if (menu === 'other') this.isOtherOpen.update(v => !v);
  }
}
