import { Component, OnInit } from '@angular/core';
import { ToastController } from '@ionic/angular';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-addons',
  templateUrl: './addons.page.html',
  styleUrls: ['./addons.page.scss'],
})
export class AddonsPage implements OnInit {
  isFavorite24: boolean = false;
  isFavorite25: boolean = false;
  isFavorite26: boolean = false;
  isFavorite27: boolean = false;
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
  async toggleFavorite26() {
    this.isFavorite26 = !this.isFavorite26;
    const message = this.isFavorite26 ? 'Added to Favorites' : 'Removed from Favorites';
    const toast = await this.toastController.create({
      message,
      duration: 1000,
      position: 'bottom',
      color: 'success',
    });
    toast.present();
  }
  async toggleFavorite27() {
    this.isFavorite27 = !this.isFavorite27;
    const message = this.isFavorite27 ? 'Added to Favorites' : 'Removed from Favorites';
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
