import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { BelajarNisabPageRoutingModule } from './belajar-nisab-routing.module';
import { BelajarNisabPage } from './belajar-nisab.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, BelajarNisabPageRoutingModule],
  declarations: [BelajarNisabPage]
})
export class BelajarNisabPageModule { }
