import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListselectfielsComponent } from './listselectfiels.component';

describe('ListselectfielsComponent', () => {
  let component: ListselectfielsComponent;
  let fixture: ComponentFixture<ListselectfielsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListselectfielsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListselectfielsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
