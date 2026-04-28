import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IonicModule } from '@ionic/angular';

import { AboutAppPageRoutingModule } from './about-app-routing.module';

import { AboutAppPage } from './about-app.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    AboutAppPageRoutingModule
  ],
  declarations: [AboutAppPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AboutAppPageModule { }
