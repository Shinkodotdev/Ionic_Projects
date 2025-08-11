import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WhitehousePageRoutingModule } from './whitehouse-routing.module';

import { WhitehousePage } from './whitehouse.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WhitehousePageRoutingModule
  ],
  declarations: [WhitehousePage]
})
export class WhitehousePageModule {}
