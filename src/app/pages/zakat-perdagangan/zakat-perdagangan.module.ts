import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ZakatPerdaganganPageRoutingModule } from './zakat-perdagangan-routing.module';
import { ZakatPerdaganganPage } from './zakat-perdagangan.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ZakatPerdaganganPageRoutingModule],
  declarations: [ZakatPerdaganganPage]
})
export class ZakatPerdaganganPageModule { }
