import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  arrowBack, 
  micOutline, 
  volumeHighOutline, 
  playCircleOutline,
  stopCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-practice',
  templateUrl: './practice.page.html',
  styleUrls: ['./practice.page.scss'],
  standalone: false
})
export class PracticePage implements OnInit {

  practiceList = [
    {
      word: 'สวัสดี',
      phonetic: 'Sawatdee',
      meaning: 'Halo / Selamat',
      exampleSentence: 'สวัสดีครับ ยินดีที่ได้รู้จัก',
      sentenceMeaning: 'Halo, senang bertemu denganmu.',
      isItemRecording: false
    },
    {
      word: 'ขอบคุณ',
      phonetic: 'Khob Khun',
      meaning: 'Terima Kasih',
      exampleSentence: 'ขอบคุณมากสำหรับความช่วยเหลือ',
      sentenceMeaning: 'Terima kasih banyak atas bantuannya.',
      isItemRecording: false
    },
    {
      word: 'สบายดีไหม',
      phonetic: 'Sabai dee mai?',
      meaning: 'Apa Kabar?',
      exampleSentence: 'สวัสดีครับ สบายดีไหมครับ?',
      sentenceMeaning: 'Halo, apa kabar?',
      isItemRecording: false
    },
    {
      word: 'หิวข้าว',
      phonetic: 'Hew Khao',
      meaning: 'Lapar',
      exampleSentence: 'ตอนนี้ฉันหิวข้าวมาก',
      sentenceMeaning: 'Sekarang aku sangat lapar.',
      isItemRecording: false
    },
    {
      word: 'ห้องน้ำ',
      phonetic: 'Hong Nam',
      meaning: 'Toilet',
      exampleSentence: 'ห้องน้ำอยู่ที่ไหนครับ?',
      sentenceMeaning: 'Di mana toiletnya?',
      isItemRecording: false
    }
  ];

  constructor(private navCtrl: NavController) {
    addIcons({ 
      arrowBack, 
      micOutline, 
      volumeHighOutline, 
      playCircleOutline,
      stopCircleOutline
    });
  }

  ngOnInit() { }

  goBack() {
    this.navCtrl.back();
  }

  playAudio(text: string) {
    const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=th&client=tw-ob`;
    const audio = new Audio(audioUrl);
    audio.play().catch(err => {
      console.error('Gagal putar audio:', err);
    });
  }

  toggleRecording(item: any) {
    item.isItemRecording = !item.isItemRecording;

    if (item.isItemRecording) {
      setTimeout(() => {
        if (item.isItemRecording) {
          item.isItemRecording = false;
          const randomScore = Math.floor(Math.random() * (100 - 80 + 1)) + 80;
          alert(`Latihan Selesai!\nKata: ${item.word}\nSkor Pengucapan: ${randomScore}%`);
        }
      }, 3000);
    }
  }
}