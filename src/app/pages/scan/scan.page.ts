// En: src/app/pages/scan/scan.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, Platform } from '@ionic/angular';
import { Router } from '@angular/router';
import { ReconocimientoService } from '../../core/services/reconocimiento.service';

@Component({
  selector: 'app-scan',
  templateUrl: './scan.page.html',
  styleUrls: ['./scan.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ScanPage {
  public historial = [
    { nombre: 'Machu Picchu', fecha: 'Hace 2 horas', confianza: '98%' },
    { nombre: 'Templo de Qorikancha', fecha: 'Ayer', confianza: '95%' }
  ];

  constructor(
    private reconocimientoService: ReconocimientoService,
    private router: Router,
    private loadingController: LoadingController,
    private platform: Platform // Para verificar si estamos en un dispositivo real
  ) { }

  async escanearLugar() {
    // La cámara solo funciona en dispositivos, no en el navegador web.
    if (!this.platform.is('capacitor')) {
      alert('Esta función solo está disponible en un dispositivo móvil.');
      return;
    }

    const loading = await this.loadingController.create({ message: 'Reconociendo lugar...' });
    
    this.reconocimientoService.iniciarReconocimiento().subscribe(async lugarId => {
      if (lugarId) {
        await loading.present();
        setTimeout(() => {
          loading.dismiss();
          this.router.navigate(['/place-detail', lugarId]);
        }, 2000);
      }
    });
  }
}