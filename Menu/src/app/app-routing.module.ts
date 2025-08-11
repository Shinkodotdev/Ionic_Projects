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
    path: 'appetizer',
    loadChildren: () => import('./appetizer/appetizer.module').then( m => m.AppetizerPageModule)
  },
  {
    path: 'salads',
    loadChildren: () => import('./salads/salads.module').then( m => m.SaladsPageModule)
  },
  {
    path: 'steaks',
    loadChildren: () => import('./steaks/steaks.module').then( m => m.SteaksPageModule)
  },
  {
    path: 'classic',
    loadChildren: () => import('./classic/classic.module').then( m => m.ClassicPageModule)
  },
  {
    path: 'addons',
    loadChildren: () => import('./addons/addons.module').then( m => m.AddonsPageModule)
  },
  {
    path: 'sides',
    loadChildren: () => import('./sides/sides.module').then( m => m.SidesPageModule)
  },
  {
    path: 'cart',
    loadChildren: () => import('./cart/cart.module').then( m => m.CartPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
