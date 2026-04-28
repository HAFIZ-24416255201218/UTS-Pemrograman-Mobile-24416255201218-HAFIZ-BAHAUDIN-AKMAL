import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ZakatTernakPageRoutingModule } from './zakat-ternak-routing.module';
import { ZakatTernakPage } from './zakat-ternak.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, ZakatTernakPageRoutingModule],
  declarations: [ZakatTernakPage]
})
export class ZakatTernakPageModule { }
