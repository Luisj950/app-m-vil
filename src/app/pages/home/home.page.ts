import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonHeader, IonToolbar, IonButtons, 
  IonIcon, IonAvatar, IonFab, IonFabButton,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonList, IonItem, IonLabel, IonText, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  personCircleOutline, home, settingsOutline, add, 
  trendingUpOutline, pieChartOutline, optionsOutline, 
  walletOutline, alertCircleOutline, cashOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonButtons, IonIcon, IonAvatar, 
    IonFab, IonFabButton, IonCard, IonCardHeader, IonCardTitle, 
    IonCardContent, IonList, IonItem, IonLabel, IonText, IonButton,
    CommonModule, FormsModule
  ]
})
export class HomePage implements OnInit {
  private router = inject(Router);

  // Propiedades de la vista
  nombreUsuario: string = 'Usuario';
  saludoPersonalizado: string = '¡Bienvenido!';
  totalGastos: number = 0; 
  totalAhorro: number = 0;
  metaAhorro: number = 0;
  ingresoTotal: number = 0;
  
  constructor() { 
    // Registramos todos los iconos, incluyendo el de perfil y el de cash para el menú
    addIcons({ 
      personCircleOutline, home, settingsOutline, add, 
      trendingUpOutline, pieChartOutline, optionsOutline, 
      walletOutline, alertCircleOutline, cashOutline 
    });
  }

  ngOnInit() {}

  // Se ejecuta cada vez que entras a la página para refrescar los montos
  ionViewWillEnter() { 
    this.cargarDatos(); 
  }

  cargarDatos() {
    const email = localStorage.getItem('currentUserEmail') || 'default';
    
    // 1. Cargar nombre del perfil
    const perfilRaw = localStorage.getItem(`profile_${email}`);
    if (perfilRaw) {
      const perfil = JSON.parse(perfilRaw);
      this.nombreUsuario = perfil.nombre || 'Usuario';
      this.saludoPersonalizado = `¡Hola, ${this.nombreUsuario}!`;
    }

    // 2. Cargar ingresos configurados
    const configData = localStorage.getItem(`config_${email}`);
    if (configData) {
      const datos = JSON.parse(configData);
      // Mantenemos tu lógica de sumar ingreso + otros
      this.ingresoTotal = (parseFloat(datos.ingreso) || 0) + (parseFloat(datos.otros) || 0);
      this.metaAhorro = parseFloat(datos.meta) || 0;
    } else {
      this.ingresoTotal = 0;
      this.metaAhorro = 0;
    }

    // 3. Cargar y sumar gastos del mes
    const gastosData = localStorage.getItem(`gastos_${email}`);
    const lista = gastosData ? JSON.parse(gastosData) : [];
    this.totalGastos = lista.reduce((total: number, item: any) => total + parseFloat(item.monto), 0);
    
    // 4. Calcular saldo restante
    this.totalAhorro = this.ingresoTotal - this.totalGastos;
  }

  // --- MÉTODOS DE NAVEGACIÓN ---

  irAPerfil() { 
    this.router.navigate(['/perfil']); 
  }

  irAReportes() { 
    this.router.navigate(['/reportes']); 
  }

  irAGastos() { 
    this.router.navigate(['/gastos']); 
  }

  irAIngresos() { 
    this.router.navigate(['/ingresos']); 
  }
}