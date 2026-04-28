import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BelajarJenisPageRoutingModule } from './belajar-jenis-routing.module';

import { BelajarJenisPage } from './belajar-jenis.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BelajarJenisPageRoutingModule
  ],
  declarations: [ BelajarJenisPage ]
})
export class BelajarJenisPageModule { }
