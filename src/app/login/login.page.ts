import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
  // Baris 'imports' SUDAH DIHAPUS dari sini agar tidak error NG2010/NG6008
})
export class LoginPage {
  username: string = '';

  constructor(private navCtrl: NavController) {}

  onContinue() {
    // Navigasi ke halaman home
    this.navCtrl.navigateForward('/home');
  }
}