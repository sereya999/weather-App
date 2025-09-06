import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
 private apiKey = '8e6555091a9288b3159da47cc50192f8';
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
  private FAVORITES_KEY = 'weather_favorites';
  constructor(private http: HttpClient) { }

  getWeatherData(city: string): Observable<any> {
     return this.http.get(`${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric&lang=fr`);
  }
  getWeatherByCoords(lat: number, lon: number){
    return this.http.get(`${this.apiUrl}?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=metric&lang=fr`);
  }

  // Pour afficher les prévisions de la ville courante sur 5jours
  get5DayForecast(city: string): Observable<any> {
  return this.http.get(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric&lang=fr`
  );
}
  // Sauvegarder les favoris
saveFavorites(cities: string[]): void{
  localStorage.setItem(this.FAVORITES_KEY, JSON.stringify(cities));
}

// Charger les favoris
loadFavorites(): string[] {
  return JSON.parse(localStorage.getItem(this.FAVORITES_KEY) || '[]');
}

// Ajouter/retirer un favori
toggleFavorite(city: string): string[] {
  const favorites = this.loadFavorites();
  const updated = favorites.includes(city)
  ? favorites.filter(fav => fav !== city)
  : [...favorites, city];
  this.saveFavorites(updated);
  return updated;

}
}
