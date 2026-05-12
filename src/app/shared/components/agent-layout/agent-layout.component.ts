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
    <div class="flex h-screen bg-[#F8FAFC] overflow-hidden font-['Inter'] relative">
      <!-- Mobile Backdrop Overlay -->
      <div *ngIf="!sidebarService.isCollapsed()" 
           (click)="sidebarService.toggle()"
           class="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity animate-fadeIn">
      </div>

      <!-- Sidebar Container -->
      <div 
        [class.translate-x-0]="!sidebarService.isCollapsed()"
        [class.-translate-x-full]="sidebarService.isCollapsed()"
        [class.md:w-64]="!sidebarService.isCollapsed()"
        [class.md:w-0]="sidebarService.isCollapsed()"
        [class.md:border-none]="sidebarService.isCollapsed()"
        class="fixed md:relative h-full z-50 transition-all duration-300 ease-in-out border-r border-gray-200 bg-white transform md:translate-x-0 shadow-xl md:shadow-none overflow-hidden">
        <app-agent-sidebar class="w-[280px] md:w-64 block h-full shrink-0"></app-agent-sidebar>
      </div>

      <!-- Content Container -->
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
