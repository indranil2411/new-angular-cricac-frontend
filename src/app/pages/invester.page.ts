import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import InvesterHeaderComponent from '../shared/components/investor-layout/invester-header.component';
import { NavbarComponent } from "../shared/components/navbar/navbar.component";
import { FooterComponent } from "../shared/components/footer/footer.component";

@Component({
  standalone: true,
  imports: [InvesterHeaderComponent, NavbarComponent, FooterComponent],
  template: `
    <app-navbar />
    <app-invester-header />

    <div class="p-6">
      <h1 class="text-xl font-bold">{{ pageTitle }}</h1>
    </div>

    <app-footer />
  `,
})
export default class InvesterPage {

  pageSlug = '';
  pageTitle = '';

  constructor(private route: ActivatedRoute) {
    this.route.params.subscribe(params => {
      this.pageSlug = params['page'];
      this.setTitle();
    });
  }

  setTitle() {
    const map: any = {
      'board-directors': 'Board of Directors',
      'financial-results': 'Financial Results & Annual Returns',
      'corporate-governance': 'Corporate Governance',
      'shareholding-pattern': 'Shareholding Pattern',
      'other-disclosure': 'Other Disclosure',
      'industry-report': 'Industry Report',
      'prospectus': 'Prospectus',
      'material-contracts': 'Material Contracts and Documents',
      'price-band': 'Pre-issue and Price Band Advertisement',
      'ipo-audiovisual': 'IPO - Audio Visual',
      'dividend': 'Dividend',
      'disclosure-under-regulation-46-of-sebi-lodr': 'Disclosure under Regulation 46 of SEBI LODR',
      'investor-contact': 'Investor Contact',
      'stock-exchange': 'Stock Exchange Intimation',
      'shareholders-meeting': "Shareholder's Meeting"
    };

    this.pageTitle = map[this.pageSlug] || 'Investor Page';
  }
}