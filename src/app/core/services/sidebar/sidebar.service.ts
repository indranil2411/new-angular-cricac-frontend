import { Injectable, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SidebarService {
  isCollapsed = signal(window.innerWidth < 1024);

  constructor(private router: Router) {
    // Auto-collapse sidebar on mobile after navigation
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      if (window.innerWidth < 1024) {
        this.setCollapsed(true);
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
