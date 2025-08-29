import { CommonModule } from '@angular/common';
import { HttpEventType } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FileviewComponent } from '@core/components/fileview/fileview.component';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiResponse, eMessageType } from '@services/data.model';
import { DataService } from '@services/data.service';
import { Modules } from '@urls';
import { Subscription } from 'rxjs';
import { Router, RouterModule } from '@angular/router';
import { NavService } from '@services/nav.service';
import { Nav } from '@services/nav.model';
import { AuthService } from '@services/auth.service';
import { AvatarComponent } from '@core/components/avatar/avatar.component';

@Component({
  selector: 'app-profile',
  imports: [NgbNavModule, RouterModule, CommonModule, AvatarComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  public router = inject(Router);
  public dataService = inject(DataService);
  public navService = inject(NavService);
  public authService = inject(AuthService);
  public currentSubMenu: Nav[] = [];
  public existingFile = '';
  public fileData: { name: string, progress: number, file: File, url: string } = { name: '', progress: 0, file: new File([], ''), url: '' };


  ngOnInit(): void {
    const currentLayoutState = this.getCurrentRootPath();
    this.currentSubMenu = this.navService.preparedNavigations.find(d => d.state == currentLayoutState)?.children ?? [];
    this.getCurrentUser();
  }

  getCurrentRootPath(): string {
    return this.router.url.split('/')[1] || '';
  }

  getCurrentUser() {
    this.dataService.getData(Modules.MyProfile).then((response: any) => {
      if (response && response.length) {
        this.existingFile = response[0].profileUrl;
        if (this.authService.currentUser) {
          this.authService.currentUser.name = response[0].name;
          this.authService.currentUser.personalEmail = response[0].personalEmail;
          this.authService.currentUser.workEmail = response[0].workEmail;
          this.authService.currentUser.contactNumber = response[0].contactNumber;
        }
      }
    });
  }

  saveProfile() {
    this.dataService.postData(Modules.MyProfilePicture, [this.fileData.name]).then((response: any) => {
      if (response && response.length) {
        this.existingFile = response;
        if (this.authService.currentUser && this.authService.currentUser.profileUrl) {
          this.authService.currentUser.profileUrl = response;
        }
      }
    });
  }

  onUpload(event: any) {
    const files: FileList = event.target.files;
    if (files.length > 1) { this.dataService.notify.next({ key: eMessageType.Error, value: 'Upload single file' }); return; }
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      this.fileData = { name: file.name, progress: 0, file: file, url: URL.createObjectURL(file) };
      const postFileSubscription: Subscription = this.dataService.postFile(Modules.File, file)
        .subscribe({
          next: (resp) => {
            if (resp.type === HttpEventType.UploadProgress) {
              this.fileData.progress = Math.round(100 * resp.loaded / resp.total);
            }
            else if (resp.type === HttpEventType.Response) {
              const response: any = this.dataService.completeResponse<ApiResponse<string>>(resp.body);
              this.fileData.name = response.data;
              this.saveProfile();
            }
          },
          error: (error) => this.dataService.notify.next({ key: eMessageType.Error, value: error }),
          complete: () => postFileSubscription.unsubscribe()
        });
    }
  }
}
