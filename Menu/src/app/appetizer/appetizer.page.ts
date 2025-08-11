import { Component } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-appetizer',
  templateUrl: './appetizer.page.html',
  styleUrls: ['./appetizer.page.scss'],
})
export class AppetizerPage {
  isFavorite: boolean = false;
  isFavorite1: boolean = false;
  isFavorite2: boolean = false;
  isFavorite3: boolean = false;
  isFavorite4: boolean = false;
  isFavorite5: boolean = false;
  isFavorite6: boolean = false;
  isFavorite7: boolean = false;
  isFavorite8: boolean = false;
  isFavorite9: boolean = false;
  isFavorite10: boolean = false;
  cartItems: string[] = [];
  constructor(
    private toastController: ToastController,
    private navCtrl: NavController
  ) { }

  seeMore1() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/home');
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

  async toggleFavorite1() {
    this.isFavorite1 = !this.isFavorite1;
    const message = this.isFavorite1 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }

  async toggleFavorite2() {
    this.isFavorite2 = !this.isFavorite2;
    const message = this.isFavorite2 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }

  async toggleFavorite3() {
    this.isFavorite3 = !this.isFavorite3;
    const message = this.isFavorite3 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }

  async toggleFavorite4() {
    this.isFavorite4 = !this.isFavorite4;
    const message = this.isFavorite4 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }

  async toggleFavorite5() {
    this.isFavorite5 = !this.isFavorite5;
    const message = this.isFavorite5 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite6() {
    this.isFavorite6 = !this.isFavorite6;
    const message = this.isFavorite6 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite7() {
    this.isFavorite7 = !this.isFavorite7;
    const message = this.isFavorite7 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite8() {
    this.isFavorite8 = !this.isFavorite8;
    const message = this.isFavorite8 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite9() {
    this.isFavorite9 = !this.isFavorite9;
    const message = this.isFavorite9 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite10() {
    this.isFavorite10 = !this.isFavorite10;
    const message = this.isFavorite10 ? 'Added to Favorites' : 'Removed from Favorites';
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
