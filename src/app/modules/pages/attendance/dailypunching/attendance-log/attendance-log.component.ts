import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveOffcanvas } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-attendance-log',
  imports: [],
  templateUrl: './attendance-log.component.html',
  styleUrl: './attendance-log.component.scss'
})
export class AttendanceLogComponent implements OnInit {
  @Input() modalEvents: any;
  @Input() data: any;

  constructor(public activeOffcanvas: NgbActiveOffcanvas) { }

  close(reason?: string) {
    this.activeOffcanvas.close(reason || 'Closed');
  }

  ngOnInit(): void {
    
  }

  getTimeDifference(t1: string, t2: string): string {
    const format = (t: string) => {
      const [time, modifier] = t.split(' ');
      let [hours, minutes] = time.split(':').map(Number);

      if (modifier === 'PM' && hours !== 12) hours += 12;
      if (modifier === 'AM' && hours === 12) hours = 0;

      return hours * 60 + minutes;
    };

    const diff = Math.abs(format(t2) - format(t1)); // in minutes
    const h = Math.floor(diff / 60);
    const m = diff % 60;

    return `${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m`;
  }
}
