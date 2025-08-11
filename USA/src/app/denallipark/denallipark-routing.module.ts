import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DenalliparkPage } from './denallipark.page';

const routes: Routes = [
  {
    path: '',
    component: DenalliparkPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DenalliparkPageRoutingModule {}
