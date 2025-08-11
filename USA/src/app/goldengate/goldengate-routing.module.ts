import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GoldengatePage } from './goldengate.page';

const routes: Routes = [
  {
    path: '',
    component: GoldengatePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GoldengatePageRoutingModule {}
