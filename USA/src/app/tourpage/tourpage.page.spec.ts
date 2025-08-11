import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TourpagePage } from './tourpage.page';

describe('TourpagePage', () => {
  let component: TourpagePage;
  let fixture: ComponentFixture<TourpagePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TourpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
