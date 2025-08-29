import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { Nav } from '@services/nav.model';
import { NavService } from '@services/nav.service';

@Component({
  selector: 'app-employee',
  imports: [RouterModule, NgbNavModule],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss',
})
export class EmployeeComponent implements OnInit {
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
