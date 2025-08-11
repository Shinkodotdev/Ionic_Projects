import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NiagarafallsPageRoutingModule } from './niagarafalls-routing.module';

import { NiagarafallsPage } from './niagarafalls.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    NiagarafallsPageRoutingModule
  ],
  declarations: [NiagarafallsPage]
})
export class NiagarafallsPageModule {}
