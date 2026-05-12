import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentSidebarComponent } from '../agent-sidebar/agent-sidebar.component';
import { AgentNavbarComponent } from '../agent-navbar/agent-navbar.component';

@Component({
  selector: 'app-agent-layout',
  standalone: true,
  imports: [CommonModule, AgentSidebarComponent, AgentNavbarComponent],
  template: `
    <div class="flex h-screen bg-[#F8FAFC] overflow-hidden font-['Inter']">
      <app-agent-sidebar></app-agent-sidebar>
      <div class="flex-grow flex flex-col min-w-0">
        <app-agent-navbar></app-agent-navbar>
        <main class="flex-grow overflow-y-auto bg-[#F4F7FE]">
          <ng-content></ng-content>
        </main>
      </div>
    </div>
  `
})
export class AgentLayoutComponent {}
