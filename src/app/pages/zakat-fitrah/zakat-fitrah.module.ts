import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ZakatFitrahPageRoutingModule } from './zakat-fitrah-routing.module';

import { ZakatFitrahPage } from './zakat-fitrah.page';
import { BerasPriceModalComponent } from './beras-price-modal.component';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ZakatFitrahPageRoutingModule
  ],
  declarations: [ZakatFitrahPage, BerasPriceModalComponent]
})
export class ZakatFitrahPageModule { }
