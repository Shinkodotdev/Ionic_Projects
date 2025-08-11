import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DubaimallPage } from './dubaimall.page';

describe('DubaimallPage', () => {
  let component: DubaimallPage;
  let fixture: ComponentFixture<DubaimallPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(DubaimallPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
