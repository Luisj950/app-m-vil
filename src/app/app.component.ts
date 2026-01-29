import { Component } from '@angular/core';
import { 
  IonApp, IonRouterOutlet, IonMenu, IonHeader, 
  IonToolbar, IonTitle, IonContent, IonList, 
  IonItem, IonIcon, IonLabel, IonMenuToggle, IonListHeader 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  homeOutline, personOutline, pieChartOutline, 
  settingsOutline, logOutOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    IonApp, IonRouterOutlet, IonMenu, IonHeader, 
    IonToolbar, IonTitle, IonContent, IonList, 
    IonItem, IonIcon, IonLabel, IonMenuToggle, IonListHeader
  ],
})
export class AppComponent {
  constructor() {
    // Registramos los iconos que usaremos en el menú lateral
    addIcons({ 
      homeOutline, personOutline, pieChartOutline, 
      settingsOutline, logOutOutline 
    });
  }
}