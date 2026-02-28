import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SongItem } from './song-item';

@Injectable({
  providedIn: 'root' // <--- Make sure this line is exactly like this
})
export class SongService {
  private apiUrl = 'http://127.0.0.1:8000/api/songs/';

  constructor(private http: HttpClient) {}

  getSongs(): Observable<SongItem[]> {
    return this.http.get<SongItem[]>(this.apiUrl);
  }

  toggleFavorite(song: SongItem): Observable<SongItem> {
    // Sending the inverse of current status to Django
    return this.http.patch<SongItem>(`${this.apiUrl}${song.id}/`, {
      is_favorite: !song.is_favorite
    });
  }
}