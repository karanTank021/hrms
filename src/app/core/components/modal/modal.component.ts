import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormConfig } from '@core/services/gen.model';
import { DataformComponent } from '../dataform/dataform.component';
import { Modal } from 'bootstrap';

@Component({
  selector: 'core-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  imports: [DataformComponent],
})
export class GenModalComponent {
  @Input() formGroup!: FormGroup;
  @Input() formConfig!: FormConfig;
  @Input() modalId = 'dynamicModal';
  @Input() title = 'Dynamic Form';
  @Input() isSubmitted = false;

  @Output() close = new EventEmitter<void>();
  @Output() formAction = new EventEmitter<any>();

  private modalInstance!: Modal;

  openModal() {
  const element = document.getElementById(this.modalId);
  if (element) {
    this.modalInstance = new Modal(element);  // Initialize the modal
    this.modalInstance.show();  // Show the modal
  }
}


  closeModal() {
    if (this.modalInstance) {
      this.modalInstance.hide();
      this.close.emit();
    }
  }

  handleAction(event: any) {
    this.formAction.emit(event);
    if (event.event === 'Save' && this.formGroup.valid) {
      this.closeModal();
    }
    if (event.event === 'Cancel') {
      this.closeModal();
    }
  }
}
