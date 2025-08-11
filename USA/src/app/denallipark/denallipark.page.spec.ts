import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DenalliparkPage } from './denallipark.page';

describe('DenalliparkPage', () => {
  let component: DenalliparkPage;
  let fixture: ComponentFixture<DenalliparkPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(DenalliparkPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
