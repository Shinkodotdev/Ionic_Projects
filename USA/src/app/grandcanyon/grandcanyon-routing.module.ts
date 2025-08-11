import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GrandcanyonPage } from './grandcanyon.page';

const routes: Routes = [
  {
    path: '',
    component: GrandcanyonPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GrandcanyonPageRoutingModule {}
