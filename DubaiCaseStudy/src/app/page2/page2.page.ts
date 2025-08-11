import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { trigger, state, style, animate, transition } from '@angular/animations'; // Import animations

@Component({
  selector: 'app-page2',
  templateUrl: './page2.page.html',
  styleUrls: ['./page2.page.scss'],
  animations: [
    // Define the animation
    trigger('cardAnimation', [
      state('normal', style({
        transform: 'scale(1)',
      })),
      state('enlarged', style({
        transform: 'scale(1.1)',
      })),
      transition('normal <=> enlarged', animate('300ms ease-in-out')),
    ]),
  ],
})
export class Page2Page implements OnInit {
  imageState = 'normal';
  constructor(private router: Router) { }

  ngOnInit() {
  }
  handleCardClick(){
    this.router.navigate(['/burj']);
  }
  handleCardClick1(){
    this.router.navigate(['/gold']);
  }
  handleCardClick2(){
    this.router.navigate(['/dubaimall']);
  }
  toggleAnimation() {
    this.imageState = this.imageState === 'normal' ? 'enlarged' : 'normal';
  }
}
