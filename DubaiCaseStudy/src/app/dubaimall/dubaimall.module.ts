import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DubaimallPageRoutingModule } from './dubaimall-routing.module';

import { DubaimallPage } from './dubaimall.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DubaimallPageRoutingModule
  ],
  declarations: [DubaimallPage]
})
export class DubaimallPageModule {}
