import { Component } from '@angular/core';
import { ListDetailComponent } from '../list-detail/list-detail.component';

@Component({
  selector: 'app-notice-board',
  imports: [ListDetailComponent],
  templateUrl: './notice-board.component.html',
  styleUrl: './notice-board.component.scss'
})
export class NoticeBoardComponent {

}
