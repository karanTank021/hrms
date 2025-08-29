import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReportRequest } from '@core/models/dyna.model';
import { DataService } from '@services/data.service';
import { Modules } from '@urls';

@Component({
  selector: 'app-roster',
  imports: [CommonModule, FormsModule],
  templateUrl: './roster.component.html',
  styleUrl: './roster.component.scss',
})
export class RosterComponent {
  public dataService = inject(DataService);
  public tableData: any[] = [];
  public headerData: any[] = [];

  public reportRequest: ReportRequest = {};

  ngOnInit(): void {
    this.getData();
  }

  clearFilter() { this.reportRequest = {}; this.getData(); }
  
  getData() {
    this.dataService.postData(Modules.Roster, this.reportRequest).then((response: any) => {
      if (response) { this.tableData = response; this.headerData = response[0].days; }
    });
  }
}
