import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BelajarNisabPage } from './belajar-nisab.page';

const routes: Routes = [{ path: '', component: BelajarNisabPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BelajarNisabPageRoutingModule { }
