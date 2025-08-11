import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GrandcanyonPageRoutingModule } from './grandcanyon-routing.module';

import { GrandcanyonPage } from './grandcanyon.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GrandcanyonPageRoutingModule
  ],
  declarations: [GrandcanyonPage]
})
export class GrandcanyonPageModule {}
