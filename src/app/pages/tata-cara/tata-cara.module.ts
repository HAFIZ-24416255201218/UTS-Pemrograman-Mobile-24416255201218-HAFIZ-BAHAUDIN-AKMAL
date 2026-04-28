import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TataCaraPageRoutingModule } from './tata-cara-routing.module';

import { TataCaraPage } from './tata-cara.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TataCaraPageRoutingModule
  ],
  declarations: [TataCaraPage]
})
export class TataCaraPageModule { }
