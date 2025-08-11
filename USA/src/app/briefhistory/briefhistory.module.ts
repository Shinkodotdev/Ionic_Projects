import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BriefhistoryPageRoutingModule } from './briefhistory-routing.module';

import { BriefhistoryPage } from './briefhistory.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BriefhistoryPageRoutingModule
  ],
  declarations: [BriefhistoryPage]
})
export class BriefhistoryPageModule {}
