import { Component } from '@angular/core';
import { CrizacHome } from './crizac-home/crizac-home';
import { RouteMeta } from '@analogjs/router';
import { NoAuthGuard } from '../core/guard/no-auth.guard';

export const routeMeta: RouteMeta = {
  canActivate: [NoAuthGuard]
};

@Component({
  selector: 'app-home',
  imports: [CrizacHome],
  template: `
     <app-crizac-home/>
  `,
})
export default class Home { }
