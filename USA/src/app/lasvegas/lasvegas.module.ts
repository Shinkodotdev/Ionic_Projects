import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LasvegasPageRoutingModule } from './lasvegas-routing.module';

import { LasvegasPage } from './lasvegas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LasvegasPageRoutingModule
  ],
  declarations: [LasvegasPage]
})
export class LasvegasPageModule {}
