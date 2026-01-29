import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonButton, 
  IonIcon, IonInput, IonSelect, IonSelectOption, IonDatetime, 
  ToastController, IonLabel, IonFooter, IonTabBar, IonTabButton 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowBackOutline, pricetagOutline, calendarOutline, home, documentTextOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-gastos',
  templateUrl: './gastos.page.html',
  styleUrls: ['./gastos.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonButtons, IonButton, 
    IonIcon, IonInput, IonSelect, IonSelectOption, IonDatetime, 
    IonTitle, IonLabel, IonFooter, IonTabBar, IonTabButton,
    CommonModule, FormsModule
  ]
})
export class GastosPage implements OnInit {
  private router = inject(Router);
  private toastCtrl = inject(ToastController);

  monto: number | null = null;
  categoria: string = '';
  fecha: string = new Date().toISOString();

  // Solución a errores TS2339
  minDate: string;
  maxDate: string;

  constructor() { 
    addIcons({ arrowBackOutline, pricetagOutline, calendarOutline, home, documentTextOutline, settingsOutline });
    const hoy = new Date();
    this.maxDate = hoy.toISOString();
    this.minDate = new Date(hoy.getFullYear(), 0, 1).toISOString();
  }

  ngOnInit() {}

  async guardarGasto() {
    if (!this.monto || !this.categoria) {
      this.presentToast('Por favor completa los campos', 'warning');
      return;
    }

    const email = localStorage.getItem('currentUserEmail') || 'default';
    const llaveGastos = `gastos_${email}`;

    const nuevoGasto = { 
      id: Date.now(), 
      monto: Number(this.monto), 
      categoria: this.categoria, 
      fecha: this.fecha 
    };

    const data = localStorage.getItem(llaveGastos);
    const lista = data ? JSON.parse(data) : [];
    lista.push(nuevoGasto);
    
    localStorage.setItem(llaveGastos, JSON.stringify(lista));
    
    await this.presentToast('Gasto guardado', 'success');
    this.monto = null;
    this.router.navigate(['/home']);
  }

  // Métodos de navegación requeridos por el HTML
  irAHome() { this.router.navigate(['/home']); }
  irAReportes() { this.router.navigate(['/reportes']); }
  irAConfig() { this.router.navigate(['/ingresos']); }

  async presentToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({ message, duration: 2000, color, position: 'top' });
    toast.present();
  }
}