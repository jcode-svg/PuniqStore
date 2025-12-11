import { Component } from '@angular/core';
import { NgForOf, CurrencyPipe, NgIf } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ApiWatchService } from '../services/watch/api-watch.service';
import { Watch } from '../Shared/models/Watch';
import { StarRatingComponent } from '../star-rating.component';
import { TagsComponent } from '../tags/tags.component';
import { SearchComponent } from '../search/search.component';
import { switchMap, map } from 'rxjs/operators';

/**
 * ApiHomeComponent
 * Demonstrates fetching watches via HttpClient from an API using the same Watch schema.
 * It reacts to route params: searchItem and tag.
 */
@Component({
  selector: 'app-api-home',
  standalone: true,
  imports: [NgIf, NgForOf, CurrencyPipe, RouterLink, StarRatingComponent, TagsComponent, SearchComponent],
  templateUrl: './api-home.component.html',
  styleUrls: ['./home.component.css']
})
export class ApiHomeComponent {
  watches: Watch[] = [];
  loading = true;
  error: string | null = null;

  constructor(private api: ApiWatchService, private route: ActivatedRoute) {}

  ngOnInit() {
    // Respond to route changes and query the API accordingly
    this.route.params
      .pipe(
        switchMap(params => {
          this.loading = true;
          this.error = null;
          if (params['searchItem']) {
            return this.api.searchByName(params['searchItem']);
          }
          if (params['tag']) {
            return this.api.getAllByTag(params['tag']);
          }
          return this.api.getAll();
        })
      )
      .subscribe({
        next: (items) => {
          this.watches = items;
          this.loading = false;
        },
        error: (err) => {
          this.error = (err?.message || 'Failed to load watches');
          this.loading = false;
        }
      });
  }

  rating = 0;
  onRate(value: number) {
    this.rating = value;
  }
}
