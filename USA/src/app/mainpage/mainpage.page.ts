import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // Import Router if you want to navigate to a different page
@Component({
  selector: 'app-mainpage',
  templateUrl: './mainpage.page.html',
  styleUrls: ['./mainpage.page.scss'],
})
export class MainpagePage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  handleCardClick() {
    // Handle the click action here
    // For example, navigate to a different page
    this.router.navigate(['/briefhistory']); // Replace '/destination-details' with your desired route
  }
  cultureClick(){
    this.router.navigate(['/culture']);
  }
}
