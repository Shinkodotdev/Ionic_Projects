import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MissionpagePageRoutingModule } from './missionpage-routing.module';

import { MissionpagePage } from './missionpage.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MissionpagePageRoutingModule
  ],
  declarations: [MissionpagePage]
})
export class MissionpagePageModule {}
