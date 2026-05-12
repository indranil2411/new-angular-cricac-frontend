import { Component, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocalStorageService } from '../../core/services/localStorage/localStorage.service';
import { AgentLayoutComponent } from '../../shared/components/agent-layout/agent-layout.component';
import { DashboardService } from '../../core/services/dashboard.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, AgentLayoutComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  user = signal<any>(null);
  
  stats = signal<any[]>([
    { key: 'totalApplication', label: 'Total Applications', count: 0, icon: 'apps', color: '#6366F1', bgColor: '#EEF2FF' },
    { key: 'totalApplicationProcess', label: 'Applications Processed', count: 0, icon: 'check_circle', color: '#F59E0B', bgColor: '#FFFBEB' },
    { key: 'totalcasTeam', label: 'With CAS Team', count: 0, icon: 'wb_sunny', color: '#F59E0B', bgColor: '#FFFBEB' },
    { key: 'totalFake', label: 'Case Closed (Inc. Not Processed)', count: 0, icon: 'lock', color: '#EF4444', bgColor: '#FEF2F2' }
  ]);

  notices = signal<any[]>([]);
  isLoadingStats = signal(true);
  isLoadingNotices = signal(true);
  universityDeadlines = signal<any[]>([
    { university: 'Anglia Ruskin University', intake: 'January/February 2026', courseType: 'Postgraduate', deadline: '-' },
    { university: 'Anglia Ruskin University', intake: 'May/June 2026', courseType: 'Postgraduate', deadline: '10/04/2026' },
    { university: 'Anglia Ruskin University', intake: 'January/February 2026', courseType: 'Postgraduate', deadline: '-' },
    { university: 'Anglia Ruskin University - London Campus', intake: 'May/June 2026', courseType: 'Postgraduate', deadline: '10/04/2026' },
    { university: 'Arden University', intake: 'May/June 2026', courseType: 'Postgraduate', deadline: '-' }
  ]);

  latestApplications = [
    // ... (keep current mock data for now)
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

  constructor(
    private localStorageService: LocalStorageService,
    private dashboardService: DashboardService
  ) {
    this.user.set(this.localStorageService.getUser());
  }

  ngOnInit(): void {
    this.fetchDashboardStats();
    this.fetchNotices();
  }

  fetchDashboardStats(): void {
    this.isLoadingStats.set(true);
    this.dashboardService.getAgentDashboardStats().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          const apiData = res.data;
          this.stats.update(currentStats => 
            currentStats.map(stat => ({
              ...stat,
              count: apiData[stat.key] || 0
            }))
          );
        }
        this.isLoadingStats.set(false);
      },
      error: (err) => {
        console.error('Error fetching dashboard stats:', err);
        this.isLoadingStats.set(false);
      }
    });
  }

  fetchNotices(): void {
    this.isLoadingNotices.set(true);
    this.dashboardService.getImportantNotices().subscribe({
      next: (res) => {
        if (res.success && res.data && res.data.data) {
          this.notices.set(res.data.data);
        }
        this.isLoadingNotices.set(false);
      },
      error: (err) => {
        console.error('Error fetching notices:', err);
        this.isLoadingNotices.set(false);
      }
    });
  }

  viewNotice(notice: any): void {
    Swal.fire({
      title: notice.title,
      html: notice.description,
      width: '80%',
      showCloseButton: true,
      showConfirmButton: false,
      customClass: {
        container: 'notice-modal-container',
        popup: 'notice-modal-popup',
        title: 'notice-modal-title',
        htmlContainer: 'notice-modal-html'
      }
    });
  }
}
