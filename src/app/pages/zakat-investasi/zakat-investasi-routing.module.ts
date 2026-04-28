import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZakatInvestasiPage } from './zakat-investasi.page';

const routes: Routes = [{ path: '', component: ZakatInvestasiPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatInvestasiPageRoutingModule { }
