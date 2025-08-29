import { Component, inject, TemplateRef } from '@angular/core';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';
import { ApplyLeaveComponent } from './leave/apply-leave.component';

@Component({
  selector: 'app-quicklinks',
  imports: [ApplyLeaveComponent],
  templateUrl: './quicklinks.component.html',
  styleUrl: './quicklinks.component.scss'
})
export class QuicklinksComponent {
  private offcanvasService = inject(NgbOffcanvas);

  onAddDepartment(content: TemplateRef<HTMLElement>) {
    this.offcanvasService.open(content, {
      position: 'end',
      panelClass: 'add-leave offcanvas-sidebar',
    });
  }
}
