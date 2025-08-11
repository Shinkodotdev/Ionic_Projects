import { ComponentFixture, TestBed } from '@angular/core/testing';
import { YellowstonePage } from './yellowstone.page';

describe('YellowstonePage', () => {
  let component: YellowstonePage;
  let fixture: ComponentFixture<YellowstonePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(YellowstonePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
