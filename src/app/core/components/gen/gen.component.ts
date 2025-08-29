import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GenService } from '../../services/gen.service';

@Component({
  selector: 'core-gen',
  imports: [CommonModule, FormsModule],
  templateUrl: './gen.component.html',
  styleUrl: './gen.component.scss'
})
export class GenComponent {
  public genService = inject(GenService);
}
