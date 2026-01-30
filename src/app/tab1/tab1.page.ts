import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonItem, IonLabel, IonInput, 
  IonButton, IonIcon, IonText, LoadingController, AlertController 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons'; 
import { mailOutline, lockClosedOutline, logoGoogle, wallet } from 'ionicons/icons';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonItem, IonLabel, IonInput, 
    IonButton, IonIcon, IonText, CommonModule, FormsModule
  ]
})
export class Tab1Page {
  private authService = inject(AuthService);
  private router = inject(Router);
  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);

  email: string = '';
  password: string = '';

  constructor() {
    // Registramos los iconos necesarios
    addIcons({wallet,mailOutline,lockClosedOutline,logoGoogle});
  }

  async ingresar() {
    if (!this.email || !this.password) {
      this.mostrarAlerta('Campos vacíos', 'Por favor, ingresa tu correo y contraseña');
      return;
    }

    const loading = await this.loadingCtrl.create({ 
      message: 'Iniciando sesión...',
      mode: 'ios'
    });
    await loading.present();

    try {
      await this.authService.login(this.email, this.password);
      localStorage.setItem('currentUserEmail', this.email.toLowerCase());
      loading.dismiss();
      this.navegar();
    } catch (error) {
      loading.dismiss();
      this.mostrarAlerta('Error', 'Correo o contraseña incorrectos.');
    }
  }

  async loginGoogle() {
    const loading = await this.loadingCtrl.create({ message: 'Conectando con Google...' });
    await loading.present();
    try {
      // Usamos el nombre exacto de tu servicio: loginConGoogle
      await this.authService.loginConGoogle();
      loading.dismiss();
      this.router.navigate(['/home']);
    } catch (error) {
      loading.dismiss();
      this.mostrarAlerta('Error', 'No se pudo autenticar con Google.');
    }
  }

  // Navegación corregida para el botón independiente
  irARegistro() {
    this.router.navigate(['/register']);
  }

  navegar() {
    const email = localStorage.getItem('currentUserEmail');
    const config = localStorage.getItem(`config_${email}`);
    this.router.navigate([config ? '/home' : '/ingresos']);
  }

  async mostrarAlerta(header: string, message: string) {
    const alert = await this.alertCtrl.create({ header, message, buttons: ['OK'] });
    await alert.present();
  }
}