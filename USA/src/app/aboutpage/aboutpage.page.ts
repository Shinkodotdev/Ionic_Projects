import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-aboutpage',
  templateUrl: './aboutpage.page.html',
  styleUrls: ['./aboutpage.page.scss'],
})
export class AboutpagePage implements OnInit {

  constructor(private alertController: AlertController) { }

  ngOnInit() {
  }
  async openContactModal() {
    const alert = await this.alertController.create({
      header: 'Contact Information',
      inputs: [
        {
          type: 'text',
          value: 'contact@voyagevista.com',
          disabled: true,
          label: 'Email'
        },
        {
          type: 'text',
          value: '+1234567890',
          disabled: true,
          label: 'Phone'
        },
        {
          type: 'text',
          value: '123 Main St, City, Country',
          disabled: true,
          label: 'Location'
        }
      ],
      buttons: ['OK']
    });

    await alert.present();
  }
}
