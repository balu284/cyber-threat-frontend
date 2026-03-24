import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { NotificationService } from '../../../../core/services/notification.service';
import { UserService } from '../../../../core/services/user.service';
import { User, UserRole } from '../../../../core/models/user.model';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss']
})
export class UserManagementComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  dataSource = new MatTableDataSource<User>();
  displayedColumns: string[] = ['username', 'email', 'role', 'status', 'lastLogin', 'actions'];
  loading = false;

  // Make UserRole available in template
  UserRole = UserRole;

  constructor(
    private notificationService: NotificationService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadRealUsers();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadRealUsers(): void {
    this.loading = true;
    
    // In a real application, this would call userService.getUsers()
    // For now, we'll show a message that real user data needs backend integration
    this.notificationService.showInfo('User management requires backend user service integration');
    
    // Set empty data source since we don't have real user data yet
    this.dataSource.data = [];
    this.loading = false;
  }

  toggleUserStatus(user: User): void {
    this.notificationService.showInfo('User status changes require backend integration');
  }

  changeUserRole(user: User, newRole: UserRole): void {
    this.notificationService.showInfo('User role changes require backend integration');
  }

  deleteUser(user: User): void {
    this.notificationService.showInfo('User deletion requires backend integration');
  }

  getRoleDisplayName(role: UserRole): string {
    switch (role) {
      case UserRole.ROLE_ADMIN: return 'Administrator';
      case UserRole.ROLE_USER: return 'User';
      default: return role;
    }
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}