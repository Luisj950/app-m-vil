import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonToolbar, IonButtons, IonButton, 
  IonIcon, IonTitle, IonAvatar, IonList 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { personOutline, walletOutline, starOutline, alertCircleOutline, logOutOutline, arrowBackOutline, checkmarkCircleOutline, personCircleOutline, cashOutline, pieChartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonToolbar, IonButtons, IonButton, IonIcon, IonTitle, IonAvatar, IonList, CommonModule, FormsModule]
})
export class PerfilPage implements OnInit {
  private router = inject(Router);

  usuario: any = { nombre: '', apellido: '', edad: '', sexo: '' };
  config: any = { ingreso: 0, otros: 0, meta: 0 };
  totalGastos: number = 0;

  constructor() {
    addIcons({personCircleOutline,cashOutline,pieChartOutline,personOutline,walletOutline,starOutline,alertCircleOutline,logOutOutline,arrowBackOutline,checkmarkCircleOutline});
  }

  ngOnInit() {}
  ionViewWillEnter() { this.cargarTodo(); }

  cargarTodo() {
    const email = localStorage.getItem('currentUserEmail') || 'default';
    
    const p = localStorage.getItem(`profile_${email}`);
    const c = localStorage.getItem(`config_${email}`);
    const g = localStorage.getItem(`gastos_${email}`);

    this.usuario = p ? JSON.parse(p) : { nombre: 'Usuario' };
    this.config = c ? JSON.parse(c) : { ingreso: 0, otros: 0, meta: 0 };
    
    const lista = g ? JSON.parse(g) : [];
    this.totalGastos = lista.reduce((total: number, item: any) => total + parseFloat(item.monto), 0);
  }

  get estadoFinanciero() {
    const totalDisp = (Number(this.config.ingreso) || 0) + (Number(this.config.otros) || 0);
    if (totalDisp === 0) return { mensaje: 'Configura tus ingresos en Ajustes.', clase: 'neutral' };
    
    const p = (this.totalGastos / totalDisp) * 100;
    if (p > 90) return { mensaje: '¡Peligro! Presupuesto casi agotado.', clase: 'peligro' };
    if (p > 70) return { mensaje: 'Cuidado, tus ahorros están bajando.', clase: 'advertencia' };
    return { mensaje: 'Vas por buen camino con tu meta mensual.', clase: 'saludable' };
  }

  cerrarSesion() {
    localStorage.removeItem('currentUserEmail');
    this.router.navigate(['/tab1']);
  }

  irAHome() { this.router.navigate(['/home']); }
}