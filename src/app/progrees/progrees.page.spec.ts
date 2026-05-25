import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  happyOutline, 
  pencilOutline, 
  barChartOutline, 
  statsChartOutline, 
  trophyOutline, 
  checkmarkCircleOutline,
  flameOutline,
  timeOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-progrees',
  templateUrl: './progrees.page.html',
  styleUrls: ['./progrees.page.scss'],
  standalone: false 
})
export class ProgreesPage implements OnInit {

  // Data palsu untuk ditampilkan di halaman progress (opsional)
  userStats = {
    wordsLearned: 42,
    quizzesPassed: 12,
    studyHours: 8.5,
    streak: 5
  };

  constructor(private navCtrl: NavController) {
    // 1. Daftarkan SEMUA ikon yang akan dipakai di HTML
    addIcons({ 
      happyOutline, 
      pencilOutline, 
      barChartOutline, 
      statsChartOutline, 
      trophyOutline, 
      checkmarkCircleOutline,
      flameOutline,
      timeOutline 
    });
  }

  ngOnInit() {
    // Fungsi ini berjalan saat halaman pertama kali dibuka
    console.log('Progress Page Loaded');
  }

  // 2. Fungsi Navigasi Utama (Untuk Bas/Tab Bar)
  goTo(page: string) {
    // Menggunakan navigateRoot agar tidak terjadi tumpukan halaman yang berat
    this.navCtrl.navigateRoot('/' + page);
  }

  // 3. Fungsi Tambahan jika ingin kembali ke halaman sebelumnya
  goBack() {
    this.navCtrl.back();
  }
}