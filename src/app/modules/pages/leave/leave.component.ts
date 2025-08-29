import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { Nav } from '@services/nav.model';
import { NavService } from '@services/nav.service';

@Component({
  selector: 'app-leave',
  imports: [RouterModule, NgbNavModule],
  templateUrl: './leave.component.html',
  styleUrl: './leave.component.scss'
})
export class LeaveComponent {
 public router = inject(Router);
  public activatedRouter = inject(ActivatedRoute);
  public navService = inject(NavService);
  public currentSubMenu: Nav[] = [];

  ngOnInit(): void {
    const currentLayoutState = this.getCurrentRootPath();
    this.currentSubMenu = this.navService.preparedNavigations.find(d => d.state == currentLayoutState)?.children ?? [];
  }

  getCurrentRootPath(): string {
    return this.router.url.split('/')[1] || '';
  }
}
