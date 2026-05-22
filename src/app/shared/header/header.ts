import { Component, HostListener, inject, signal } from '@angular/core';
import { RouterModule} from '@angular/router';
import { BreakpointService } from '../../breakpoint';
import { LucideMenu } from '@lucide/angular';
import { NgClass } from '@angular/common';

interface NavHeaderType {
  id: number;
  name: string;
  link: string;
  icon?: string;
  subItems?: NavHeaderType[];
}

@Component({
  selector: 'app-header',
  imports: [RouterModule, LucideMenu, NgClass],
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  breakPoint = inject(BreakpointService);

  isBigDesktop = this.breakPoint.up('xl');

  isScrolled = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    this.isScrolled.set(scrollY > 80);
  }

  NavHeaders: NavHeaderType[] = [
    { id: 1, name: 'Home', link: '/' },
    { id: 2, name: 'About', link: '/about' },
    { id: 3, name: 'Departments', link: '/departments' },
    { id: 4, name: 'Services', link: '/services' },
    { id: 5, name: 'Doctors', link: '/doctors' },
    { id: 6, name: 'More Pages', link: '/more-pages' },
    { id: 7, name: 'Dropdown', link: '/dropdown' },
    { id: 8, name: 'Contact', link: '/contact' },
  ];
}
