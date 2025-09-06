import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { WeatherService } from '../weather.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatTooltip } from '@angular/material/tooltip';
import { filter, take } from 'rxjs/operators';
import { ForecastComponent } from '../forecast/forecast.component';
import { NotificationService } from '../notification.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatToolbarModule,
    MatListModule,
    MatTooltip,
    ForecastComponent
],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.scss']
})
export class WeatherComponent {
  weatherData: any;
  favorites: string[] = [];
forecastData: any;

  constructor(
    private weatherService: WeatherService,
    private router: Router,
    private notificationService: NotificationService, // Ajoutez cette ligne
  ) {
    this.loadFavorites();
    this.getCurrentLocation();
  }
// Les deux fonctions suivantes sont appelées lors de l'initialisation du composant
search(city: string): void {
  if (!city.trim()) return;

  this.weatherService.getWeatherData(city).subscribe({
    next: (data) => {
      this.weatherData = data;
      this.loadForecast(city); // Ajoutez cette ligne
      this.notificationService.checkWeatherAlerts(data);

    },
    error: (error) => {
      console.error('Error fetching weather data:', error);
    }
  });
}

loadForecast(city: string): void {
  this.weatherService.get5DayForecast(city).subscribe({
    next: (data) => {
      this.forecastData = data;
    },
    error: (error) => {
      console.error('Error fetching forecast data:', error);
    }
  });
}
ngOnInit(): void {
  this.loadFavorites();
  
  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    take(1)
  ).subscribe(() => {
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras.state?.['city']) {
      // this.search(navigation.extras.state['city']);
      const city = navigation.extras.state['city'];
      this.search(city);
      this.loadForecast(city);
    } else {
      this.getCurrentLocation();
    }
  });
}
  
  getCurrentLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.weatherService.getWeatherByCoords(
            position.coords.latitude,
            position.coords.longitude
          ).subscribe((data) => {
            this.weatherData = data;
          });
        },
        (error) => {
          console.error('Erreur de géolocalisation:', error);
          this.search('Paris'); // Ville par défaut
        }
      );
    } else {
      console.error("La géolocalisation n'est pas supportée par ce navigateur");
      this.search('Paris');
    }
  }

  loadFavorites(): void {
    this.favorites = this.weatherService.loadFavorites();
  }

  toggleFavorite(city: string): void {
    this.favorites = this.weatherService.toggleFavorite(city);
    this.loadFavorites();
  }

  navigateToFavorites(): void {
      this.router.navigate(['/favorites']);
  }

}