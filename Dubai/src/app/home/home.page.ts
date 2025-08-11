import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  scrollY: string = '0px';

  constructor() {}

  @HostListener('window:scroll', ['$event'])
  onScroll(event: any) {
    this.scrollY = `-${window.scrollY * 0.5}px`; // Adjust the multiplier for the desired parallax effect
  }
}
