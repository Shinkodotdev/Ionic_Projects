import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-nexpage3',
  templateUrl: './nexpage3.page.html',
  styleUrls: ['./nexpage3.page.scss'],
})
export class Nexpage3Page implements OnInit {

  showPersonalInfo: boolean = false;
  lastName: string = '';
  firstName: string = '';
  middleName: string = '';
  middleInitial: string = '';
  address: string = '';
  telephoneNumber: string = '';
  age = '';
  civilStatus: string = '';
  emailAddress: string = '';

  async showInfo() {
    // Check if any field is empty
    if (
      !this.lastName ||
      !this.firstName ||
      !this.middleName ||
      !this.middleInitial ||
      !this.address ||
      !this.telephoneNumber ||
      !this.age ||
      !this.civilStatus ||
      !this.emailAddress
    ) {
      // Show an alert if any field is empty
      const alert = await this.alertController.create({
        header: 'Validation Error',
        message: 'Please fill in all fields.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    // If all fields are filled, show personal info
    this.showPersonalInfo = true;
  }

  // ... (other methods)

  clearAll() {
    this.lastName = '';
    this.firstName = '';
    this.middleName = '';
    this.middleInitial = '';
    this.address = '';
    this.telephoneNumber = '';
    this.age = '';
    this.civilStatus = '';
    this.emailAddress = '';

    this.showPersonalInfo = false;
  }
  constructor(private alertController: AlertController) { }

  ngOnInit() {
  }

}
