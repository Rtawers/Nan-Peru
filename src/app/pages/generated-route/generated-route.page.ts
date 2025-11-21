// En: src/app/pages/generated-route/generated-route.page.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { DataPassingService } from '../../core/services/data-passing.service';
import { Lugar } from '../../shared/models/lugar.model';

// --- IMPORTACIONES CLAVE PARA LEAFLET ---
import * as L from 'leaflet';

@Component({
  selector: 'app-generated-route',
  templateUrl: './generated-route.page.html',
  styleUrls: ['./generated-route.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class GeneratedRoutePage implements OnInit, OnDestroy {

  public presupuesto: string = '';
  public ruta: Lugar[] = [];
  private map!: L.Map; // Variable para la instancia del mapa

  constructor(
    private router: Router,
    private dataPassingService: DataPassingService
  ) { }

  ngOnInit() {
    const data = this.dataPassingService.getData();
    if (data && data.ruta && data.ruta.length > 0) {
      this.presupuesto = data.presupuesto;
      this.ruta = data.ruta;
      // Esperamos un momento para que el HTML se renderice antes de iniciar el mapa
      setTimeout(() => this.initMap(), 0);
    } else {
      this.router.navigate(['/tabs/search']);
    }
  }

  // --- NUEVA FUNCIÓN PARA INICIALIZAR EL MAPA ---
  private initMap(): void {
    this.map = L.map('mapRoute', { attributionControl: false });
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.map);

    // Creamos un grupo de marcadores para poder ajustar el zoom automáticamente
    const markerGroup = L.featureGroup();

    this.ruta.forEach(lugar => {
      if (lugar.coordenadas) {
        // Creamos un marcador para cada lugar de la ruta
        const marker = L.marker([lugar.coordenadas.lat, lugar.coordenadas.lon]);
        // Le añadimos un popup con el nombre del lugar
        marker.bindPopup(`<b>${lugar.nombre}</b>`);
        // Lo añadimos al grupo
        markerGroup.addLayer(marker);
      }
    });

    // Añadimos el grupo de marcadores al mapa
    markerGroup.addTo(this.map);

    // Ajustamos la vista del mapa para que todos los marcadores sean visibles
    this.map.fitBounds(markerGroup.getBounds(), { padding: [50, 50] });
  }

  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }
}