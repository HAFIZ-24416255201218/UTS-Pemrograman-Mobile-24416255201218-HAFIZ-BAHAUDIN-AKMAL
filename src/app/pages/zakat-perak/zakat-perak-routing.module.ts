import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZakatPerakPage } from './zakat-perak.page';

const routes: Routes = [{ path: '', component: ZakatPerakPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ZakatPerakPageRoutingModule { }
