import { Component, inject, OnInit, TemplateRef } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AttendanceLogComponent } from './attendance-log/attendance-log.component';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { DataService } from '@services/data.service';
import { ReportRequest } from '@core/models/dyna.model';
import { Modules } from '@urls';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { timeoutWith } from 'rxjs';

@Component({
  selector: 'app-dailypunching',
  imports: [RouterModule, AttendanceLogComponent, FormsModule, CommonModule],
  templateUrl: './dailypunching.component.html',
  styleUrl: './dailypunching.component.scss'
})
export class DailypunchingComponent implements OnInit {

  public dataService = inject(DataService);
  public tableData: any[] = [];
  public headerData: any[] = [];
  public pageSize = 15;
  public currentPage = 1;

  public reportRequest: ReportRequest = {};

  private offcanvasService = inject(NgbOffcanvas);

  ngOnInit(): void {
    this.getData();
  }

  onAddDepartment(emp: any, date: any, time: any) {
    this.offcanvasService.open(AttendanceLogComponent, {
      position: 'end',
      panelClass: 'add-punching offcanvas-sidebar'
    }).componentInstance.data = { emp, date, time };

  }

  clearFilter() { this.reportRequest = {}; this.getData(); }

  getData() {
    this.dataService.postData(Modules.DailyPunching, this.reportRequest).then((response: any) => {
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
