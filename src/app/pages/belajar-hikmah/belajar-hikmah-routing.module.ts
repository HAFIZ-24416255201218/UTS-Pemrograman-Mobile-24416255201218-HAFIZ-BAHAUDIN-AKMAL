import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BelajarHikmahPage } from './belajar-hikmah.page';

const routes: Routes = [{ path: '', component: BelajarHikmahPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BelajarHikmahPageRoutingModule { }
