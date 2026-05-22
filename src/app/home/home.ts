import { Component } from '@angular/core';
import { HeaderComponent } from '../shared/header/header';
import { HeroSection } from '../shared/hero-section/hero-section';
import {OurLegacy} from '../shared/our-legacy/our-legacy'

@Component({
  selector: 'app-home',
  imports: [HeaderComponent, HeroSection, OurLegacy],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
