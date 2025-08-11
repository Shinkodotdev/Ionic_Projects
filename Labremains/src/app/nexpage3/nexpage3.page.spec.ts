import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Nexpage3Page } from './nexpage3.page';

describe('Nexpage3Page', () => {
  let component: Nexpage3Page;
  let fixture: ComponentFixture<Nexpage3Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Nexpage3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
