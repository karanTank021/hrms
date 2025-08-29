import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotifyComponent } from './core/components/notify/notify.component';
import { SpinComponent } from './core/components/spin/spin.component';
import { TitleService } from './core/services/title.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, SpinComponent, NotifyComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private titleService = inject(TitleService);
}
