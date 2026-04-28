import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { BelajarSyaratPageRoutingModule } from './belajar-syarat-routing.module';
import { BelajarSyaratPage } from './belajar-syarat.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, BelajarSyaratPageRoutingModule],
  declarations: [BelajarSyaratPage]
})
export class BelajarSyaratPageModule { }
