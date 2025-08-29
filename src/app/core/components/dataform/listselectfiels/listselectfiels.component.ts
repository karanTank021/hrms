import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FieldMapping } from '@services/gen.model';

@Component({
  selector: 'core-listselectfiels',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './listselectfiels.component.html',
  styleUrl: './listselectfiels.component.scss',
})
export class ListselectfielsComponent {
  @Input() config!: FieldMapping;
  @Input() isSubmitted!: boolean;
  @Input() formGroup!: FormGroup;

  onCheckboxChange(event: any, id: number) {
    const selectedIds = this.formGroup.value[this.config.key] || [];
    if (event.target.checked) { if (!selectedIds.includes(id)) { selectedIds.push(id); } }
    else { const index = selectedIds.indexOf(id); if (index > -1) { selectedIds.splice(index, 1); } }
    this.formGroup.get(this.config.key)?.setValue(selectedIds);
  }

  checkAllSelected(option: any): boolean {
    let selectedIds = this.formGroup.value[this.config.key] || [];
    const idToSelect = option.employees.map((d: any) => d.id);
    return idToSelect && idToSelect.length && idToSelect.every((d: any) => selectedIds.includes(d));
  }

  toggleAll(event: any, option: any): void {
    const checked = (event.target as HTMLInputElement).checked;
    let selectedIds = this.formGroup.value[this.config.key] || [];
    const idToSelect = option.employees.map((d: any) => d.id);
    selectedIds = checked ? [...selectedIds, ...idToSelect] : idToSelect.filter((d: any) => !idToSelect.includes(d));

    this.formGroup.get(this.config.key)?.setValue(selectedIds);
  }
}
