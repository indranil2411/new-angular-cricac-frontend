import { Component } from '@angular/core';
import { CrizacHome } from './crizac-home/crizac-home';

@Component({
  selector: 'app-home',
  imports: [CrizacHome],
  template: `
     <app-crizac-home/>
  `,
})
export default class Home { }
