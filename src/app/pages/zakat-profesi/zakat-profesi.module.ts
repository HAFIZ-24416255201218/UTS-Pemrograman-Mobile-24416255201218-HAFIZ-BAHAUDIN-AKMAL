import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ZakatProfesiPageRoutingModule } from './zakat-profesi-routing.module';
import { ZakatProfesiPage } from './zakat-profesi.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ZakatProfesiPageRoutingModule],
  declarations: [ZakatProfesiPage]
})
export class ZakatProfesiPageModule { }
