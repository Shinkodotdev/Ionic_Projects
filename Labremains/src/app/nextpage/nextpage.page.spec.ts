import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NextpagePage } from './nextpage.page';

describe('NextpagePage', () => {
  let component: NextpagePage;
  let fixture: ComponentFixture<NextpagePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(NextpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
