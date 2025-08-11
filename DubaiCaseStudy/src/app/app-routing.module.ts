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
    path: 'page2',
    loadChildren: () => import('./page2/page2.module').then( m => m.Page2PageModule)
  },
  {
    path: 'account',
    loadChildren: () => import('./account/account.module').then( m => m.AccountPageModule)
  },
  {
    path: 'airplane',
    loadChildren: () => import('./airplane/airplane.module').then( m => m.AirplanePageModule)
  },
  {
    path: 'book',
    loadChildren: () => import('./book/book.module').then( m => m.BookPageModule)
  },
  {
    path: 'burj',
    loadChildren: () => import('./burj/burj.module').then( m => m.BurjPageModule)
  },
  {
    path: 'gold',
    loadChildren: () => import('./gold/gold.module').then( m => m.GoldPageModule)
  },
  {
    path: 'dubaimall',
    loadChildren: () => import('./dubaimall/dubaimall.module').then( m => m.DubaimallPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
