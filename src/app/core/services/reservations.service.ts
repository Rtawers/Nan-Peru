// En: src/app/core/services/reservations.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReservationsService {
  private _reservations = new BehaviorSubject<any[]>([]);
  public reservations$ = this._reservations.asObservable();
  private dataLoaded = false;

  constructor(private http: HttpClient) { }

  loadInitialReservations(): Observable<any[]> {
    if (this.dataLoaded) {
      return this.reservations$;
    } else {
      return this.http.get<any[]>('assets/data/reservas.json').pipe(
        tap(data => {
          this._reservations.next(data);
          this.dataLoaded = true;
        })
      );
    }
  }

  // --- FUNCIÓN 'addReservation' MEJORADA ---
  addReservation(lugar: any) {
    const currentReservations = this._reservations.getValue();
    const newReservation = {
      id: `res_${new Date().getTime()}`,
      titulo: `Tour ${lugar.nombre}`,
      fecha: 'Pendiente de confirmar',
      participantes: '1 persona',
      proveedor: 'Ñan Perú App',
      status: 'pendiente',
      // ¡¡LA CLAVE ESTÁ AQUÍ!! Añadimos un precio a las nuevas reservas.
      precioTotal: 120.00 // Puedes poner un precio fijo o incluso leerlo de 'lugar'
    };
    this._reservations.next([...currentReservations, newReservation]);
  }

  cancelReservation(reservaId: string) {
    const currentReservations = this._reservations.getValue();
    const updatedReservations = currentReservations.map(reserva => {
      if (reserva.id === reservaId) {
        return { ...reserva, status: 'cancelado' };
      }
      return reserva;
    });
    this._reservations.next(updatedReservations);
  }

  confirmReservation(reservaId: string) {
    const currentReservations = this._reservations.getValue();
    const updatedReservations = currentReservations.map(reserva => {
      if (reserva.id === reservaId) {
        return { ...reserva, status: 'confirmado' };
      }
      return reserva;
    });
    this._reservations.next(updatedReservations);
  }
}