import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ZakatEmasPeakPage } from './zakat-emas-perak.page';

const routes: Routes = [
  {
    path: '',
    component: ZakatEmasPeakPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ZakatEmasPeakRoutingModule { }
