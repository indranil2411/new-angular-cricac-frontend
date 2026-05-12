import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentSidebarComponent } from '../agent-sidebar/agent-sidebar.component';
import { AgentNavbarComponent } from '../agent-navbar/agent-navbar.component';
import { SidebarService } from '../../../core/services/sidebar/sidebar.service';

@Component({
  selector: 'app-agent-layout',
  standalone: true,
  imports: [CommonModule, AgentSidebarComponent, AgentNavbarComponent],
  template: `
    <div class="flex h-screen bg-[#F8FAFC] overflow-hidden font-['Inter']">
      <!-- Sidebar with transition -->
      <div 
        [class.w-64]="!sidebarService.isCollapsed()" 
        [class.w-0]="sidebarService.isCollapsed()"
        class="h-full transition-all duration-300 ease-in-out overflow-hidden border-r border-gray-200 bg-white">
        <app-agent-sidebar class="w-64 block h-full"></app-agent-sidebar>
      </div>

      <div class="flex-grow flex flex-col min-w-0">
        <app-agent-navbar></app-agent-navbar>
        <main class="flex-grow overflow-y-auto bg-[#F4F7FE]">
          <ng-content></ng-content>
        </main>
      </div>
    </div>
  `
})
export class AgentLayoutComponent {
  constructor(public sidebarService: SidebarService) {}
}
