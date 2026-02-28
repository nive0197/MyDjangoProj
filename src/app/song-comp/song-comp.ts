import { Component, signal } from '@angular/core';
import { SongItem } from '../song-item'; 
import { SongService } from '../song-service'; 
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MyFavComp } from '../my-fav-comp/my-fav-comp';

@Component({
  selector: 'app-song-comp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './song-comp.html',
  styleUrl: './song-comp.css'
})
export class SongComp {
  songs = signal<SongItem[]>([]);
  isGrid = signal(true);

  constructor(private songService: SongService, private router: Router) {
    console.log("Fetching songs...");
    this.fetchSongs();
  }

  DisplayAsGrid() {
    this.isGrid.set(true);
  }

  DisplayAsList() {
    this.isGrid.set(false);
  }
  onToggleFavorite(song: SongItem) {
    this.songService.toggleFavorite(song).subscribe(res => {
      console.log("Favorite status updated");
      this.fetchSongs(); // Refresh the list to reflect changes
    });
  }

  fetchSongs() {
    this.songService.getSongs().subscribe(data => {
      console.log("Songs received");
      this.songs.set(data);
    });
  }

 
}