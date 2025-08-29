import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ReportRequest } from '@core/models/dyna.model';
import { DataService } from '@services/data.service';
import { Modules } from '@urls';

@Component({
  selector: 'app-monthly',
  imports: [CommonModule],
  templateUrl: './monthly.component.html',
  styleUrl: './monthly.component.scss'
})
export class MonthlyComponent implements OnInit {

  public dataService = inject(DataService);
  public tableData: any[] = [];
  public headerData: any[] = [];
  public pageSize = 15;
  public currentPage = 1;
  public reportRequest: ReportRequest = {};

  constructor() { }

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.dataService.postData(Modules.MonthlyAttendance, this.reportRequest).then((response: any) => {
      if (response) { this.tableData = response; this.headerData = response[0].days; }
    });
  }

    get paginatedTableData() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.tableData.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.tableData.length / this.pageSize);
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  get showingFrom(): number {
    return ((this.currentPage - 1) * this.pageSize) + 1;
  }

  get showingTo(): number {
    return Math.min(this.currentPage * this.pageSize, this.tableData.length);
  }
}
