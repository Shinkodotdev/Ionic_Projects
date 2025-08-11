import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'nextpage',
    loadChildren: () => import('./nextpage/nextpage.module').then( m => m.NextpagePageModule)
  },
  {
    path: 'nextpage2',
    loadChildren: () => import('./nextpage2/nextpage2.module').then( m => m.Nextpage2PageModule)
  },
  {
    path: 'nexpage3',
    loadChildren: () => import('./nexpage3/nexpage3.module').then( m => m.Nexpage3PageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
