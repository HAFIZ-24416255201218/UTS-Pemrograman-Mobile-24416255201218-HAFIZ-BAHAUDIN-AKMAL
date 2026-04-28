import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DalilPage } from './dalil.page';

const routes: Routes = [
  {
    path: '',
    component: DalilPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DalilPageRoutingModule { }
