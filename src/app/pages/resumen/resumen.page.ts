import { Component, OnInit, inject, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';
import { Router } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { addIcons } from 'ionicons';
import { arrowBackOutline, pieChartOutline, trendingDownOutline } from 'ionicons/icons';

Chart.register(...registerables);

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.page.html',
  styleUrls: ['./resumen.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ResumenPage implements OnInit {
  @ViewChild('pieChart') pieChartCanvas!: ElementRef;
  
  private router = inject(Router);
  private navCtrl = inject(NavController);

  pieChart: any;
  totalIngresos: number = 0;
  totalGastos: number = 0;
  saldoRestante: number = 0;
  
  // Paleta de colores vibrantes para las categorías
  paletaColores = [
    '#3880ff', '#2dd36f', '#eb445a', '#ffc409', 
    '#7044ff', '#2fdf75', '#ffd534', '#ff4961', 
    '#5260ff', '#3dc2ff'
  ];

  constructor() {
    addIcons({ arrowBackOutline, pieChartOutline, trendingDownOutline });
  }

  ngOnInit() {}

  ionViewWillEnter() {
    this.cargarDatosYGrafico();
  }

  cargarDatosYGrafico() {
    const email = localStorage.getItem('currentUserEmail') || 'default';
    
    // 1. Cargar Ingresos
    const configData = localStorage.getItem(`config_${email}`);
    if (configData) {
      const datos = JSON.parse(configData);
      this.totalIngresos = (parseFloat(datos.ingreso) || 0) + (parseFloat(datos.otros) || 0);
    }

    // 2. Cargar Gastos y agrupar por categoría
    const gastosData = localStorage.getItem(`gastos_${email}`);
    const listaGastos = gastosData ? JSON.parse(gastosData) : [];
    
    this.totalGastos = listaGastos.reduce((acc: number, g: any) => acc + parseFloat(g.monto), 0);
    this.saldoRestante = this.totalIngresos - this.totalGastos;

    // Lógica para agrupar categorías
    const categoriasMap: { [key: string]: number } = {};
    listaGastos.forEach((g: any) => {
      const cat = g.categoria || 'Otros';
      categoriasMap[cat] = (categoriasMap[cat] || 0) + parseFloat(g.monto);
    });

    const labels = Object.keys(categoriasMap);
    const data = Object.values(categoriasMap);

    this.createPieChart(labels, data);
  }

  createPieChart(labels: string[], data: number[]) {
    if (this.pieChart) {
      this.pieChart.destroy();
    }

    // Manejo de colores: uno para cada categoría
    const chartLabels = data.length > 0 ? labels : ['Sin Gastos'];
    const chartData = data.length > 0 ? data : [1];
    const chartColors = data.length > 0 
      ? this.paletaColores.slice(0, labels.length) 
      : ['#e0e0e0'];

    this.pieChart = new Chart(this.pieChartCanvas.nativeElement, {
      type: 'pie',
      data: {
        labels: chartLabels,
        datasets: [{
          data: chartData,
          backgroundColor: chartColors,
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              color: '#333',
              // CORREGIDO: Solo una definición de font sin comillas en el weight
              font: { 
                size: 12, 
                weight: 600 
              },
              padding: 20
            }
          }
        }
      }
    });
  }

  regresar() {
    this.navCtrl.back();
  }
}