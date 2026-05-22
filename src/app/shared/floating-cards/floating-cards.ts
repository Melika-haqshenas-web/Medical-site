import { Component, inject } from '@angular/core';
import { LucidePhone } from '@lucide/angular';
import { NgClass } from '@angular/common';
import { BreakpointService } from '../../breakpoint';

@Component({
  selector: 'app-floating-cards',
  imports: [LucidePhone, NgClass],
  templateUrl: './floating-cards.html',
  styleUrl: './floating-cards.css',
})
export class FloatingCards {
  breakPoint = inject(BreakpointService);
  isDesktop = this.breakPoint.up('xl');
}
