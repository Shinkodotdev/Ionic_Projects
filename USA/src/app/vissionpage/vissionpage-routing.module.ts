import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VissionpagePage } from './vissionpage.page';

const routes: Routes = [
  {
    path: '',
    component: VissionpagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VissionpagePageRoutingModule {}
