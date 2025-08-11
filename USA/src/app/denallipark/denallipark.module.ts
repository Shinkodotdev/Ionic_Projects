import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DenalliparkPageRoutingModule } from './denallipark-routing.module';

import { DenalliparkPage } from './denallipark.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DenalliparkPageRoutingModule
  ],
  declarations: [DenalliparkPage]
})
export class DenalliparkPageModule {}
