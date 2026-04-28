import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZakatPerdaganganPage } from './zakat-perdagangan.page';

const routes: Routes = [{ path: '', component: ZakatPerdaganganPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatPerdaganganPageRoutingModule { }
