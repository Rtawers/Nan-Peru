// En: src/app/pages/reservations/reservations.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { DataPassingService } from '../../core/services/data-passing.service';

// NUEVO SERVICIO CENTRALIZADO
import { ReservationsService } from '../../core/services/reservations.service';

@Component({
  selector: 'app-reservations',
  templateUrl: './reservations.page.html',
  styleUrls: ['./reservations.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ReservationsPage implements OnInit {

  public segment: string = 'proximas';

  public proximas: any[] = [];
  public pasadas: any[] = [];
  public canceladas: any[] = [];

  constructor(
    private reservationsService: ReservationsService,   // ✔ nuevo servicio
    private router: Router,
    private dataPassingService: DataPassingService,
    private alertController: AlertController
  ) {}

  ngOnInit() {

    // ✔ Cargar reservas si aún no están cargadas
    this.reservationsService.loadInitialReservations().subscribe();

    // ✔ Escuchar cambios en la lista de reservas
    this.reservationsService.reservations$.subscribe(todasLasReservas => {
      this.proximas = todasLasReservas.filter(r => r.status === 'confirmado' || r.status === 'pendiente');
      this.canceladas = todasLasReservas.filter(r => r.status === 'cancelado');
      this.pasadas = []; // Aún no manejamos reservas pasadas
    });
  }

  // ----------- CONFIRMAR PAGO -----------
confirmarPagoReserva(reserva: any) {
    this.dataPassingService.setData({
      id: reserva.id, // <-- IMPORTANTE: Enviamos el ID de la reserva
      titulo: reserva.titulo,
      precio: reserva.precioTotal,
      tipo: 'Reserva'
    });
    this.router.navigate(['/payment']);
  }

  // ----------- CANCELAR RESERVA -----------
  async cancelarReserva(reserva: any) {
    const alert = await this.alertController.create({
      header: 'Confirmar Cancelación',
      message: `¿Estás seguro de que quieres cancelar tu reserva para "${reserva.titulo}"?`,
      buttons: [
        { text: 'No, mantener', role: 'cancel' },
        {
          text: 'Sí, cancelar',
          handler: () => {
            // ✔ Ahora el servicio se encarga de la cancelación
            this.reservationsService.cancelReservation(reserva.id);
          }
        }
      ]
    });

    await alert.present();
  }
}
