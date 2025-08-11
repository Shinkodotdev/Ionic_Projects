import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { Nexpage3Page } from './nexpage3.page';

const routes: Routes = [
  {
    path: '',
    component: Nexpage3Page
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class Nexpage3PageRoutingModule {}
