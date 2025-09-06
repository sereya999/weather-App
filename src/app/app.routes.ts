
import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '',
    loadComponent: () => import('./weather/weather.component').then(m => m.WeatherComponent)
  },
  { 
    path: 'favorites',
    loadComponent: () => import('./favorites/favorites.component').then(m => m.FavoritesComponent)
  },
  { path: '**', redirectTo: '' }
];