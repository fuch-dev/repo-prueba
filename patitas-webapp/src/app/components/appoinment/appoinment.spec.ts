import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Appoinment } from './appoinment';

describe('Appoinment', () => {
  let component: Appoinment;
  let fixture: ComponentFixture<Appoinment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Appoinment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Appoinment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
