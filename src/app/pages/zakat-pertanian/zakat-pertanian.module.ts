import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ZakatPertanianPageRoutingModule } from './zakat-pertanian-routing.module';
import { ZakatPertanianPage } from './zakat-pertanian.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ZakatPertanianPageRoutingModule],
  declarations: [ZakatPertanianPage]
})
export class ZakatPertanianPageModule { }
