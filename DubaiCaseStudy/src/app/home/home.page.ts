import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent } from '@ionic/angular';
import { interval, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit, OnDestroy {
  private onDestroy$: Subject<void> = new Subject<void>();

  // Initialize backgroundImageSource to the first image source
  backgroundImageSource: string = '../../assets/icon/DUBAI.png';

  ngOnInit() {
    // Other initialization logic...

    // Start the background content change timer
    this.startBackgroundContentTimer();
  }
  ngOnDestroy() {
    // Cleanup to prevent memory leaks
    this.onDestroy$.next();
    this.onDestroy$.complete();
  }
  private startBackgroundContentTimer() {
    interval(5000) // Emits every 3 seconds
      .pipe(takeUntil(this.onDestroy$))
      .subscribe(() => {
        // Change the background content here
        this.changeBackgroundContent();
      });
  }
  private changeBackgroundContent() {
    const newImageSource = this.getNextImageSource();
    this.backgroundImageSource = newImageSource;
  }

  private getNextImageSource(): string {
    // Implement logic to get the next image source
    // For example, use an array of image sources
    const imageSources = [
      '../../assets/icon/DUBAI.png',
      '../../assets/icon/Deira Clocktower.jpg',
      '../../assets/icon/Ain Dubai.jpg',
      '../../assets/icon/City of Gold.jpg',
      '../../assets/icon/View At The Palm.jpg',
      '../../assets/icon/Dubai Marina.jpg'
      // Add more image sources as needed
    ];

    // Rotate through the array or use a random selection
    // For simplicity, let's rotate through the array
    const currentIndex = imageSources.indexOf(this.backgroundImageSource);
    const nextIndex = (currentIndex + 1) % imageSources.length;

    return imageSources[nextIndex];
  }

  showButton: boolean = false;
  showlabel0: boolean = false;
  showlabel1: boolean = false;
  showlabel2: boolean = false;
  showlabel3: boolean = false;

  // Assuming you have this variable to track the mode
  isDarkMode: boolean = false;
  isToggleChecked: boolean = false;

  toggleChanged() {
    console.log('Toggle state:', this.isToggleChecked);
    // Add any additional logic based on the toggle state change
  }

  ionViewDidEnter() {
    setTimeout(() => {
      // After 1 second, show the label1
      this.showlabel1 = true;
    }, 1000);
    setTimeout(() => {
      // After 2 seconds, show the label2
      this.showlabel2 = true;
    }, 2000);
    setTimeout(() => {
      // After 3 seconds, show the label3
      this.showlabel3 = true;
    }, 3000);
    setTimeout(() => {
      // After 4 seconds, show the button
      this.showButton = true;
    }, 4000);
  }

  navigateToNextPage() {
    // Navigate to the next page when the button is clicked
    this.router.navigate(['/page2']); // Replace '/page2' with the actual path of your next page
  }

  @ViewChild(IonContent) content: IonContent | undefined;

  constructor(private router: Router) {}
}
