import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BelajarPengertianPageRoutingModule } from './belajar-pengertian-routing.module';

import { BelajarPengertianPage } from './belajar-pengertian.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BelajarPengertianPageRoutingModule
  ],
  declarations: [ BelajarPengertianPage ]
})
export class BelajarPengertianPageModule { }
