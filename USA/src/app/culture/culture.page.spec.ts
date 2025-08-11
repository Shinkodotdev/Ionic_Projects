import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CulturePage } from './culture.page';

describe('CulturePage', () => {
  let component: CulturePage;
  let fixture: ComponentFixture<CulturePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(CulturePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
