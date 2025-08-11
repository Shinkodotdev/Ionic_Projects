import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BurjPageRoutingModule } from './burj-routing.module';

import { BurjPage } from './burj.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BurjPageRoutingModule
  ],
  declarations: [BurjPage]
})
export class BurjPageModule {}
