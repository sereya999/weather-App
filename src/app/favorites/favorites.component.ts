import { Component } from '@angular/core';
import { MatList, MatListItem, MatListModule } from "@angular/material/list";
import { MatToolbar } from "@angular/material/toolbar";
import { WeatherService } from '../weather.service';
import { Router, RouterModule } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatCard } from '@angular/material/card';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatListModule, 
    MatListItem,
     MatToolbar, 
     MatIcon,
     MatCard
    ],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent {
favorites: string[] = [];

constructor(private weatherService: WeatherService, private router: Router) 
{
  this.favorites = this.weatherService.loadFavorites();
}

ngOnInit(): void {
  // this.favorites = this.weatherService.loadFavorites();
      this.loadFavorites();

}

loadFavorites(): void {
    this.favorites = this.weatherService.loadFavorites();
  }
removeFavorite(city: string): void {
  this.favorites = this.weatherService.toggleFavorite(city);
}

search(city: string): void {
  this.router.navigate(['/'], { 
    state: { city } });
}
}
