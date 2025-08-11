import { Component } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage {
  isFavorite: boolean = false;
  isFavorite11: boolean = false;
  isFavorite16: boolean = false;
  isFavorite19: boolean = false;
  isFavorite24: boolean = false;
  isFavorite25: boolean = false;
  isFavorite28: boolean = false;
  cartItems: string[] = [];
  constructor(
    private toastController: ToastController,
    private navCtrl: NavController
    
  ) {}
  seeMore1() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/appetizer');
  }
  seeMore2() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/salads');
  }
  seeMore3() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/steaks');
  }
  seeMore4() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/classic');
  }
  seeMore5() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/addons');
  }
  seeMore6() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/sides');
  }

  async toggleFavorite() {
    this.isFavorite = !this.isFavorite;
    const message = this.isFavorite ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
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
  async toggleFavorite19() {
    this.isFavorite19 = !this.isFavorite19;
    const message = this.isFavorite19 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite24() {
    this.isFavorite24 = !this.isFavorite24;
    const message = this.isFavorite24 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite25() {
    this.isFavorite25 = !this.isFavorite25;
    const message = this.isFavorite25 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite28() {
    this.isFavorite28 = !this.isFavorite28;
    const message = this.isFavorite28 ? 'Added to Favorites' : 'Removed from Favorites';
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
