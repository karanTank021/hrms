import { Component, inject, OnInit } from '@angular/core';
import { NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { Nav } from '@services/nav.model';
import { NavService } from '@services/nav.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-settings',
  imports: [NgbNavModule, RouterModule],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent implements OnInit{

  public router = inject(Router);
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
