// En: src/app/core/services/reconocimiento.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Observable, from, of } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';

interface Reconocimiento {
  idSimulacion: string;
  lugarId: string;
  confianza: string;
}

@Injectable({
  providedIn: 'root'
})
export class ReconocimientoService {
  constructor(private http: HttpClient) { }

  public iniciarReconocimiento(): Observable<string | null> {
    // 1. Llamamos a nuestra función para abrir la cámara.
    return from(this.tomarFoto()).pipe(
      switchMap(foto => {
        if (foto) {
          // 2. Si se tomó una foto, la ignoramos y leemos nuestro JSON de resultados falsos.
          return this.http.get<Reconocimiento[]>('/assets/data/reconocimientos.json').pipe(
            map(reconocimientos => reconocimientos[0].lugarId) // Siempre devolvemos el ID del primer resultado
          );
        } else {
          // 3. Si el usuario canceló, devolvemos null.
          return of(null);
        }
      })
    );
  }

  private async tomarFoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera
      });
      return image;
    } catch (error) {
      console.log('El usuario canceló la captura de foto o no dio permisos.');
      return null;
    }
  }
}