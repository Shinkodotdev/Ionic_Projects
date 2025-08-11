import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GoldPage } from './gold.page';

describe('GoldPage', () => {
  let component: GoldPage;
  let fixture: ComponentFixture<GoldPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GoldPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
