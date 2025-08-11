import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-book',
  templateUrl: './book.page.html',
  styleUrls: ['./book.page.scss'],
})
export class BookPage implements OnInit {
  selectedPlace: string = ''; // Initialize selected place
  selectedDate: string = ''; // Initialize selected date


  constructor(private formBuilder: FormBuilder) { }
  bookNow() {
    if (this.selectedPlace && this.selectedDate) {
      // Proceed with booking
      console.log('Booking confirmed for', this.selectedPlace, 'on', this.selectedDate);
    } else {
      // Display an error or handle as needed
      console.log('Please select both place and date.');
    }
  }
  ngOnInit() {
  }

}
