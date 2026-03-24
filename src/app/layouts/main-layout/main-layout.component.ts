import { Component, OnInit, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
  isSidebarOpen = true;
  isMobile = false;
  currentUser: any = null;
  unreadAlerts = 0;

  menuItems = [
    { path: '/dashboard', icon: 'dashboard', label: 'Dashboard', exact: true },
    { path: '/threats', icon: 'security', label: 'Threat Intelligence', exact: false },
    { path: '/devices', icon: 'devices', label: 'My Devices', exact: false },
    { path: '/security/login-history', icon: 'history', label: 'Login History', exact: false },
    { path: '/settings', icon: 'settings', label: 'Settings', exact: false, adminOnly: true }
  ];

  constructor(
    public authService: AuthService,
    private router: Router,
    private notificationService: NotificationService
  ) {
    this.checkScreenSize();
  }

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });

    // Close sidebar on mobile after navigation
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd && this.isMobile) {
        this.isSidebarOpen = false;
      }
    });
  }

  @HostListener('window:resize')
  checkScreenSize() {
    this.isMobile = window.innerWidth <= 768;
    if (!this.isMobile) {
      this.isSidebarOpen = true;
    }
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(): void {
    if (this.isMobile) {
      this.isSidebarOpen = false;
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }

  getFilteredMenuItems() {
    if (this.authService.isAdmin()) {
      return this.menuItems;
    }
    return this.menuItems.filter(item => !item.adminOnly);
  }

 // Replace these methods in your main-layout.component.ts

getUserInitials(): string {
  if (this.currentUser) {
    // Try to get from firstName/lastName first
    if (this.currentUser.firstName && this.currentUser.lastName) {
      return (this.currentUser.firstName.charAt(0) + this.currentUser.lastName.charAt(0)).toUpperCase();
    }
    // Try to get from username
    if (this.currentUser.username) {
      return this.currentUser.username.charAt(0).toUpperCase();
    }
    // Try to get from email
    if (this.currentUser.email) {
      return this.currentUser.email.charAt(0).toUpperCase();
    }
  }
  return 'U'; // Fallback
}

getUserFullName(): string {
  if (this.currentUser) {
    // Try to get from firstName/lastName
    if (this.currentUser.firstName && this.currentUser.lastName) {
      return `${this.currentUser.firstName} ${this.currentUser.lastName}`;
    }
    // Try to get from username
    if (this.currentUser.username) {
      return this.currentUser.username;
    }
    // Try to get from email
    if (this.currentUser.email) {
      return this.currentUser.email.split('@')[0];
    }
  }
  return 'User';
}

getUserEmail(): string {
  return this.currentUser?.email || 'user@example.com';
}
}