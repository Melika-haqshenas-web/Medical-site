import { Component } from '@angular/core';
import { HeaderComponent } from '../shared/header/header';

@Component({
  selector: 'app-about',
  imports: [HeaderComponent],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {}
