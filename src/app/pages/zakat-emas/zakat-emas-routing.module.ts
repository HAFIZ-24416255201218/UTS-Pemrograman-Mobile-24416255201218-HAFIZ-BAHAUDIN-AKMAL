import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ZakatEmasPage } from './zakat-emas.page';

const routes: Routes = [
  {
    path: '',
    component: ZakatEmasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatEmasPageRoutingModule { }
