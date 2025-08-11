import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; 
@Component({
  selector: 'app-gold',
  templateUrl: './gold.page.html',
  styleUrls: ['./gold.page.scss'],
})
export class GoldPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  handleCardClick(){
    this.router.navigate(['/page2']);
  }
}
