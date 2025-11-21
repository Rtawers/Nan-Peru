// En: src/app/pages/payment-success/payment-success.page.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router'; // Importamos Router y RouterLink

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.page.html',
  styleUrls: ['./payment-success.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink] // Añadimos RouterLink
})
export class PaymentSuccessPage implements OnInit {
  
  // Variable para guardar los detalles que recibimos
  public detalleConfirmacion: any;

  constructor(private router: Router) {
    // Leemos los datos del 'state' en el constructor
    const navigation = this.router.getCurrentNavigation();
    if (navigation?.extras?.state) {
      this.detalleConfirmacion = navigation.extras.state['detalleConfirmacion'];
      console.log('Detalles de confirmación recibidos:', this.detalleConfirmacion);
    }
  }

  ngOnInit() {
    // Si el usuario llega aquí sin datos, lo redirigimos para evitar errores.
    if (!this.detalleConfirmacion) {
      console.error('No se recibieron detalles de confirmación. Redirigiendo a home.');
      this.router.navigate(['/tabs/home']);
    }
  }
}