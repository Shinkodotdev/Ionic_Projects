import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NiagarafallsPage } from './niagarafalls.page';

describe('NiagarafallsPage', () => {
  let component: NiagarafallsPage;
  let fixture: ComponentFixture<NiagarafallsPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(NiagarafallsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
