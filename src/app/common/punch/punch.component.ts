import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnDestroy } from '@angular/core';
import { AvatarComponent } from '@core/components/avatar/avatar.component';
import { msToTime } from '@core/helpers';
import { AuthService } from '@services/auth.service';
import { ApiResponse, StatusFlags } from '@services/data.model';
import { DataService } from '@services/data.service';
import { Modules } from '@urls';

@Component({
  selector: 'app-punch',
  imports: [AvatarComponent, CommonModule],
  templateUrl: './punch.component.html',
  styleUrl: './punch.component.scss'
})
export class PunchComponent implements OnDestroy {
  public dataService = inject(DataService);
  public authService = inject(AuthService);
  public isPunchIn: boolean = false;
  public punchList: any[] = [];
  public currentTime: string = "00:00";
  public breakTime: string = "00:00";
  private timerInterval: any;
  public isPunching: boolean = false;

  ngOnInit() {
    if (!localStorage.Punch) {
      this.dataService.get(Modules.MyPunching).then((response: ApiResponse<any>) => {
        if (response.status === StatusFlags.Success && response.data && response.data.length) {
          this.punchList = response.data;
          this.isPunchIn = response.data.length % 2 == 1;
          localStorage.Punch = JSON.stringify(response.data);
        } else {
          this.isPunchIn = false;
        }
        this.processPunch();
        if (this.isPunchIn) this.startLiveTimer();
      });
    } else {
      this.punchList = JSON.parse(localStorage.Punch);
      this.isPunchIn = this.punchList.length % 2 == 1;
      this.processPunch();
      if (this.isPunchIn) this.startLiveTimer();
    }
  }

  private startLiveTimer() {
    this.stopLiveTimer();
    this.timerInterval = setInterval(() => this.processPunch(), 1000);
  }

  private stopLiveTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  public processPunch() {
    if (!this.punchList || this.punchList.length === 0) {
      this.currentTime = "00:00:00";
      this.breakTime = "00:00:00";
      return;
    }

    let totalWorkMs = 0;
    let totalBreakMs = 0;
    const now = new Date().getTime();

    for (let i = 0; i < this.punchList.length; i += 2) {
      const punchInTime = new Date(this.punchList[i].punchTime).getTime();

      if (i + 1 < this.punchList.length) {
        const punchOutTime = new Date(this.punchList[i + 1].punchTime).getTime();
        totalWorkMs += punchOutTime - punchInTime;

        if (i + 2 < this.punchList.length) {
          const nextPunchInTime = new Date(this.punchList[i + 2].punchTime).getTime();
          totalBreakMs += nextPunchInTime - punchOutTime;
        } else if (!this.isPunchIn) {
          totalBreakMs += now - punchOutTime;
        }
      } else {
        totalWorkMs += now - punchInTime;
      }
    }

    this.currentTime = msToTime(totalWorkMs);
    this.breakTime = msToTime(totalBreakMs);
  }

  public punch() {
    this.dataService.post(Modules.MyPunching, {}).then((response: ApiResponse<any>) => {
      if (response.status === StatusFlags.Success && response.data?.length) {
        this.punchList = response.data;
        this.isPunchIn = response.data.length % 2 === 1;
        localStorage.Punch = JSON.stringify(response.data);
      }
      this.processPunch();

      if (this.isPunchIn) { this.startLiveTimer(); } else { this.stopLiveTimer(); }
    });
  }

  ngOnDestroy() {
    this.stopLiveTimer();
  }
}
