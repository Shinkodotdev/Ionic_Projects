import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SaladsPage } from './salads.page';

describe('SaladsPage', () => {
  let component: SaladsPage;
  let fixture: ComponentFixture<SaladsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SaladsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
