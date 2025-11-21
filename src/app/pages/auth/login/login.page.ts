// En: src/app/pages/auth/login/login.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Usamos FormsModule
import { IonicModule, ToastController } from '@ionic/angular';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink] // <-- Usamos FormsModule
})
export class LoginPage {
  
  // Variables simples para los inputs
  public email = '';
  public password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastController: ToastController
  ) {}

  onLogin() {
    // Validación manual simple
    if (!this.email || !this.password) {
      this.presentToast('Por favor, ingresa tu email y contraseña.');
      return;
    }

    this.authService.login(this.email, this.password).subscribe(success => {
      if (success) {
        this.router.navigate(['/tabs/home']);
      } else {
        this.presentToast('Email o contraseña incorrectos');
      }
    });
  }

  async presentToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      color: 'danger'
    });
    toast.present();
  }
}