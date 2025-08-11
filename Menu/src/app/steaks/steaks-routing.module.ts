import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SteaksPage } from './steaks.page';

const routes: Routes = [
  {
    path: '',
    component: SteaksPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SteaksPageRoutingModule {}
