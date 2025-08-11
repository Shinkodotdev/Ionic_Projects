import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { Nextpage2PageRoutingModule } from './nextpage2-routing.module';

import { Nextpage2Page } from './nextpage2.page';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    Nextpage2PageRoutingModule
  ],
  declarations: [Nextpage2Page]
})
export class Nextpage2PageModule {}
