import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Nexpage3PageRoutingModule } from './nexpage3-routing.module';

import { Nexpage3Page } from './nexpage3.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Nexpage3PageRoutingModule
  ],
  declarations: [Nexpage3Page]
})
export class Nexpage3PageModule {}
