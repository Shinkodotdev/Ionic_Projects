import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GoldengatePage } from './goldengate.page';

describe('GoldengatePage', () => {
  let component: GoldengatePage;
  let fixture: ComponentFixture<GoldengatePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GoldengatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
