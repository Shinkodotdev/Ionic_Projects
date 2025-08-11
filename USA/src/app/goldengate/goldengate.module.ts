import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GoldengatePageRoutingModule } from './goldengate-routing.module';

import { GoldengatePage } from './goldengate.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GoldengatePageRoutingModule
  ],
  declarations: [GoldengatePage]
})
export class GoldengatePageModule {}
