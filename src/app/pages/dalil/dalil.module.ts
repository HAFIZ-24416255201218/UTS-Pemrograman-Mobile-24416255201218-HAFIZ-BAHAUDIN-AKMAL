import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DalilPageRoutingModule } from './dalil-routing.module';

import { DalilPage } from './dalil.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DalilPageRoutingModule
  ],
  declarations: [DalilPage]
})
export class DalilPageModule { }
