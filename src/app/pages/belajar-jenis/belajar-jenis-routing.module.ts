import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BelajarJenisPage } from './belajar-jenis.page';

const routes: Routes = [
  {
    path: '',
    component: BelajarJenisPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BelajarJenisPageRoutingModule { }
