import { Component } from '@angular/core';
import { AbsentComponent } from './old/absent/absent.component';
import { AgreementEndComponent } from './old/agreement-end/agreement-end.component';
import { AttendanceGraphComponent } from './old/attendance-graph/attendance-graph.component';
import { BirthdayInThisMonthComponent } from './old/birthday-in-this-month/birthday-in-this-month.component';
import { EmployeeExitComponent } from './old/employee-exit/employee-exit.component';
import { InternProbationComponent } from './old/intern-probation/intern-probation.component';
import { MyLeaveComponent } from './old/my-leave/my-leave.component';
import { MyTaskComponent } from './old/my-task/my-task.component';
import { NewJoineeComponent } from './old/new-joinee/new-joinee.component';
import { NoticeBoardComponent } from './old/notice-board/notice-board.component';
import { OnLeaveComponent } from './old/on-leave/on-leave.component';
import { RequestForApprovalComponent } from './old/request-for-approval/request-for-approval.component';
import { UpcomingHolidayComponent } from './old/upcoming-holiday/upcoming-holiday.component';
import { UpcomingIncrementComponent } from './old/upcoming-increment/upcoming-increment.component';
import { WorkAnniversaryComponent } from './old/work-anniversary/work-anniversary.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    NoticeBoardComponent,
    MyTaskComponent,
    AttendanceGraphComponent,
    OnLeaveComponent,
    AbsentComponent,
    AgreementEndComponent,
    EmployeeExitComponent,
    RequestForApprovalComponent,
    BirthdayInThisMonthComponent,
    NewJoineeComponent,
    WorkAnniversaryComponent,
    UpcomingIncrementComponent,
    InternProbationComponent,
    UpcomingHolidayComponent,
    MyLeaveComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent {
}
