import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FloridakeysPage } from './floridakeys.page';

const routes: Routes = [
  {
    path: '',
    component: FloridakeysPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FloridakeysPageRoutingModule {}
