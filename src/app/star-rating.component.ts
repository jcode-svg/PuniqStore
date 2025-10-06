import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-star-rating',
  standalone: true,
  imports: [NgFor],
  template: `
    <div class="stars">
      <span 
        *ngFor="let star of stars; let i = index"
        (click)="onRate(i + 1)"
        [class.filled]="i < value"
        >★</span>
    </div>
  `,
  styles: [`
    .stars {
      display: inline-block;
      cursor: pointer;
    }
    .stars span {
      font-size: 24px;
      color: #ccc;
      transition: color 0.2s;
    }
    .stars span.filled {
      color: gold;
    }
  `]
})
export class StarRatingComponent {
  @Input() value = 0;
  @Input() max = 5;
  @Output() rateChange = new EventEmitter<number>(); 

  get stars() {
    return Array(this.max);
  }

  onRate(index: number) {
    this.value = index;
    this.rateChange.emit(index);
  }
}