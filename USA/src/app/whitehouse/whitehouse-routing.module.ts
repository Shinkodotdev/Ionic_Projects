import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WhitehousePage } from './whitehouse.page';

const routes: Routes = [
  {
    path: '',
    component: WhitehousePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WhitehousePageRoutingModule {}
