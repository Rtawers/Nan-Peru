

/*// En: src/app/app.component.ts
import { Component } from '@angular/core';
import { IonicModule, Platform } from '@ionic/angular'; // <-- IMPORTAMOS Platform

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class AppComponent {
  constructor(
    private platform: Platform // <-- INYECTAMOS Platform
  ) {
    this.initializeApp(); // Llamamos a nuestra nueva función de inicialización
  }

  initializeApp() {
    // La plataforma está lista, ahora podemos configurar nuestro listener.
    this.platform.ready().then(() => {
      
      // --- ESTA ES LA SOLUCIÓN DEFINITIVA A LAS ADVERTENCIAS ---
      // Escuchamos el evento 'ionNavWillChange', que se dispara
      // justo antes de que comience cualquier animación de cambio de página.
      document.addEventListener('ionNavWillChange', () => {

        // Buscamos cuál es el elemento que actualmente tiene el foco en toda la página.
        const activeElement = document.activeElement as HTMLElement;
        
        // Si existe un elemento con foco (como un botón que acabamos de pulsar),
        // llamamos a su método .blur() para quitarle el foco.
        if (activeElement) {
          activeElement.blur();
        }
      });
    });
  }
}*/

import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule],
})
export class AppComponent {
  constructor() {
    console.log('AppComponent CONSTRUCTOR');
  }
}