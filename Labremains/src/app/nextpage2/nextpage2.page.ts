import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-nextpage2',
  templateUrl: './nextpage2.page.html',
  styleUrls: ['./nextpage2.page.scss'],
})
export class Nextpage2Page implements OnInit {

  constructor() { }

  ngOnInit() {
  }
   // Setting minimum Decibels to 1
  temperature: number = 10;
  temperature1: number = 25;
  temperature2: number = 10;
  temperature3: number = 25;
  temperature4: number = 50;
}
