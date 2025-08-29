import { CommonModule } from '@angular/common';
import { Component, inject, TemplateRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '@services/auth.service';
import { Nav } from '@services/nav.model';
import { NavService } from '@services/nav.service';
import { Modules } from '@urls';
import { AvatarComponent } from '@core/components/avatar/avatar.component';
import { NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'layout-sidebar',
  imports: [CommonModule, RouterModule, AvatarComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  public router = inject(Router);
  public authService = inject(AuthService);
  public navService = inject(NavService);
  private offcanvasService = inject(NgbOffcanvas);
  public storageUrl = `${Modules.Store}/image/`;
  public currentMenu: Nav[] = this.navService.preparedNavigations;

ngOnInit(): void {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  console.log(this.currentMenu);


}
  onOpenHomeMenu(content: TemplateRef<HTMLElement>) {
    this.offcanvasService.open(content, {
      position: 'end',
      panelClass: 'add-home offcanvas-sidebar',
    });
  }
}
