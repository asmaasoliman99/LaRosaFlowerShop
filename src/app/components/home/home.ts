import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Clock } from '../clock/clock';

@Component({
  selector: 'app-home',
  imports: [CommonModule, Clock],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
isClockVisible: boolean = false;
sales = new Array(10);
}

 //first state CLOCK OFF , MUST CLICK BUTTON
