import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { BelajarHikmahPageRoutingModule } from './belajar-hikmah-routing.module';
import { BelajarHikmahPage } from './belajar-hikmah.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, BelajarHikmahPageRoutingModule],
  declarations: [BelajarHikmahPage]
})
export class BelajarHikmahPageModule { }
