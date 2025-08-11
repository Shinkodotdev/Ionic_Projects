import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Nextpage2Page } from './nextpage2.page';

describe('Nextpage2Page', () => {
  let component: Nextpage2Page;
  let fixture: ComponentFixture<Nextpage2Page>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(Nextpage2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
