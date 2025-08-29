import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap';
import { DataService } from '@services/data.service';
import { Subscription } from 'rxjs';
import { KeyValue } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'core-notify',
  imports: [NgbToastModule],
  templateUrl: './notify.component.html',
  styleUrl: './notify.component.scss'
})
export class NotifyComponent implements OnInit, OnDestroy {
  public notifications: KeyValue<string, string>[] = [];
  private dataService = inject(DataService);
  private notifySubscription: Subscription = new Subscription();

  ngOnInit(): void {
    this.notifySubscription = this.dataService.notify.subscribe((notification: KeyValue<string, string>) => {
      const value: any = notification?.value;
      if (value instanceof HttpErrorResponse) {
        notification.value = `An error occurred: ${value.message}`
      }
      if (notification.key === 'error' && notification.value === 'OK') {
        notification.value = 'An error occurred';
      }
      this.notifications.push(notification)
    });
  }

  ngOnDestroy(): void {
    if (this.notifySubscription) { this.notifySubscription.unsubscribe(); }
  }

  remove(toast: KeyValue<string, string>): void {
    this.notifications = this.notifications.filter((t) => t !== toast)
  }
}
