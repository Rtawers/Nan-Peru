// En: src/main.ts

import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
// --- MODIFICACIÓN 1: Ya no importamos 'getIonApp' ---
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    
    // --- MODIFICACIÓN 2: Simplificamos la configuración de las animaciones ---
    provideIonicAngular({
      // Un objeto vacío aquí es suficiente para que Ionic use sus configuraciones
      // y animaciones por defecto para cada plataforma.
    }),
    
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(),
  ],
});