import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-salads',
  templateUrl: './salads.page.html',
  styleUrls: ['./salads.page.scss'],
})
export class SaladsPage implements OnInit {
  isFavorite11: boolean = false;
  isFavorite12: boolean = false;
  isFavorite13: boolean = false;
  isFavorite14: boolean = false;
  isFavorite15: boolean = false;
  cartItems: string[] = [];
  constructor(
    private toastController: ToastController,
    private navCtrl: NavController
  ) { }

  seeMore3() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/home');
  }

  ngOnInit() {
    // You can perform any initialization logic here if needed.
  }

  async toggleFavorite11() {
    this.isFavorite11 = !this.isFavorite11;
    const message = this.isFavorite11 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite12() {
    this.isFavorite12 = !this.isFavorite12;
    const message = this.isFavorite12 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite13() {
    this.isFavorite13 = !this.isFavorite13;
    const message = this.isFavorite13 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite14() {
    this.isFavorite14 = !this.isFavorite14;
    const message = this.isFavorite14 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite15() {
    this.isFavorite15 = !this.isFavorite15;
    const message = this.isFavorite15 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async addToCart(itemName: string) {
    if (this.cartItems.includes(itemName)) {
      this.cartItems = this.cartItems.filter((item) => item !== itemName);
    } else {
      this.cartItems.push(itemName);
    }

    const message = this.cartItems.includes(itemName) ? 'Item added to cart' : 'Removed from cart';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
}
