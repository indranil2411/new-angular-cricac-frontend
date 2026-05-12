import { Component } from '@angular/core';
import { AboutUsComponent } from '../features/about-us/about-us.component';
import { SharedModule } from '../shared/shared.module';

@Component({
    standalone: true,
    imports: [SharedModule, AboutUsComponent],
    template: `
      <app-navbar />
      <app-about-us />
      <app-footer />
    `,
})
export default class AboutUsPage { }
