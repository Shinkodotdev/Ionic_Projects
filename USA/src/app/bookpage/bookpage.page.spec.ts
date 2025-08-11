import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookpagePage } from './bookpage.page';

describe('BookpagePage', () => {
  let component: BookpagePage;
  let fixture: ComponentFixture<BookpagePage>;

  beforeEach(async(() => {
    fixture = TestBed.createComponent(BookpagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
