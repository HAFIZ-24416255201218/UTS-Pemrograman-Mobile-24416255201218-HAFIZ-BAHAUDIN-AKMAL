import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZakatProfesiPage } from './zakat-profesi.page';

const routes: Routes = [{ path: '', component: ZakatProfesiPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatProfesiPageRoutingModule { }
