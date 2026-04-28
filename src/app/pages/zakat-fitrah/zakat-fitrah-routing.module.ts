import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ZakatFitrahPage } from './zakat-fitrah.page';

const routes: Routes = [
  {
    path: '',
    component: ZakatFitrahPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatFitrahPageRoutingModule { }
