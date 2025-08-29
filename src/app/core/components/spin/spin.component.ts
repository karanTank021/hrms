import { Component, inject, OnDestroy, ViewChild, type OnInit } from '@angular/core'
import { Subscription } from 'rxjs'
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { SpinService } from '@services/spin.service';

@Component({
  selector: 'core-spin',
  imports: [NgxSpinnerModule],
  templateUrl: './spin.component.html',
  styleUrl: './spin.component.scss'
})
export class SpinComponent implements OnInit, OnDestroy {
  private spinService = inject(SpinService);
  private spinSubscription: Subscription = new Subscription();
  private progressBar = inject(NgxSpinnerService);

  ngOnInit(): void {
    this.spinSubscription = this.spinService.spinner.subscribe((show: boolean) => {
      if (show) { this.progressBar.show(); }
      else { setTimeout(() => this.progressBar.hide(), 200); }
    });
  }

  ngOnDestroy(): void {
    if (this.spinSubscription) { this.spinSubscription.unsubscribe(); }
  }
}
