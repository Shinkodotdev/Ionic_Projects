import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AppetizerPageRoutingModule } from './appetizer-routing.module';

import { AppetizerPage } from './appetizer.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AppetizerPageRoutingModule
  ],
  declarations: [AppetizerPage]
})
export class AppetizerPageModule {}
