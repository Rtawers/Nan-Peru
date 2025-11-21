// En: src/app/pages/auth/register/register.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink]
})
export class RegisterPage {

  constructor(
    private router: Router,
    private toastController: ToastController
  ) { }

  // Función de registro simulada
  async onRegister() {
    // 1. Mostramos un mensaje de éxito.
    const toast = await this.toastController.create({
      message: '¡Cuenta creada con éxito! Por favor, inicia sesión.',
      duration: 3000,
      color: 'success',
      position: 'top'
    });
    await toast.present();

    // 2. Después de un breve momento, redirigimos al usuario a la página de login.
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
  }
}