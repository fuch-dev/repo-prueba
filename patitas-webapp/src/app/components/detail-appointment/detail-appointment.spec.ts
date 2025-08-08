import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailAppointment } from './detail-appointment';

describe('DetailAppointment', () => {
  let component: DetailAppointment;
  let fixture: ComponentFixture<DetailAppointment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailAppointment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailAppointment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
