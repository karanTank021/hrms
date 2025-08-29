import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AvatarComponent } from '@core/components/avatar/avatar.component';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from '@services/auth.service';

@Component({
  selector: 'app-profile',
  imports: [AvatarComponent, CommonModule, NgbNavModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  public authService = inject(AuthService);
}
