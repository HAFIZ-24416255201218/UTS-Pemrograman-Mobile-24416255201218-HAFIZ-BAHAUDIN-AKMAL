import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZakatPertanianPage } from './zakat-pertanian.page';

const routes: Routes = [{ path: '', component: ZakatPertanianPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatPertanianPageRoutingModule { }
