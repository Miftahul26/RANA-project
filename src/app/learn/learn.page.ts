import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  arrowBack, 
  arrowForwardOutline, 
  bookOutline, 
  starOutline,
  languageOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-learn',
  templateUrl: './learn.page.html',
  styleUrls: ['./learn.page.scss'],
  standalone: false
})
export class LearnPage implements OnInit {

  selectedSegment: string = 'materi1';

  materiDasar1 = [
    { latin: 'A', thai: 'อา', phonetic: 'Ah' },
    { latin: 'B', thai: 'บ', phonetic: 'Bo Baimai' },
    { latin: 'C', thai: 'จ', phonetic: 'Cho Chan' },
    { latin: 'D', thai: 'ด', phonetic: 'Do Dek' },
    { latin: 'E', thai: 'เอ', phonetic: 'Eh' },
    { latin: 'F', thai: 'ฟ', phonetic: 'Fo Fan' },
    { latin: 'G', thai: 'ก', phonetic: 'Ko Kai' },
    { latin: 'H', thai: 'ห', phonetic: 'Ho Hip' },
    { latin: 'I', thai: 'อี', phonetic: 'Ee' },
    { latin: 'K', thai: 'ค', phonetic: 'Kho Khway' },
    { latin: 'L', thai: 'ล', phonetic: 'Lo Ling' },
    { latin: 'M', thai: 'ม', phonetic: 'Mo Ma' },
    { latin: 'N', thai: 'น', phonetic: 'No Nu' },
    { latin: 'O', thai: 'โอ', phonetic: 'Oh' },
    { latin: 'P', thai: 'ป', phonetic: 'Po Pla' },
    { latin: 'R', thai: 'ร', phonetic: 'Ro Ruea' },
    { latin: 'S', thai: 'ส', phonetic: 'So Suea' },
    { latin: 'T', thai: 'ต', phonetic: 'To Tao' }
  ];

  materiDasar2 = [
    { thai: 'สวัสดี', phonetic: 'Sawatdee', meaning: 'Halo / Selamat' },
    { thai: 'ขอบคุณ', phonetic: 'Khob Khun', meaning: 'Terima Kasih' },
    { thai: 'ขอโทษ', phonetic: 'Kho Thot', meaning: 'Maaf / Permisi' },
    { thai: 'สบายดีไหม', phonetic: 'Sabai dee mai?', meaning: 'Apa Kabar?' },
    { thai: 'ใช่ / ไม่', phonetic: 'Chai / Mai', meaning: 'Ya / Tidak' },
    { thai: 'ยินดีที่ได้รู้จัก', phonetic: 'Yin-dee roo-jak', meaning: 'Senang bertemu Anda' },
    { thai: 'หนึ่ง', phonetic: 'Nueng', meaning: 'Satu (1)' },
    { thai: 'สอง', phonetic: 'Song', meaning: 'Dua (2)' },
    { thai: 'สาม', phonetic: 'Saam', meaning: 'Tiga (3)' },
    { thai: 'สี่', phonetic: 'See', meaning: 'Empat (4)' },
    { thai: 'ห้า', phonetic: 'Haa', meaning: 'Lima (5)' },
    { thai: 'สิบ', phonetic: 'Sip', meaning: 'Sepuluh (10)' },
    { thai: 'ร้อย', phonetic: 'Roey', meaning: 'Seratus (100)' },
    { thai: 'ที่ไหน', phonetic: 'Thee-nai', meaning: 'Di mana?' },
    { thai: 'เท่าไหร่', phonetic: 'Thao-rai', meaning: 'Berapa harganya?' },
    { thai: 'เลี้ยวซ้าย', phonetic: 'Liao Sai', meaning: 'Belok Kiri' },
    { thai: 'เลี้ยวขวา', phonetic: 'Liao Khwa', meaning: 'Belok Kanan' },
    { thai: 'ห้องน้ำ', phonetic: 'Hong-nam', meaning: 'Toilet / Kamar Kecil' },
    { thai: 'หิว', phonetic: 'Hew', meaning: 'Lapar' },
    { thai: 'น้ำ', phonetic: 'Nam', meaning: 'Air Minum' },
    { thai: 'อร่อย', phonetic: 'Aroi', meaning: 'Enak (Makanan)' },
    { thai: 'เผ็ด', phonetic: 'Phet', meaning: 'Pedas' },
    { thai: 'สวย', phonetic: 'Suay', meaning: 'Cantik' },
    { thai: 'แพง', phonetic: 'Phaeng', meaning: 'Mahal' },
    { thai: 'ถูก', phonetic: 'Thook', meaning: 'Murah' },
    { thai: 'ช่วยด้วย', phonetic: 'Chuay Duay', meaning: 'Tolong!' }
  ];

  constructor(private navCtrl: NavController) {
    addIcons({ 
      arrowBack, 
      arrowForwardOutline, 
      bookOutline, 
      starOutline,
      languageOutline 
    });
  }

  segmentChanged(event: any) {
    this.selectedSegment = event.detail.value;
  }

  ngOnInit() { }

  goBack() {
    this.navCtrl.back();
  }
}