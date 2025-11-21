// En: src/app/pages/payment/payment.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController, NavController } from '@ionic/angular';
import { Router } from '@angular/router';
import { DataPassingService } from '../../core/services/data-passing.service';
import { ReservationsService } from '../../core/services/reservations.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PaymentPage implements OnInit {
  
  public step: number = 1;
  public metodoPago: string = 'tarjeta';
  public itemParaPagar: any;

  constructor(
    private router: Router,
    private loadingController: LoadingController,
    private toastController: ToastController,
    private navCtrl: NavController,
    private dataPassingService: DataPassingService,
    private reservationsService: ReservationsService
  ) {}

  ngOnInit() {
    this.itemParaPagar = this.dataPassingService.getData();

    if (!this.itemParaPagar) {
      this.router.navigate(['/tabs/home']);
    }
  }

  // --- FUNCIÓN 'nextStep' CORREGIDA Y FINAL ---
  nextStep() {
    if (this.step === 1) {

      if (this.metodoPago === 'tarjeta' || this.metodoPago === 'internacional') {
        // Avanza al formulario de tarjeta pago
        this.step = 2;

      } else {
        // Enviar datos vía queryParams → MÁS ROBUSTO
        this.router.navigate(['/payment-qr'], {
          queryParams: {
            metodo: this.metodoPago,
            titulo: this.itemParaPagar.titulo,
            precio: this.itemParaPagar.precio
          }
        });
      }

    } else if (this.step < 3) {
      this.step++;
    }
  }

  goBack() {
    if (this.step > 1) {
      this.step--;
    } else {
      this.navCtrl.back();
    }
  }

  // --- FUNCIÓN 'confirmPayment' TOTALMENTE RECONSTRUIDA ---
  async confirmPayment() {
    const loading = await this.loadingController.create({
      message: 'Procesando pago...',
      duration: 2000
    });
    await loading.present();
    await loading.onDidDismiss();

    // --- LÓGICA SEGÚN EL TIPO DE PAGO ---
    if (this.itemParaPagar.tipo === 'Reserva') {
      
      this.reservationsService.confirmReservation(this.itemParaPagar.id);

      const detalleConfirmacion = {
        titulo: '¡Pago exitoso!',
        mensaje: `Tu reserva para "${this.itemParaPagar.titulo}" ha sido confirmada.`,
        totalPagado: this.itemParaPagar.precio,
        numeroOrden: `RES-${Math.floor(Math.random() * 90000) + 10000}`
      };

      this.router.navigate(['/payment-success'], { state: { detalleConfirmacion } });

    } else if (this.itemParaPagar.tipo === 'Suscripción') {

      const detalleConfirmacion = {
        titulo: `¡${this.itemParaPagar.titulo} Activado!`,
        mensaje: `Tu ${this.itemParaPagar.tipo} ha sido confirmada.`,
        totalPagado: this.itemParaPagar.precio,
        numeroOrden: `SUB-${Math.floor(Math.random() * 90000) + 10000}`
      };

      this.router.navigate(['/payment-success'], { state: { detalleConfirmacion } });
    }
  }
}
