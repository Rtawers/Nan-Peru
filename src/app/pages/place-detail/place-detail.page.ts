// En: src/app/pages/place-detail/place-detail.page.ts
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { LugaresService } from '../../core/services/lugares.service';
import { Lugar } from '../../shared/models/lugar.model';

// Servicio de reservas
import { ReservationsService } from '../../core/services/reservations.service';

// --- IMPORTACIÓN CLAVE PARA LEAFLET ---
import * as L from 'leaflet';

@Component({
  selector: 'app-place-detail',
  templateUrl: './place-detail.page.html',
  styleUrls: ['./place-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PlaceDetailPage implements OnInit, OnDestroy {

  public lugar!: Lugar;
  private map!: L.Map; // instancia del mapa

  constructor(
    private route: ActivatedRoute,
    private lugaresService: LugaresService,
    private toastController: ToastController,
    private reservationsService: ReservationsService
  ) {}

  ngOnInit() {
    const lugarId = this.route.snapshot.paramMap.get('id');

    if (lugarId) {
      this.lugaresService.getLugar(lugarId).subscribe(data => {
        if (data) {
          this.lugar = data;

          // Damos tiempo para que el HTML renderice el div del mapa
          setTimeout(() => this.initMap(), 0);
        }
      });
    }
  }

  // ──────────────────────────────
  //      INICIALIZAR MAPA
  // ──────────────────────────────
  private initMap() {
    if (this.lugar && this.lugar.coordenadas) {
      this.map = L.map('mapDetail', {
        center: [this.lugar.coordenadas.lat, this.lugar.coordenadas.lon],
        zoom: 15,
        attributionControl: false
      });

      // Tiles de OpenStreetMap
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')
        .addTo(this.map);

      // Ícono personalizado
      /*const customIcon = L.icon({
        iconUrl: 'assets/icon/pin-map.svg',
        iconSize: [40, 40],
        iconAnchor: [20, 40]
      });*/

      // Marcador
      /*L.marker(
        [this.lugar.coordenadas.lat, this.lugar.coordenadas.lon],
        { icon: customIcon }
      ).addTo(this.map);*/

      L.marker([ this.lugar.coordenadas.lat, this.lugar.coordenadas.lon ]).addTo(this.map);
    }
  }

  // ──────────────────────────────
  //      LIMPIEZA DEL COMPONENTE
  // ──────────────────────────────
  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }

  // ──────────────────────────────
  //      FUNCIÓN RESERVAR
  // ──────────────────────────────
  async reservar() {
    this.reservationsService.addReservation(this.lugar);

    const toast = await this.toastController.create({
      message: `¡"${this.lugar.nombre}" añadido a Mis Reservas!`,
      duration: 3000,
      color: 'success',
      position: 'top',
      buttons: [
        {
          text: 'VER',
          role: 'cancel',
          handler: () => {
            // Navegación opcional más adelante
          }
        }
      ]
    });

    toast.present();
  }
}
