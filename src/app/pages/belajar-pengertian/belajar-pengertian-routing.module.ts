import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BelajarPengertianPage } from './belajar-pengertian.page';

const routes: Routes = [
  {
    path: '',
    component: BelajarPengertianPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BelajarPengertianPageRoutingModule { }
