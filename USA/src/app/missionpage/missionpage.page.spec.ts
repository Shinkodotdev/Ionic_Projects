import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MissionpagePage } from './missionpage.page';

describe('MissionpagePage', () => {
  let component: MissionpagePage;
  let fixture: ComponentFixture<MissionpagePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(MissionpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
