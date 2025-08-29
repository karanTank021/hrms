import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { isImage } from '@core/helpers';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataService } from '@services/data.service';
import { Modules } from '@urls';

@Component({
  selector: 'core-fileview',
  imports: [CommonModule],
  templateUrl: './fileview.component.html',
  styleUrl: './fileview.component.scss'
})
export class FileviewComponent {
  public modalService = inject(NgbModal);
  public dataService = inject(DataService);

  basePath = 'assets/images/file/';
  avatarUrl = '';
  storageUrl = `${Modules.Store}`;
  fileName: string = '';
  isImageView: boolean = false;
  currentFileExtension: string = '';

  @Input() CSSClass: string = '';
  @Input() set File(fileName: string) {
    if (!fileName) return;
    const extension = fileName.split('.').pop()?.toLowerCase() || '';
    this.currentFileExtension = extension;
    this.isImageView = isImage(extension);

    if (this.isImageView) {
      this.fileName = fileName;
      this.avatarUrl = `${this.storageUrl}/image/${fileName}`;
    } else {
      this.avatarUrl = `${this.basePath}${extension || 'notfound'}.png`;
    }
  }

  errorLoadImage() {
    this.isImageView = false;
    this.avatarUrl = `${this.basePath}notfound.png`;
  }


  onClick(content: any) {
    if (this.isImageView) {
      this.modalService.open(content, { size: 'lg', centered: true });
    } else {
      let downloadUrl = this.storageUrl
      if (this.currentFileExtension == 'pdf') {
        downloadUrl = `${downloadUrl}/${this.currentFileExtension}/${this.fileName}`;
      }
      this.dataService.downloadFileFromUrl(downloadUrl);
    }
  }
}
