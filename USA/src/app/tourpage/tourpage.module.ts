import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TourpagePageRoutingModule } from './tourpage-routing.module';

import { TourpagePage } from './tourpage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TourpagePageRoutingModule
  ],
  declarations: [TourpagePage]
})
export class TourpagePageModule {}
