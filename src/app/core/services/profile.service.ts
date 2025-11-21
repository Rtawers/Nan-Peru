// En: src/app/core/services/profile.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  constructor(private http: HttpClient) { }
  
  // Simplemente lee y devuelve los datos de nuestro archivo JSON
  getProfileData(): Observable<any> {
    return this.http.get('/assets/data/perfil.json');
  }
}