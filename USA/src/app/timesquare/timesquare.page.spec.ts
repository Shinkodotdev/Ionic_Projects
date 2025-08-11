import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TimesquarePage } from './timesquare.page';

describe('TimesquarePage', () => {
  let component: TimesquarePage;
  let fixture: ComponentFixture<TimesquarePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(TimesquarePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
