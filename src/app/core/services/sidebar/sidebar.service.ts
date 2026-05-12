import { Injectable, signal, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  isCollapsed = signal(true);

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    // Initial state check on browser
    if (isPlatformBrowser(this.platformId)) {
      this.isCollapsed.set(window.innerWidth < 1024);
    }

    // Auto-collapse sidebar on mobile after navigation
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      if (isPlatformBrowser(this.platformId)) {
        if (window.innerWidth < 1024) {
          this.setCollapsed(true);
        }
      }
    });
  }

  toggle() {
    this.isCollapsed.update(v => !v);
  }

  setCollapsed(collapsed: boolean) {
    this.isCollapsed.set(collapsed);
  }
}
