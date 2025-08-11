import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; 
@Component({
  selector: 'app-dubaimall',
  templateUrl: './dubaimall.page.html',
  styleUrls: ['./dubaimall.page.scss'],
})
export class DubaimallPage implements OnInit {

  constructor(private router: Router) { }

  ngOnInit() {
  }
  handleCardClick(){
    this.router.navigate(['/page2']);
  }
}
