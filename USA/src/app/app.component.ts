import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor(private navCtrl: NavController) {}

  mainhome() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/mainpage'); // Replace '/next-page' with the actual path of your next page
  }

  Mission() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/missionpage'); // Replace '/next-page' with the actual path of your next page
  }

  About() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/aboutpage'); // Replace '/next-page' with the actual path of your next page
  }

  Vission() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/vissionpage'); // Replace '/next-page' with the actual path of your next page
  }
  Exit() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/home'); // Replace '/next-page' with the actual path of your next page
  }
  Bookflight() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/bookpage'); // Replace '/next-page' with the actual path of your next page
  }
  Tour() {
    // Navigate to the next page using NavController
    this.navCtrl.navigateForward('/tourpage'); // Replace '/next-page' with the actual path of your next page
  }
}
