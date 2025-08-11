import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { YellowstonePage } from './yellowstone.page';

const routes: Routes = [
  {
    path: '',
    component: YellowstonePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class YellowstonePageRoutingModule {}
