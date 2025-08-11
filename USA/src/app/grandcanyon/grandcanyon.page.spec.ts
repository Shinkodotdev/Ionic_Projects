import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GrandcanyonPage } from './grandcanyon.page';

describe('GrandcanyonPage', () => {
  let component: GrandcanyonPage;
  let fixture: ComponentFixture<GrandcanyonPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(GrandcanyonPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
