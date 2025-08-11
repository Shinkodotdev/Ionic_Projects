import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BurjPage } from './burj.page';

const routes: Routes = [
  {
    path: '',
    component: BurjPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BurjPageRoutingModule {}
