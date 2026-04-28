import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ZakatRikazPageRoutingModule } from './zakat-rikaz-routing.module';
import { ZakatRikazPage } from './zakat-rikaz.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ZakatRikazPageRoutingModule],
  declarations: [ZakatRikazPage]
})
export class ZakatRikazPageModule { }
