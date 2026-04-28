import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { BelajarPage } from './belajar.page';

const routes: Routes = [
  {
    path: '',
    component: BelajarPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BelajarPageRoutingModule { }
