import { Component } from '@angular/core';
import { DashboardComponent } from '../features/dashboard/dashboard.component';
import { RouteMeta } from '@analogjs/router';
import { AuthGuard } from '../core/guard/auth.guard';

export const routeMeta: RouteMeta = {
  canActivate: [AuthGuard]
};

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [DashboardComponent],
  template: `<app-dashboard></app-dashboard>`
})
export default class DashboardPage {}
