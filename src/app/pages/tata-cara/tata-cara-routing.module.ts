import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TataCaraPage } from './tata-cara.page';

const routes: Routes = [
  {
    path: '',
    component: TataCaraPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TataCaraPageRoutingModule { }
