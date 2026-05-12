import { Component, OnInit, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApplicationService } from '../../core/services/application.service';
import { AgentLayoutComponent } from '../../shared/components/agent-layout/agent-layout.component';
import { LocalStorageService } from '../../core/services/localStorage/localStorage.service';

@Component({
  selector: 'app-application-history',
  standalone: true,
  imports: [CommonModule, FormsModule, AgentLayoutComponent],
  templateUrl: './application-history.component.html',
  styleUrl: './application-history.component.css'
})
export class ApplicationHistoryComponent implements OnInit {
  protected Math = Math;
  applications = signal<any[]>([]);
  totalCount = signal<number>(0);
  isLoading = signal<boolean>(true);
  currentPage = signal<number>(1);
  pageSize = signal<number>(10);

  // Filter signals
  filters = signal<any>({
    universityCountry: '',
    camsId: '',
    studentName: '',
    passportNo: '',
    universityId: '',
    courseIntake: '',
    status: '',
    counsellor: ''
  });

  constructor(
    private applicationService: ApplicationService,
    private localStorageService: LocalStorageService
  ) {
    // Re-fetch when page or filters change
    effect(() => {
      this.fetchApplications();
    }, { allowSignalWrites: true });
  }

  ngOnInit(): void {
    // Initial load is handled by the effect above
  }

  fetchApplications(): void {
    this.isLoading.set(true);
    const skip = (this.currentPage() - 1) * this.pageSize();
    const params = {
      ...this.filters(),
      skip: skip,
      limit: this.pageSize()
    };

    this.applicationService.getApplications(params).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.applications.set(res.data.data || []);
          this.totalCount.set(res.data.total || 0);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error fetching applications:', err);
        this.isLoading.set(false);
      }
    });
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage.set(page);
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalCount() / this.pageSize());
  }

  get visiblePages(): number[] {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, this.currentPage() - 2);
    let end = Math.min(this.totalPages, start + maxVisible - 1);
    
    if (end - start < maxVisible - 1) {
        start = Math.max(1, end - maxVisible + 1);
    }
    
    for (let i = start; i <= end; i++) {
        pages.push(i);
    }
    return pages;
  }

  refresh(): void {
    this.currentPage.set(1);
    this.fetchApplications();
  }

  applyFilters(): void {
    this.currentPage.set(1);
    this.fetchApplications();
  }

  clearFilters(): void {
    this.filters.set({
      universityCountry: '',
      camsId: '',
      studentName: '',
      passportNo: '',
      universityId: '',
      courseIntake: '',
      status: '',
      counsellor: ''
    });
    this.currentPage.set(1);
  }
}
