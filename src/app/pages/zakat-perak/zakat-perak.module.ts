import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { IonicModule } from '@ionic/angular';
import { ZakatPerakPageRoutingModule } from './zakat-perak-routing.module';
import { ZakatPerakPage } from './zakat-perak.page';

@NgModule({
  imports: [CommonModule, FormsModule, HttpClientModule, IonicModule, ZakatPerakPageRoutingModule],
  declarations: [ZakatPerakPage]
})
export class ZakatPerakPageModule { }
