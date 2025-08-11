import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppetizerPage } from './appetizer.page';

describe('AppetizerPage', () => {
  let component: AppetizerPage;
  let fixture: ComponentFixture<AppetizerPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(AppetizerPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
