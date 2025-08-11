import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { KilaueaPage } from './kilauea.page';

const routes: Routes = [
  {
    path: '',
    component: KilaueaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KilaueaPageRoutingModule {}
