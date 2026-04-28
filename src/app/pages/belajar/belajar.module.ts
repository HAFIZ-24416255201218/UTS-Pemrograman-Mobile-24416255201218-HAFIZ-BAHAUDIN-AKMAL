import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BelajarPageRoutingModule } from './belajar-routing.module';

import { BelajarPage } from './belajar.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BelajarPageRoutingModule
  ],
  declarations: [BelajarPage]
})
export class BelajarPageModule { }
