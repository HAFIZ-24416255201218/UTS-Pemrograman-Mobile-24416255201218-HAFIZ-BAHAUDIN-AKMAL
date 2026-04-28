import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

import { IonicModule } from '@ionic/angular';

import { HelpCenterPageRoutingModule } from './help-center-routing.module';

import { HelpCenterPage } from './help-center.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    HelpCenterPageRoutingModule
  ],
  declarations: [HelpCenterPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HelpCenterPageModule { }
