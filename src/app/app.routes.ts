import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard'; 

export const routes: Routes = [
  { path: '', redirectTo: 'tab1', pathMatch: 'full' },
  { path: 'tab1', loadComponent: () => import('./tab1/tab1.page').then(m => m.Tab1Page) },
  { path: 'splash', loadComponent: () => import('./pages/splash/splash.page').then( m => m.SplashPage) },
  
  // ESTA ES LA RUTA QUE FALTABA AGREGAR:
  { 
    path: 'register', 
    loadComponent: () => import('./pages/register/register.page').then( m => m.RegisterPage) 
  },

  { 
    path: 'home', 
    loadComponent: () => import('./pages/home/home.page').then( m => m.HomePage),
    canActivate: [authGuard] 
  },
  { 
    path: 'ingresos', 
    loadComponent: () => import('./pages/ingresos/ingresos.page').then( m => m.IngresosPage),
    canActivate: [authGuard]
  },
  { 
    path: 'gastos', 
    loadComponent: () => import('./pages/gastos/gastos.page').then( m => m.GastosPage),
    canActivate: [authGuard]
  },
  { 
    path: 'reportes', 
    loadComponent: () => import('./pages/resumen/resumen.page').then( m => m.ResumenPage),
    canActivate: [authGuard]
  },
  { 
    path: 'perfil', 
    loadComponent: () => import('./pages/Perfil/perfil.page').then( m => m.PerfilPage),
    canActivate: [authGuard]
  }
];