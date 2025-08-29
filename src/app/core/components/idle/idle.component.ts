import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { IdleService } from '../../services/idle.service';

@Component({
  selector: 'core-idle',
  imports: [],
  templateUrl: './idle.component.html',
  styleUrl: './idle.component.scss'
})
export class IdleComponent implements OnInit, OnDestroy {
  private idleService = inject(IdleService);
  private authService = inject(AuthService);

  private authSubscription: Subscription = new Subscription();

  ngOnInit(): void {
    if (JSON.parse(localStorage.Locked) === true) { this.idleService.stopWatching(); this.authService.lock(); }
    this.authSubscription = this.authService.isAuthenticated.subscribe((isAuthenticated: boolean) => {
      if (isAuthenticated) {
        this.idleService.startWatching(() => this.authService.lock());
      }
    })
  }

  ngOnDestroy(): void {
    if (this.authSubscription) { this.authSubscription.unsubscribe(); }
  }
}
