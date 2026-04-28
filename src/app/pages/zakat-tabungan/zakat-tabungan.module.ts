import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { IonicModule } from '@ionic/angular';

import { ZakatTabunganPageRoutingModule } from './zakat-tabungan-routing.module';

import { ZakatTabunganPage } from './zakat-tabungan.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    IonicModule,
    ZakatTabunganPageRoutingModule
  ],
  declarations: [ ZakatTabunganPage ]
})
export class ZakatTabunganPageModule { }
