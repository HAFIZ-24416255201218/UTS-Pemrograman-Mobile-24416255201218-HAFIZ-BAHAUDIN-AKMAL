import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { IonicModule } from '@ionic/angular';

import { ZakatEmasPageRoutingModule } from './zakat-emas-routing.module';

import { ZakatEmasPage } from './zakat-emas.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    IonicModule,
    ZakatEmasPageRoutingModule
  ],
  declarations: [ZakatEmasPage]
})
export class ZakatEmasPageModule { }
