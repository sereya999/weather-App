import { NgxEchartsModule } from 'ngx-echarts';
import { importProvidersFrom } from '@angular/core';

export const provideECharts = () => 
  importProvidersFrom(
    NgxEchartsModule.forRoot({
      echarts: () => import('echarts')
    })
  );