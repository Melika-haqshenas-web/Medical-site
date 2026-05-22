import { afterNextRender, Component, inject, signal } from '@angular/core';
import {
  LucideDynamicIcon,
  LucideAward,
  LucideUsers,
  LucideMapPin,
  LucideCirclePlay,
  LucideCalendarCheck,
  LucideMessageCircleMore,
  LucideFileText
} from '@lucide/angular';
import { NgClass, NgOptimizedImage } from '@angular/common';
import { FloatingCards } from '../floating-cards/floating-cards';
import { BreakpointService } from '../../breakpoint';

interface HeroStat {
  id: number;
  title: string;
  description: string;
  icon: any;
}

interface QuickAction {
  id: number;
  icon: any;
  title: string;
}

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [LucideDynamicIcon, LucideCirclePlay, NgOptimizedImage, FloatingCards, NgClass],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.css',
})
export class HeroSection {
  showFloatingCards = signal(false);

  breakPoint = inject(BreakpointService);

  isLaptop = this.breakPoint.between('lg', 'xl');

  constructor() {
    afterNextRender(() => {
      window.setTimeout(() => {
        this.showFloatingCards.set(true);
      }, 200);
    });
  }

  heroStats: HeroStat[] = [
    { id: 1, title: '35+', description: 'Years Experience', icon: LucideAward },
    { id: 2, title: '150+', description: 'Medical Specialists', icon: LucideUsers },
    { id: 3, title: '12', description: 'Clinic Locations', icon: LucideMapPin },
  ];

  quickActions: QuickAction[] = [
    { id: 1, title: 'Find Available Times', icon: LucideCalendarCheck },
    { id: 2, title: 'Chat with Support', icon: LucideMessageCircleMore },
    { id: 3, title: 'Patient Portal', icon: LucideFileText },
  ];
}
