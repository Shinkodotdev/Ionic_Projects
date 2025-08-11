import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MissionpagePage } from './missionpage.page';

const routes: Routes = [
  {
    path: '',
    component: MissionpagePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MissionpagePageRoutingModule {}
