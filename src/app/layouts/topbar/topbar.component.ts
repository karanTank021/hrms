import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AvatarComponent } from '@core/components/avatar/avatar.component';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { AuthService } from '@services/auth.service';
import { SimplebarAngularModule } from 'simplebar-angular';
import { ClickOutsideDirective } from '@core/directives/click-outside.directive';
import { PunchComponent } from '@common/punch/punch.component';
import { NotificationComponent } from '@common/notification/notification.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'layout-topbar',
  imports: [SimplebarAngularModule, NgSelectModule, NgbDropdownModule, CommonModule, AvatarComponent, PunchComponent, ClickOutsideDirective, NotificationComponent, RouterLink],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent {
  isFullscreen: boolean = false;
  public showTimingSidebar: boolean = false;
  public router = inject(Router);
  public authService = inject(AuthService);

  openFullscreen() {
    const elem: any = document.documentElement;
    if (!this.isFullscreen) {
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      }
      this.isFullscreen = true;
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      this.isFullscreen = false;
    }
  }

  toggleTimingSidebar() {
    this.showTimingSidebar = !this.showTimingSidebar;
  }

  public closeOutside(){
    this.showTimingSidebar =false;
  }

  gotoReset(){
    this.router.navigate(['/auth/reset']);
  }
}
