import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  book, 
  star, 
  checkmarkCircle, 
  arrowBack, 
  trophy, 
  create 
} from 'ionicons/icons';

@Component({
  selector: 'app-progrees',
  templateUrl: './progrees.page.html',
  styleUrls: ['./progrees.page.scss'],
  standalone: false
})
export class ProgreesPage implements OnInit {

  completedVocab: number = 25;
  totalVocab: number = 100;
  quizScore: number = 85;
  studyNotes: number = 12;
  progressValue: number = 0;

  constructor(private navCtrl: NavController) {
    addIcons({ 
      book, 
      star, 
      checkmarkCircle, 
      arrowBack, 
      trophy, 
      create 
    });
  }

  ngOnInit() {
    this.progressValue = this.completedVocab / this.totalVocab;
  }

  goBack() {
    this.navCtrl.back();
  }

  goToLearn() {
    this.navCtrl.navigateForward('/learn');
  }

  goToQuiz() {
    this.navCtrl.navigateForward('/quiz');
  }

  goToNotes() {
    this.navCtrl.navigateForward('/notes');
  }

  resetProgress() {
    this.completedVocab = 0;
    this.progressValue = 0;
    this.quizScore = 0;
    this.studyNotes = 0;
  }
}