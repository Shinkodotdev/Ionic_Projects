import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WhitehousePage } from './whitehouse.page';

describe('WhitehousePage', () => {
  let component: WhitehousePage;
  let fixture: ComponentFixture<WhitehousePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(WhitehousePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
