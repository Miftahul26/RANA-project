import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { ProgreesPageRoutingModule } from './progrees-routing.module';
import { ProgreesPage } from './progrees.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ProgreesPageRoutingModule
  ],
  declarations: [ProgreesPage]
})
export class ProgreesPageModule {}