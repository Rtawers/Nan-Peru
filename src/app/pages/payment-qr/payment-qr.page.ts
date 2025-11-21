// En: src/app/pages/payment-qr/payment-qr.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-payment-qr',
  templateUrl: './payment-qr.page.html',
  styleUrls: ['./payment-qr.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PaymentQrPage implements OnInit {
  
  public metodo: string = '';
  public titulo: string = '';
  public precio: string = '';

  constructor(
    private route: ActivatedRoute,
    private toastController: ToastController,
    private navCtrl: NavController
  ) {}

  ngOnInit() {
    // Leemos los parámetros enviados por queryParams
    this.route.queryParams.subscribe(params => {
      this.metodo = params['metodo'] || 'Desconocido';
      this.titulo = params['titulo'] || 'Sin título';
      this.precio = params['precio'] || '0.00';
    });
  }

  async confirmarPago() {
    const toast = await this.toastController.create({
      message: '¡Gracias! Estamos verificando tu pago.',
      duration: 3000,
      color: 'success',
      position: 'top'
    });
    await toast.present();

    this.navCtrl.navigateRoot('/tabs/home');
  }
}
