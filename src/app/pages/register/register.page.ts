import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { 
  IonContent, IonItem, IonLabel, IonInput, 
  IonButton, IonIcon, IonText, LoadingController, AlertController 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons'; 
import { personOutline, mailOutline, lockClosedOutline, logoGoogle } from 'ionicons/icons';
import { AuthService } from '../../services/auth'; // Asegura esta ruta

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonLabel, IonInput, IonButton, IonIcon, 
    CommonModule, FormsModule, IonItem, IonText
  ]
})
export class RegisterPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private loadingCtrl = inject(LoadingController);
  private alertCtrl = inject(AlertController);

  usuario = {
    nombre: '',
    email: '',
    password: ''
  };

  constructor() { 
    addIcons({ personOutline, mailOutline, lockClosedOutline, logoGoogle });
  }

  // Registro normal con Firebase
  async registrar() {
    if (!this.usuario.nombre || !this.usuario.email || !this.usuario.password) {
      this.mostrarAlerta('Campos incompletos', 'Por favor completa todos los campos');
      return;
    }

    const loading = await this.loadingCtrl.create({ message: 'Creando cuenta...' });
    await loading.present();

    try {
      await this.authService.registrar(this.usuario.email, this.usuario.password);
      localStorage.setItem('userName', this.usuario.nombre);
      localStorage.setItem('currentUserEmail', this.usuario.email.toLowerCase());
      
      loading.dismiss();
      this.router.navigate(['/ingresos']);
    } catch (error) {
      loading.dismiss();
      this.mostrarAlerta('Error', 'No se pudo crear la cuenta. El correo ya existe o la contraseña es muy débil.');
    }
  }

  // Función para Google que faltaba
  async registroGoogle() {
    try {
      await this.authService.loginConGoogle();
      this.router.navigate(['/home']);
    } catch (error) {
      this.mostrarAlerta('Error', 'No se pudo registrar con Google.');
    }
  }

  // Función para volver al login que faltaba
  irALogin() {
    this.router.navigate(['/tab1']);
  }

  async mostrarAlerta(header: string, message: string) {
    const alert = await this.alertCtrl.create({ header, message, buttons: ['OK'] });
    await alert.present();
  }
}