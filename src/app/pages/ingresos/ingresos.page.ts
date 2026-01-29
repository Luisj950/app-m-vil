import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonToolbar, IonButtons, IonButton, 
  IonIcon, IonTitle, IonInput, IonLabel, ToastController,
  IonFooter, IonTabBar, IonTabButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cashOutline, trophyOutline, starOutline, walletOutline, home, saveOutline, arrowBackOutline, documentTextOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-ingresos',
  templateUrl: './ingresos.page.html',
  styleUrls: ['./ingresos.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonButtons, IonButton, 
    IonIcon, IonTitle, IonInput, IonLabel, IonFooter, IonTabBar, IonTabButton,
    CommonModule, FormsModule
  ]
})
export class IngresosPage implements OnInit {
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  ingreso: number | null = null;
  otros: number | null = null;
  meta: number | null = null;

  constructor() { 
    addIcons({ cashOutline, trophyOutline, starOutline, walletOutline, home, saveOutline, arrowBackOutline, documentTextOutline, settingsOutline });
  }

  ngOnInit() { this.cargarConfiguracionActual(); }

  cargarConfiguracionActual() {
    const email = localStorage.getItem('currentUserEmail') || 'default';
    const data = localStorage.getItem(`config_${email}`);
    if (data) {
      const config = JSON.parse(data);
      this.ingreso = config.ingreso;
      this.otros = config.otros;
      this.meta = config.meta;
    } else {
      this.ingreso = null;
      this.otros = null;
      this.meta = null;
    }
  }

  async guardarConfiguracion() {
    if (!this.ingreso || !this.meta) {
      this.presentToast('Ingresa tu sueldo y meta', 'warning');
      return;
    }

    const email = localStorage.getItem('currentUserEmail') || 'default';
    const config = {
      ingreso: Number(this.ingreso),
      otros: Number(this.otros || 0),
      meta: Number(this.meta)
    };

    localStorage.setItem(`config_${email}`, JSON.stringify(config));
    await this.presentToast('Presupuesto actualizado', 'success');
    this.router.navigate(['/home']);
  }

  irAHome() { this.router.navigate(['/home']); }
  irAReportes() { this.router.navigate(['/reportes']); }

  async presentToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({ message, duration: 2000, color, position: 'top' });
    toast.present();
  }
}