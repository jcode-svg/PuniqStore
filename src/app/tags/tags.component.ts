import { Component, OnInit } from '@angular/core';
import { tag } from '../Shared/models/tag';
import { NgForOf, NgIf  } from '@angular/common';
import { WatchService } from '../services/watch/WatchService';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tags',
  standalone: true,
  imports: [NgForOf, NgIf, RouterLink],
  templateUrl: './tags.component.html',
  styleUrl: './tags.component.css'
})
export class TagsComponent {
  tags:tag[] =[];
  constructor(private fs:WatchService) {}

  ngOnInit(): void {
    this.tags = this.fs.getAllTags();
  }
}
