import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LasvegasPage } from './lasvegas.page';

const routes: Routes = [
  {
    path: '',
    component: LasvegasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LasvegasPageRoutingModule {}
