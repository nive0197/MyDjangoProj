import { Routes } from '@angular/router';
import { MyFavComp } from './my-fav-comp/my-fav-comp';
import { SongComp } from './song-comp/song-comp';

export const routes: Routes = [
  { path: 'my-fav-comp', component: MyFavComp },
  {path:'song-comp',component:SongComp},
];