import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { KilaueaPageRoutingModule } from './kilauea-routing.module';

import { KilaueaPage } from './kilauea.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    KilaueaPageRoutingModule
  ],
  declarations: [KilaueaPage]
})
export class KilaueaPageModule {}
