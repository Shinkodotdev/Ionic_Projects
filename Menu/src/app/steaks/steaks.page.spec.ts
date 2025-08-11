import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SteaksPage } from './steaks.page';

describe('SteaksPage', () => {
  let component: SteaksPage;
  let fixture: ComponentFixture<SteaksPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(SteaksPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
