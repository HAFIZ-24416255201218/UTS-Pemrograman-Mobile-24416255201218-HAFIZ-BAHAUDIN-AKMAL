import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ZakatInvestasiPageRoutingModule } from './zakat-investasi-routing.module';
import { ZakatInvestasiPage } from './zakat-investasi.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ZakatInvestasiPageRoutingModule],
  declarations: [ZakatInvestasiPage]
})
export class ZakatInvestasiPageModule { }
