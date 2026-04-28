import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZakatRikazPage } from './zakat-rikaz.page';

const routes: Routes = [{ path: '', component: ZakatRikazPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatRikazPageRoutingModule { }
