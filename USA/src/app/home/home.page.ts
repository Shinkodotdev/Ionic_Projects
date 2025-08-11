import { Component } from '@angular/core';
import { NavController } from '@ionic/angular'; // Import NavController from '@ionic/angular'

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {

  constructor(private navCtrl: NavController) {}

  startClicked() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/mainpage'); // Replace '/next-page' with the actual path of your next page
  }
}
