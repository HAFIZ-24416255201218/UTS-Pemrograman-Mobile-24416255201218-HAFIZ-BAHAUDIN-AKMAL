import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ZakatTabunganPage } from './zakat-tabungan.page';

const routes: Routes = [
  {
    path: '',
    component: ZakatTabunganPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ZakatTabunganPageRoutingModule { }
