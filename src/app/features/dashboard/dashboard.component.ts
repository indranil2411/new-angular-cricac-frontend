import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="p-8">
      <h1 class="text-2xl font-bold mb-4">Cricket Dashboard</h1>
      <p>Welcome to the experimental Cricac project.</p>
    </div>
  `,
  styles: []
})
export class DashboardComponent {}
