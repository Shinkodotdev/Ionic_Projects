import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FloridakeysPage } from './floridakeys.page';

describe('FloridakeysPage', () => {
  let component: FloridakeysPage;
  let fixture: ComponentFixture<FloridakeysPage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(FloridakeysPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
