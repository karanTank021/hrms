
export enum WidgetType {
  OptionView = 'OptionView',
  NoticeBoard = 'NoticeBoard',
  MyTask = 'MyTask',
  UpcomingHoliday = 'UpcomingHoliday',
  PunchAnalysis = 'PunchAnalysis',
  OnLeave = 'OnLeave',
  AbsentToday = 'AbsentToday',
  NewJoinees = 'NewJoinees',
  BirthdayInMonth = 'BirthdayInMonth',
  ApprovalRequests = "ApprovalRequests",
  WorkAnniversary = "WorkAnniversary",
  UpcomingIncrement = "UpcomingIncrement",
  Internship = "Internship",
  AvailableLeaves = "AvailableLeaves",
  QuickLinks = "QuickLinks",
  Profile = "Profile",
  Calendar = "Calendar",
  Holiday = "Holiday",

}

export interface WidgetConfig {
  index: number;
  type: string;
  title: string;
  Widget?: string;
  data?: any;
  class: string;
}