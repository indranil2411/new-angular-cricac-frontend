import { Component, OnInit } from '@angular/core';

import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { FooterComponent } from '../../shared/components/footer/footer.component';

@Component({
  selector: 'app-crizac-home',
  imports: [NavbarComponent, FooterComponent],
  templateUrl: './crizac-home.html',
  styleUrl: './crizac-home.css',
})
export class CrizacHome implements OnInit {

  ngOnInit() {
    // Initialization logic if needed
  }
}
