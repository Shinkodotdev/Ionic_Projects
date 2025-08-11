import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-steaks',
  templateUrl: './steaks.page.html',
  styleUrls: ['./steaks.page.scss'],
})
export class SteaksPage implements OnInit {
  isFavorite16: boolean = false;
  isFavorite17: boolean = false;
  isFavorite18: boolean = false;
  cartItems: string[] = [];
  constructor(
    private toastController: ToastController,
    private navCtrl: NavController) { }
  seeMore3() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/home');
  }
  ngOnInit() {
  }
  async toggleFavorite16() {
    this.isFavorite16 = !this.isFavorite16;
    const message = this.isFavorite16 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite17() {
    this.isFavorite17 = !this.isFavorite17;
    const message = this.isFavorite17 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite18() {
    this.isFavorite18 = !this.isFavorite18;
    const message = this.isFavorite18 ? 'Added to Favorites' : 'Removed from Favorites';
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
