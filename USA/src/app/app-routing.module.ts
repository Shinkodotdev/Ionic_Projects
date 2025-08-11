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
    path: 'mainpage',
    loadChildren: () => import('./mainpage/mainpage.module').then( m => m.MainpagePageModule)
  },
  {
    path: 'missionpage',
    loadChildren: () => import('./missionpage/missionpage.module').then( m => m.MissionpagePageModule)
  },
  {
    path: 'vissionpage',
    loadChildren: () => import('./vissionpage/vissionpage.module').then( m => m.VissionpagePageModule)
  },
  {
    path: 'tourpage',
    loadChildren: () => import('./tourpage/tourpage.module').then( m => m.TourpagePageModule)
  },
  {
    path: 'bookpage',
    loadChildren: () => import('./bookpage/bookpage.module').then( m => m.BookpagePageModule)
  },
  {
    path: 'aboutpage',
    loadChildren: () => import('./aboutpage/aboutpage.module').then( m => m.AboutpagePageModule)
  },
  {
    path: 'briefhistory',
    loadChildren: () => import('./briefhistory/briefhistory.module').then( m => m.BriefhistoryPageModule)
  },
  {
    path: 'lasvegas',
    loadChildren: () => import('./lasvegas/lasvegas.module').then( m => m.LasvegasPageModule)
  },
  {
    path: 'denallipark',
    loadChildren: () => import('./denallipark/denallipark.module').then( m => m.DenalliparkPageModule)
  },
  {
    path: 'whitehouse',
    loadChildren: () => import('./whitehouse/whitehouse.module').then( m => m.WhitehousePageModule)
  },
  {
    path: 'kilauea',
    loadChildren: () => import('./kilauea/kilauea.module').then( m => m.KilaueaPageModule)
  },
  {
    path: 'goldengate',
    loadChildren: () => import('./goldengate/goldengate.module').then( m => m.GoldengatePageModule)
  },
  {
    path: 'floridakeys',
    loadChildren: () => import('./floridakeys/floridakeys.module').then( m => m.FloridakeysPageModule)
  },
  {
    path: 'yellowstone',
    loadChildren: () => import('./yellowstone/yellowstone.module').then( m => m.YellowstonePageModule)
  },
  {
    path: 'niagarafalls',
    loadChildren: () => import('./niagarafalls/niagarafalls.module').then( m => m.NiagarafallsPageModule)
  },
  {
    path: 'grandcanyon',
    loadChildren: () => import('./grandcanyon/grandcanyon.module').then( m => m.GrandcanyonPageModule)
  },
  {
    path: 'timesquare',
    loadChildren: () => import('./timesquare/timesquare.module').then( m => m.TimesquarePageModule)
  },
  {
    path: 'culture',
    loadChildren: () => import('./culture/culture.module').then( m => m.CulturePageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
