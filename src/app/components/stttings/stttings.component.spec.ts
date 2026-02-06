import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StttingsComponent } from './stttings.component';

describe('StttingsComponent', () => {
  let component: StttingsComponent;
  let fixture: ComponentFixture<StttingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StttingsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StttingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
