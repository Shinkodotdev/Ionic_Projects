import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KilaueaPage } from './kilauea.page';

describe('KilaueaPage', () => {
  let component: KilaueaPage;
  let fixture: ComponentFixture<KilaueaPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(KilaueaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
