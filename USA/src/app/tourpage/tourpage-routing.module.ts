import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TourpagePage } from './tourpage.page';

const routes: Routes = [
  {
    path: '',
    component: TourpagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TourpagePageRoutingModule {}
