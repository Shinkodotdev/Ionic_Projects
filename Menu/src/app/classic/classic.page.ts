import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-classic',
  templateUrl: './classic.page.html',
  styleUrls: ['./classic.page.scss'],
})
export class ClassicPage implements OnInit {
  isFavorite20: boolean = false;
  isFavorite21: boolean = false;
  isFavorite22: boolean = false;
  isFavorite23: boolean = false;
  cartItems: string[] = [];
  constructor(
    private toastController: ToastController,
    private navCtrl: NavController
  ) { }
  seeMore4() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/home');
  }
  ngOnInit() {
  }
  async toggleFavorite20() {
    this.isFavorite20 = !this.isFavorite20;
    const message = this.isFavorite20 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite21() {
    this.isFavorite21 = !this.isFavorite21;
    const message = this.isFavorite21 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite22() {
    this.isFavorite22 = !this.isFavorite22;
    const message = this.isFavorite22 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite23() {
    this.isFavorite23 = !this.isFavorite23;
    const message = this.isFavorite23 ? 'Added to Favorites' : 'Removed from Favorites';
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
