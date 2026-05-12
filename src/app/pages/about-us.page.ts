import { Component } from '@angular/core';
import { AboutUsComponentTs } from '../features/about-us.component.ts/about-us.component.ts';

@Component({
    standalone: true,
    imports: [AboutUsComponentTs],
    template: `<app-about-us />`,
})
export default class AboutUsPage { }
