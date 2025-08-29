import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { OptionviewComponent } from '@common/optionview/optionview.component';
import { IndexsortPipe } from '@core/pipes/indexsort.pipe';
import { AuthService } from '@services/auth.service';
import { ApiResponse, StatusFlags } from '@services/data.model';
import { DataService } from '@services/data.service';
import { Modules } from '@urls';
import { CalendarComponent } from '../../calendar/calendar.component';
import { WidgetConfig, WidgetType } from '../dashboard.mapper';
import { HolidayComponent } from './holiday/holiday.component';
import { LeaveComponent } from './leave/leave.component';
import { ProfileComponent } from './profile/profile.component';
import { QuicklinksComponent } from './quicklinks/quicklinks.component';

@Component({
  selector: 'app-new',
  imports: [CommonModule, IndexsortPipe,
    QuicklinksComponent,

    OptionviewComponent, ProfileComponent, HolidayComponent, CalendarComponent, LeaveComponent],
  templateUrl: './new.component.html',
  styleUrl: './new.component.scss'
})
export class NewComponent {
  public components: WidgetConfig[] = [];
  public authService = inject(AuthService);
  public dataService = inject(DataService);
  public componentType = WidgetType;

  private NoticeBoard: WidgetConfig = { type: WidgetType.NoticeBoard, title: 'Notice Board', class: 'col-4', index: 1 };
  private UpcomingHoliday: WidgetConfig = { type: WidgetType.UpcomingHoliday, title: 'Upcoming Holiday', class: 'col-4', index: 3 };
  private AbsentToday: WidgetConfig = { type: WidgetType.AbsentToday, title: 'Absent Today', class: 'col-4', index: 6 };
  private OnLeave: WidgetConfig = { type: WidgetType.OnLeave, title: 'On Leave', class: 'col-12 col-md-6 col-lg-4', index: 5 };

  private MyTask: WidgetConfig = { type: WidgetType.MyTask, title: 'My Task', class: 'col-12 col-md-6 col-lg-5', index: 2 };
  private PunchAnalysis: WidgetConfig = { type: WidgetType.PunchAnalysis, title: 'Punch Analysis', class: 'col-12 col-md-6 col-lg-4', index: 4 };
  private ApprovalRequests: WidgetConfig = { type: WidgetType.ApprovalRequests, title: 'Approval Requests', class: 'col-12 col-md-6 col-lg-4', index: 7 };
  private BirthdayInMonth: WidgetConfig = { type: WidgetType.BirthdayInMonth, title: 'Birthday In This Month', class: 'col-12 col-md-6 col-lg-4', index: 8 };
  private NewJoinees: WidgetConfig = { type: WidgetType.NewJoinees, title: 'New Joinees', class: 'col-12 col-md-6 col-lg-4', index: 9 };
  private WorkAnniversary: WidgetConfig = { type: WidgetType.WorkAnniversary, title: 'Work Anniversary', class: 'col-12 col-md-6 col-lg-4', index: 10 };
  private UpcomingIncrement: WidgetConfig = { type: WidgetType.UpcomingIncrement, title: 'Upcoming Increment', class: 'col-12 col-md-6 col-lg-4', index: 11 };
  private Internship: WidgetConfig = { type: WidgetType.Internship, title: 'Internship', class: 'col-12 col-md-6 col-lg-4', index: 12 };

  private QuickLinks: WidgetConfig = { type: WidgetType.QuickLinks, title: 'Quick Links', class: 'col-xxl-4 col-lg-5 col-sm-12 px-1', index: 13 };
  private AvailableLeaves: WidgetConfig = { type: WidgetType.AvailableLeaves, title: 'Available Leaves', class: 'col-xxl-5 col-lg-7 col-sm-12 px-1', index: 14 };
  private Profile: WidgetConfig = { type: WidgetType.Profile, title: 'Profile', class: 'col-xxl-3 col-lg-5 col-sm-12 px-1', index: 15 };
  private Calendar: WidgetConfig = { type: WidgetType.Calendar, title: 'Calendar', class: 'col-xxl-9 col-lg-7 col-sm-12 px-1', index: 16 };
  private Holiday: WidgetConfig = { type: WidgetType.Holiday, title: 'Holiday', class: 'col-xxl-3 col-lg-5 col-sm-12 px-1', index: 17 };

  ngOnInit() {
    if (this.authService.currentUser && this.authService.currentUser.role) {

      this.employeeComponents();
      // this. adminComponents();
      let componentList = this.components.map(c => c.type);
      this.dataService.post(Modules.Dashboard, componentList).then((response: ApiResponse<any>) => {
        if (response.status === StatusFlags.Success && response.data && response.data.length) {
          response.data.forEach((item: any) => {
            let config = this.components.find(c => c.type === item.type);
            if (config) { config.data = item.data; }
          });
        }
      });
    }
  }

  employeeComponents() {
    this.components.push(...[
      this.AvailableLeaves,
      this.QuickLinks,
      this.Profile,
      this.Calendar,
      this.Holiday,
    ]);
  }

  adminComponents() {
    this.components.push(...[
      this.NoticeBoard,
      this.MyTask,
      this.UpcomingHoliday,
      this.PunchAnalysis,
      this.OnLeave,
      this.AbsentToday,
      this.ApprovalRequests,
      this.BirthdayInMonth,
      this.NewJoinees,
      this.WorkAnniversary,
      this.UpcomingIncrement,
      this.Internship
    ]);
  }
}
