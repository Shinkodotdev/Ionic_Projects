import { Component, OnInit } from '@angular/core'
import { AlertController } from '@ionic/angular';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
})
export class AccountPage implements OnInit {
  formData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };
  signUpSuccess = false; // Variable to track successful signup
  signupForm: any;
  constructor(private alertController: AlertController) { }

  ngOnInit() {
  }
  async presentSuccessAlert() {
    const alert = await this.alertController.create({
      header: 'Success!',
      message: 'Signup successful! Passwords matched.',
      buttons: ['OK']
    }); 

    await alert.present();
  }
  async signup() {
    if (this.formData.password === this.formData.confirmPassword) {
      // Passwords match, proceed with signup
      console.log('Signing up...', this.formData);
      // Display success message in a messagebox
      await this.presentSuccessAlert();
    } else {
      // Passwords do not match, display an error message or handle as needed
      console.log('Passwords do not match!');
      // You can display an error message or take appropriate action here
    }
  }
}
