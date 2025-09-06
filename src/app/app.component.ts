import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { WeatherComponent } from "./weather/weather.component";
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HttpClientModule, // <-- Importe HttpClientModule ici
    // WeatherComponent,
    CommonModule,
    RouterOutlet,
    RouterModule
],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'weather-app';
}


