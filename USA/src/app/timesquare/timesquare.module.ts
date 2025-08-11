import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TimesquarePageRoutingModule } from './timesquare-routing.module';

import { TimesquarePage } from './timesquare.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TimesquarePageRoutingModule
  ],
  declarations: [TimesquarePage]
})
export class TimesquarePageModule {}
