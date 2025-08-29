import { Component, inject } from '@angular/core';
import { AuthService } from '@services/auth.service';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-leave',
  imports: [NgApexchartsModule],
  templateUrl: './leave.component.html',
  styleUrl: './leave.component.scss'
})
export class LeaveComponent {
  public authService = inject(AuthService);
  productActivity: Partial<ChartOptions> = {
    chart: {
      height: 230,
      type: 'donut',
    },
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 2,
      colors: ['transparent'],
    },
    series: [35, 35, 30],
    legend: {
      show: false,
      position: 'bottom',
      horizontalAlign: 'center',
      floating: false,
      fontSize: '14px',
      offsetX: 0,
      offsetY: 0,
    },
    labels: ['Mobile', 'Tablet', 'Desktop'],
    colors: ['#adb5bd', '#ced4da', '#f0f4f7'],
  }
}

export type ChartOptions = {
  series: ApexAxisChartSeries | ApexNonAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  fill: ApexFill;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  markers: ApexMarkers;
  responsive: ApexResponsive[];
  colors: string[];
  labels: string[];
  annotations: ApexAnnotations;
  yaxis: ApexYAxis | ApexYAxis[];
  grid: ApexGrid;
  noData?: ApexNoData;
  legend: ApexLegend;
  title: ApexTitleSubtitle;
  subtitle: ApexTitleSubtitle;
  states: ApexStates;
  theme: ApexTheme;
};