import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgentLayoutComponent } from '../../shared/components/agent-layout/agent-layout.component';
import { LocalStorageService } from '../../core/services/localStorage/localStorage.service';
import { 
  UserDetailsComponent, 
  CompanyDetailsComponent, 
  BankDetailsComponent, 
  DocumentsComponent, 
  TransactionsComponent, 
  DownloadMouComponent 
} from './profile-tabs.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule, 
    AgentLayoutComponent,
    UserDetailsComponent,
    CompanyDetailsComponent,
    BankDetailsComponent,
    DocumentsComponent,
    TransactionsComponent,
    DownloadMouComponent
  ],
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  activeTab = signal<string>('user');
  user = signal<any>(null);

  constructor(private storage: LocalStorageService) {}

  ngOnInit() {
    this.user.set(this.storage.getUser());
  }

  setTab(tab: string) {
    this.activeTab.set(tab);
  }
}
