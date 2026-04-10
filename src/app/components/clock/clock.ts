import { Component, OnInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-clock',
  imports: [CommonModule],
  templateUrl: './clock.html',
  styleUrl: './clock.css',
})
export class Clock implements OnInit, OnDestroy {
  @Output() closeMe = new EventEmitter<void>();
  currentTime: Date = new Date();
  intervalId: any;

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.currentTime = new Date();
      console.log('time updated');
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  requestClose() {
    this.closeMe.emit();
  }
}
