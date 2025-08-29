import { inject, Injectable, OnDestroy } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, Subscription } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TitleService implements OnDestroy {
  private titleService = inject(Title);
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private routerSubscription: Subscription = new Subscription();

  constructor() {
    this.routerSubscription = this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => this.updateTitle());
  }

  private updateTitle(): void {
    let route = this.activatedRoute;
    while (route.firstChild) { route = route.firstChild; }
    if (route.snapshot.data['title']) { this.titleService.setTitle(route.snapshot.data['title']); }
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) { this.routerSubscription.unsubscribe(); }
  }
}
