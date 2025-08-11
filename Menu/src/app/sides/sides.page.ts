import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-sides',
  templateUrl: './sides.page.html',
  styleUrls: ['./sides.page.scss'],
})
export class SidesPage implements OnInit {

  isFavorite28: boolean = false;
  isFavorite29: boolean = false;
  isFavorite30: boolean = false;
  isFavorite31: boolean = false;
  cartItems: string[] = [];
  constructor(
    private toastController: ToastController,
    private navCtrl: NavController
  ) { }
  seeMore6() {
    // Provide the route or URL path you want to navigate to
    this.navCtrl.navigateForward('/home');
  }
  ngOnInit() {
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
  async toggleFavorite29() {
    this.isFavorite29 = !this.isFavorite29;
    const message = this.isFavorite29 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite30() {
    this.isFavorite30 = !this.isFavorite30;
    const message = this.isFavorite30 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite31() {
    this.isFavorite31 = !this.isFavorite31;
    const message = this.isFavorite31 ? 'Added to Favorites' : 'Removed from Favorites';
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
