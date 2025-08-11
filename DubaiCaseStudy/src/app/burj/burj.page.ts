import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; 
@Component({
  selector: 'app-burj',
  templateUrl: './burj.page.html',
  styleUrls: ['./burj.page.scss'],
})
export class BurjPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  handleCardClick(){
    this.router.navigate(['/page2']);
  }
}
