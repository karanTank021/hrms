import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbAccordionModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { PermissionService } from '@services/permiss.service';

@Component({
  selector: 'app-permission',
  imports: [CommonModule, NgbNavModule, FormsModule, NgbAccordionModule],
  templateUrl: './permission.component.html',
  styleUrl: './permission.component.scss',
  providers: [PermissionService]
})
export class PermissionComponent {
  public permissionService = inject(PermissionService);
}
