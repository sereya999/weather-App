import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() { }
  showAlert(message: string): void {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Alerte Météo', { body: message });
    }
  }

  checkWeatherAlerts(weatherData: any): void {
    if (weatherData.main.temp > 30) {
      this.showAlert('Alerte canicule ! Température élevée détectée.');
    }
  }
}
