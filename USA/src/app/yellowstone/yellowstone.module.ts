import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { YellowstonePageRoutingModule } from './yellowstone-routing.module';

import { YellowstonePage } from './yellowstone.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    YellowstonePageRoutingModule
  ],
  declarations: [YellowstonePage]
})
export class YellowstonePageModule {}
