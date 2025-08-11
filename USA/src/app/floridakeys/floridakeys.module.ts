import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FloridakeysPageRoutingModule } from './floridakeys-routing.module';

import { FloridakeysPage } from './floridakeys.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FloridakeysPageRoutingModule
  ],
  declarations: [FloridakeysPage]
})
export class FloridakeysPageModule {}
