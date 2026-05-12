import { Component, OnInit } from '@angular/core';

import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-crizac-home',
  imports: [SharedModule],
  templateUrl: './crizac-home.html',
  styleUrl: './crizac-home.css',
})
export class CrizacHome implements OnInit {

  ngOnInit() {
    // Initialization logic if needed
  }
}
