import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VissionpagePage } from './vissionpage.page';

describe('VissionpagePage', () => {
  let component: VissionpagePage;
  let fixture: ComponentFixture<VissionpagePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(VissionpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
