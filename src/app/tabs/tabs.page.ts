/*/ CÓDIGO FINAL Y CORRECTO PARA tabs.page.ts
import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class TabsPage {
  constructor() {}
}*/

import { Component } from '@angular/core';
import { IonicModule, MenuController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../app/core/services/auth.service';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink],
})
export class TabsPage {
  constructor(
    private authService: AuthService,
    private menuController: MenuController,
    private router: Router
  ) {}

  async logout() {
    // Cerramos el menú
    await this.menuController.close();
    // Le damos tiempo a la animación de terminar antes de navegar
    setTimeout(() => {
      this.authService.logout();
    }, 300);
  }
}