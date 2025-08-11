import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BriefhistoryPage } from './briefhistory.page';

describe('BriefhistoryPage', () => {
  let component: BriefhistoryPage;
  let fixture: ComponentFixture<BriefhistoryPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(BriefhistoryPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
