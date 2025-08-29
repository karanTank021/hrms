import { Component } from '@angular/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import {
  NgApexchartsModule
} from 'ng-apexcharts';

@Component({
  selector: 'app-daily-time-analysis',
  imports: [NgbDropdownModule, NgApexchartsModule],
  templateUrl: './daily-time-analysis.component.html',
  styleUrl: './daily-time-analysis.component.scss'
})
export class DailyTimeAnalysisComponent { }

//   private employeeId!: string
//   private getPunchRecords: PunchRecord[] = [];
//   private getDayWiseDuration: DayWiseDuration[] = [];
//   constructor(private dataService: DataService) { }

//   ngOnInit(): void {
//     // this.employeeId = String(localStorage.getItem('EmployeeId') || 0);
//     this.getPunchRecord()
//   }

//   private getPunchRecord() {
//     if (this.employeeId !== 'null') {
//       const params = new HttpParams().set('employeeId', String(this.employeeId));
//       this.dataService
//         .get<PunchRecord[]>(`${Modules.HrmsGetEmployeePunching}`, params.toString())
//         .then((response: ApiResponse<PunchRecord[]>) => {
//           if (response.status === StatusFlags.Success || response.data) {
//             this.getPunchRecords = response.data
//             this.getCalculationRecords()
//           }
//         });
//     }
//   }

//   private getCalculationRecords() {
//     this.getDayWiseDuration = this.getDayWiseDurations(this.getPunchRecords);
//     const daysInMonth = this.getDaysInMonth().length;
//     const { beforeBreakData, breakData, afterBreakData } = this.fillSeriesData(this.getDayWiseDuration, daysInMonth);
//     this.moneyFlow.series = [
//       { name: 'Before Break', data: beforeBreakData },
//       { name: 'Break', data: breakData },
//       { name: 'After Break', data: afterBreakData },
//     ];
//   }

//   private fillSeriesData(dayWiseData: DayWiseDuration[], daysInMonth: number) {
//     const beforeBreakData = new Array(daysInMonth).fill(0);
//     const breakData = new Array(daysInMonth).fill(0);
//     const afterBreakData = new Array(daysInMonth).fill(0);

//     dayWiseData.forEach(d => {
//       const index = d.day - 1;
//       if (index >= 0 && index < daysInMonth) {
//         beforeBreakData[index] = d.beforeBreak;
//         breakData[index] = d.break;
//         afterBreakData[index] = d.afterBreak;
//       }
//     });

//     return { beforeBreakData, breakData, afterBreakData };
//   }


//   public getDayWiseDurations(punches: any[]): DayWiseDuration[] {
//     const now = new Date();
//     const currentMonth = now.getMonth();
//     const currentYear = now.getFullYear();

//     const parseDate = (d: string) => new Date(d);
//     const formatDateKey = (d: Date) => d.toISOString().split('T')[0]; // YYYY-MM-DD

//     const punchesByDay: { [day: string]: any[] } = {};

//     punches.forEach(p => {
//       const punchDate = parseDate(p.punchTime);
//       if (punchDate.getMonth() === currentMonth && punchDate.getFullYear() === currentYear) {
//         const dateKey = formatDateKey(punchDate);
//         if (!punchesByDay[dateKey]) punchesByDay[dateKey] = [];
//         punchesByDay[dateKey].push(p);
//       }
//     });

//     const dayWise: DayWiseDuration[] = [];

//     for (const [dateStr, punchList] of Object.entries(punchesByDay)) {
//       const sorted = punchList.sort((a, b) => parseDate(a.punchTime).getTime() - parseDate(b.punchTime).getTime());

//       const clockIn = sorted.find(p => p.punchType === 1);
//       const breakOut = sorted.find(p => p.punchType === 4);
//       const breakIn = sorted.find(p => p.punchType === 3);
//       const clockOut = sorted.find(p => p.punchType === 2);

//       const date = parseDate(dateStr);

//       if (clockIn && clockOut && breakOut && breakIn) {
//         const beforeMs = parseDate(breakOut.punchTime).getTime() - parseDate(clockIn.punchTime).getTime();
//         const breakMs = parseDate(breakIn.punchTime).getTime() - parseDate(breakOut.punchTime).getTime();
//         const afterMs = parseDate(clockOut.punchTime).getTime() - parseDate(breakIn.punchTime).getTime();

//         dayWise.push({
//           day: date.getDate(),
//           beforeBreak: +(beforeMs / 3600000).toFixed(2),
//           break: +(breakMs / 3600000).toFixed(2),
//           afterBreak: +(afterMs / 3600000).toFixed(2)
//         });
//       } else if (clockIn && clockOut && !breakOut && !breakIn) {
//         const totalMs = parseDate(clockOut.punchTime).getTime() - parseDate(clockIn.punchTime).getTime();

//         dayWise.push({
//           day: date.getDate(),
//           beforeBreak: +(totalMs / 3600000).toFixed(2),
//           break: 0,
//           afterBreak: 0
//         });
//       }
//     }

//     return dayWise;
//   }


//   private getDaysInMonth(): string[] {
//     const now = new Date();
//     const year = now.getFullYear();
//     const month = now.getMonth();
//     const days = new Date(year, month + 1, 0).getDate();
//     return Array.from({ length: days }, (_, i) => (i + 1).toString());
//   }


//   moneyFlow: Partial<ChartOptions> = {
//     chart: {
//       type: 'bar',
//       height: 378,
//       stacked: true,
//       parentHeightOffset: 0,
//       toolbar: {
//         show: false,
//       },
//       zoom: {
//         enabled: true,
//       },
//     },
//     series: [],
//     plotOptions: {
//       bar: {
//         horizontal: false,
//         borderRadius: 5,
//         borderRadiusApplication: 'end', // 'around', 'end'
//         borderRadiusWhenStacked: 'last', // 'all', 'last'
//         columnWidth: '60%',
//         dataLabels: {
//           total: {
//             style: {
//               fontSize: '13px',
//               fontWeight: 900,
//             },
//           },
//         },
//       },
//     },
//     dataLabels: {
//       enabled: false,
//     },
//     xaxis: {
//       categories: this.getDaysInMonth(),
//       axisBorder: {
//         show: false,
//       },
//     },
//     yaxis: {
//       min: 0,
//       max: 12,
//       labels: {
//         padding: 4,
//       },
//     },
//     colors: ['#287f71', '#287f717a', '#287f71'],
//     legend: {
//       position: 'top',
//       show: true,
//       horizontalAlign: 'right',
//     },
//     fill: {
//       opacity: 1,
//     },
//     grid: {
//       padding: {
//         top: -20,
//         right: 0,
//         bottom: 0,
//       },
//       strokeDashArray: 4,
//       xaxis: {
//         lines: {
//           show: true,
//         },
//       },
//     },
//   };
// }

