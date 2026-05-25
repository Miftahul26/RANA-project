import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronBackOutline, flame } from 'ionicons/icons';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.page.html',
  styleUrls: ['./quiz.page.scss'],
  standalone: false
})
export class QuizPage implements OnInit {

  questions = [
    { kana: 'สวัสดี', answer: 'Halo', options: ['Halo', 'Makan', 'Cantik', 'Satu'] },
    { kana: 'ขอบคุณ', answer: 'Khob Khun', options: ['Chai', 'Khob Khun', 'A-roi', 'Mai'] },
    { kana: 'หิว', answer: 'Hiw', options: ['Hiw', 'Rorn', 'Phed', 'Suay'] },
    { kana: 'ห้า', answer: '5', options: ['1', '3', '5', '2'] },
    { kana: 'อร่อย', answer: 'Enak', options: ['Pedas', 'Enak', 'Manis', 'Asin'] },
    { kana: 'ไม่', answer: 'Mai', options: ['Chai', 'Mai', 'Dee', 'Maak'] },
    { kana: 'สวย', answer: 'Suay', options: ['Suay', 'Na-rak', 'Phed', 'Kin'] },
    { kana: 'ขอโทษ', answer: 'Maaf', options: ['Tolong', 'Maaf', 'Ya', 'Bagus'] },
    { kana: 'สอง', answer: '2', options: ['2', '4', '1', '3'] },
    { kana: 'เผ็ด', answer: 'Pedas', options: ['A-roi', 'Pedas', 'Rorn', 'Dee'] },
    { kana: 'ใช่', answer: 'Ya', options: ['Ya', 'Tidak', 'Mungkin', 'Bukan'] },
    { kana: 'รัก', answer: 'Cinta', options: ['Benci', 'Cinta', 'Marah', 'Sedih'] },
    { kana: 'น้ำ', answer: 'Air', options: ['Nasi', 'Air', 'Api', 'Angin'] },
    { kana: 'กิน', answer: 'Makan', options: ['Minum', 'Tidur', 'Makan', 'Lari'] },
    { kana: 'ดี', answer: 'Baik', options: ['Buruk', 'Baik', 'Jahat', 'Lelah'] }
  ];

  currentIndex = 0;
  score = 0;
  isAnswered = false;
  selectedOption: string | null = null;

  constructor(private navCtrl: NavController) {
    addIcons({ chevronBackOutline, flame });
  }

  ngOnInit() { }

  get currentQuestion() {
    return this.questions[this.currentIndex];
  }

  goBack() {
    this.navCtrl.back();
  }

  checkAnswer(option: string) {
    if (this.isAnswered) return;

    this.isAnswered = true;
    this.selectedOption = option;

    if (option === this.currentQuestion.answer) {
      this.score += 10;
    }

    setTimeout(() => {
      if (this.currentIndex < this.questions.length - 1) {
        this.currentIndex++;
        this.isAnswered = false;
        this.selectedOption = null;
      } else {
        this.navCtrl.navigateForward('/practice');
      }
    }, 1000);
  }
}