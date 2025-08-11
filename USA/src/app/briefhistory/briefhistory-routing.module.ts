import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BriefhistoryPage } from './briefhistory.page';

const routes: Routes = [
  {
    path: '',
    component: BriefhistoryPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BriefhistoryPageRoutingModule {}
