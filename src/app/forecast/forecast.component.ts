
import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';
import { Component, Input } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatTabGroup, MatTabsModule } from '@angular/material/tabs';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  selector: 'app-forecast',
  imports: [
    CommonModule,
    NgxEchartsModule,
    MatCard, 
    MatCardHeader,
     MatCardTitle,
      MatCardContent,
      MatTabGroup,
      MatTabsModule,
      MatIconModule
  ],
   templateUrl: './forecast.component.html',
  styleUrl: './forecast.component.scss'
})
export class ForecastComponent {
  chartOptions!: EChartsOption;
  dailyForecasts: any[] = [];

  @Input() set forecastData(data: any) {
    if (data) {
      this.processForecastData(data);
    }
  }

  private processForecastData(data: any) {
    // Traitement des données pour le graphique et les onglets
    // ... (voir section complète ci-dessous)
     // Group by day
  const dailyData: Record<string, any> = {};

  data.list.forEach((item: any) => {
    const date = new Date(item.dt * 1000).toLocaleDateString();
    if (!dailyData[date]) {
      dailyData[date] = {
        temp_min: item.main.temp_min,
        temp_max: item.main.temp_max,
        icon: item.weather[0].icon,
        description: item.weather[0].description
      };
    } else {
      dailyData[date].temp_min = Math.min(dailyData[date].temp_min, item.main.temp_min);
      dailyData[date].temp_max = Math.max(dailyData[date].temp_max, item.main.temp_max);
    }
  });

  // Prepare chart data
  const dates = Object.keys(dailyData);
  const temps = dates.map(date => dailyData[date].temp_max);

  this.chartOptions = {
    xAxis: { type: 'category', data: dates },
    yAxis: { type: 'value', name: 'Température (°C)' },
    series: [{ data: temps, type: 'line' }]
  };

  this.dailyForecasts = Object.entries(dailyData).map(([date, data]) => ({
    date,
    ...data
  }));
  }
  
}