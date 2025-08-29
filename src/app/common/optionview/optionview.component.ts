import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { AvatarComponent } from '@core/components/avatar/avatar.component';
import { WidgetConfig } from '../../modules/pages/dashboard/dashboard.mapper';

@Component({
  selector: 'com-optionview',
  imports: [CommonModule, AvatarComponent],
  templateUrl: './optionview.component.html',
  styleUrl: './optionview.component.scss'
})
export class OptionviewComponent {
  @Input() config!: WidgetConfig;
}
