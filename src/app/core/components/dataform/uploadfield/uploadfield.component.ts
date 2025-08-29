import { CommonModule } from '@angular/common';
import { HttpEventType } from '@angular/common/http';
import { Component, inject, Input, OnInit } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FileviewComponent } from '@core/components/fileview/fileview.component';
import { NgbProgressbarModule } from '@ng-bootstrap/ng-bootstrap';
import { ApiResponse, eMessageType, StatusFlags } from '@services/data.model';
import { DataService } from '@services/data.service';
import { FieldMapping } from '@services/gen.model';
import { Modules } from '@urls';
import { Subscription } from 'rxjs';

@Component({
  selector: 'core-uploadfield',
  imports: [CommonModule, ReactiveFormsModule, NgbProgressbarModule, FileviewComponent],
  templateUrl: './uploadfield.component.html',
  styleUrl: './uploadfield.component.scss'
})
export class UploadfieldComponent implements OnInit {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;
  public dataService = inject(DataService);

  isMultiple = false;
  existingFiles: string[] = [];
  fileList: { name: string, progress: number, file: File, url: string }[] = [];

  ngOnInit(): void {
    if (this.formGroup.value[this.config.key]) {
      this.existingFiles.push(this.formGroup.value[this.config.key]);
    }
  }

  onUpload(event: any) {
    const files: FileList = event.target.files;
    if (files.length > 1 && !this.isMultiple) { this.dataService.notify.next({ key: eMessageType.Error, value: 'Upload single file' }); return; }
    for (let i = 0; i < files.length; i++) {
      if (!this.isMultiple) { this.fileList = []; }
      const file = files[i];
      this.fileList.push({ name: file.name, progress: 0, file: file, url: URL.createObjectURL(file) });
      const postFileSubscription: Subscription = this.dataService.postFile(Modules.File, file)
        .subscribe({
          next: (resp) => {
            if (resp.type === HttpEventType.UploadProgress) {
              this.fileList.filter(d => d.name == file.name)[0].progress = Math.round(100 * resp.loaded / resp.total);
            }
            else if (resp.type === HttpEventType.Response) {
              const response: any = this.dataService.completeResponse<ApiResponse<string>>(resp.body);
              this.fileList.filter(d => d.name == file.name)[0].name = response.data;
            }
            this.fillPropertyValue();
          },
          error: (error) => this.dataService.notify.next({ key: eMessageType.Error, value: error }),
          complete: () => postFileSubscription.unsubscribe()
        });
    }
  }


  fillPropertyValue() {
    let valueToSet: string | string[] = this.fileList.length ? this.fileList[0].name : '';
    // if (this.isMultiple) {
    //   valueToSet = this.fileList.map(d => d.name);
    //   valueToSet = valueToSet.concat(...this.existingFiles);
    // } else { this.existingFiles = []; }
    this.formGroup.controls[this.config.key].setValue(valueToSet);
  }

  deleteTempFile(filename: string) {
    this.dataService
      .delete<any>(Modules.File, filename)
      .then((response) => {
        if (response.status === StatusFlags.Success) {
          this.fileList = this.fileList.filter(d => d.name !== filename);
          this.fillPropertyValue();
        }
      });
  }

  deleteExistingFile(filename: string) {
    this.existingFiles = [];
    this.fillPropertyValue();
  }
}


//  onFileSelected(event: Event) {
//     debugger
//     const file = (event.target as HTMLInputElement).files?.[0];
//     if (file) {
//       console.log('Selected file:', file.name);
//       // You can now upload the file or show preview
//     }
//   }