import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

export interface MenuItem {
  label: string;
  link?: string;
  icon?: string;
  dropdown?: MenuItem[];
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  @Input() menuItems: MenuItem[] = [];
  @Input() user: any | null = null;
  @Input() mode: 'public' | 'dashboard' = 'public';
  @Input() theme: 'default' | 'light' = 'default';
  @Input() showSearch: boolean = false;
  @Input() showNotifications: boolean = false;

  @Output() logout = new EventEmitter<void>();
  @Output() search = new EventEmitter<string>();

  isMobileMenuOpen = false;
  searchTerm: string = '';

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  onLogout() {
    this.logout.emit();
  }

  onSearch() {
    this.search.emit(this.searchTerm);
  }
}
