import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { BelajarMustahikPageRoutingModule } from './belajar-mustahik-routing.module';
import { BelajarMustahikPage } from './belajar-mustahik.page';

@NgModule({
  imports: [CommonModule, FormsModule, IonicModule, BelajarMustahikPageRoutingModule],
  declarations: [BelajarMustahikPage]
})
export class BelajarMustahikPageModule { }
