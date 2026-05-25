import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { HomePage } from './home.page';
import { HomePageRoutingModule } from './home-routing.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule, // Mengizinkan ion-grid, ion-card, dll
    HomePageRoutingModule
  ],
  declarations: [HomePage] // Mendaftarkan HomePage ke sistem module
})
export class HomePageModule {}