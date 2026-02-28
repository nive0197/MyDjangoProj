import { Component, signal } from '@angular/core';
import { SongItem } from '../song-item'; 
import { SongService } from '../song-service'; 
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';


@Component({
  selector: 'app-my-fav-comp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-fav-comp.html',
  styleUrl: './my-fav-comp.css'
})
export class MyFavComp {
  // We fetch all songs but will filter them in the HTML
  songs = signal<SongItem[]>([]);
  

  constructor(private songService: SongService,private router:Router) {
    this.fetchFavoriteSongs();
  }

 
  fetchFavoriteSongs() {
    this.songService.getSongs().subscribe(data => {
      this.songs.set(data);
    });
  }
}