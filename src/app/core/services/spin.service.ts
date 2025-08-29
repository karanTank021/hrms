import { inject, Injectable, OnDestroy } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { BehaviorSubject, Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SpinService implements OnDestroy {
  public spinner: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  private router = inject(Router);
  show = () => this.spinner.next(true);
  hide = () => this.spinner.next(false);

  private routerSubscription: Subscription = new Subscription();

  constructor() {
    this.routerSubscription = this.router.events.subscribe(routerEvent => {
      if (routerEvent instanceof NavigationStart) { this.show(); }
      if (routerEvent instanceof NavigationEnd || routerEvent instanceof NavigationCancel || routerEvent instanceof NavigationError) { setTimeout(() => this.hide(), 200); }
    });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) { this.routerSubscription.unsubscribe(); }
  }
}