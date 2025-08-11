import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AppetizerPage } from './appetizer.page';

const routes: Routes = [
  {
    path: '',
    component: AppetizerPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AppetizerPageRoutingModule {}
