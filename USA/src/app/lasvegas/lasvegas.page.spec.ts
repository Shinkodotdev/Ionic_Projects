import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LasvegasPage } from './lasvegas.page';

describe('LasvegasPage', () => {
  let component: LasvegasPage;
  let fixture: ComponentFixture<LasvegasPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(LasvegasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
