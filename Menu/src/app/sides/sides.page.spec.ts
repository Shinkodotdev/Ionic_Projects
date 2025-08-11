import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidesPage } from './sides.page';

describe('SidesPage', () => {
  let component: SidesPage;
  let fixture: ComponentFixture<SidesPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SidesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
