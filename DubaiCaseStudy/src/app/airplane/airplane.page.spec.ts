import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AirplanePage } from './airplane.page';

describe('AirplanePage', () => {
  let component: AirplanePage;
  let fixture: ComponentFixture<AirplanePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AirplanePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
