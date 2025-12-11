import { Injectable } from '@angular/core';
import { Watch } from '../../Shared/models/Watch';
import { tag } from '../../Shared/models/tag';

@Injectable({
  providedIn: 'root'
})
export class WatchService {

  constructor() { }

  getAll(): Watch[] {
    return [
      {
      id: 1,
      name: 'Poedagar Men\'s Classic Watch',
      price: 30000,
      favorite: true,
      star: 4.5,
      origins: ['Swiss', 'Luxury'],
      cookTime: '2 Days Delivery',
      imageUrl: 'assets/PuniqWatch-1.jpg'
    },
    {
      id: 2,
      name: 'Poedagar Men\'s Classic Watch',
      price: 30000,
      favorite: true,
      star: 4.5,
      origins: ['Swiss', 'Luxury'],
      cookTime: '2 Days Delivery',
      imageUrl: 'assets/PuniqWatch-2.jpeg'
    },
    {
      id: 3,
      name: 'Poedagar Men\'s Classic Watch',
      price: 30000,
      favorite: true,
      star: 4.5,
      origins: ['Swiss', 'Luxury'],
      cookTime: '2 Days Delivery',
      imageUrl: 'assets/PuniqWatch-4.jpg'
    },
    {
      id: 4,
      name: 'Poedagar Men\'s Classic Watch',
      price: 30000,
      favorite: true,
      star: 4.5,
      origins: ['Swiss', 'Luxury'],
      cookTime: '2 Days Delivery',
      imageUrl: 'assets/PuniqWatch-3.jpg'
    },
    {
      id: 5,
      name: 'Poedagar Men\'s Classic Watch',
      price: 30000,
      favorite: true,
      star: 4.5,
      origins: ['Swiss', 'Luxury'],
      cookTime: '2 Days Delivery',
      imageUrl: 'assets/PuniqWatch-5.jpeg'
    },
        {
      id: 6,
      name: 'Poedagar Men\'s Classic Watch',
      price: 30000,
      favorite: true,
      star: 4.5,
      origins: ['Swiss', 'Luxury'],
      cookTime: '2 Days Delivery',
      imageUrl: 'assets/PuniqWatch-6.jpg'
    }
    ]
  }
  getAllWatchesByTag(tag: string): Watch[] {
    return tag == 'All' ?
      this.getAll() : this.getAll().filter(watch => watch.tags?.includes(tag));
  }
  getAllTags():tag[]{
    return [
      { name: 'All', count:  1 },
      { name: 'Watch', count:  1 }
    ];
  }
}
