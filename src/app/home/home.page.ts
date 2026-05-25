import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { 
  bookOutline, 
  trophyOutline, 
  pencilOutline, 
  barChartOutline, 
  sunnyOutline, 
  happyOutline, 
  flame 
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false 
})
export class HomePage implements OnInit {

  constructor(private navCtrl: NavController) {
    addIcons({ 
      bookOutline, 
      trophyOutline, 
      pencilOutline, 
      barChartOutline, 
      sunnyOutline, 
      happyOutline, 
      flame 
    });
  }

  ngOnInit() { }

  goTo(page: string) {
    this.navCtrl.navigateForward('/' + page);
  }
}