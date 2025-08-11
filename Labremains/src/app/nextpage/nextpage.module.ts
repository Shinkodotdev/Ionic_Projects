import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NextpagePageRoutingModule } from './nextpage-routing.module';

import { NextpagePage } from './nextpage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NextpagePageRoutingModule
  ],
  declarations: [NextpagePage]
})
export class NextpagePageModule {}
