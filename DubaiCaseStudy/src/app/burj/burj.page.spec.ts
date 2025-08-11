import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BurjPage } from './burj.page';

describe('BurjPage', () => {
  let component: BurjPage;
  let fixture: ComponentFixture<BurjPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(BurjPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
