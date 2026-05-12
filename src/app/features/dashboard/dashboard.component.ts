import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../../core/services/localStorage/localStorage.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  user = signal<any>(null);
  
  stats = [
    { label: 'Total Applications', count: 711, icon: 'apps', color: '#6366F1', bgColor: '#EEF2FF' },
    { label: 'Applications Processed', count: 8, icon: 'check_circle', color: '#F59E0B', bgColor: '#FFFBEB' },
    { label: 'With CAS Team', count: 1, icon: 'wb_sunny', color: '#F59E0B', bgColor: '#FFFBEB' },
    { label: 'Case Closed (Inc. Not Processed)', count: 658, icon: 'lock', color: '#EF4444', bgColor: '#FEF2F2' }
  ];

  latestApplications = [
    {
      camsId: '1414219',
      student: 'Deepak Kumar',
      ref: 'R12345878',
      university: 'Northumbria University Newcastle Campus',
      staff: 'Ramsha Nishat',
      phone: '8100964448',
      course: 'Business and Entrepreneurship BA (Hons)',
      intake: 'September/October 2026',
      primaryStatus: 'Case Closed',
      secondaryStatus: 'Any Other Reason',
      date: '12/05/2026',
      time: '5:16 PM'
    },
    {
      camsId: '1413392',
      student: 'Deepak Kumar',
      ref: 'R12345878',
      university: 'Northeastern University London',
      staff: 'Deepak Kumar Kamat',
      phone: '9147399721',
      course: 'MSc International Business',
      intake: 'September/October 2026',
      primaryStatus: 'Application Ok for Processing',
      secondaryStatus: 'Application with Central Processing Team',
      date: '12/05/2026',
      time: '12:00 PM'
    },
    {
      camsId: '1413607',
      student: 'Ram Das',
      ref: 'P369',
      university: 'Auckland Institute of Studies',
      staff: 'Sourish Purkait',
      phone: '8777019232',
      course: 'Master of Information Technology (MIT)',
      intake: 'September/October 2026',
      primaryStatus: 'Case Closed',
      secondaryStatus: 'Any Other Reason',
      date: '12/05/2026',
      time: '1:20 PM'
    }
  ];

  constructor(private localStorageService: LocalStorageService) {
    this.user.set(this.localStorageService.getUser());
  }

  isMailOpen = signal(true);
  isEnquiryOpen = signal(false);
  isAddonOpen = signal(false);
  isFinanceOpen = signal(false);
  isOtherOpen = signal(false);

  toggleMenu(menu: string) {
    if (menu === 'mail') this.isMailOpen.update(v => !v);
    if (menu === 'enquiry') this.isEnquiryOpen.update(v => !v);
    if (menu === 'addon') this.isAddonOpen.update(v => !v);
    if (menu === 'finance') this.isFinanceOpen.update(v => !v);
    if (menu === 'other') this.isOtherOpen.update(v => !v);
  }
}
