import { Component } from '@angular/core';
import { NgForOf, CurrencyPipe  } from '@angular/common';
import { Watch } from '../Shared/models/Watch';
import { WatchService } from '../services/watch/WatchService';
import { StarRatingComponent } from '../star-rating.component';
import { ActivatedRoute } from '@angular/router';
import { SearchComponent } from "../search/search.component";
import { TagsComponent } from "../tags/tags.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgForOf, StarRatingComponent, CurrencyPipe, SearchComponent, TagsComponent], 
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  watches: Watch[] = [];

  constructor(private fs: WatchService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if(params['searchItem'])
        this.watches = this.fs.getAll().filter(watch => watch.name.toLowerCase().includes(params['searchItem'].toLowerCase()));
      else if(params['tag'])
        this.watches = this.fs.getAllWatchesByTag(params['tag']);
      else
        this.watches = this.fs.getAll();
    })
  }

  rating = 4;

  onRate(value: number) {
    console.log(`Rated: ${value}`);
    this.rating = value;
  }
}