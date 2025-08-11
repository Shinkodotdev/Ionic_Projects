import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DubaimallPage } from './dubaimall.page';

const routes: Routes = [
  {
    path: '',
    component: DubaimallPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DubaimallPageRoutingModule {}
