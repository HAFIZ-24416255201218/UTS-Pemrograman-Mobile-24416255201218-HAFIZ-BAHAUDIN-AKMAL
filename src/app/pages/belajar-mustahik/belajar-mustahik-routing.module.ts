import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BelajarMustahikPage } from './belajar-mustahik.page';

const routes: Routes = [{ path: '', component: BelajarMustahikPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BelajarMustahikPageRoutingModule { }
