import { Component, OnDestroy } from '@angular/core';
import { NgForOf, CurrencyPipe, NgIf, NgClass } from '@angular/common';
import { Watch } from '../Shared/models/Watch';
import { WatchService } from '../services/watch/WatchService';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgIf, NgForOf, CurrencyPipe, NgClass], 
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  watches: Watch[] = [];
  currentIndex = 0;
  autoTimer: any;
  animating = false;
  animDirection: 'next' | 'prev' | '' = '';

  constructor(private fs: WatchService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if(params['searchItem'])
        this.watches = this.fs.getAll().filter(watch => watch.name.toLowerCase().includes(params['searchItem'].toLowerCase()));
      else if(params['tag'])
        this.watches = this.fs.getAllWatchesByTag(params['tag']);
      else
        this.watches = this.fs.getAll();

      // Reset slideshow when data changes
      this.currentIndex = 0;
      this.startAutoSlide();
    })
  }

  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  rating = 4;

  onRate(value: number) {
    console.log(`Rated: ${value}`);
    this.rating = value;
  }

  // Slideshow controls
  startAutoSlide(intervalMs: number = 3000) {
    this.stopAutoSlide();
    this.autoTimer = setInterval(() => this.next(), intervalMs);
  }
  stopAutoSlide() {
    if (this.autoTimer) { clearInterval(this.autoTimer); this.autoTimer = null; }
  }
  next() { this.animateTo('next'); }
  prev() { this.animateTo('prev'); }
  goTo(i: number) {
    if (i >= 0 && i < this.watches.length) {
      this.currentIndex = i;
      this.restartAutoSlide();
    }
  }
  restartAutoSlide() {
    // ensure auto scroll keeps working after manual interaction
    if (this.autoTimer) {
      this.startAutoSlide();
    }
  }

  get prevIndex(): number {
    return this.watches.length ? (this.currentIndex - 1 + this.watches.length) % this.watches.length : 0;
  }
  get nextIndex(): number {
    return this.watches.length ? (this.currentIndex + 1) % this.watches.length : 0;
  }

  animateTo(direction: 'next' | 'prev') {
    if (!this.watches.length || this.animating) return;
    this.animating = true;
    this.animDirection = direction;
    const duration = 500; // ms matches CSS animation
    setTimeout(() => {
      if (direction === 'next') {
        this.currentIndex = (this.currentIndex + 1) % this.watches.length;
      } else {
        this.currentIndex = (this.currentIndex - 1 + this.watches.length) % this.watches.length;
      }
      this.animating = false;
      this.animDirection = '';
      this.restartAutoSlide();
    }, duration);
  }
}