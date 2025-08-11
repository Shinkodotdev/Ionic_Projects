import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VissionpagePageRoutingModule } from './vissionpage-routing.module';

import { VissionpagePage } from './vissionpage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VissionpagePageRoutingModule
  ],
  declarations: [VissionpagePage]
})
export class VissionpagePageModule {}
