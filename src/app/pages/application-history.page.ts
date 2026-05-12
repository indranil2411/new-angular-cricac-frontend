import { Component } from '@angular/core';
import { ApplicationHistoryComponent } from '../features/application-history/application-history.component';
import { RouteMeta } from '@analogjs/router';
import { AuthGuard } from '../core/guard/auth.guard';

export const routeMeta: RouteMeta = {
  canActivate: [AuthGuard]
};

@Component({
  selector: 'app-application-history-page',
  standalone: true,
  imports: [ApplicationHistoryComponent],
  template: `<app-application-history></app-application-history>`
})
export default class ApplicationHistoryPage {}
