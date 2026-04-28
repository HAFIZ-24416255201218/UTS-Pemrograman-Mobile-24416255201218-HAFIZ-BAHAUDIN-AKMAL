import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZakatTernakPage } from './zakat-ternak.page';

const routes: Routes = [{ path: '', component: ZakatTernakPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatTernakPageRoutingModule { }
