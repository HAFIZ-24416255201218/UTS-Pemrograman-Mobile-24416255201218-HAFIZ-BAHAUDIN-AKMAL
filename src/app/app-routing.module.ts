import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'kalkulator',
    loadChildren: () => import('./pages/kalkulator/kalkulator.module').then( m => m.KalkulatorPageModule)
  },
  {
    path: 'zakat-fitrah',
    loadChildren: () => import('./pages/zakat-fitrah/zakat-fitrah.module').then( m => m.ZakatFitrahPageModule)
  },
  {
    path: 'zakat-tabungan',
    loadChildren: () => import('./pages/zakat-tabungan/zakat-tabungan.module').then( m => m.ZakatTabunganPageModule)
  },
  {
    path: 'zakat-emas-perak',
    loadChildren: () => import('./pages/zakat-emas-perak/zakat-emas-perak.module').then( m => m.ZakatEmasPeakPageModule)
  },
  {
    path: 'zakat-emas',
    loadChildren: () => import('./pages/zakat-emas/zakat-emas.module').then( m => m.ZakatEmasPageModule)
  },
  {
    path: 'zakat-perak',
    loadChildren: () => import('./pages/zakat-perak/zakat-perak.module').then( m => m.ZakatPerakPageModule)
  },
  {
    path: 'zakat-ternak',
    loadChildren: () => import('./pages/zakat-ternak/zakat-ternak.module').then( m => m.ZakatTernakPageModule)
  },
  {
    path: 'zakat-perdagangan',
    loadChildren: () => import('./pages/zakat-perdagangan/zakat-perdagangan.module').then( m => m.ZakatPerdaganganPageModule)
  },
  {
    path: 'zakat-pertanian',
    loadChildren: () => import('./pages/zakat-pertanian/zakat-pertanian.module').then( m => m.ZakatPertanianPageModule)
  },
  {
    path: 'zakat-profesi',
    loadChildren: () => import('./pages/zakat-profesi/zakat-profesi.module').then( m => m.ZakatProfesiPageModule)
  },
  {
    path: 'zakat-investasi',
    loadChildren: () => import('./pages/zakat-investasi/zakat-investasi.module').then( m => m.ZakatInvestasiPageModule)
  },
  {
    path: 'zakat-rikaz',
    loadChildren: () => import('./pages/zakat-rikaz/zakat-rikaz.module').then( m => m.ZakatRikazPageModule)
  },
  {
    path: 'belajar',
    loadChildren: () => import('./pages/belajar/belajar.module').then( m => m.BelajarPageModule)
  },
  {
    path: 'belajar-pengertian',
    loadChildren: () => import('./pages/belajar-pengertian/belajar-pengertian.module').then( m => m.BelajarPengertianPageModule)
  },
  {
    path: 'belajar-jenis',
    loadChildren: () => import('./pages/belajar-jenis/belajar-jenis.module').then( m => m.BelajarJenisPageModule)
  },
  {
    path: 'belajar-syarat',
    loadChildren: () => import('./pages/belajar-syarat/belajar-syarat.module').then( m => m.BelajarSyaratPageModule)
  },
  {
    path: 'belajar-nisab',
    loadChildren: () => import('./pages/belajar-nisab/belajar-nisab.module').then( m => m.BelajarNisabPageModule)
  },
  {
    path: 'belajar-mustahik',
    loadChildren: () => import('./pages/belajar-mustahik/belajar-mustahik.module').then( m => m.BelajarMustahikPageModule)
  },
  {
    path: 'belajar-hikmah',
    loadChildren: () => import('./pages/belajar-hikmah/belajar-hikmah.module').then( m => m.BelajarHikmahPageModule)
  },
  {
    path: 'tata-cara',
    loadChildren: () => import('./pages/tata-cara/tata-cara.module').then( m => m.TataCaraPageModule)
  },
  {
    path: 'dalil',
    loadChildren: () => import('./pages/dalil/dalil.module').then( m => m.DalilPageModule)
  },
  {
    path: 'laporan',
    loadChildren: () => import('./pages/laporan/laporan.module').then( m => m.LaporanPageModule)
  },
  {
    path: 'settings',
    loadChildren: () => import('./pages/settings/settings.module').then( m => m.SettingsPageModule)
  },
  {
    path: 'about-app',
    loadChildren: () => import('./pages/about-app/about-app.module').then( m => m.AboutAppPageModule)
  },
  {
    path: 'privacy-policy',
    loadChildren: () => import('./pages/privacy-policy/privacy-policy.module').then( m => m.PrivacyPolicyPageModule)
  },
  {
    path: 'help-center',
    loadChildren: () => import('./pages/help-center/help-center.module').then( m => m.HelpCenterPageModule)
  },
  {
    path: 'profile-detail',
    loadChildren: () => import('./pages/profile-detail/profile-detail.module').then( m => m.ProfileDetailPageModule)
  },
  {
    path: 'profile-edit',
    loadChildren: () => import('./pages/profile-edit/profile-edit.module').then( m => m.ProfileEditPageModule)
  },
  {
    path: 'intro',
    loadChildren: () => import('./pages/intro/intro.module').then( m => m.IntroPageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
