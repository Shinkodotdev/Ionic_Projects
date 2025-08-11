import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SteaksPageRoutingModule } from './steaks-routing.module';

import { SteaksPage } from './steaks.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SteaksPageRoutingModule
  ],
  declarations: [SteaksPage]
})
export class SteaksPageModule {}
