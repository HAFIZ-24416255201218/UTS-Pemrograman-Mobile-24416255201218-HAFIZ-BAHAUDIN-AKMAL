import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { IonicModule } from '@ionic/angular';

import { ZakatEmasPeakRoutingModule } from './zakat-emas-perak-routing.module';

import { ZakatEmasPeakPage } from './zakat-emas-perak.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    IonicModule,
    ZakatEmasPeakRoutingModule
  ],
  declarations: [ZakatEmasPeakPage]
})
export class ZakatEmasPeakPageModule { }
